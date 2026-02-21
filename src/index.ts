import express from "express";
import cors from "cors";
import { router as reviewsRouter } from "./routes/reviews";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/v1/reviews", reviewsRouter);

app.get("/api/v1/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`glance-api listening on port ${PORT}`);
});
