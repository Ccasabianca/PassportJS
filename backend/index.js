require("dotenv").config();

const express = require("express");
const passport = require("passport");
const cookieSession = require("cookie-session");
const cors = require("cors");
require("./passport");
const authRoute = require("./routes/auth");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cookieSession({
    name: "session",
    keys: ["ccloud"],
    maxAge: 24 * 60 * 60 * 1000,
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);

app.use("/auth", authRoute);

app.listen(PORT, () => {
  console.log(`hello from express server localhost port ${PORT}`);
});
