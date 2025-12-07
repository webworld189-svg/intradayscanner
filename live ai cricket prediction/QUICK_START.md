# ⚡ Quick Start Guide

## 🚀 3-Step Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Environment
Create `.env.local` file in root directory:
```env
OPENAI_API_KEY=sk-your-openai-api-key-here
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Step 3: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
live ai cricket prediction/
├── app/
│   ├── api/              # Backend API routes
│   ├── matches/          # Matches listing page
│   ├── match/[matchId]/  # Individual match page
│   └── page.tsx          # Home page
├── components/           # All React components
├── lib/                  # Utilities (OpenAI, matches)
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

## ✅ What's Included

✅ Next.js 14 with App Router  
✅ TailwindCSS for styling  
✅ OpenAI GPT-4o-mini integration  
✅ Fully responsive (mobile + desktop)  
✅ Auto-refresh every 30 seconds  
✅ SEO optimized  
✅ Vercel deployment ready  

---

## 🔧 Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 🐛 Troubleshooting

**Issue: OpenAI API not working**
- Check `.env.local` file exists
- Verify `OPENAI_API_KEY` is correct
- Ensure API key has credits

**Issue: Build errors**
- Run `npm install` again
- Delete `.next` folder and rebuild
- Check Node.js version (18+ required)

**Issue: Styles not loading**
- Run `npm install` to ensure TailwindCSS is installed
- Check `tailwind.config.js` paths are correct

---

## 📝 Next Steps

1. Add your OpenAI API key
2. Test locally with `npm run dev`
3. Deploy to Vercel (see DEPLOYMENT.md)
4. Replace mock data with real cricket API (optional)

---

**Ready to go! 🎉**

