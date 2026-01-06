import { Hono } from "hono";
import { hostname } from "os";
import { name, version } from "../package.json";
import { ListHttpTrafficsJob } from "./infra/services/listHttpTrafficsJob";
import { environmentVariables } from "./main/config/environmentVariables";
import { RouteLogMiddleware } from "./main/middlewares/routeLogMiddleware";

const app = new Hono();

app.use("*", (c, next) => RouteLogMiddleware.logRoute(c, next));

app.get("/health-check", (c) => {
  const message = `Service ${name} is healthy on container ${hostname()} using version ${version}`;
  return c.text(message);
});

ListHttpTrafficsJob.start();

export default {
  port: environmentVariables.PORT,
  fetch: app.fetch,
};
