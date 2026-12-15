const choices = document.querySelectorAll('#themes button');
function markSelection() {
    choices.forEach(button => button.setAttribute('aria-pressed',
        button.dataset.choice === document.documentElement.dataset.theme));
}
markSelection();
choices.forEach(button => button.addEventListener('click', () => {
    const theme = button.dataset.choice;
    document.documentElement.dataset.theme = theme;
    markSelection();
    try { localStorage.setItem('fitApp.theme', theme); } catch {}
    window.dispatchEvent(new Event('themechange'));
}));

const toggle = document.querySelector('#nav-toggle');
if (toggle) {
    toggle.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
    });
    // Only collapse the links once the control is functional.
    toggle.setAttribute('aria-expanded', 'false');
}

const section = location.pathname.split('/')[1];
document.querySelectorAll('#links a').forEach(link => {
    if (link.pathname === location.pathname) {
        link.setAttribute('aria-current', 'page');
    } else if (toggle && section && link.pathname.split('/')[1] === section) {
        // Each signed-in section has its own URL prefix, including all of /fitness/.
        link.setAttribute('aria-current', 'location');
    }
});
