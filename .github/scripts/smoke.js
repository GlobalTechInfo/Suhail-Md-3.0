const assert = require("assert");
const fs = require("fs");
const bot = require("../../lib/smd.js");

assert.strictEqual(typeof bot.init, "function", "init missing");
assert.strictEqual(typeof bot.connect, "function", "connect missing");
assert.ok(bot.logger, "logger missing");
assert.ok(bot.DATABASE && typeof bot.DATABASE.sync === "function", "DATABASE.sync missing");

fs.writeSync(1, "bot runtime smoke OK\n");
process.exit(0);
