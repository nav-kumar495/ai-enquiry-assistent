const Lead = require("../models/Lead");
const { getAIResponse } = require("../services/aiService");

let userState = {};

const handleWhatsApp = async (req, res) => {
  const message = req.body.Body;
  const userId = req.body.From;

  if (!userState[userId]) {
    userState[userId] = { step: "initial" };
  }

  let state = userState[userId];

  if (state.step === "askName") {
    state.name = message;
    state.step = "askPhone";
    return sendReply(res, "Please enter your phone number:");
  }

  if (state.step === "askPhone") {
    state.phone = message;
    state.step = "askInterest";
    return sendReply(res, "Which course are you interested in?");
  }

  if (state.step === "askInterest") {
    state.interest = message;

    await Lead.create({
      name: state.name,
      phone: state.phone,
      interest: state.interest,
    });

    delete userState[userId];

    return sendReply(res, "Thank you! Our team will contact you soon 😊");
  }

  const aiReply = await getAIResponse(message);

  if (message.toLowerCase().includes("join")) {
    state.step = "askName";
    return sendReply(res, aiReply + "\n\nCan I have your name?");
  }

  return sendReply(res, aiReply);
};

const sendReply = (res, msg) => {
  const twiml = `
    <Response>
      <Message>${msg}</Message>
    </Response>
  `;
  res.set("Content-Type", "text/xml");
  res.send(twiml);
};

module.exports = { handleWhatsApp };