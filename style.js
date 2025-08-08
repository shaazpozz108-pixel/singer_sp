// script.js
const celebName = "Shah Rukh Khan";
const celebDP = "images/srk.jpg"; // Make sure the image exists
const replies = [
  "Hi Shahzad! How are you doing?",
  "That's great to hear!",
  "Let me know when we can catch up.",
  "I really appreciate your support!",
  "Working on a new film currently!",
  "Have you seen my latest movie?"
];

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("send-btn").addEventListener("click", sendMsg);
  document.getElementById("user-input").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMsg();
    }
  });
});

function sendMsg() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");
  const msg = input.value.trim();
  if (msg === "") return;

  const userMessage = document.createElement("div");
  userMessage.className = "msg user";
  userMessage.innerHTML = `<b>Shahzad:</b> ${msg}`;
  chatBox.appendChild(userMessage);
  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {
    const reply = replies[Math.floor(Math.random() * replies.length)];
    const celebMessage = document.createElement("div");
    celebMessage.className = "msg celeb";
    celebMessage.innerHTML = `<b>${celebName}:</b> ${reply}`;
    chatBox.appendChild(celebMessage);
    playVoice(celebName);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 1000);
}

function playVoice(name) {
  const voiceMap = {
    "Shah Rukh Khan": "voices/shahrukh_voice.mp3"
  };

  if (voiceMap[name]) {
    const audio = new Audio(voiceMap[name]);
    audio.play();
  }
}
