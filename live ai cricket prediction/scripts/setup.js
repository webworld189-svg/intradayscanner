#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

console.log('🏏 Cricket AI Prediction - Setup Script\n')

// Check if .env.local exists
const envPath = path.join(process.cwd(), '.env.local')
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env.local file...')
  const envExample = `OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_API_URL=http://localhost:3000
`
  fs.writeFileSync(envPath, envExample)
  console.log('✅ Created .env.local file')
  console.log('⚠️  Please add your OpenAI API key to .env.local\n')
} else {
  console.log('✅ .env.local already exists\n')
}

console.log('📦 Installing dependencies...')
console.log('Run: npm install')
console.log('\n🚀 Starting development server...')
console.log('Run: npm run dev')
console.log('\n✨ Setup complete!')

