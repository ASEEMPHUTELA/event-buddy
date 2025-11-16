const { Users } = require("../models/index");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("../../config/config");

const register = async (data) => {
  const { name, email, password, role } = data;
  if (!email) return null;

  const existingUser = await Users.findOne({ where: { email } });
  if (existingUser) return null;

  // hashing password to store in database
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await Users.create({
    name,
    email,
    password: hashedPassword,
    role,
  });

  return user;
};

const login = async (data) => {
  const { email, password } = data;
  const user = await Users.findOne({ where: { email } });

  // if user not found, return null
  if (!user) return null;

  // verifying if entered password is correct
  const match = await bcrypt.compare(password, user.password);

  if (!match) return null;

  const token = jwt.sign(
    { user_id: user.id, user_role: user.role },
    config.JWT_SECRET,
    { expiresIn: "1d" }
  );
  // NOW RETURN THE USER OBJECT TOO
  return { token, userRole: user.role, user };
};

module.exports = { register, login };
