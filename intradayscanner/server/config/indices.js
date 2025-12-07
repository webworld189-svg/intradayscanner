// Index Security ID Configuration
// These can be overridden via .env file

module.exports = {
  NIFTY_SECURITY_ID: process.env.DHAN_NIFTY_SECURITY_ID || "13",
  BANKNIFTY_SECURITY_ID: process.env.DHAN_BANKNIFTY_SECURITY_ID || "26009",
  FINNIFTY_SECURITY_ID: process.env.DHAN_FINNIFTY_SECURITY_ID || "26000"
};

