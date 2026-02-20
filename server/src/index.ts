import cors from "cors";
import "dotenv/config";
import express, { Request, Response } from "express";
import authRoutes from "./routers/auth";

const PORT = 5050;

const app = express();

app.use(cors());
app.use(express.json());

app.use(authRoutes);

app.get("/", (request: Request, response: Response) => {
  response.status(200).send("Hello World");
});
app.post("/", (request: Request, response: Response) => {
  response.status(200).send(request.body);
});

app
  .listen(PORT, () => {
    console.log("Server running at PORT: ", PORT);
  })
  .on("error", (error) => {
    // gracefully handle error
    throw new Error(error.message);
  });
