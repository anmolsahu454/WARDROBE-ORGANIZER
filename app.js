const express = require("express");
const app = express();

const path = require("path");
const rootDir = require("./utils/pathUtils");
const userRouter = require("./userRoute");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));
app.use(userRouter);

app.set("view engine", "ejs");
app.set("views", "views");

const PORT = 3200;
app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
