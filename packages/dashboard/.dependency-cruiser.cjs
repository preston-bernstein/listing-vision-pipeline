// Dependency contract for the dashboard package (core-logic pack). The browser client never imports the
// server, and the server never imports the client. Both may import the core package's modules.
const CLIENT = "^client/";
const SERVER = "^server/";

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "cl-deps-inward",
      comment: "The browser client never imports the server (Node I/O and the database).",
      severity: "error",
      from: { path: CLIENT },
      to: { path: SERVER },
    },
    {
      name: "cl-deps-inward-server",
      comment: "The server never imports the browser client.",
      severity: "error",
      from: { path: SERVER },
      to: { path: CLIENT },
    },
    {
      name: "cl-no-cycles",
      comment: "No import cycles.",
      severity: "error",
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "^(dist|build|coverage)/|\\.(test|spec)\\.[cm]?[jt]sx?$|^e2e/" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
  },
};
