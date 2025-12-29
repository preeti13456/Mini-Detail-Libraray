const express = require("express");
const cors = require("cors");

const detailsRoutes = require("./routes/details");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/", detailsRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});