import dns from "node:dns";
import mongoose from "mongoose";
import { env } from "./env";

// Workaround for local Windows/ISP DNS resolvers that refuse UDP SRV lookups for mongodb+srv://
if (!env.isVercel && env.MONGODB_URI.startsWith("mongodb+srv://")) {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var __medicalSystemMongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.__medicalSystemMongooseCache ?? {
  conn: null,
  promise: null,
};

global.__medicalSystemMongooseCache = cached;

export async function connectDatabase(): Promise<typeof mongoose> {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set("strictQuery", true);

    cached.promise = mongoose
      .connect(env.MONGODB_URI, {
        maxPoolSize: env.isVercel ? 10 : 20,
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 20000,
        family: 4,
        bufferCommands: false,
      })
      .then((m) => {
        cached.conn = m;
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  cached.conn = null;
  cached.promise = null;
}

export function getDatabaseStatus(): {
  connected: boolean;
  readyState: number;
  stateLabel: string;
} {
  const states: Record<number, string> = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  const readyState = mongoose.connection.readyState;
  return {
    connected: readyState === 1,
    readyState,
    stateLabel: states[readyState] ?? "unknown",
  };
}
