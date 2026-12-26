import { app } from "./app";
import { connectDatabase, disconnectDatabase } from "./config/database";
import { env } from "./config/env";

async function bootstrap() {
  try {
    await connectDatabase();
    console.log(`[DB] Connected to MongoDB`);

    const server = app.listen(env.PORT, () => {
      console.log(
        `[Server] Medical Systems API running on http://localhost:${env.PORT} (${env.NODE_ENV})`,
      );
    });

    const shutdown = async (signal: string) => {
      console.log(`\n[Server] Received ${signal}. Shutting down gracefully...`);
      server.close(async () => {
        await disconnectDatabase();
        console.log("[Server] Closed HTTP server and MongoDB connection.");
        process.exit(0);
      });
    };

    process.on("SIGINT", () => void shutdown("SIGINT"));
    process.on("SIGTERM", () => void shutdown("SIGTERM"));
  } catch (error) {
    console.error("[Server] Fatal startup error:", error);
    process.exit(1);
  }
}

void bootstrap();
