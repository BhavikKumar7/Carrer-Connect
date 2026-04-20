import dotenv from "dotenv";
import Redis from "ioredis";

dotenv.config();

const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  username: process.env.REDIS_USERNAME || undefined,
  password: process.env.REDIS_PASSWORD || undefined,
});

redis.on("connect", () => {
  console.log("✅ Connected to Redis Cloud");
});

redis.on("error", (err) => {
  console.error("❌ Redis Error:", err);
});

export default redis;