const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register User
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name?.trim() || !email?.trim() || !password || password.length < 8) {
      return res.status(400).json({ success: false, message: "Name, valid email, and a password of at least 8 characters are required." });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      phone: phone?.trim(),
      address: address?.trim(),
    });

    // Remove password hash from the public response
    user.password = undefined;

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Login User
const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ success: false, message: "Server authentication is not configured." });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Remove password hash from the response
    user.password = undefined;

    res.json({
      success: true,
      message: "Login Successful",
      token,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// Update User Profile
const updateProfile = async (req, res) => {
  try {
    const { name, email, address, phone, profileImage } = req.body;
    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({ success: false, message: "Name and email are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail, _id: { $ne: req.user.id } });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "That email address is already in use." });
    }

    if (profileImage !== undefined && profileImage !== "" &&
        (!/^data:image\/(png|jpeg|webp);base64,/.test(profileImage) || profileImage.length > 1400000)) {
      return res.status(400).json({ success: false, message: "Choose a PNG, JPG, or WebP image under 1 MB." });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: {
        name: name.trim(),
        email: normalizedEmail,
        address: typeof address === "string" ? address.trim() : "",
        phone: typeof phone === "string" ? phone.trim() : "",
        ...(profileImage !== undefined ? { profileImage } : {}),
      } },
      { new: true, runValidators: true, select: "-password" }
    );

    if (!user) return res.status(404).json({ success: false, message: "Account not found." });
    return res.json({ success: true, message: "Profile updated successfully.", user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  updateProfile,
};