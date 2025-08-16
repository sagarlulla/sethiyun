import nc from "next-connect";
import middlewares from "../../../../middlewares";
import adminUser from "../../../../models/adminUser";

const handler = nc();
handler.use(middlewares);

handler.post(async function (req, res, next) {
  try {
    const user = await adminUser.findOne({ email: req.body.email });
    if (user) {
      if (user.validPassword(req.body.password)) {
        req.session.user = user.email;
        return res
          .status(200)
          .json({ auth: true, message: "Successfully logged in." });
      }
    }
    return res.status(404).json({ auth: false, message: "User not found!" });
  } catch (error) {
    return res.status(500).json({ auth: false, message: "Server error!" });
  }
});

export default handler;
