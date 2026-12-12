(function () {
    'use strict';

    const hostname = window.location.hostname;
    const isTwitterDomain = hostname === 'twitter.com' || hostname === 'x.com' ||
        hostname.endsWith('.twitter.com') || hostname.endsWith('.x.com');
    if (!isTwitterDomain) return;

    const { normalize, migrate, buildPageCss, DEFAULTS } = globalThis.XClean;
    const STYLE_ID = 'x-clean-style';

    let settings = normalize(DEFAULTS);

    function ensureStyle() {
        let style = document.getElementById(STYLE_ID);
        if (!style) {
            style = document.createElement('style');
            style.id = STYLE_ID;
            (document.head || document.documentElement).appendChild(style);
        }
        return style;
    }

    function applyCss() {
        ensureStyle().textContent = buildPageCss(settings);
    }

    function updatePageClassForLayout() {
        const path = location.pathname;
        const isChatPage =
            path === '/i/chat' || path.startsWith('/i/chat/') ||
            path === '/messages' || path.startsWith('/messages/');
        const isMobileLayout = window.matchMedia('(max-width: 46.875em)').matches;
        document.documentElement.classList.toggle(
            'x-clean-chat-page',
            isChatPage || isMobileLayout
        );
    }

    let lastPath = location.pathname;
    function watchLayout() {
        updatePageClassForLayout();
        window.addEventListener('popstate', updatePageClassForLayout);
        const mq = window.matchMedia('(max-width: 46.875em)');
        if (typeof mq.addEventListener === 'function') {
            mq.addEventListener('change', updatePageClassForLayout);
        }
        setInterval(() => {
            if (location.pathname !== lastPath) {
                lastPath = location.pathname;
                updatePageClassForLayout();
            }
            if (!document.getElementById(STYLE_ID)) applyCss();
        }, 500);
    }

    function loadAndApply() {
        chrome.storage.sync.get(null, (items) => {
            const raw = items || {};
            const updates = migrate(raw);
            if ('hideBookmarks' in raw) chrome.storage.sync.remove('hideBookmarks');
            if ('replaceCopiedLink' in raw) chrome.storage.sync.remove('replaceCopiedLink');
            if (Object.keys(updates).length) chrome.storage.sync.set(updates);
            settings = normalize({ ...raw, ...updates });
            applyCss();
        });
    }

    applyCss();
    watchLayout();
    loadAndApply();

    chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'sync') return;
        loadAndApply();
    });
})();
