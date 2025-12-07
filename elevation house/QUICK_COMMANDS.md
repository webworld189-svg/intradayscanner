# Quick Commands - Copy & Paste

## Step 1: Navigate to Project Folder
```powershell
cd "c:\xampp\htdocs\elevation house"
```

## Step 2: Delete Old Files
```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue
```

## Step 3: Clear Cache
```powershell
npm cache clean --force
```

## Step 4: Fresh Install
```powershell
npm install
```

## Step 5: Start Server
```powershell
npm run dev
```

---

**Copy these commands one by one and run in PowerShell!**

