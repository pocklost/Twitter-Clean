document.addEventListener('DOMContentLoaded', () => {
    XCleanUI.applyStaticI18n();
    XCleanUI.mount(document.getElementById('mount'));
    XCleanUI.bind();
    XCleanUI.load();
    document.getElementById('resetDefaults').addEventListener('click', () => {
        XCleanUI.resetDefaults();
    });
});
