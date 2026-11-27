import * as esbuild from "esbuild";
import { loadEnv } from "./loadEnv.mjs";

const env = loadEnv();

await esbuild.build({
  entryPoints: ["scripts/seedRunner.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: "scripts/seedRunner.mjs",
  external: ["firebase", "firebase/*"],
  define: {
    "import.meta.env": JSON.stringify({
      VITE_FIREBASE_API_KEY: env.apiKey,
      VITE_FIREBASE_AUTH_DOMAIN: env.authDomain,
      VITE_FIREBASE_PROJECT_ID: env.projectId,
      VITE_FIREBASE_STORAGE_BUCKET: env.storageBucket,
      VITE_FIREBASE_MESSAGING_SENDER_ID: env.messagingSenderId,
      VITE_FIREBASE_APP_ID: env.appId,
      VITE_FIREBASE_MEASUREMENT_ID: env.measurementId
    })
  }
});

console.log("Seed runner built successfully!");
