const resultRoutes =
require("./routes/resultRoutes");
const express = require("express");
const cors = require("cors");

require("./config/db");

const authRoutes = require("./routes/authRoutes");
const voteRoutes =
require("./routes/voteRoutes");

const dashboardRoutes =
require("./routes/dashboardRoutes");

const auditRoutes =
require("./routes/auditRoutes");

const passwordRoutes =
require("./routes/passwordRoutes");

const app = express();

/* Middleware */

app.use(cors());

app.use(express.json());

app.use(
    "/api/vote",
    voteRoutes
);

// app.use(express.json());

/* Routes */

app.use("/api/auth", authRoutes);
app.use("/api/vote", voteRoutes);
app.use(
    "/api/results",
    resultRoutes
);

app.use(
    "/api/dashboard",
    dashboardRoutes
);

app.use(
    "/api/audit",
    auditRoutes
);

app.use(
    "/api/password",
    passwordRoutes
);

/* Test Route */

app.get("/", (req, res) => {

    res.send(
        "E-Voting Backend Running"
    );

});

/* Server */

const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `Server Running On Port ${PORT}`
    );

});

app.get("/test", (req, res) => {

    res.json({
        message: "Backend Working"
    });

});

app.get("/test-voter", (req, res) => {

    const db = require("./config/db");

    db.query(
        "SELECT * FROM voters",
        (err, result) => {

            if(err){

                return res.json(err);

            }

            res.json(result);

        }
    );

});