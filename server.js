const express = require("express");
const app = express();
const port = 8003;

app.use(express.json());

const cors = require("cors");

app.use(
    cors({
        origin: "*",
    })
);

const studentRoutes = require("./src/students/routes");

app.use("/api/v1/students", studentRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to the Student API");
});

app.listen(port, () => console.log(`running on ${port}`));