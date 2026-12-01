// Vercel nested admin API route shim.
// Forward /api/admin/* requests to the shared API handler, which validates
// the admin bearer token and routes the requested operation.
module.exports = require("../[...path].js");
