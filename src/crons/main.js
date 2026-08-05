import 'dotenv/config';
import { Config } from "../config/env.js";
import { connectDatabase } from "../database/connection.js";
import { RabbitMQService } from "../services/rabbitmq.service.js";
import { startExampleCron } from "./example.cron.js";

async function startAllCrons() {
    try {
        Config.check();
        console.log("[Crons] Initializing Cron Service...");
        
        // Connect to required services
        connectDatabase();
        await RabbitMQService.connectRabbitMQ();
        
        console.log("[Crons] Services connected, starting crons...");
        
        // Start all cron jobs
        startExampleCron();
        
        console.log("[Crons] All cron jobs started successfully.");
    } catch (err) {
        console.error("[Crons] Error while starting cron jobs:", err);
    }
}

startAllCrons();
