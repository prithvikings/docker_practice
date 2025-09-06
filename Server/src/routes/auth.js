import express from "express";
import bcrypt from "bcrypt";
const authRouter = express.Router();
import { validateSignUpData } from "../utils/validate.js";
import User from "../model/User.js";
import { userAuth } from "../middlewares/auth.js";


// Route to check authentication status
authRouter.get("/status", userAuth, (req, res) => {
  // If we reach this point, the userAuth middleware has already
  // verified the token and authenticated the user.
  res.json({ message: "Authenticated", user: req.user });
});

authRouter.post("/signup", async (req, res) => {
  try {
    // Validation of data
    validateSignUpData(req);

    const { firstName, lastName, emailId, password } = req.body;

    const existingUser = await User.findOne({ emailId });
    if (existingUser) return res.status(400).send("Email already exists");

    // Encrypt the password
    const passwordHash = await bcrypt.hash(password, 10);

    //   Creating a new instance of the User model
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });

    const savedUser = await user.save();
    const token = await savedUser.getJWT();

    res.cookie("token", token, {
  expires: new Date(Date.now() + 8 * 3600000),
  httpOnly: true,        // prevents JS access
  secure: true,          // ✅ required for HTTPS
  sameSite: "None",      // ✅ required for cross-site cookies
});


    res.json({ message: "User Added successfully!", data: savedUser });
  } catch (err) {
    res.status(400).send("ERROR : " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;

    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("Invalid credentials");
    }
    const isPasswordValid = await user.validatePassword(password);

    if (isPasswordValid) {
      const token = await user.getJWT();

      res.cookie("token", token, {
  expires: new Date(Date.now() + 8 * 3600000),
  httpOnly: true,        // prevents JS access
  secure: true,          // ✅ required for HTTPS
  sameSite: "None",      // ✅ required for cross-site cookies
});

      res.send(user);
    } else {
      throw new Error("Invalid credentials");
    }
  } catch (err) {
    res.status(400).send("ERROR : " + err.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  res.cookie("token", null, {
  expires: new Date(Date.now()),
  httpOnly: true,
  secure: true,
  sameSite: "None",
});

  res.send("Logout Successful!!");
});

export default authRouter;
