const { getBotReply } = require("../services/botService");

exports.chat = async (req, res) => {
  const { message } = req.body;
  const userId = req.user.id;

  const reply = await getBotReply(userId, message);

  res.json({
    user: message,
    bot: reply,
  });
};
