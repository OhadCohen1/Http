import { join } from "node:path";

const pathToEnv = join(import.meta.dirname, "../", ".env");

process.loadEnvFile(pathToEnv);

export const port = process.env.PORT;

console.log(port);
