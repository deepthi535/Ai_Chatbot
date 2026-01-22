let chatHistory = [];

function saveConversation(user, bot) {
  chatHistory.push({
    user,
    bot,
    time: new Date().toLocaleString()
  });
}

function deleteHistory() {
  chatHistory = [];
  document.getElementById("history").innerHTML = "";
  alert("Chat history deleted ❌");
}
