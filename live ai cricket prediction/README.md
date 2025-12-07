# 🏏 Cricket AI Prediction Website

A fully responsive, AI-powered cricket prediction website built with Next.js 14, TailwindCSS, and OpenAI GPT-4o-mini. Features real-time match predictions, win probability analysis, AI-generated commentary, and interactive fan polls.

## ✨ Features

- **AI-Powered Predictions**: Next ball, next over, and player performance predictions
- **Win Probability**: Real-time win probability calculations with visual charts
- **Live Commentary**: AI-generated match commentary (non-copyrighted)
- **Pre-Match Analysis**: Pitch conditions, weather, and team strength analysis
- **Fan Polls**: Interactive voting on match-related questions
- **AI Memes**: Auto-generated cricket memes
- **Fully Responsive**: Mobile-first design (max 450px mobile, multi-column desktop)
- **Auto-Refresh**: Predictions update every 30 seconds
- **Worldwide Matches**: Support for international cricket matches

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS
- **Backend**: Next.js API Routes (Serverless)
- **AI**: OpenAI GPT-4o-mini
- **Charts**: Recharts
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API Key

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "live ai cricket prediction"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages

- **/** - Home page with overview
- **/matches** - List of all upcoming and live matches
- **/match/[matchId]** - Detailed match page with all predictions

## 🎨 Responsive Design

### Mobile (max-width: 450px)
- Single-column layout
- Stacked cards
- Collapsible sections
- Swipeable meme carousel
- Horizontal win probability bars

### Desktop (min-width: 768px)
- 3-column grid layout
- Left: Predictions
- Middle: Commentary & Probability
- Right: Polls & Memes
- Donut charts for win probability
- Sticky header
- Large carousel

## 🔌 API Endpoints

### GET `/api/matches`
Returns list of all matches

**Response:**
```json
{
  "matches": [
    {
      "id": "1",
      "teams": ["India", "Australia"],
      "date": "2025-12-10 14:00 IST",
      "venue": "Wankhede Stadium",
      "status": "live",
      "format": "T20"
    }
  ]
}
```

### GET `/api/full-match/:matchId`
Returns complete match data with AI predictions

**Response:**
```json
{
  "teams": ["India", "Australia"],
  "date": "2025-12-10 14:00 IST",
  "venue": "Wankhede Stadium",
  "winProbability": { "India": 62, "Australia": 38 },
  "preMatch": { "pitch": "Flat", "weather": "Sunny", "strength": "India strong" },
  "nextBall": [{ "ballType": "Yorker", "runProbability": 78, "wicketProbability": 15 }],
  "nextOver": [{ "over": 15, "expectedRuns": "6-12" }],
  "players": { "batsmen": ["Rohit", "Kohli"], "bowlers": ["Bumrah", "Starc"] },
  "commentary": ["Rohit looks set...", "Momentum shifts..."],
  "polls": [{ "question": "Will Rohit score 50+?", "options": ["Yes", "No"] }],
  "memes": ["meme1", "meme2", "meme3"]
}
```

## 🚀 Deployment to Vercel

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Add environment variable:
   - `OPENAI_API_KEY`: Your OpenAI API key
6. Click "Deploy"

### Step 3: Configure Environment Variables in Vercel

1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add `OPENAI_API_KEY` with your API key
4. Redeploy if needed

## 🔄 Auto-Refresh

- Frontend auto-refreshes match data every 30 seconds
- Backend can be configured with cron jobs for scheduled updates
- All predictions are generated using OpenAI GPT-4o-mini

## 🎯 SEO & Google Discover

- Optimized meta tags
- Semantic HTML
- Open Graph tags
- Twitter Card support
- Mobile-responsive
- Fast loading times

## 📝 Notes

- **OpenAI API**: Uses GPT-4o-mini model (cost-effective)
- **Match Data**: Currently uses mock data. In production, integrate with cricket APIs like CricAPI, ESPN Cricinfo, etc.
- **Database**: Can be extended with MongoDB/Supabase for persistent storage
- **Cron Jobs**: Can be set up using Vercel Cron or external services

## 🔧 Customization

### Adding Real Match Data

Replace mock data in `lib/matches.ts` with API calls to cricket data providers:

```typescript
export async function getAllMatches(): Promise<Match[]> {
  const response = await fetch('https://api.cricapi.com/v1/matches?apikey=YOUR_KEY')
  const data = await response.json()
  return data.data.map(/* transform to Match format */)
}
```

### Styling

Modify `tailwind.config.js` to customize colors and theme.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js 14 and OpenAI

