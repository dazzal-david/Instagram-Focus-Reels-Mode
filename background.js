// background.js

// Track the state: Is the tab currently undocked?
let undockedWindowId = null;
let originalWindowId = null;

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.url.includes("instagram.com")) {
    console.warn("Not an Instagram tab.");
    return;
  }

  // CASE 1: The tab is already undocked -> Bring it back (Optional, but nice UX)
  if (tab.windowId === undockedWindowId) {
    if (originalWindowId) {
      // Move tab back to original window
      await chrome.tabs.move(tab.id, { windowId: originalWindowId, index: -1 });
      // Update focus
      chrome.windows.update(originalWindowId, { focused: true });
      undockedWindowId = null;
    }
    return;
  }

  // CASE 2: Undock the tab into a new "App" window
  
  // Save the current window ID so we can return later if we want
  originalWindowId = tab.windowId;

  // Create a new popup window using the CURRENT tab
  // 'tabId' in chrome.windows.create moves the existing tab instead of creating a new one.
  const win = await chrome.windows.create({
    tabId: tab.id,
    type: "popup", // "popup" removes the address bar and tabs strip
    width: 450,    // Mobile width
    height: 800,   // Mobile height
    focused: true
  });

  undockedWindowId = win.id;
});