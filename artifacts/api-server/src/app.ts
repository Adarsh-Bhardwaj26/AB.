import express, { type Express } from "express";
import cors from "cors";
import * as pinoHttpModule from "pino-http";
import type { IncomingMessage, ServerResponse } from "http";
import router from "./routes";
import { logger } from "./lib/logger";

// pino-http v10 ships as an ESM namespace; the callable is on .default
const pinoHttp =
  (pinoHttpModule as unknown as { default: typeof pinoHttpModule.default })
    .default ?? pinoHttpModule;

const app: Express = express();

app.use(
  (pinoHttp as typeof pinoHttpModule.default)({
    logger,
    serializers: {
      req(req: IncomingMessage & { id: string | number }) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res: ServerResponse) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
