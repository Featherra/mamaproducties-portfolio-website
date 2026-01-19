import express from "express";
import path from "path";

const app = express();
const port = 3000;

const __dirname = path.resolve(); // gets the absolute path of your project

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
