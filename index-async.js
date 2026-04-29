// index-async.js usa i moduli già separati, quindi è la demo "pulita".
const createApp = require("./createApp");
const createResponse = require("./response");

const app = createApp();

async function runTest(name, req) {
  const res = createResponse();
  await app.handle(req, res);

  console.log(`\n=== ${name} ===`);
  console.log("statusCode:", res.statusCode);
  console.log("body:", JSON.stringify(res.body, null, 2));
}

async function main() {
  await runTest("Caso 1 - token mancante", {
    method: "GET",
    path: "/status",
    headers: {}
  });

  await runTest("Caso 2 - /status con token", {
    method: "GET",
    path: "/status",
    headers: { authorization: "Bearer abc123" }
  });

  await runTest("Caso 3 - /devices con token", {
    method: "GET",
    path: "/devices",
    headers: { authorization: "Bearer abc123" }
  });

  await runTest("Caso 4 - route sconosciuta", {
    method: "GET",
    path: "/banana",
    headers: { authorization: "Bearer abc123" }
  });

  await runTest("Caso 5 - /telemetry payload valido", {
    method: "POST",
    path: "/telemetry",
    headers: { authorization: "Bearer abc123" },
    body: { temperature: 22.4 }
  });

  await runTest("Caso 6 - /telemetry payload non valido", {
    method: "POST",
    path: "/telemetry",
    headers: { authorization: "Bearer abc123" },
    body: { temperature: "caldo" }
  });

  await runTest("Caso 7 - /telemetry errore runtime", {
    method: "POST",
    path: "/telemetry",
    headers: { authorization: "Bearer abc123" },
    body: { temperature: 150 }
  });
}

main().catch((error) => {
  console.error("Errore fatale:", error);
  process.exit(1);
});
