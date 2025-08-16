import nc from "next-connect";
import middlewares from "../../../../middlewares";
// import adminUser from "../../../../models/adminUser";

const handler = nc();
handler.use(middlewares);

handler.get(async function (req, res) {
  try {
    if (req.session.user) {
      return res.status(200).json({ auth: true, user: req.session.user });
    }
    return res.status(403).json({ auth: false, message: "Sign in to get info!" });
  } catch (error) {
    return res.status(500).json({ auth: false, message: "Server error!" });
  }
});

export default handler;
