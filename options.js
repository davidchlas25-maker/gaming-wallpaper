// options.js
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get(['settings'], (result) => {
        if (result.settings) {
            document.getElementById('quality-select').value = result.settings.quality;
            document.getElementById('auto-change').checked = result.settings.autoChange;
            document.getElementById('theme-select').value = result.settings.theme;
        }
    });

    document.getElementById('save-settings').addEventListener('click', () => {
        const settings = {
            quality: document.getElementById('quality-select').value,
            autoChange: document.getElementById('auto-change').checked,
            theme: document.getElementById('theme-select').value
        };
        chrome.storage.local.set({ settings }, () => {
            alert('Settings Saved!');
        });
    });
});
