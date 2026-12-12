(function (global) {
    'use strict';

    const { DEFAULTS, SECTIONS, MIGRATION_KEY, MIGRATION_KEY2, MIGRATION_KEY3, migrate, normalize } = global.XClean;
    const t = (key) => chrome.i18n.getMessage(key) || key;

    function toggleRow(key) {
        const label = document.createElement('label');
        label.className = 'toggle-switch';
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.id = key;
        const slider = document.createElement('span');
        slider.className = 'toggle-slider';
        slider.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        text.className = 'toggle-label';
        text.textContent = t(key);
        label.append(input, slider, text);
        return label;
    }

    function numberRow(key, min, max) {
        const row = document.createElement('div');
        row.className = 'width-row';
        const label = document.createElement('span');
        label.className = 'width-label';
        label.textContent = t(key);
        const wrapper = document.createElement('div');
        wrapper.className = 'width-wrapper';
        const input = document.createElement('input');
        input.type = 'number';
        input.id = key;
        input.className = 'width-input';
        input.min = String(min);
        input.max = String(max);
        input.setAttribute('aria-label', t(key));
        const unit = document.createElement('span');
        unit.className = 'width-unit';
        unit.textContent = 'px';
        wrapper.append(input, unit);
        row.append(label, wrapper);
        return row;
    }

    function mount(root) {
        root.innerHTML = '';
        for (const keys of SECTIONS) {
            const section = document.createElement('div');
            section.className = 'section';
            for (const key of keys) section.appendChild(toggleRow(key));
            root.appendChild(section);
        }
        const layout = document.createElement('div');
        layout.className = 'section layout';
        const largerItem = document.createElement('div');
        largerItem.className = 'layout-item';
        largerItem.append(toggleRow('useLargerCSS'), numberRow('cssWidth', 400, 1200));
        const paddingItem = document.createElement('div');
        paddingItem.className = 'layout-item';
        paddingItem.append(toggleRow('useCustomPadding'), numberRow('paddingWidth', 0, 100));
        layout.append(largerItem, paddingItem);
        root.appendChild(layout);
    }

    function byId(id) {
        return document.getElementById(id);
    }

    function fill(settings) {
        for (const key of Object.keys(DEFAULTS)) {
            const el = byId(key);
            if (!el) continue;
            if (typeof DEFAULTS[key] === 'boolean') el.checked = Boolean(settings[key]);
            else if (document.activeElement !== el) el.value = settings[key];
        }
    }

    function collect() {
        const raw = {};
        for (const key of Object.keys(DEFAULTS)) {
            const el = byId(key);
            if (!el) continue;
            if (typeof DEFAULTS[key] === 'boolean') raw[key] = el.checked;
            else raw[key] = el.value === '' ? DEFAULTS[key] : el.value;
        }
        return normalize(raw);
    }

    let statusTimer = null;
    function showSaved() {
        const status = byId('savedStatus');
        if (!status) return;
        status.textContent = t('autoSaved');
        status.classList.add('visible');
        clearTimeout(statusTimer);
        statusTimer = setTimeout(() => status.classList.remove('visible'), 1500);
    }

    function save() {
        const settings = collect();
        fill(settings);
        chrome.storage.sync.set({ ...settings, [MIGRATION_KEY]: true, [MIGRATION_KEY2]: true, [MIGRATION_KEY3]: true }, showSaved);
    }

    let debounceTimer = null;
    function saveDebounced() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(save, 300);
    }

    function bind() {
        const larger = byId('useLargerCSS');
        const right = byId('hideRightColumn');
        const syncLinked = (source) => {
            larger.checked = source.checked;
            right.checked = source.checked;
        };
        for (const key of Object.keys(DEFAULTS)) {
            const el = byId(key);
            if (!el) continue;
            if (typeof DEFAULTS[key] === 'boolean') {
                el.addEventListener('change', () => {
                    if (key === 'useLargerCSS') syncLinked(larger);
                    if (key === 'hideRightColumn') syncLinked(right);
                    save();
                });
            } else {
                el.addEventListener('input', () => {
                    if (key === 'cssWidth' && el.value !== '') {
                        larger.checked = true;
                        right.checked = true;
                    }
                    saveDebounced();
                });
                el.addEventListener('change', save);
            }
        }
    }

    function load() {
        chrome.storage.sync.get(null, (items) => {
            const raw = items || {};
            const updates = migrate(raw);
            if ('hideBookmarks' in raw) chrome.storage.sync.remove('hideBookmarks');
            if ('replaceCopiedLink' in raw) chrome.storage.sync.remove('replaceCopiedLink');
            if (Object.keys(updates).length) chrome.storage.sync.set(updates);
            fill(normalize({ ...raw, ...updates }));
        });
    }

    function resetDefaults() {
        const settings = normalize(DEFAULTS);
        fill(settings);
        chrome.storage.sync.set({ ...settings, [MIGRATION_KEY]: true, [MIGRATION_KEY2]: true, [MIGRATION_KEY3]: true }, showSaved);
    }

    function applyStaticI18n() {
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        const versionTag = byId('versionTag');
        if (versionTag) versionTag.textContent = `v${chrome.runtime.getManifest().version}`;
    }

    global.XCleanUI = { mount, bind, load, resetDefaults, applyStaticI18n };
})(typeof globalThis !== 'undefined' ? globalThis : this);
