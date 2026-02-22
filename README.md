# Order Processor Service (Node.js + RabbitMQ + MySQL)

An event-driven Order Processing Service built using Node.js, RabbitMQ, MySQL, Sequelize, and Docker.

This service listens to `order.placed` events from RabbitMQ, processes the order, and stores it in the MySQL database.

---

## 🚀 Tech Stack

- Node.js
- Express (optional)
- RabbitMQ (Message Broker)
- MySQL (Database)
- Sequelize (ORM)
- Docker & Docker Compose

---

## 📌 Architecture Overview

Producer → RabbitMQ (Topic Exchange) → Consumer → MySQL Database

- Exchange: `order.events`
- Queue: `order.placed.queue`
- Routing Key: `order.placed`

---

## 🛠 Setup Instructions (Docker Recommended)

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd order-processor-node
```

---

### 2️⃣ Create Environment File

Copy:

```bash
cp .env.example .env
```

Modify values if needed.

---

### 3️⃣ Run with Docker

```bash
docker compose build --no-cache
docker compose up
```

---

### 4️⃣ Access Services

RabbitMQ Management UI:
```
http://localhost:15672
```
Username: guest  
Password: guest  

MySQL:
```
localhost:3307
```

---

## 📥 How to Publish a Test Message

In RabbitMQ UI:

1. Go to **Exchanges**
2. Click `order.events`
3. Click **Publish message**
4. Routing key: `order.placed`
5. Payload example:

```json
{
  "orderId": "ORD-1001",
  "productId": "PROD-1",
  "customerId": "CUST-1",
  "quantity": 2
}
```

Click **Publish Message**

---

## 🗄 Verify Database Entry

Access MySQL container:

```bash
docker exec -it order-processor-node-mysql-1 mysql -u user -p
```

Then:

```sql
USE orderdb;
SELECT * FROM orders;
```

You should see the inserted record.

---

## 🔄 Features

- Event-driven architecture
- Topic exchange with routing key
- Manual message acknowledgment
- Error handling with NACK support
- Database retry mechanism
- Dockerized deployment
- Environment variable configuration

---

## 📦 Project Structure

```
src/
 ├── config/
 │    └── db.js
 ├── models/
 │    └── Order.js
 ├── consumers/
 │    └── orderConsumer.js
 └── server.js
```

---

## 📈 Scalability & Reliability

- Durable queues and exchanges
- Manual ACK/NACK
- Retry mechanism for DB connection
- Can scale horizontally by increasing consumers

---

## 🧪 Future Improvements

- Dead Letter Queue (DLQ)
- Order status updates
- Idempotency handling
- Logging & monitoring
- Health check endpoint
- REST API for manual order creation

---

## 👩‍💻 Author

Developed as an Event-Driven Microservice Practice Project.