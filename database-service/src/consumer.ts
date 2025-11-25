import amqp, { type ConsumeMessage } from "amqplib";

const runConsumer = async (RABBITMQ_URL: string): Promise<void> => {
  const connection = await amqp.connect(RABBITMQ_URL);
  const channel = await connection.createChannel();
  await receiveMessage(channel, "order.created");
  await receiveMessage(channel, "order.updated");
  await receiveMessage(channel, "order.deleted");
  await receiveMessage(channel, "order.confirmed");
};

async function receiveMessage(channel: amqp.Channel, queue: string) {
  await channel.assertQueue(queue, { durable: true });
  await channel.consume(queue, async (message) => {
    if (message) {
      await handleMessage(queue, message, channel);
    }
  });
}

async function handleMessage(
  queue: string,
  message: ConsumeMessage,
  channel: amqp.Channel
) {
  switch (queue) {
    case "order.created":
      const payload = JSON.parse(message.content.toString());
      console.log("order.created");
      console.log(payload);
      channel.ack(message);
      break;
    case "order.updated":
      console.log("order.updated");
      console.log(message);
      break;
    case "order.deleted":
      console.log("order.deleted");
      console.log(message);
      break;
    case "order.confirmed":
      console.log("order.confirmed");
      console.log(message);
      break;

    default:
      break;
  }
  console.log("Handling message");
}

export { runConsumer };
