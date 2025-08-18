import express from "express"
import { registerUser, loginUser } from "../controllers/authController.js"
import { protect } from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/register", registerUser)
router.post("/login", loginUser)

router.get("/profile", protect, async (req, res) => {
  try {
    res.json({ 
      message: "Welcome user", 
      user: {
        id: req.user.id
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router
