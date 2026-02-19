const amqp = require("amqplib");

let channel;

async function connectRabbitMQ() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();

  await channel.assertExchange("order.events", "topic", { durable: true });
  await channel.assertExchange("dlx.order.events", "topic", { durable: true });

  await channel.assertQueue("order.placed.queue", {
    durable: true,
    arguments: {
      "x-dead-letter-exchange": "dlx.order.events",
      "x-dead-letter-routing-key": "order.placed"
    }
  });

  await channel.assertQueue("order.dlq", { durable: true });

  await channel.bindQueue("order.placed.queue", "order.events", "order.placed");
  await channel.bindQueue("order.dlq", "dlx.order.events", "order.placed");

  console.log("RabbitMQ connected");
}

function getChannel() {
  return channel;
}

module.exports = { connectRabbitMQ, getChannel };
