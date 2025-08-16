import nc from "next-connect";
import middlewares from "../../../../middlewares";

const handler = nc();
handler.use(middlewares);

handler.delete(async function (req, res) {
  try {
    if (req.session.user) {
      req.session.destroy();
      return res.status(200).json({
        auth: false,
        message: "Logged out successfully",
      });
    }
    return res.status(404).json({ auth: false, message: "Session not found!" });
  } catch (error) {
    return res.status(500).json({ auth: false, message: "Server error!" });
  }
});

export default handler;
