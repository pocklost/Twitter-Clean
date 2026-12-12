(function (global) {
    'use strict';

    const DEFAULTS = {
        hideGrok: true,
        hidePremiumSignUp: true,
        hideSelectors: true,
        hideVerifiedOrgs: true,
        hideother: true,
        hideExplore: false,
        hideNotifications: false,
        hideMessages: false,
        hideCalls: false,
        hideChatButton: false,
        hideCommunities: false,
        hideHistory: false,
        hideMutedNotices: false,
        hideCreatorsStudio: false,
        hideArticles: false,
        hideRightColumn: true,
        useLargerCSS: true,
        cssWidth: 800,
        useCustomPadding: false,
        paddingWidth: 20
    };

    const SECTIONS = [
        ['hideGrok', 'hidePremiumSignUp', 'hideSelectors', 'hideVerifiedOrgs', 'hideother'],
        ['hideExplore', 'hideNotifications', 'hideMessages', 'hideCalls', 'hideChatButton', 'hideCommunities'],
        ['hideHistory', 'hideMutedNotices', 'hideCreatorsStudio', 'hideArticles', 'hideRightColumn']
    ];

    const MIGRATION_KEY = 'layoutDefaultsMigration12';
    const MIGRATION_KEY2 = 'layoutDefaultsMigration12b';
    const MIGRATION_KEY3 = 'layoutDefaultsMigration12c';

    function clamp(value, min, max, fallback) {
        const n = Number(value);
        return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
    }

    function migrate(raw) {
        const updates = {};
        let width = raw.cssWidth;
        if (!raw[MIGRATION_KEY]) {
            if (width === undefined) {
                width = 800;
                updates.cssWidth = 800;
            }
            if (raw.useLargerCSS === undefined || raw.useLargerCSS === false) {
                updates.useLargerCSS = true;
            }
            if (raw.hideRightColumn === undefined || raw.hideRightColumn === false) {
                updates.hideRightColumn = true;
            }
            updates[MIGRATION_KEY] = true;
        }
        if (!raw[MIGRATION_KEY2]) {
            if (raw[MIGRATION_KEY] && Number(width) === 800) {
                width = 680;
                updates.cssWidth = 680;
            }
            updates[MIGRATION_KEY2] = true;
        }
        if (!raw[MIGRATION_KEY3]) {
            if (Number(width) === 680) {
                width = 800;
                updates.cssWidth = 800;
            }
            updates[MIGRATION_KEY3] = true;
        }
        return updates;
    }

    function normalize(raw) {
        const settings = {};
        for (const key of Object.keys(DEFAULTS)) {
            const value = raw && raw[key] !== undefined ? raw[key] : DEFAULTS[key];
            settings[key] = typeof DEFAULTS[key] === 'boolean' ? Boolean(value) : value;
        }
        const linked = settings.hideRightColumn || settings.useLargerCSS;
        settings.hideRightColumn = linked;
        settings.useLargerCSS = linked;
        settings.cssWidth = clamp(settings.cssWidth, 400, 1200, 800);
        settings.paddingWidth = clamp(settings.paddingWidth, 0, 100, 20);
        return settings;
    }

    const FRAGILE = {
        otherMenu: [
            '.css-175oi2r.r-l00any.r-109y4c4.r-kuekak',
            'a.css-175oi2r.r-5oul0u.r-knv0ih.r-faml9v.r-2dysd3.r-13qz1uu.r-o7ynqc.r-6416eg.r-1ny4l3l.r-1loqt21',
            'a.css-175oi2r.r-5oul0u.r-1wzrnnt.r-1c4vpko.r-1c7gwzm.r-13qz1uu.r-o7ynqc.r-6416eg.r-1ny4l3l.r-1loqt21'
        ],
        rightColumn: [
            '.css-175oi2r.r-yfoy6g.r-18bvks7.r-1867qdf.r-1phboty.r-rs99b7.r-1ifxtd0.r-1udh08x',
            '.css-175oi2r.r-18bvks7.r-1867qdf.r-1phboty.r-1ifxtd0.r-1udh08x.r-1niwhzg.r-1yadl64',
            '.css-175oi2r.r-aqfbo4.r-10f7w94.r-1hycxz'
        ],
        chatButton: [
            '.css-175oi2r.r-105ug2t.r-1867qdf.r-xnswec.r-u8s1d',
            '.css-175oi2r.r-105ug2t.r-1867qdf.r-qo02w8.r-u8s1d'
        ],
        mutedNotice:
            '.css-175oi2r.r-1awozwy.r-g6ijar.r-cliqr8.r-1867qdf.r-1phboty' +
            '.r-rs99b7.r-18u37iz.r-1wtj0ep.r-1mmae3n.r-n7gxbd'
    };

    const GROK_ICON_PATHS = [
        'M2.205 7.423L11.745 21h4.241L6.446 7.423H2.204zm4.237 7.541L2.2 21h4.243l2.12-3.017-2.121-3.02zM16.957 0L9.624 10.435l2.122 3.02L21.2 0h-4.243zm.767 6.456V21H21.2V1.51l-3.476 4.946z',
        'M12.745 20.54l10.97-8.19c.539-.4 1.307-.244 1.564.38 1.349 3.288.746 7.241-1.938 9.955-2.683 2.714-6.417 3.31-9.83 1.954l-3.728 1.745c5.347 3.697 11.84 2.782 15.898-1.324 3.219-3.255 4.216-7.692 3.284-11.693l.008.009c-1.351-5.878.332-8.227 3.782-13.031L33 0l-4.54 4.59v-.014L12.743 20.544m-2.263 1.987c-3.837-3.707-3.175-9.446.1-12.755 2.42-2.449 6.388-3.448 9.852-1.979l3.72-1.737c-.67-.49-1.53-1.017-2.515-1.387-4.455-1.854-9.789-.931-13.41 2.728-3.483 3.523-4.579 8.94-2.697 13.561 1.405 3.454-.899 5.898-3.22 8.364C1.49 30.2.666 31.074 0 32l10.478-9.466',
        'M12.745 20.54l10.97-8.19c.539-.4 1.307-.244 1.564.38 1.349 3.288.746 7.241-1.938 9.955-2.683 2.714-6.417 3.31-9.83 1.954l-3.728 1.745c5.347 3.697 11.84 2.782 15.898-1.324 3.219-3.255 4.216-7.692 3.284-11.693l.008.009c-1.351-5.878.332-8.227 3.782-13.031L33 0l-4.54 4.59v-.014L12.743 20.544M10.48 22.531c-3.837-3.707-3.175-9.446.1-12.755 2.42-2.449 6.388-3.448 9.852-1.979l3.72-1.737c-.67-.49-1.53-1.017-2.515-1.387-4.455-1.854-9.789-.931-13.41 2.728-3.483 3.523-4.579 8.94-2.697 13.561 1.405 3.454-.899 5.898-3.22 8.364C1.49 30.2.666 31.074 0 32l10.478-9.466'
    ];

    const COMMUNITIES_ICON_PATH =
        'M7.501 19.917L7.471 21H.472l.029-1.027c.184-6.618 3.736-8.977 7-8.977.963 0 1.95.212 2.87.672-.444.478-.851 1.03-1.212 1.656-.507-.204-1.054-.329-1.658-.329-2.767 0-4.57 2.223-4.938 6.004H7.56c-.023.302-.05.599-.059.917zm15.998.056L23.528 21H9.472l.029-1.027c.184-6.618 3.736-8.977 7-8.977s6.816 2.358 7 8.977zM21.437 19c-.367-3.781-2.17-6.004-4.938-6.004s-4.57 2.223-4.938 6.004h9.875zm-4.938-9c-.799 0-1.527-.279-2.116-.73-.836-.64-1.384-1.638-1.384-2.77 0-1.93 1.567-3.5 3.5-3.5s3.5 1.57 3.5 3.5c0 1.132-.548 2.13-1.384 2.77-.589.451-1.317.73-2.116.73zm-1.5-3.5c0 .827.673 1.5 1.5 1.5s1.5-.673 1.5-1.5-.673-1.5-1.5-1.5-1.5.673-1.5 1.5zM7.5 3C9.433 3 11 4.57 11 6.5S9.433 10 7.5 10 4 8.43 4 6.5 5.567 3 7.5 3zm0 2C6.673 5 6 5.673 6 6.5S6.673 8 7.5 8 9 7.327 9 6.5 8.327 5 7.5 5z';

    function buildPageCss(settings) {
        const hide = new Set();
        const rules = [];
        const hideAll = (...selectors) => selectors.forEach((s) => hide.add(s));

        if (settings.hideSelectors) {
            hideAll(
                'section:has(a[href^="/i/premium_sign_up"])',
                'a[href^="/i/premium_sign_up"]',
                '[data-testid="super-upsell-UpsellCardRenderProperties"]',
                '[data-testid="verified_profile_upsell"]'
            );
        } else if (settings.hidePremiumSignUp) {
            hideAll('a[href="/i/premium_sign_up"]');
        }

        if (settings.hideGrok) {
            hideAll(
                '[data-slot="xds-dock-window"]:has(svg[data-icon="icon-logo-grok"])',
                'button:has(svg[data-icon="icon-logo-grok"])',
                'a:has(svg[data-icon="icon-logo-grok"])',
                '[role="button"]:has(svg[data-icon="icon-logo-grok"])',
                'div[data-testid="cellInnerDiv"]:has(a[href="/i/grok"])',
                'div[data-testid="cellInnerDiv"]:has(a[href^="/i/grok?"])',
                'div[data-testid="cellInnerDiv"]:has(button[data-testid="grokImgGen"])',
                'a[href="/i/grok"]',
                'a[href^="/i/grok?"]',
                'button[data-testid="grokImgGen"]'
            );
            for (const d of GROK_ICON_PATHS) {
                hideAll(
                    `button:has(svg[aria-hidden="true"].r-4qtqp9 path[d="${d}"])`,
                    `a:has(svg[aria-hidden="true"].r-4qtqp9 path[d="${d}"])`,
                    `[role="button"]:has(svg[aria-hidden="true"].r-4qtqp9 path[d="${d}"])`
                );
            }
        }

        if (settings.hideCommunities) {
            hideAll(
                `a:has(svg[aria-hidden="true"].r-4qtqp9 path[d="${COMMUNITIES_ICON_PATH}"])`,
                `[role="link"]:has(svg[aria-hidden="true"].r-4qtqp9 path[d="${COMMUNITIES_ICON_PATH}"])`,
                'a[href^="/i/communities"]',
                'header nav a[href^="/i/communities"]',
                '[data-app-frame-nav] nav a[href^="/i/communities"]'
            );
        }

        if (settings.hideVerifiedOrgs) hideAll('a[href="/i/verified-orgs-signup"]');
        if (settings.hideother) {
            hideAll(
                'a[href="/jobs"]',
                'a[href="/i/premium-business"]',
                'a[href="https://ads.twitter.com/?ref=gl-tw-tw-twitter-ads-rweb"]',
                'a[href="https://ads.x.com/?ref=gl-tw-tw-twitter-ads-rweb"]',
                ...FRAGILE.otherMenu
            );
        }
        if (settings.hideExplore) hideAll('a[href="/explore"]');
        if (settings.hideNotifications) hideAll('a[href="/notifications"]');
        if (settings.hideMessages) hideAll('a[href="/i/chat"]', 'a[href="/messages"]');
        if (settings.hideCreatorsStudio) hideAll('a[href="/i/jf/creators/studio"]');
        if (settings.hideCalls) hideAll('a[href="/i/calls"]', 'header nav a[href="/i/calls"]', '[data-app-frame-nav] nav a[href="/i/calls"]', 'a#base-ui-_R_7ld5e9kp2ql56_');
        if (settings.hideHistory) hideAll('a[href="/i/history"]', 'header nav a[href="/i/history"]', '[data-app-frame-nav] nav a[href="/i/history"]', 'a#base-ui-_R_7nd5e9kp2ql56_');
        if (settings.hideArticles) hideAll('a[href="/compose/articles"]', 'header nav a[href="/compose/articles"]', '[data-app-frame-nav] nav a[href="/compose/articles"]', 'a#base-ui-_R_7pd5e9kp2ql56_');
        if (settings.hideChatButton) {
            hideAll(
                '[data-slot="xds-dock-window"]:has(button[data-slot="xds-dock-launcher"] svg[data-icon="icon-chat"])',
                ...FRAGILE.chatButton
            );
        }
        if (settings.hideMutedNotices) {
            hideAll(`div[data-testid="cellInnerDiv"]:has(${FRAGILE.mutedNotice})`);
        }
        if (settings.hideRightColumn) {
            hideAll(
                'div:has(> main):has(> aside) > aside',
                'div[data-testid="sidebarColumn"]',
                ...FRAGILE.rightColumn
            );
            if (!settings.useLargerCSS) {
                rules.push(
                    'div:has(> main):has(> aside) { grid-template-columns: minmax(0, 1fr) !important; }'
                );
            }
        }

        if (hide.size) {
            rules.push(`${[...hide].join(',\n')} { display: none !important; }`);
        }

        if (settings.useLargerCSS) {
            const w = settings.cssWidth;
            rules.push(`
            html:not(.x-clean-chat-page) div:has(> main):has(> aside) {
                --x-main-column-width: min(${w}px, 100vw) !important;
                display: grid !important;
                grid-template-columns: minmax(0, ${w}px) fit-content(clamp(16rem, 24vw, 24rem)) !important;
                justify-content: center !important;
                align-items: stretch !important;
                align-self: stretch !important;
                width: fit-content !important;
                max-width: 100vw !important;
                margin-inline: auto !important;
                grid-column: 2 !important;
                grid-row: 1 !important;
                justify-self: center !important;
            }
            html:not(.x-clean-chat-page) div:has(> main):has(> aside) > aside {
                align-self: stretch !important;
            }
            html:not(.x-clean-chat-page) main {
                --x-timeline-max-width: min(${w}px, 100vw) !important;
                width: min(${w}px, 100%) !important;
                max-width: min(${w}px, 100%) !important;
                flex-basis: min(${w}px, 100%) !important;
                margin-inline: auto !important;
                justify-self: center !important;
            }
            html:not(.x-clean-chat-page) main > div {
                width: 100% !important;
                max-width: min(${w}px, 100%) !important;
            }
            html:not(.x-clean-chat-page) main article {
                max-width: 100% !important;
            }
            html:not(.x-clean-chat-page) :has(> div > main):has(> div > aside) {
                display: grid !important;
                grid-template-columns: minmax(min-content, 1fr) minmax(0, auto) minmax(0, 1fr) !important;
                align-items: stretch !important;
                width: 100% !important;
                max-width: 100% !important;
                margin-inline: auto !important;
            }
            html:not(.x-clean-chat-page) :has(> div > main):has(> div > aside) > [data-app-frame-nav] {
                grid-column: 1 !important;
                grid-row: 1 !important;
                justify-self: end !important;
                align-self: stretch !important;
                min-width: 0 !important;
            }
            html:not(.x-clean-chat-page) :has(> div > main):has(> div > aside) > div:has(> main):has(> aside) {
                grid-column: 2 !important;
                grid-row: 1 !important;
                justify-self: center !important;
                min-width: 0 !important;
            }`);
        }
        if (settings.useCustomPadding) {
            rules.push(
                `main + aside, div[data-testid="sidebarColumn"] { padding-inline-start: ${settings.paddingWidth}px !important; }`
            );
        }

        return rules.join('\n');
    }

    global.XClean = {
        DEFAULTS,
        SECTIONS,
        MIGRATION_KEY,
        MIGRATION_KEY2,
        MIGRATION_KEY3,
        clamp,
        migrate,
        normalize,
        buildPageCss
    };
})(typeof globalThis !== 'undefined' ? globalThis : this);
