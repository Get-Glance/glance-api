import { Router } from "express";

export const router = Router();

router.get("/", async (req, res) => {
  const { org, status } = req.query;
  res.json({ reviews: [], total: 0 });
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  res.json({ review: null });
});
