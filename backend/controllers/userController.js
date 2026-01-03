const User = require("../models/user");

// 1. CREATE - Create a new user
const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 2. READ - Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. UPDATE - Update a user by ID
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    // Find the user first
    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update with the data sent in req.body
    await user.update(req.body);
    res.json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 4. DELETE - Delete a user by ID
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params; // Get ID from URL
    const deleted = await User.destroy({ where: { id:id } }); // Delete where id matches

    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
};
