const Order = require("../models/Order");

async function processOrder(event) {

  const existingOrder = await Order.findByPk(event.orderId);

  if (existingOrder) {
    console.log("Order already processed. Skipping (idempotent).");
    return;
  }

  await Order.create({
    id: event.orderId,
    customerId: event.customerId,
    productId: event.productId,
    quantity: event.quantity,
    status: "PROCESSED"
  });

  console.log("Order processed successfully:", event.orderId);
}

module.exports = { processOrder };
