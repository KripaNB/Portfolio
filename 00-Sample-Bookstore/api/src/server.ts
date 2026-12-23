import { createApp } from "./app";
import { config } from "./config";
import { initDatabase } from "./db";

initDatabase();
createApp().listen(config.port, () => {
  console.log(`Sample Bookstore API:  http://localhost:${config.port}/api/health`);
  console.log(`Swagger UI:            http://localhost:${config.port}/api-docs`);
});
