const express = require('express');
const path = require('path');
const taskRoutes = require("./routes/taskRoutes");
const logger = require("./middleware/logger");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, "public")));
app.use("/tasks", taskRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})

