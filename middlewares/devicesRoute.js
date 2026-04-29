const sleep = require("../utils/sleep");

// devicesRoute restituisce una lista finta di dispositivi.
module.exports = async function devicesRoute(req, res, next) {
  if (req.path === "/devices" && req.method === "GET") {
    await sleep(50);

    return res.send([
      { id: "dev-001", status: "online" },
      { id: "dev-002", status: "offline" }
    ]);
  }

  await next();
};
