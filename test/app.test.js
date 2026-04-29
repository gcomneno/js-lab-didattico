const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const createApp = require("../createApp");
const createResponse = require("../response");

const originalConsoleLog = console.log;
const originalConsoleError = console.error;

before(() => {
  if (process.env.DEBUG_TESTS === "1") {
    return;
  }

  console.log = () => {};
  console.error = () => {};
});

after(() => {
  console.log = originalConsoleLog;
  console.error = originalConsoleError;
});

async function runRequest(req) {
  const app = createApp();
  const res = createResponse();
  await app.handle(req, res);
  return res;
}

test("401 se manca il token", async () => {
  const res = await runRequest({ method: "GET", path: "/status", headers: {} });
  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { error: "Token mancante" });
});

test("GET /status con token restituisce 200", async () => {
  const res = await runRequest({ method: "GET", path: "/status", headers: { authorization: "Bearer abc123" } });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, { ok: true, service: "iot-backend", uptime: "42h" });
});

test("GET /devices con token restituisce elenco device", async () => {
  const res = await runRequest({ method: "GET", path: "/devices", headers: { authorization: "Bearer abc123" } });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, [
    { id: "dev-001", status: "online" },
    { id: "dev-002", status: "offline" }
  ]);
});

test("route sconosciuta restituisce 404", async () => {
  const res = await runRequest({ method: "GET", path: "/banana", headers: { authorization: "Bearer abc123" } });
  assert.equal(res.statusCode, 404);
  assert.deepEqual(res.body, { error: "Route non trovata" });
});

test("POST /telemetry valido restituisce 200 e payload arricchito", async () => {
  const res = await runRequest({
    method: "POST",
    path: "/telemetry",
    headers: { authorization: "Bearer abc123" },
    body: { temperature: 22.4 }
  });

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.received, true);
  assert.equal(res.body.telemetry.temperature, 22.4);
  assert.equal(res.body.telemetry.source, "sensor-gateway-01");
  assert.equal(typeof res.body.telemetry.receivedAt, "string");
});

test("POST /telemetry invalido restituisce 400", async () => {
  const res = await runRequest({
    method: "POST",
    path: "/telemetry",
    headers: { authorization: "Bearer abc123" },
    body: { temperature: "caldo" }
  });

  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.body, { error: "Payload non valido" });
});

test("POST /telemetry fuori range restituisce 500", async () => {
  const res = await runRequest({
    method: "POST",
    path: "/telemetry",
    headers: { authorization: "Bearer abc123" },
    body: { temperature: 150 }
  });

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, {
    error: "Errore interno del server",
    details: "Temperatura fuori range"
  });
});
