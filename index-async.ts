import createApp from "./createApp";
import createResponse from "./response";
import type { RequestShape } from "./app";

const app = createApp();

async function runTest(name: string, req: RequestShape): Promise<void> {
  const res = createResponse();
  await app.handle(req, res);

  console.log(`\n=== ${name} ===`);
  console.log("statusCode:", res.statusCode);
  console.log("body:", JSON.stringify(res.body, null, 2));
}
