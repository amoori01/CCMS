import jwt from "jsonwebtoken";
import { User } from "../models/authModel.js";

export const requireRole = (roles) => {
  return async (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      
      if (!token) {
        return res.status(401).json({ message: "No token provided" });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findByPk(decoded.id);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (!roles.includes(user.role)) {
        return res.status(403).json({ 
          message: `Access denied. Required role: ${roles.join(" or ")}` 
        });
      }

      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid token" });
    }
  };
};

export const requireAdmin = requireRole(['admin']);
export const requireSuperAdmin = requireRole(['superadmin']);
// export const requireModerator = requireRole(['admin', 'super_admin']);
export const checkPermission = (permission) => {
  return async (req, res, next) => {
    try {
      const user = req.user;
      
      if (!user) {
        return res.status(401).json({ message: "User not authenticated" });
      }

      const permissions = {
        admin: ['create_user', 'read_user', 'update_user', 'delete_user', 'manage_content'],
        super_admin: ['create_user', 'read_user', 'update_user', 'delete_user', 'manage_content', 'manage_system'],
      };

      const userPermissions = permissions[user.role] || [];
      
      if (!userPermissions.includes(permission)) {
        return res.status(403).json({ 
          message: `Permission denied. Required: ${permission}` 
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({ message: "Server error" });
    }
  };
};
