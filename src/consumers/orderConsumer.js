const amqp = require("amqplib");
const sequelize = require("../config/db");
const Order = require("../models/Order");

const EXCHANGE = "order.events";
const QUEUE = "order.placed.queue";
const ROUTING_KEY = "order.placed";

async function startConsumer() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertExchange(EXCHANGE, "topic", { durable: true });

  await channel.assertQueue(QUEUE, { durable: true });

  await channel.bindQueue(QUEUE, EXCHANGE, ROUTING_KEY);

  console.log("Connected to RabbitMQ");

  channel.consume(
    QUEUE,
    async (msg) => {
      if (!msg) return;

      const data = JSON.parse(msg.content.toString());

      try {
        await Order.create({
          id: data.orderId,
          productId: data.productId,
          customerId: data.customerId,
          quantity: data.quantity,
          status: "PROCESSED",
        });

        channel.ack(msg);
        console.log("Order processed and saved");

      } catch (err) {
        console.error("Error processing order:", err);
        channel.nack(msg, false, false);
      }
    },
    { noAck: false }
  );
}

module.exports = startConsumer;
