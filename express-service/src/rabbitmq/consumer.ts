import amqp, { type ConsumeMessage } from "amqplib";

const runConsumer = async (RABBITMQ_URL: string): Promise<void> => {
  const connection = await amqp.connect(RABBITMQ_URL);
  const channel = await connection.createChannel();
  await receiveMessage(channel, "test-queue");
};

async function receiveMessage(channel: amqp.Channel, queue: string) {
  await channel.assertQueue(queue, { durable: true });
  await channel.consume(queue, async (message) => {
    if (message) {
      await handleMessage(queue, message);
    }
  });
}

async function handleMessage(queue: string, message: ConsumeMessage) {
  switch (queue) {
    case "test-queue":
      console.log(message);
      break;

    default:
      break;
  }
  console.log("Handling message");
}

export { runConsumer };
