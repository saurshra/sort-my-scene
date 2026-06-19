const dotenv = require("dotenv");

dotenv.config();

const app = require("./src/app.js");
const connectDB = require("./config/db.js");

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
