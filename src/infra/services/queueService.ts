import { Kafka, Producer } from "kafkajs";
import { environmentVariables } from "../../main/config/environmentVariables";

class QueueService {
  static producer: Producer;

  static async initialize() {
    const brokers = [environmentVariables.MICRO_QUEUE_IP];
    const kafka = new Kafka({ brokers });
    this.producer = kafka.producer();

    await this.producer.connect();
  }

  static async sendMessage(message: string) {
    const topic = "cleanup-logs";
    await this.producer.send({ topic: topic, messages: [{ value: message }] });
  }

  static async disconnect() {
    await this.producer.disconnect();
  }
}

export { QueueService };
