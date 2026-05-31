export async function calculator({ op, a, b }) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Both a and b must be numbers");
  }
  switch (op) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "multiply":
      return a * b;
    case "divide":
      if (b === 0) {
        throw new Error("Cannot divide by zero");
      }
      return a / b;
    default:
      return "Unsupported operation";
  }
}

export const calculateTool = {
  type: "function",
  function: {
    name: "calculator",
    description: "Performs basic arithmetic operations",
    parameters: {
      type: "object",
      properties: {
        op: {
          type: "string",
          description: "The operation to perform",
        },
        a: {
          type: "number",
          description: "The first operand",
        },
        b: {
          type: "number",
          description: "The second operand",
        },
      },
      required: ["op", "a", "b"],
    },
  },
};


