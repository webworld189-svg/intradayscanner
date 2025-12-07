# 🚀 Server Start करने के लिए - Complete Guide

## 1️⃣ Check Node.js Installation

**Command Prompt / Terminal खोलें**

Type करें:
```bash
node -v
npm -v
```

**अगर version नहीं दिखता → Node.js install करें:**
- Download: https://nodejs.org/en/download/
- **Recommended:** LTS version (18.x or higher)

---

## 2️⃣ Navigate to Project Folder

**Terminal में project folder में जाएँ:**

```bash
cd "c:\xampp\htdocs\elevation house"
```

या PowerShell में:
```powershell
cd "c:\xampp\htdocs\elevation house"
```

---

## 3️⃣ Install Dependencies

**Run:**
```bash
npm install
```

यह command `package.json` में listed packages install करता है।

**अगर फँस जाए तो:**
- Windows CMD → Run as Administrator
- या Firewall / Antivirus temporarily disable करें
- या clear cache: `npm cache clean --force`
- फिर delete `node_modules` folder और `package-lock.json`
- फिर again: `npm install`

**Wait करें** जब तक "added X packages" message न दिखे (2-5 minutes लग सकते हैं)

---

## 4️⃣ Start Development Server

**Next.js के लिए (NOT `npm start`):**

```bash
npm run dev
```

**Default Next.js port → localhost:3000**

Terminal में यह message दिखेगा:
```
✓ Ready in X seconds
○ Local: http://localhost:3000
```

---

## 5️⃣ Open in Browser

**Server start होने के बाद:**

Browser में manually open करें:
```
http://localhost:3000
```

**Important:** 
- ✅ Use: `http://localhost:3000`
- ❌ Don't use: `www.localhost:3000`

---

## 6️⃣ Check Scripts in package.json

**यह Next.js project है**, इसलिए `package.json` में scripts होनी चाहिए:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

**Note:** 
- `npm run dev` → Development server (use this)
- `npm start` → Production server (after build)
- `npm run build` → Build for production

---

## 7️⃣ Common Problems & Fixes

| Problem | Fix |
|---------|-----|
| **ERR_CONNECTION_REFUSED** | Server is not running → run `npm run dev` |
| **npm install stuck / errors** | Clear cache: `npm cache clean --force`, delete `node_modules` folder and `package-lock.json`, then `npm install` again |
| **Port 3000 already in use** | Next.js automatically uses 3001, 3002, etc. Check terminal for actual port |
| **Firewall / Antivirus blocking** | Temporarily disable and try again |
| **Module not found errors** | Run `npm install` again |
| **Next.js not found** | Make sure you're using `npm run dev` not `npm start` |

---

## 8️⃣ Complete Step-by-Step

1. **Open Terminal/PowerShell**
2. **Navigate:**
   ```bash
   cd "c:\xampp\htdocs\elevation house"
   ```
3. **Install (if not done):**
   ```bash
   npm install
   ```
4. **Start server:**
   ```bash
   npm run dev
   ```
5. **Wait for:**
   ```
   ✓ Ready in X seconds
   ○ Local: http://localhost:3000
   ```
6. **Open browser:**
   ```
   http://localhost:3000
   ```

---

## ⚠️ Important Notes:

- **Server running रहना चाहिए** - Terminal window बंद न करें
- **Next.js uses `npm run dev`** - NOT `npm start` (that's for production)
- **Port check करें** - Terminal में actual port number दिखेगा
- **www नहीं** - Use `localhost:3000` not `www.localhost:3000`

---

## 🎯 Quick Commands Summary

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server (after build)
npm start
```

---

**Server start करने के बाद browser में `http://localhost:3000` खोलें!** 🚀

