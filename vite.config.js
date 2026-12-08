import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import handleChat from "./api/chat.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "GEMINI_");
  if (!process.env.GEMINI_API_KEY && env.GEMINI_API_KEY) {
    process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  }

  return {
    plugins: [
      react(),
      {
        name: "gemini-chat-api",
        configureServer(server) {
          server.middlewares.use("/api/chat", handleChat);
        },
      },
    ],
  };
});
