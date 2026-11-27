import * as esbuild from "esbuild";

await esbuild.build({
  entryPoints: ["scripts/seedRunner.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: "scripts/seedRunner.mjs",
  external: ["firebase", "firebase/*"],
  define: {
    "import.meta.env": JSON.stringify({
      VITE_FIREBASE_API_KEY: "AIzaSyBP7FFQfTrxh8RZeEibD9kLbXqMBqXx4I4",
      VITE_FIREBASE_AUTH_DOMAIN: "sltmatrix.firebaseapp.com",
      VITE_FIREBASE_PROJECT_ID: "sltmatrix",
      VITE_FIREBASE_STORAGE_BUCKET: "sltmatrix.firebasestorage.app",
      VITE_FIREBASE_MESSAGING_SENDER_ID: "742298639929",
      VITE_FIREBASE_APP_ID: "1:742298639929:web:c352d1f718cebd22a677e8",
      VITE_FIREBASE_MEASUREMENT_ID: "G-VWYEPTYV1R"
    })
  }
});

console.log("Seed runner built successfully!");
