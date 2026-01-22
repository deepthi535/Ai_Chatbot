console.log("Intents loaded");

function getBotResponse(input) {
  const text = input.toLowerCase().trim();

  //Greetings 
  if (["hi", "hello", "hey", "hai"].includes(text)) {
    return "Hello 👋 How can I help you today?";
  }

  // How are you 
  if (text.includes("how are you")) {
    return "I'm doing great 😊 Thanks for asking!";
  }

  //  Name 
  if (text.includes("your name")) {
    return "I'm a simple AI chatbot built using JavaScript 🤖";
  }

  //  Numbers (1-20, 5, 10 etc.) 
  if (/^\d+(-\d+)?$/.test(text)) {
    return `You entered a number range: ${text}`;
  }

  // Math detection
  if (text.match(/[0-9]+[\+\-\*\/][0-9]+/)) {
    try {
      return `Answer is: ${eval(text)}`;
    } catch {
      return "I couldn't calculate that 😕";
    }
  }

  //  Time 
  if (text.includes("time")) {
    return `Current time is ${new Date().toLocaleTimeString()}`;
  }

  //  Date 
  if (text.includes("date")) {
    return `Today's date is ${new Date().toLocaleDateString()}`;
  }

  // Small Talk 
  if (text.includes("miss you")) {
    return "Aww 😊 I'm always here for you!";
  }

  if (text.includes("thank")) {
    return "You're welcome 💙";
  }

  // Default fallback 
  return smartFallback(text);
}

/* SMART FALLBACK (answers ANY question)*/
function smartFallback(text) {
  if (text.length < 3) {
    return "Can you please type a bit more? 🙂";
  }

  return `I may not know the exact answer to "${text}", but I'm learning every day 🤖✨`;
}
