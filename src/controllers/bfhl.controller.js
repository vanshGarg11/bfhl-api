import {
  fibonacci,
  filterPrimes,
  calculateLCM,
  calculateHCF
} from "../services/math.service.js";
import { askAI } from "../services/ai.service.js";

export const handleBFHL = async (req, res) => {
  try {
    // Check if body exists
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ is_success: false, error: "Empty request body" });
    }

    const key = Object.keys(req.body)[0];
    let data;

    switch (key) {
      case "fibonacci":
        data = fibonacci(req.body.fibonacci);
        break;
      case "prime":
        data = filterPrimes(req.body.prime);
        break;
      case "lcm":
        data = calculateLCM(req.body.lcm);
        break;
      case "hcf":
        data = calculateHCF(req.body.hcf);
        break;
      case "AI":
        data = await askAI(req.body.AI);
        break;
      default:
        return res.status(400).json({ is_success: false, error: "Invalid key provided" });
    }

    return res.status(200).json({
      is_success: true,
      official_email: process.env.OFFICIAL_EMAIL,
      data
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false,
      error: err.message
    });
  }
};