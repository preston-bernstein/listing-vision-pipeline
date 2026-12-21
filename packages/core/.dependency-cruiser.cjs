// Dependency contract for the core package (core-logic pack). Each rule name is the pack rule id.
const CORE = "^src/(schema/|normalize/|format\\.ts$|alert/buildAlert\\.ts$)"; // pure logic: no I/O, no framework
const APP = "^src/(ingest|score|rank)/"; // use cases: may call the core, never the edge
const EDGE = "^src/(cli/|db/client\\.ts$|alert/sendAlert\\.ts$)"; // entry points and adapters

// zod is a pure validator; path, util and url do no I/O.
const CORE_ALLOWED_PACKAGES = "(^|/)node_modules/zod(/|$)";
const CORE_ALLOWED_BUILTINS = "^(node:)?(path|util|assert|events|url|buffer|string_decoder)$";

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "cl-core-no-io",
      comment: "The core imports no I/O, framework or SDK module.",
      severity: "error",
      from: { path: CORE },
      to: {
        dependencyTypesNot: ["local", "localmodule", "aliased", "aliased-subpath-import", "aliased-workspace"],
        pathNot: [CORE_ALLOWED_BUILTINS, CORE_ALLOWED_PACKAGES],
      },
    },
    {
      name: "cl-deps-inward",
      comment: "Dependencies point inward: edge to app to core, never back.",
      severity: "error",
      from: { path: CORE },
      to: { path: [APP, EDGE] },
    },
    {
      name: "cl-deps-inward-app",
      comment: "The app layer never imports the edge.",
      severity: "error",
      from: { path: APP },
      to: { path: EDGE },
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
    exclude: { path: "^(dist|build|coverage)/|\\.(test|spec)\\.[cm]?[jt]sx?$" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
  },
};
