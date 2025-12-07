const axios = require('axios');
require('dotenv').config();

async function getAccessToken() {
  const apiKey = process.env.DHAN_API_KEY;
  const secretKey = process.env.DHAN_SECRET_KEY;
  
  if (!apiKey || !secretKey) {
    console.error('❌ Error: DHAN_API_KEY and DHAN_SECRET_KEY must be set in .env file');
    console.log('\nRun: node setup-credentials.js to set up credentials\n');
    process.exit(1);
  }
  
  try {
    console.log('Requesting access token from Dhan API...\n');
    
    const response = await axios.post('https://api.dhan.co/oauth2/token', {
      api_key: apiKey,
      secret_key: secretKey
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (response.data && response.data.access_token) {
      console.log('✅ Access Token obtained successfully!\n');
      console.log('Access Token:', response.data.access_token);
      console.log('\n⚠️  Note: Access tokens expire after 30 minutes.');
      console.log('The server will auto-refresh tokens every 30 minutes.\n');
      
      // Optionally update .env file
      const fs = require('fs');
      const path = require('path');
      const envPath = path.join(__dirname, '.env');
      
      if (fs.existsSync(envPath)) {
        let envContent = fs.readFileSync(envPath, 'utf8');
        // Update or add access token
        if (envContent.includes('DHAN_ACCESS_TOKEN=')) {
          envContent = envContent.replace(
            /DHAN_ACCESS_TOKEN=.*/,
            `DHAN_ACCESS_TOKEN=${response.data.access_token}`
          );
        } else {
          envContent += `\nDHAN_ACCESS_TOKEN=${response.data.access_token}\n`;
        }
        fs.writeFileSync(envPath, envContent);
        console.log('✓ .env file updated with new access token\n');
      }
      
      return response.data.access_token;
    } else {
      console.error('❌ Error: No access token in response');
      console.log('Response:', response.data);
    }
  } catch (error) {
    console.error('❌ Error getting access token:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else {
      console.error('Message:', error.message);
    }
    process.exit(1);
  }
}

getAccessToken();

