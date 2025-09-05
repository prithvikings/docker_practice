import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const { Schema } = mongoose;

const userSchema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  emailId: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  ref: { type: Schema.Types.ObjectId, ref: "Todo" }
});

userSchema.methods.getJWT = async function () {
  const user = this;

  const token = await jwt.sign({ userId: user._id }, "ToDo_Secret", {
    expiresIn: "7d",
  });

  return token;
};


userSchema.methods.validatePassword = async function (passwordInputByUser) {
  const user = this;
  const passwordHash = user.password;

  const isPasswordValid = await bcrypt.compare(
    passwordInputByUser,
    passwordHash
  );

  return isPasswordValid;
};

export default mongoose.model("User", userSchema);
