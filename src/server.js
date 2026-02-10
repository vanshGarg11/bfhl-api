import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import healthRoutes from "./routes/health.routes.js";
import bfhlRoutes from "./routes/bfhl.routes.js";

app.use("/health", healthRoutes);
app.use("/bfhl", bfhlRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Gemini key loaded:", !!process.env.GEMINI_API_KEY);
  console.log(`Server running on port ${PORT}`);
});
