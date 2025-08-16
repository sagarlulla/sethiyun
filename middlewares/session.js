import session from "express-session";
import connectMongo from "connect-mongo";

const MongoStore = connectMongo(session);

export default async function sessionMiddleware(req, res, next) {
  // Sessions setup
  const sessionStore = new MongoStore({
    mongooseConnection: req.db,
    collection: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      maxAge: 1000 * 60 * 60,
      sameSite: true,
      secure: process.env.NODE_ENV === "production",
    },
  })(req, res, next);
}
