(function () {
    const storageKey = 'fitapp-theme';
    const availableThemes = ['studio', 'dark', 'colorful'];
    const body = document.body;
    const selector = document.getElementById('theme-select');

    const savedTheme = localStorage.getItem(storageKey);
    const initialTheme = availableThemes.includes(savedTheme) ? savedTheme : 'studio';
    body.dataset.theme = initialTheme;
    if (selector) selector.value = initialTheme;

    selector?.addEventListener('change', function () {
        const theme = availableThemes.includes(this.value) ? this.value : 'studio';
        body.dataset.theme = theme;
        localStorage.setItem(storageKey, theme);
    });
}());
