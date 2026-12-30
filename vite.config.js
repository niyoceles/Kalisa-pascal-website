import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  if (
    !/^[1-9]\d{7,14}$/.test(env.VITE_PHONE ?? "") ||
    !/^[a-zA-Z0-9_.]{1,30}$/.test(env.VITE_INSTAGRAM ?? "")
  ) {
    throw new Error(
      "Set the public phone and Instagram username in .env.local using .env.example.",
    );
  }
  return {};
});
