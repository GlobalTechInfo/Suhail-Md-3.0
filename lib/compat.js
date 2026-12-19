const Module = require("module");

const mongoose = require("mongoose");
const mongooseSet = mongoose.set.bind(mongoose);
const obsoleteMongooseOptions = new Set(["useFindAndModify", "useNewUrlParser", "useUnifiedTopology", "useCreateIndex"]);
mongoose.set = (key, value) => (obsoleteMongooseOptions.has(key) ? mongoose : mongooseSet(key, value));

const compat = new Proxy(require("file-type"), {
  get: (mod, prop) => (prop === "fromBuffer" ? mod.fileTypeFromBuffer : mod[prop])
});

const load = Module._load;
Module._load = function (request) {
  if (request === "file-type") {
    return compat;
  }
  return load.apply(this, arguments);
};

module.exports = compat;
