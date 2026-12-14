import "server-only";
import { Client, Pool } from "pg";

// Cloudflare Workers can't share a TCP connection between requests, so instead of a
// long-lived pool we open a short connection per query and close it straight after.
// The object quacks like a pg Pool, which is all better-auth (via kysely) and our routes need.
async function open(): Promise<Client> {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 10_000,
  });
  await client.connect();
  return client;
}

const shim = {
  async query(...args: Parameters<Client["query"]>) {
    const client = await open();
    try {
      return await client.query(...args);
    } finally {
      client.end().catch(() => {});
    }
  },
  async connect() {
    const client = await open();
    (client as Client & { release: () => void }).release = () => {
      client.end().catch(() => {});
    };
    return client;
  },
  async end() {},
  on() {
    return shim;
  },
};

export const pool = shim as unknown as Pool;
