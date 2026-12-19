const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { SESSION_FORMAT } = require("../../lib/creds.js");

const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, "../../session-contract.json"), "utf8"));

assert.strictEqual(SESSION_FORMAT.prefix, fixture.sessionPrefix, "session prefix drifted from the contract");
assert.deepStrictEqual(SESSION_FORMAT.requiredCredsKeys, fixture.requiredCredsKeys, "required creds keys drifted from the contract");
assert.strictEqual(SESSION_FORMAT.authStore, fixture.authStore, "auth store drifted from the contract");

console.log("session contract OK");
