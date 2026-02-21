/**
 * PROJECT: LinkedIn Content Formatter V2.0
 * FILE: background.js
 * INTENT: Listens for browser commands and extension icon clicks to initialize 
 * the side panel and set global behavior.
 */

// 1. KEYBOARD COMMAND LISTENER
// This waits for "Ctrl+Shift+L" (or Cmd+Shift+L) as defined in manifest.json
chrome.commands.onCommand.addListener((command) => {
  if (command === "open_side_panel") {
    // Get the current active window to ensure the panel opens in the right place
    chrome.windows.getCurrent({ populate: true }, (window) => {
      chrome.sidePanel.open({ windowId: window.id });
    });
  }
});

// 2. ICON CLICK BEHAVIOR
// Ensures that clicking the extension icon in the toolbar also opens the side panel
chrome.sidePanel.setPanelBehavior({ 
  openPanelOnActionClick: true 
}).catch((error) => console.error("Error setting panel behavior:", error));

// 3. SERVICE WORKER LIFECYCLE
// Log installation for debugging purposes during V2.0 migration
chrome.runtime.onInstalled.addListener(() => {
  console.log("LinkedIn Content Formatter V2.0 - Service Worker Active");
});