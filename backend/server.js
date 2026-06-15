const express = require("express");
const cors = require("cors");

const beanRoutes = require("./routes/beanRoutes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Green Bean Coffee API is running");
});

app.use("/api/beans", beanRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});