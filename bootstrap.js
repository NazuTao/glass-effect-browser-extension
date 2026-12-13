(() => {
    let config = {};
    try {
        const saved = localStorage.getItem("liquidConfig");
        const parsed = saved ? JSON.parse(saved) : {};
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) config = parsed;
    } catch (error) {
        console.warn("Could not read LiquidTab's early loading preferences.", error);
    }

    window.__LIQUID_EARLY_CONFIG__ = config;
    const hidden = {
        "boot-hide-welcome": config.showWelcome === false,
        "boot-hide-welcome-date": config.showWelcomeDateTime === false,
        "boot-hide-search": config.showSearchBar === false,
        "boot-hide-bookmarks": config.bookmarksVisible === false,
        "boot-hide-notes": config.notesVisible !== true,
        "boot-hide-clock-date": config.showBigClockDate === false,
        "boot-hide-photo": config.photoVisible === false,
        "boot-hide-github": config.githubVisible === false
    };
    Object.entries(hidden).forEach(([className, shouldHide]) => {
        if (shouldHide) document.body.classList.add(className);
    });

    const columns = Math.max(1, Math.min(15, Math.floor(Number(config.favCols) || 3)));
    const rows = Math.max(1, Math.min(15, Math.floor(Number(config.favRows) || 3)));
    document.documentElement.style.setProperty("--fav-cols", String(columns));
    document.documentElement.style.setProperty("--fav-rows", String(rows));

    const placeholder = config.backgroundPlaceholderDataUrl;
    if (typeof placeholder === "string" && /^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(placeholder)) {
        document.documentElement.style.setProperty("--background-placeholder-image", `url("${placeholder}")`);
        document.body.classList.add("background-placeholder-active");
    }
})();
