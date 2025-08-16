import nc from "next-connect";
import database from "./database";
import session from "./session";

const middleware = nc({
  onError(error, req, res) {
    res.status(501).json({ error: error.message });
  },
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method ${req.method} not allowed!` });
  },
});

middleware.use(database);
middleware.use(session);

export default middleware;
