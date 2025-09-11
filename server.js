import jsonServer from "json-server";
import cors from "cors";
import auth from "json-server-auth";
const app = jsonServer.create();
const router = jsonServer.router("db.json");
const rules = auth.rewriter({
  "/api/v1/*": "/$1",
});
app.db = router.db;
app.use(rules);
app.use(cors());
app.use(jsonServer.bodyParser);
app.use(auth);
app.use(router);
const PORT = 3000;
app.listen(PORT,"0.0.0.0", () => {
  console.log(`JSON SERVER with Auth is running on port ${PORT}`);
});
