import { createMiddleware } from "@solidjs/start/middleware";

export default createMiddleware({
  onRequest: [
    (event) => {
      console.log("Request:", event.request.url);
    },
  ],
});
