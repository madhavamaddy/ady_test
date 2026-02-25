const Memory = require("../models/Memory");

exports.getBotReply = async (userId, message) => {
  message = message.toLowerCase();

  if (message.includes("my name is")) {
    const name = message.split("my name is")[1].trim();
    await Memory.findOneAndUpdate(
      { user: userId, key: "name" },
      { value: name },
      { upsert: true }
    );
    return `Nice to meet you, ${name}!`;
  }

  if (message.includes("what is my name")) {
    const memory = await Memory.findOne({ user: userId, key: "name" });
    return memory
      ? `Your name is ${memory.value}`
      : "I don't know your name yet.";
  }

  if (message.includes("hello") || message.includes("hi")) {
    return "Hello! How can I help you today?";
  }

  if (message.includes("bye")) {
    return "Goodbye! Take care";
  }

  return "Sorry, I didn't understand that.";
};
