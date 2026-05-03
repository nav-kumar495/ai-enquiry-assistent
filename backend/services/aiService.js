const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getAIResponse = async (message) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an enquiry assistant for a training institute.

Answer clearly about:
- Courses
- Fees
- Duration

Keep answers short and helpful.

User: ${message}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text();
  } catch (error) {
    console.error(error);
    return "Sorry, something went wrong.";
  }
};

module.exports = { getAIResponse };