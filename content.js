// content.js - V2.1 Anti-Pause Shield

// We inject a script directly into the page's main context
const script = document.createElement('script');
script.textContent = `
  (function() {
    console.log("🛡️ InstaFocus: Anti-Pause Active");

    // 1. Force Visibility State to always be 'visible'
    Object.defineProperty(document, 'visibilityState', {
      get: function() { return 'visible'; },
      configurable: true
    });

    Object.defineProperty(document, 'hidden', {
      get: function() { return false; },
      configurable: true
    });

    // 2. Block the 'visibilitychange' event
    // Instagram listens for this to know when you switch tabs/apps.
    const originalAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
      if (type === 'visibilitychange' || type === 'webkitvisibilitychange') {
        // Don't let Instagram attach this listener
        return; 
      }
      // Allow all other events (clicks, scrolls, etc.)
      return originalAddEventListener.call(this, type, listener, options);
    };

    // 3. Block 'blur' events (window losing focus) on the window object
    window.addEventListener('blur', (e) => {
      e.stopImmediatePropagation();
    }, true);
    
  })();
`;

// Inject immediately
(document.head || document.documentElement).appendChild(script);
script.remove();