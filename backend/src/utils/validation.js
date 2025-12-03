export const validatePolicyInputs = (data) => {
  const errors = [];

  if (!data.premium || data.premium <= 0) {
    errors.push("Premium must be greater than 0");
  }

  if (!data.term || data.term <= 0 || data.term > 50) {
    errors.push("Term must be between 1 and 50");
  }

  if (!data.age || data.age < 18 || data.age > 65) {
    errors.push("Age must be between 18 and 65");
  }

  if (!data.policyType) {
    errors.push("Policy type is required");
  }

  if (data.sumAssured <= 0) {
    errors.push("Sum assured must be greater than 0");
  }

  return errors;
};
