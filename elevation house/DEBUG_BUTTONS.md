# 🔧 Button Debugging Guide

## Browser Console Check करें:

1. **Browser में F12 दबाएं** (Developer Tools खोलने के लिए)
2. **Console tab** पर जाएं
3. **Errors check करें** - कोई red errors दिख रहे हैं?

## Common Issues:

### Issue 1: Firebase Errors
अगर Firebase related errors दिख रहे हैं:
- `.env.local` file create करें
- Firebase config add करें (optional - app demo mode में भी चलेगा)

### Issue 2: JavaScript Not Loading
- Browser refresh करें (Ctrl + F5)
- Hard refresh: Ctrl + Shift + R

### Issue 3: Buttons Not Clickable
- Console में errors check करें
- Network tab में failed requests check करें

## Quick Test:

Browser console में ये type करें:
```javascript
console.log('JavaScript is working!');
document.querySelectorAll('button').length
```

अगर number दिखता है = buttons exist
अगर error दिखता है = JavaScript issue है

---

**Console में कौन सी errors दिख रही हैं? Share करें!**

