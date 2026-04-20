import express from "express";
import { getEmployerAnalytics } from "../controllers/analyticsController.js";
import { protect } from "../middleware/authMiddleware.js";
import redis from "../config/redis.js";

const router = express.Router();

const cacheEmployerAnalytics = async (req, res, next) => {
    try {
        const key = `analytics:employer:${req.user.id}`;
        const cached = await redis.get(key);

        if (cached) {
            return res.status(200).json({
                fromCache: true,
                analytics: JSON.parse(cached),
            });
        }

        return next();
    } catch (err) {
        return next();
    }
};

router.get("/overview", protect, cacheEmployerAnalytics, async (req, res) => {
    try {
        const key = `analytics:employer:${req.user.id}`;
        const analytics = await getEmployerAnalytics(req, res);

        if (res.headersSent) return;

        await redis.set(
            key,
            JSON.stringify(analytics),
            "EX",
            300
        );

        return res.status(200).json({
            fromCache: false,
            analytics,
        });

    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch analytics" });
    }
});

export default router;