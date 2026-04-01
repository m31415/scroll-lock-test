# Body Scroll Lock Test - iOS Safari

A Vue 3 test application for experimenting with different body scroll lock approaches, specifically targeting iOS Safari issues.

## 🎯 Purpose

When building chat interfaces or modals with scrollable content, preventing the background from scrolling on iOS Safari is notoriously difficult. This project provides a testing ground for 5 different approaches.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Access from iPhone (make sure devices are on same network)
# The server runs on http://YOUR_LOCAL_IP:5173
```

## 📱 Testing on iOS Safari

1. Start the dev server on your computer
2. Find your local IP address (e.g., 192.168.1.100)
3. On your iPhone, open Safari and navigate to: `http://YOUR_LOCAL_IP:5173`
4. Follow the test instructions on the page

## 🔬 Available Methods

### Method 1: Overflow Hidden
- **Approach**: `overflow: hidden` on body
- **Pros**: Simple, works on desktop
- **Cons**: Often fails on iOS Safari

### Method 2: Position Fixed
- **Approach**: `position: fixed` with top offset
- **Pros**: Better iOS support
- **Cons**: Can cause scroll position jump, requires scroll restoration

### Method 3: Combo (Fixed + Overscroll)
- **Approach**: Fixed position + `overscroll-behavior: none`
- **Pros**: Most reliable for iOS Safari
- **Cons**: Requires careful scroll position management

### Method 4: Prevent Touch Events
- **Approach**: Prevents all `touchmove` events
- **Pros**: Forceful prevention
- **Cons**: Can affect other interactions

### Method 5: Selective Touch Prevention
- **Approach**: Prevents `touchmove` only on body, allows on chat
- **Pros**: More refined control
- **Cons**: Complex implementation

## 🧪 How to Test

1. **Normal scroll**: Verify background scrolls normally
2. **Open chat**: Click the chat button (bottom-right)
3. **Focus textarea**: Tap inside the textarea
4. **Test lock**: Try to scroll the background (should be locked!)
5. **Test chat scroll**: Scroll within the chat window (should work)
6. **Blur**: Tap outside textarea (lock should release)

## 🛠️ Key Features

- ✅ Toggle between 5 different scroll lock methods
- ✅ Visual lock status indicator
- ✅ Scrollable chat window with textarea
- ✅ Long background content for testing
- ✅ Mobile-optimized layout
- ✅ Host mode enabled (test from any device on network)

## 📝 Notes

- iOS Safari is the primary target due to its unique scrolling behavior
- Test with both Chrome iOS and Safari iOS (different engines!)
- Pay attention to the virtual keyboard appearing/disappearing
- Test in both portrait and landscape orientations
- Test with different iOS versions if possible

## 🐛 Known iOS Safari Issues

1. **Rubber-band effect**: iOS Safari has overscroll bounce that's hard to disable
2. **Fixed positioning**: Behaves differently than other browsers
3. **Touch events**: Need `{ passive: false }` to preventDefault
4. **Virtual keyboard**: Can affect viewport and fixed positioning
5. **Address bar**: Appearing/disappearing affects viewport height

## 📚 Resources

- [MDN: overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior)
- [body-scroll-lock library](https://github.com/willmcpo/body-scroll-lock)
- [iOS Safari quirks](https://benfrain.com/the-ios-safari-menu-bar-is-hostile-to-web-apps-discuss/)

## 🤝 Contributing

Try different approaches and share what works! iOS Safari behavior can vary between versions.
