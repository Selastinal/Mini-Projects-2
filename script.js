function showEmoji() {
  const emotionInput = document.getElementById("emotionInput").value.trim().toLowerCase();
  const emojiResult = document.getElementById("emojiResult");
  const message = document.getElementById("message");

  const emotions = {
    happy: "😊",
    sad: "😢",
    angry: "😡",
    love: "❤️",
    surprised: "😲",
    tired: "🥱",
    cool: "😎",
    confused: "😕",
    scared: "😨",
    laugh: "😂",
    sleepy: "😴",
    bored: "😐",
  };

  if (emotionInput === "") {
    emojiResult.textContent = "🤔";
    message.textContent = "Please enter an emotion.";
  } else if (emotions[emotionInput]) {
    emojiResult.textContent = emotions[emotionInput];
    message.textContent = `You are feeling ${emotionInput}!`;
  } else {
    emojiResult.textContent = "❓";
    message.textContent = "Sorry, I don't know that emotion yet!";
  }
}
