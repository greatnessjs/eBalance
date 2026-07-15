/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src", "<rootDir>/test"],
  testMatch: ["**/*.test.ts"],
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  collectCoverageFrom: ["src/**/*.ts", "!src/server.ts"],
  moduleNameMapper: {
    "^@ebalance/shared$": "<rootDir>/../../packages/shared/src",
  },
  // Integration tests share one real Postgres/Redis instance and truncate
  // tables between cases — running test files in parallel workers lets one
  // file's reset wipe another's mid-assertion. The suite is small enough
  // (under a few seconds) that serial execution costs nothing meaningful.
  maxWorkers: 1,
};
