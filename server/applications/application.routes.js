import express from "express";
import Application from "../db/models/Application.js";
import { authMiddleware } from "../auth/auth.middleware.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| APPLY TO JOB
|--------------------------------------------------------------------------
*/
router.post(
  "/applications/apply",
  authMiddleware,
  async (req, res) => {
    try {
      const { role, company, matchScore } = req.body;

      if (!role || !company) {
        return res
          .status(400)
          .json({ error: "Job data missing" });
      }

      const application = await Application.create({
        userId: req.userId,
        role,
        company,
        matchScore,
        status: "Applied",
      });

      res.json(application);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Apply failed" });
    }
  }
);

/*
|--------------------------------------------------------------------------
| GET APPLIED JOBS (HISTORY)
|--------------------------------------------------------------------------
*/
router.get(
  "/applications",
  authMiddleware,
  async (req, res) => {
    try {
      const applications = await Application.find({
        userId: req.userId,
      }).sort({ createdAt: -1 });

      res.json(applications);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Fetch failed" });
    }
  }
);

/*
|--------------------------------------------------------------------------
| UPDATE APPLICATION STATUS
|--------------------------------------------------------------------------
*/
router.patch(
  "/applications/:id/status",
  authMiddleware,
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowed = [
        "Applied",
        "Interview",
        "Offer",
        "Rejected",
      ];

      if (!allowed.includes(status)) {
        return res
          .status(400)
          .json({ error: "Invalid status" });
      }

      const updated =
        await Application.findOneAndUpdate(
          {
            _id: req.params.id,
            userId: req.userId,
          },
          { status },
          { new: true }
        );

      if (!updated) {
        return res
          .status(404)
          .json({ error: "Not found" });
      }

      res.json(updated);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Status update failed" });
    }
  }
);

/*
|--------------------------------------------------------------------------
| SET FOLLOW-UP DATE
|--------------------------------------------------------------------------
*/
router.patch(
  "/applications/:id/followup",
  authMiddleware,
  async (req, res) => {
    try {
      const { followUpDate } = req.body;

      const updated =
        await Application.findOneAndUpdate(
          {
            _id: req.params.id,
            userId: req.userId,
          },
          { followUpDate },
          { new: true }
        );

      if (!updated) {
        return res
          .status(404)
          .json({ error: "Not found" });
      }

      res.json(updated);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Follow-up failed" });
    }
  }
);

/*
|--------------------------------------------------------------------------
| DASHBOARD ANALYTICS (INTERESTING VERSION)
|--------------------------------------------------------------------------
*/
router.get(
  "/applications/analytics",
  authMiddleware,
  async (req, res) => {
    try {
      const apps = await Application.find({
        userId: req.userId,
      }).sort({ createdAt: -1 });

      const stats = {
        total: apps.length,
        applied: 0,
        interview: 0,
        offer: 0,
        rejected: 0,
      };

      apps.forEach((a) => {
        if (a.status === "Applied") stats.applied++;
        if (a.status === "Interview") stats.interview++;
        if (a.status === "Offer") stats.offer++;
        if (a.status === "Rejected") stats.rejected++;
      });

      const interviewRate =
        stats.total > 0
          ? Math.round(
              (stats.interview / stats.total) * 100
            )
          : 0;

      const offerRate =
        stats.interview > 0
          ? Math.round(
              (stats.offer / stats.interview) * 100
            )
          : 0;

      res.json({
        stats,
        interviewRate,
        offerRate,
        recent: apps.slice(0, 5),
      });
    } catch (err) {
      res
        .status(500)
        .json({ error: "Analytics failed" });
    }
  }
);

export default router;
