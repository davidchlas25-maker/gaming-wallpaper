// background.js - Gaming Wallpaper Extension Service Worker
chrome.runtime.onInstalled.addListener(() => {
  console.log('Gaming Wallpaper Extension installed.');
  // Initialize storage with some default settings if needed
  chrome.storage.local.set({
    favorites: [],
    settings: {
      quality: 'high',
      autoChange: false,
      theme: 'dark'
    }
  });
});
