import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express, { urlencoded } from "express";
import { runConsumer } from "./rabbitmq/consumer.js";
import { runProducer } from "./rabbitmq/producer.js";
import connectDB from "./db/index.js";
import OrderModel from "./schema/schema.js";

const app = express();
const PORT = process.env.PORT || 8000;
const RABBITMQ_URL = process.env.RABBITMQ_URL || "";
const MONGODB_URL = process.env.MONGODB_URL || "";

app.use(cors());
app.use(express.json());
app.use(urlencoded({ extended: true }));
// runConsumer(RABBITMQ_URL);

app.get("/", async (req, res) => {
  res.json({ msg: "hello" });
});

app.get("/orders", async (req, res) => {
  const orders = await OrderModel.find({});
  return res.status(200).json({
    orders,
    msg: "Order fetched successfully",
  });
});

app.post("/order", (req, res) => {
  const body = req.body;
  if (!body.product_name || !body.quantity || !body.status) {
    return res.status(400).json({
      msg: "All fields are required",
    });
  }
  runProducer(RABBITMQ_URL, "order.created", JSON.stringify(body));
  return res.status(201).json({
    msg: "Order created",
  });
});

app.patch("/order/:id", (req, res) => {
  const { id } = req.params;
  const body = req.body;

  if (!id) {
    return res.status(400).json({
      msg: "Id not exist",
    });
  }

  if (!body.product_name || !body.quantity || !body.status) {
    return res.status(400).json({
      msg: "All fields are required",
    });
  }

  runProducer(
    RABBITMQ_URL,
    "order.updated",
    JSON.stringify({
      ...body,
      id,
    })
  );

  return res.status(201).json({
    msg: "Order updated",
  });
});

app.listen(PORT, () => {
  // connectDB(MONGODB_URL).then(() => {
  // });
  console.log("Server connected successfully on port no", PORT);
});
