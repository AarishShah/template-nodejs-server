import amqp from 'amqplib';
import { Config } from '../config/env.js';

let channel = null;

export class RabbitMQService {
  static connectRabbitMQ = async () => {
    try {
      const url = process.env.RABBITMQ_URL || 'amqp://admin:admin@127.0.0.1:5672';
      const connection = await amqp.connect(url);
      channel = await connection.createChannel();
      await channel.assertQueue('default_jobs_queue', { durable: true });
      console.log('Connected to RabbitMQ and asserted queue: default_jobs_queue');
    } catch (error) {
      console.error('RabbitMQ connection error:', error);
    }
  };

  static publishJob = async (queueName, jobPayload) => {
    if (!channel) {
      throw new Error('RabbitMQ channel not initialized');
    }
    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(jobPayload)), {
      persistent: true
    });
    console.log(Published job to queue \);
  };
}
