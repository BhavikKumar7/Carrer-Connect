import express from "express";
import {
    applyToJob,
    getMyApplications,
    getApplicantsForJob,
    getApplicationById,
    updateStatus,
} from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";
import redis from "../config/redis.js";
import Application from "../models/Application.js";

const router = express.Router();

const cacheMyApplications = async (req, res, next) => {
    try {
        const key = `applications:user:${req.user.id}`;
        const cached = await redis.get(key);

        if (cached) {
            return res.status(200).json({
                fromCache: true,
                applications: JSON.parse(cached),
            });
        }
        return next();
    } catch {
        return next();
    }
};

const cacheJobApplicants = async (req, res, next) => {
    try {
        const key = `applications:job:${req.params.jobId}`;
        const cached = await redis.get(key);

        if (cached) {
            return res.status(200).json({
                fromCache: true,
                applicants: JSON.parse(cached),
            });
        }
        return next();
    } catch {
        return next();
    }
};

const invalidateApplicationCache = async (userId, jobId) => {
    await redis.del(`applications:user:${userId}`);
    if (jobId) {
        await redis.del(`applications:job:${jobId}`);
    }
};

router.post("/:jobId", protect, async (req, res, next) => {
    await invalidateApplicationCache(req.user.id, req.params.jobId);
    return next();
}, applyToJob);

router.get("/my", protect, cacheMyApplications, async (req, res) => {
    try {
        const key = `applications:user:${req.user.id}`;
        const applications = await getMyApplications(req, res);

        if (res.headersSent) return;

        await redis.set(
            key,
            JSON.stringify(applications),
            "EX",
            300
        );

        return res.json({
            fromCache: false,
            applications,
        });
    } catch (err) {
        return res.status(500).json({ message: "Failed to fetch applications" });
    }
});

router.get("/job/:jobId", protect, cacheJobApplicants, async (req, res) => {
    try {
        const key = `applications:job:${req.params.jobId}`;
        const applicants = await getApplicantsForJob(req, res);

        if (res.headersSent) return;

        await redis.set(
            key,
            JSON.stringify(applicants),
            "EX",
            300
        );

        return res.json({
            fromCache: false,
            applicants,
        });
    } catch (err) {
        return res.status(500).json({ message: "Failed to fetch applicants" });
    }
});

router.get("/:id", protect, getApplicationById);

router.put("/:id/status", protect, async (req, res, next) => {
    try {
        const application = await Application.findById(req.params.id);
        const jobId = application?.jobId;

        await invalidateApplicationCache(req.user.id, jobId);
        return next();
    } catch {
        return next();
    }
}, updateStatus);

export default router;