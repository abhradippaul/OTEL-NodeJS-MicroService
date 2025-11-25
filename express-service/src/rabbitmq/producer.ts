import amqp from "amqplib";

async function runProducer(
  RABBITMQ_URL: string,
  queue: string,
  message: string
) {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, { durable: true });
    channel.sendToQueue(queue, Buffer.from(message), {
      persistent: true,
    });
    console.log("📤 Job sent on queue:", queue);
  } catch (err) {
    console.log(err);
    console.log("Error in rabbitmq");
  }
}

export { runProducer };
