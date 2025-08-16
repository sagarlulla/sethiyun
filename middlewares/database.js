import mongoose from "mongoose";

export default async function database(req, res, next) {
  if (!mongoose.connections[0].readyState) {
    const dbConfigs = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
    };
    // const db = await mongoose.createConnection(process.env.MONGO_URI, dbConfigs);
    await mongoose.connect(process.env.MONGO_URI, dbConfigs);
  }
  req.db = mongoose.connection;
  return next();
}
