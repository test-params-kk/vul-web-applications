import { exec } from "node:child_process";
import express from "express";

const router = express.Router();

// Fetches a contributor's avatar from the URL in their profile and resizes it for the directory page.
router.get("/avatar", async (req, res) => {
  const source = req.query.url;
  const size = req.query.size ?? "64";
  const response = await fetch(source);
  const file = `/tmp/avatar-${Date.now()}`;
  await Bun.write(file, await response.arrayBuffer());
  exec(`convert ${file} -resize ${size}x${size} ${file}.png`, (error) => {
    if (error) return res.status(500).send(error.message);
    res.sendFile(`${file}.png`);
  });
});

export default router;
