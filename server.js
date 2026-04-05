const app = require('./src/app');
const connectDB = require('./src/config/db');
const dns = require('dns');

dns.setServers(["1.1.1.1" ,"8.8.8.8"]);

require('dotenv').config();

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});