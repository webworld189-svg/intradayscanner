const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setupCredentials() {
  console.log('\n========================================');
  console.log('  Dhan API Credentials Setup');
  console.log('========================================\n');
  
  console.log('Enter your Dhan API credentials:');
  console.log('(Get these from: https://dhan.co/api-docs)\n');
  
  const apiKey = await question('API Key: ');
  const secretKey = await question('Secret Key: ');
  const clientId = await question('Client ID: ');
  const accessToken = await question('Access Token (or press Enter to get it automatically): ');
  
  let finalAccessToken = accessToken;
  
  // If no access token provided, try to get it
  if (!accessToken.trim()) {
    console.log('\nAttempting to get access token from Dhan API...');
    try {
      const axios = require('axios');
      const response = await axios.post('https://api.dhan.co/oauth2/token', {
        api_key: apiKey,
        secret_key: secretKey
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.data && response.data.access_token) {
        finalAccessToken = response.data.access_token;
        console.log('✓ Access token obtained successfully!\n');
      } else {
        console.log('⚠ Could not get access token automatically. Please get it manually.');
        finalAccessToken = await question('Access Token: ');
      }
    } catch (error) {
      console.log('⚠ Error getting access token:', error.response?.data?.message || error.message);
      console.log('Please get access token manually from Dhan API.');
      finalAccessToken = await question('Access Token: ');
    }
  }
  
  // Create .env file content
  const envContent = `# Dhan API Credentials
# Generated on ${new Date().toISOString()}

DHAN_API_KEY=${apiKey}
DHAN_SECRET_KEY=${secretKey}
DHAN_CLIENT_ID=${clientId}
DHAN_ACCESS_TOKEN=${finalAccessToken}

# Server Port
PORT=3000
`;
  
  // Write .env file
  const envPath = path.join(__dirname, '.env');
  fs.writeFileSync(envPath, envContent);
  
  console.log('\n========================================');
  console.log('✓ Credentials saved to .env file!');
  console.log('========================================\n');
  console.log('Next steps:');
  console.log('1. Restart the server: npm start');
  console.log('2. Check connection: curl http://localhost:3000/api/health');
  console.log('3. Open browser: http://localhost:3000\n');
  
  rl.close();
}

setupCredentials().catch(console.error);

