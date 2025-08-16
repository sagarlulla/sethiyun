import nc from "next-connect";
import middlewares from "../../../../middlewares";
import adminUser from "../../../../models/adminUser";

const handler = nc();
handler.use(middlewares);

handler.post(async function (req, res) {
  try {
    const user = new adminUser(req.body);
    await user
      .save()
      .then((user) => {
        if (user) {
          return res.status(201).json({
            auth: true,
            message: "Account successfully created.",
          });
        }
      })
      .catch((error) => {
        if (error.keyPattern.email) {
          return res.status(400).json({
            auth: false,
            message: "User already exists!",
          });
        }
      });
  } catch (error) {
    return res.status(500).json({ auth: false, message: "Server error!" });
  }
});

export default handler;
