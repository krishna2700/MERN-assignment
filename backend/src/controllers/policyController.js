import { validatePolicyInputs } from "../utils/validation.js";
import { calculateBenefits } from "../services/calculatorService.js";

export const calculatePolicy = async (req, res, next) => {
  try {
    const data = req.body;

    // Step 1 — VALIDATION
    const errors = validatePolicyInputs(data);
    if (errors.length)
      return res.status(400).json({ status: "validation_error", errors });

    // Step 2 — CALCULATION LOGIC
    const result = calculateBenefits(data);

    res.json({
      status: "success",
      result,
    });
  } catch (err) {
    next(err);
  }
};
