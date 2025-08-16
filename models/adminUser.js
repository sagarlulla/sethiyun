import { Schema, model, models } from "mongoose";
import crypto from "crypto";

const adminUserSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, "Please enter valid email!"],
      unique: [true, "User already exists!"],
    },
    first_name: {
      type: String,
      required: [true, "Please enter valid first name"],
    },
    last_name: {
      type: String,
      required: [true, "Please enter valid last name"],
    },
    role: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    salt: String,
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

adminUserSchema.pre("save", async function (next) {
  const adminUser = this;
  adminUser.salt = crypto.randomBytes(16).toString("hex");
  adminUser.password = crypto
    .pbkdf2Sync(adminUser.password, this.salt, 1000, 64, "sha512")
    .toString("hex");
  next();
});

adminUserSchema.methods.validPassword = function (password) {
  const hashedPassword = crypto
    .pbkdf2Sync(password, this.salt, 1000, 64, "sha512")
    .toString("hex");
  return this.password === hashedPassword;
};

export default models.admin_users || model("admin_users", adminUserSchema);
