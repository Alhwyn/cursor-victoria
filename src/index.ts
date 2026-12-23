import { serve } from "bun";
import index from "./index.html";

const server = serve({
  routes: {
    "/og.png": new Response(Bun.file(new URL("./og.png", import.meta.url)), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400",
      },
    }),
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`Server running at ${server.url}`);
