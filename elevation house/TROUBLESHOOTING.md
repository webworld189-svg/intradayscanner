# Troubleshooting Guide / समस्या निवारण गाइड

## ❌ Error: "This site can't be reached" / "ERR_CONNECTION_REFUSED"

### Problem 1: Wrong URL
**Don't use:** `www.localhost:3000`  
**Use:** `localhost:3000` (without www)

### Problem 2: Server Not Running

#### Step 1: Check if server is running
Open terminal/command prompt and check if you see:
```
✓ Ready in X seconds
○ Local: http://localhost:3000
```

#### Step 2: Start the server
If server is not running, open terminal in project folder and run:
```bash
npm run dev
```

Wait for the message:
```
✓ Ready in X seconds
○ Local: http://localhost:3000
```

#### Step 3: Open correct URL
In browser, go to:
```
http://localhost:3000
```
**NOT** `www.localhost:3000`

## ✅ Quick Fix Steps

1. **Stop current server** (if running):
   - Press `Ctrl + C` in terminal

2. **Install dependencies** (if not done):
   ```bash
   npm install
   ```

3. **Start server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   ```
   http://localhost:3000
   ```

## 🔍 Common Issues

### Issue 1: Port 3000 Already in Use
**Error:** Port 3000 is already in use

**Solution:**
- Next.js will automatically use port 3001, 3002, etc.
- Check terminal for actual port number
- Or kill process using port 3000:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:3000 | xargs kill
  ```

### Issue 2: Dependencies Not Installed
**Error:** Module not found errors

**Solution:**
```bash
npm install
```

### Issue 3: Environment Variables Missing
**Error:** Firebase errors or undefined variables

**Solution:**
1. Create `.env.local` file in root directory
2. Add Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your-key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
   ```
3. Restart server after adding `.env.local`

### Issue 4: Node.js Version
**Error:** Compatibility issues

**Solution:**
- Use Node.js 18 or higher
- Check version: `node --version`
- Update if needed

## 📝 Step-by-Step Setup

1. **Open terminal in project folder**
   ```bash
   cd "c:\xampp\htdocs\elevation house"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env.local` file** (if not exists)
   - Create file in root directory
   - Add Firebase config

4. **Start server**
   ```bash
   npm run dev
   ```

5. **Wait for ready message**
   ```
   ✓ Ready in X seconds
   ○ Local: http://localhost:3000
   ```

6. **Open browser**
   - Go to: `http://localhost:3000`
   - **NOT** `www.localhost:3000`

## 🎯 Correct URLs

✅ **Correct:**
- http://localhost:3000
- http://127.0.0.1:3000

❌ **Wrong:**
- www.localhost:3000
- http://www.localhost:3000
- localhost:3000 (without http://)

## 💡 Tips

- Always use `http://` prefix
- Don't use `www.` before localhost
- Check terminal for actual port if 3000 is busy
- Restart server after changing `.env.local`
- Clear browser cache if issues persist

---

**Still having issues?** Check terminal for error messages and share them.

