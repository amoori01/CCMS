import express from "express";
import { 
  getAdminDashboard, 
  getSuperAdminDashboard, 
  getAllUsers, 
  getUserById, 
  updateUserRole, 
  deleteUser, 
  getSystemStats 
} from "../controllers/adminController.js";
import { 
  requireAdmin, 
  requireSuperAdmin, 
  checkPermission 
} from "../middleware/adminMiddleware.js";

const router = express.Router();

// Admin dashboard - accessible by admin, super_admin, moderator
router.get("/superadmin_dashboard",requireSuperAdmin, getSuperAdminDashboard);

router.get("/admin_dashboard", requireAdmin, getAdminDashboard);

// User management - accessible by admin and super_admin
router.get("/users", requireSuperAdmin, getAllUsers);
router.get("/users/:id", requireAdmin, getUserById);
router.put("/users/:id/role", requireSuperAdmin, updateUserRole);
router.delete("/users/:id", requireSuperAdmin, deleteUser);

// System stats - super_admin only
router.get("/system/stats", requireSuperAdmin, getSystemStats);

// Content management - moderator, admin, super_admin
router.get("/content",requireSuperAdmin, (req, res) => {
  res.json({ message: "Content management endpoint", user: req.user });
});

// User management with specific permissions
router.post("/users", requireAdmin, checkPermission('create_user'), (req, res) => {
  res.json({ message: "Create user endpoint", user: req.user });
});

router.put("/users/:id", requireAdmin, checkPermission('update_user'), (req, res) => {
  res.json({ message: "Update user endpoint", user: req.user });
});

router.delete("/users/:id", requireSuperAdmin, checkPermission('delete_user'), (req, res) => {
  res.json({ message: "Delete user endpoint", user: req.user });
});


router.post("/system/settings", requireSuperAdmin, (req, res) => {
  res.json({ message: "System settings endpoint", user: req.user });
});


// router.get("content/superadmin/", requireSuperAdmin, (req, res) => {
//   res.json({ message: "Moderator content management", user: req.user });
// });

export default router;
