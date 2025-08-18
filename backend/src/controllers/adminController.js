import { User } from "../models/authModel.js";

// Admin dashboard
export const getAdminDashboard = async (req, res) => {
  try {
    const user = req.user;
    
    const dashboardData = {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      stats: {
        totalUsers: await User.count(),
        adminUsers: await User.count({ where: { role: 'admin' } }),
        superAdminUsers: await User.count({ where: { role: 'superadmin' } }),
      },
      permissions: getRolePermissions(user.role)
    };

    res.json(dashboardData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSuperAdminDashboard = async (req, res) => {
  try {
    const user = req.user;
    const dashboardData = {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      stats: {
        totalUsers: await User.count(),
        adminUsers: await User.count({ where: { role: 'admin' } }),
        superAdminUsers: await User.count({ where: { role: 'superadmin' } }),
      },
      permissions: getRolePermissions(user.role)
    };
    res.json(dashboardData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Get all users (admin only)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'role', 'createdAt']
    });
    
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID (admin only)
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      attributes: ['id', 'name', 'email', 'role', 'createdAt']
    });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    
    const validRoles = ['user', 'admin', 'superadmin'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ 
        message: "Invalid role. Must be one of: user, admin, super_admin" 
      });
    }
    
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    user.role = role;
    await user.save();
    
    res.json({ 
      message: "User role updated successfully", 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete user (admin only)
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    await user.destroy();
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get system stats (super admin only)
export const getSystemStats = async (req, res) => {
  try {
    const stats = {
      totalUsers: await User.count(),
      usersByRole: {
        user: await User.count({ where: { role: 'user' } }),
        admin: await User.count({ where: { role: 'admin' } }),
        super_admin: await User.count({ where: { role: 'superadmin' } })
      },
      recentUsers: await User.findAll({
        order: [['createdAt', 'DESC']],
        limit: 5,
        attributes: ['id', 'name', 'email', 'role', 'createdAt']
      })
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Helper function to get role permissions
const getRolePermissions = (role) => {
  const permissions = {
    user: ['read_own_profile', 'update_own_profile'],
    admin: ['read_users','manage_content', 'manage_system', 'read_own_profile', 'update_own_profile'],
    super_admin: ['read_users', 'create_users', 'update_users', 'delete_users', 'manage_content', 'manage_system', 'manage_admins', 'read_own_profile', 'update_own_profile']
  };
  
  return permissions[role] || permissions.user;
};
