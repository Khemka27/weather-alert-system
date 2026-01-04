const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const alertRoutes = require("./routes/alertRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/weather", weatherRoutes);
app.use("/alerts", alertRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
