const input = document.getElementById("input");
const messages = document.getElementById("messages");
const historyDiv = document.getElementById("history");

function send() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");

  const reply = getBotResponse(text);
  setTimeout(() => {
    addMessage(reply, "bot");
    saveConversation(text, reply);
    showHistory();
  }, 300);

  input.value = "";
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerText = text;

  msg.appendChild(bubble);
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function newChat() {
  messages.innerHTML = "";
}

function showHistory() {
  historyDiv.innerHTML = "";
  chatHistory.forEach((c, i) => {
    const p = document.createElement("p");
    p.innerText = `${i + 1}. ${c.user}`;
    historyDiv.appendChild(p);
  });
}
