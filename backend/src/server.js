require("dotenv").config();
const app = require("./app");
const { initDb } = require("./db");

const PORT = process.env.PORT || 3001;

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database init failed:", err.message);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  });
