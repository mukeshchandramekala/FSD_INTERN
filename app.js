const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello Mukesh! Express Server Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
// Login feature development