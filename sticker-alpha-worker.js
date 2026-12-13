self.addEventListener("message", async event => {
    const { id, blob } = event.data;
    let bitmap;
    try {
        bitmap = await createImageBitmap(blob);
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) throw new Error("Could not create an offscreen canvas context.");

        context.drawImage(bitmap, 0, 0);
        const pixels = context.getImageData(0, 0, bitmap.width, bitmap.height).data;
        const alpha = new Uint8Array(bitmap.width * bitmap.height);
        let minX = bitmap.width;
        let minY = bitmap.height;
        let maxX = -1;
        let maxY = -1;
        for (let pixel = 0, channel = 3; pixel < alpha.length; pixel += 1, channel += 4) {
            const value = pixels[channel];
            alpha[pixel] = value;
            if (value <= 15) continue;
            const x = pixel % bitmap.width;
            const y = (pixel - x) / bitmap.width;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        }
        let trim = null;
        if (maxX >= minX && maxY >= minY) {
            const padding = Math.max(2, Math.round(Math.max(maxX - minX + 1, maxY - minY + 1) * 0.05));
            minX = Math.max(0, minX - padding);
            minY = Math.max(0, minY - padding);
            maxX = Math.min(bitmap.width - 1, maxX + padding);
            maxY = Math.min(bitmap.height - 1, maxY + padding);
            trim = {
                x: minX / bitmap.width,
                y: minY / bitmap.height,
                w: (maxX - minX + 1) / bitmap.width,
                h: (maxY - minY + 1) / bitmap.height
            };
        }
        self.postMessage({ id, width: bitmap.width, height: bitmap.height, alpha: alpha.buffer, trim }, [alpha.buffer]);
    } catch (error) {
        self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
    } finally {
        bitmap?.close();
    }
});
