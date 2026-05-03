const Lead = require("../models/Lead");
const { getAIResponse } = require("../services/aiService");

let userState = {};

const handleChat = async (req, res) => {
  const { message, userId } = req.body;

  if (!userState[userId]) {
    userState[userId] = { step: "initial" };
  }

  let state = userState[userId];

  if (state.step === "askName") {
    state.name = message;
    state.step = "askPhone";
    return res.json({ reply: "Please enter your phone number:" });
  }

  if (state.step === "askPhone") {
    state.phone = message;
    state.step = "askInterest";
    return res.json({ reply: "Which course are you interested in?" });
  }

  if (state.step === "askInterest") {
    state.interest = message;

    await Lead.create({
      name: state.name,
      phone: state.phone,
      interest: state.interest,
    });

    delete userState[userId];

    return res.json({
      reply: "Thank you! Our team will contact you soon 😊",
    });
  }

  const aiReply = await getAIResponse(message);

  if (message.includes("course") || message.includes("join")) {
    state.step = "askName";
    return res.json({
      reply: aiReply + "\n\nCan I have your name?",
    });
  }

  return res.json({ reply: aiReply });
};

module.exports = { handleChat };