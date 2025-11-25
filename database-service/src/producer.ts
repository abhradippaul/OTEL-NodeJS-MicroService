import amqp from "amqplib";

const RABBITMQ_URL = process.env.RABBITMQ_URL!;

async function runProducer(queue: string, message: string) {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, { durable: true });
    channel.sendToQueue(queue, Buffer.from(message), {
      persistent: true,
    });
    console.log("📤 Job sent on queue ", queue);
  } catch (err) {
    console.log(err);
    console.log("Error in rabbitmq");
  }
}

export { runProducer };
