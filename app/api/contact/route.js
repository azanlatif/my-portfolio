import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { appendFile, mkdir } from "node:fs/promises";

const reply = (message, status = 200) => Response.json({ message }, { status });
export async function POST(request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply("Expected JSON.", 415);
  let body;
  try {
    const reader = request.body.getReader();
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 12000) return reply("Message too long.", 413);
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    return reply("Invalid request.", 400);
  }
  const fields = ["name", "email", "message"];
  if (
    fields.some(
      (key, i) =>
        typeof body?.[key] !== "string" ||
        !body[key].trim() ||
        body[key].length > [80, 254, 2000][i],
    ) ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(body.email)
  )
    return reply("Check your name, email and message.", 400);
  const item = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: body.name.trim(),
    email: body.email.trim(),
    message: body.message.trim(),
  };
  try {
    if (process.env.PREVIEW_STORE === "local") {
      await mkdir(".preview", { recursive: true, mode: 0o700 });
      await appendFile(".preview/messages.jsonl", JSON.stringify(item) + "\n", {
        mode: 0o600,
      });
      return reply("Saved in this temporary preview only.");
    }
    const client = new DynamoDBClient({ region: process.env.TABLE_REGION });
    const Item = Object.fromEntries(
      Object.entries(item).map(([k, S]) => [k, { S }]),
    );
    await client.send(
      new PutItemCommand({
        TableName: process.env.CONTACT_TABLE,
        Item,
      }),
    );
    return reply("Thanks! Your message has been saved.");
  } catch (error) {
    console.error("Contact write failed", error.name);
    return reply("Could not save your message. Please try again later.", 503);
  }
}
