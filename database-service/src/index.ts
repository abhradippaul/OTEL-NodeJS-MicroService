import dotenv from "dotenv";
dotenv.config();

import { runConsumer } from "./consumer.js";
import connectDB from "./db/index.js";

const RABBITMQ_URL = process.env.RABBITMQ_URL!;
const MONGODB_URL = process.env.MONGODB_URL!;

runConsumer(RABBITMQ_URL)
  .then(() => {
    console.log("Consumer receiving messages.");
    connectDB(MONGODB_URL);
  })
  .catch((error) => {
    console.error("Failed to run RabbitMQ consumer", error);
  });
