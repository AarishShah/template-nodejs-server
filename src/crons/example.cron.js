import cron from "node-cron";

export const startExampleCron = () => {
    // Example: Runs every minute
    cron.schedule("* * * * *", async () => {
        try {
            console.log("[Cron] Running example cron job...");
            // Add your cron logic here
        } catch (err) {
            console.error("[Cron] Error in example cron job:", err);
        }
    });
};
