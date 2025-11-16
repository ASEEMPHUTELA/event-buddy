// server/src/controllers/auth.controller.js
const { register, login } = require("../services/auth.services.js");

const registerController = async (req, res, next) => {
  try {
    let { name, email, password, role } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ msg: "Missing required fields: name, email, password" });
    }

    // Normalize inputs
    name = String(name).trim();
    email = String(email).trim().toLowerCase();
    role = role ? String(role).trim() : "user";

    const user = await register({ name, email, password, role });

    if (!user) {
      return res.status(409).json({ msg: "User already exists" });
    }

    return res.status(201).json({ msg: "User created successfully" });
  } catch (err) {
    next(err);
  }
};

const loginController = async (req, res, next) => {
  try {
    const { email: rawEmail, password } = req.body;
    if (!rawEmail || !password) {
      return res.status(400).json({ message: "Missing email or password" });
    }

    const email = String(rawEmail).trim().toLowerCase();

    // Expect login() to return { token, userRole, user } now!
    const { token, userRole, user } = await login({ email, password });

    if (!token || !user)
      return res.status(401).json({ message: "Invalid credentials" });

    // Set login JWT cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // set true in prod (HTTPS)
      sameSite: "Strict",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // IMPORTANT: Return user id (and email) that frontend expects!
    return res.status(200).json({
      message: "logged in successfully",
      userRole,
      id: user.id, // <-- Your user ID value!
      email: user.email, // <-- For reference/optional use
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { registerController, loginController };
