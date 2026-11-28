import { registerAs } from "@nestjs/config";

export default registerAs("redis", () => ({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  tls: process.env.REDIS_TLS === "true",
  password: process.env.REDIS_PASSWORD,
}));
