import express from "express";
import {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob,
    toggleCloseJob,
    getJobsEmployer,
} from "../controllers/jobController.js";
import { protect } from "../middleware/authMiddleware.js";
import redis from "../config/redis.js";

const router = express.Router();

const cacheJobs = async (req, res, next) => {
    try {
        const key = "jobs:all";
        const cached = await redis.get(key);

        if (cached) {
            return res.status(200).json({
                fromCache: true,
                jobs: JSON.parse(cached),
            });
        }

        return next();
    } catch (err) {
        return next();
    }
};

const cacheEmployerJobs = async (req, res, next) => {
    try {
        const key = `jobs:employer:${req.user.id}`;
        const cached = await redis.get(key);

        if (cached) {
            return res.status(200).json({
                fromCache: true,
                jobs: JSON.parse(cached),
            });
        }

        return next();
    } catch (err) {
        return next();
    }
};

const invalidateJobCache = async (userId = null) => {
    await redis.del("jobs:all");

    if (userId) {
        await redis.del(`jobs:employer:${userId}`);
    }
};

router.post("/", protect, async (req, res, next) => {
    await invalidateJobCache(req.user.id);
    return next();
}, createJob);

router.get("/", cacheJobs, async (req, res) => {
    try {
        const key = "jobs:all";
        const jobs = await getJobs(req, res);

        if (res.headersSent) return;

        await redis.set(key, JSON.stringify(jobs), "EX", 300);

        return res.json({
            fromCache: false,
            jobs
        });
    } catch (err) {
        return res.status(500).json({ message: "Failed to fetch jobs" });
    }
});

router.get("/get-jobs-employer", protect, cacheEmployerJobs, async (req, res) => {
    try {
        const key = `jobs:employer:${req.user.id}`;
        const jobs = await getJobsEmployer(req, res);

        if (res.headersSent) return;

        await redis.set(key, JSON.stringify(jobs), "EX", 300);

        return res.json({
            fromCache: false,
            jobs
        });
    } catch (err) {
        return res.status(500).json({ message: "Failed to fetch employer jobs" });
    }
});

router.get("/:id", getJobById);

router.put("/:id", protect, async (req, res, next) => {
    await invalidateJobCache(req.user.id);
    return next();
}, updateJob);

router.delete("/:id", protect, async (req, res, next) => {
    await invalidateJobCache(req.user.id);
    return next();
}, deleteJob);

router.put("/:id/toggle-close", protect, async (req, res, next) => {
    await invalidateJobCache(req.user.id);
    return next();
}, toggleCloseJob);

export default router;