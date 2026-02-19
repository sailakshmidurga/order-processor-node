require('dotenv').config();

const sequelize = require('./config/db');
const startConsumer = require('./consumers/orderConsumer');

async function connectWithRetry() {
  let retries = 10;

  while (retries) {
    try {
      await sequelize.authenticate();
      console.log("Connected to MySQL");
      break;
    } catch (err) {
      console.log("MySQL not ready, retrying...");
      retries -= 1;
      await new Promise(res => setTimeout(res, 5000));
    }
  }
}

async function start() {
  await connectWithRetry();
  await sequelize.sync();

  await startConsumer();   //  THIS LINE IS MISSING IN YOUR CODE

  console.log("Server running on port 3000");
}

start();
