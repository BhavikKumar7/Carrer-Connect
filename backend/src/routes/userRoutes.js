import express from "express";
import {
    updateProfile,
    deleteResume,
    getPublicProfile
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import redis from "../config/redis.js";

const router = express.Router();

const cachePublicProfile = async (req, res, next) => {
    try {
        const key = `publicProfile:${req.params.id}`;
        const cached = await redis.get(key);

        if (cached) {
            return res.status(200).json({
                fromCache: true,
                profile: JSON.parse(cached),
            });
        }

        return next();
    } catch (err) {
        return next();
    }
};

const invalidateUserProfileCache = async (userId) => {
    await redis.del(`publicProfile:${userId}`);
};

router.put("/profile", protect, async (req, res, next) => {
    await invalidateUserProfileCache(req.user.id);
    return next();
}, updateProfile);

router.post("/resume", protect, deleteResume);

router.get("/:id", cachePublicProfile, async (req, res) => {
    try {
        const key = `publicProfile:${req.params.id}`;
        const profile = await getPublicProfile(req, res);

        if (res.headersSent) return;

        await redis.set(
            key,
            JSON.stringify(profile),
            "EX",
            300
        );

        return res.json({
            fromCache: false,
            profile,
        });
    } catch (err) {
        return res.status(500).json({ message: "Failed to fetch profile" });
    }
});

export default router;