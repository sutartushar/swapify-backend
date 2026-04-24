import "dotenv/config";

import express, { Express } from "express";
import authRouter from "./router/authRouter";
import cors from "cors";

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// *routes
app.use("/api/auth", authRouter);


app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
