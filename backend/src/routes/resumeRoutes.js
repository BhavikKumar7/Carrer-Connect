import express from "express";
import {
  createResume,
  getUserResumes,
  getResumeById,
  updateResume,
  deleteResume,
} from "../controllers/resumeController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadResumeImages } from "../controllers/uploadImages.js";
import redis from "../config/redis.js";

const router = express.Router();

const cacheUserResumes = async (req, res, next) => {
  try {
    const key = `resumes:user:${req.user.id}`;
    const cached = await redis.get(key);

    if (cached) {
      return res.status(200).json({
        fromCache: true,
        resumes: JSON.parse(cached),
      });
    }

    return next();
  } catch (err) {
    return next();
  }
};

const cacheResumeById = async (req, res, next) => {
  try {
    const key = `resume:${req.params.id}`;
    const cached = await redis.get(key);

    if (cached) {
      return res.status(200).json({
        fromCache: true,
        resume: JSON.parse(cached),
      });
    }

    return next();
  } catch (err) {
    return next();
  }
};

const invalidateUserResumeCache = async (userId) => {
  await redis.del(`resumes:user:${userId}`);
};

const invalidateSingleResumeCache = async (userId, resumeId) => {
  await redis.del(`resume:${resumeId}`);
  await redis.del(`resumes:user:${userId}`);
};

router.post("/", protect, async (req, res, next) => {
  await invalidateUserResumeCache(req.user.id);
  return next();
}, createResume);

router.get("/", protect, cacheUserResumes, async (req, res) => {
  try {
    const key = `resumes:user:${req.user.id}`;
    const resumes = await getUserResumes(req, res);

    if (res.headersSent) return;

    await redis.set(
      key,
      JSON.stringify(resumes),
      "EX",
      300
    );

    return res.json({ fromCache: false, resumes });
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch resumes" });
  }
});

router.get("/:id", protect, cacheResumeById, async (req, res) => {
  try {
    const key = `resume:${req.params.id}`;
    const resume = await getResumeById(req, res);

    if (res.headersSent) return;

    await redis.set(
      key,
      JSON.stringify(resume),
      "EX",
      300
    );

    return res.json({ fromCache: false, resume });
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch resume" });
  }
});

router.put("/:id/upload-images", protect, async (req, res, next) => {
  await invalidateSingleResumeCache(req.user.id, req.params.id);
  return next();
}, uploadResumeImages);

router.put("/:id", protect, async (req, res, next) => {
  await invalidateSingleResumeCache(req.user.id, req.params.id);
  return next();
}, updateResume);

router.delete("/:id", protect, async (req, res, next) => {
  await invalidateSingleResumeCache(req.user.id, req.params.id);
  return next();
}, deleteResume);

export default router;