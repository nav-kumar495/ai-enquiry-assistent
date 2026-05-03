const chatBox = document.getElementById("chat-box");
const input = document.getElementById("input");

const userId = "user123";

function appendMessage(sender, text) {
  const div = document.createElement("div");
  div.innerHTML = `<b>${sender}:</b> ${text}`;
  chatBox.appendChild(div);
}

async function sendMessage() {
  const message = input.value;
  appendMessage("You", message);

  const res = await fetch("http://localhost:5000/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, userId }),
  });

  const data = await res.json();
  appendMessage("Bot", data.reply);

  input.value = "";
}