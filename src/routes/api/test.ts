import { createFileRoute } from "@tanstack/react-router"
import { test } from "@/lib/test"

export const Route = createFileRoute("/api/test")({
  server: {
    handlers: {
      GET: async () => {
        return new Response(test(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
          },
        })
      },
    },
  },
})
