const chatBox = document.getElementById('chat-box');

const voices = {
  hanan: 'voices/hanan.mp3',
  dabzee: 'voices/dabzee.mp3',
  faheem: 'voices/faheem.mp3',
  shaji: 'voices/shaji.mp3'
};

const imageMap = {
  hanan: 'hanan.jpg',
  dabzee: 'dabzee.jpg',
  faheem: 'faheem.jpg',
  shaji: 'shaji.jpg'
};

const names = {
  hanan: 'Hanan Shah',
  dabzee: 'Dabzee',
  faheem: 'Faheem Abdullah',
  shaji: 'Pala Shaji'
};

const randomCeleb = () => {
  const keys = Object.keys(voices);
  return keys[Math.floor(Math.random() * keys.length)];
};

function sendMessage() {
  const input = document.getElementById('message-input');
  const text = input.value.trim();
  if (text === '') return;

  const userMsg = document.createElement('div');
  userMsg.classList.add('message', 'user');
  userMsg.innerHTML = `<div class="msg">${text}</div>`;
  chatBox.appendChild(userMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
  input.value = '';

  setTimeout(() => {
    const celeb = randomCeleb();
    const celebMsg = document.createElement('div');
    celebMsg.classList.add('message', 'celeb');
    celebMsg.innerHTML = `
      <img src="images/${imageMap[celeb]}" class="chat-pic" />
      <div class="voice">
        <strong>${names[celeb]}:</strong><br />
        <audio controls src="voices/${voices[celeb]}"></audio>
      </div>
    `;
    chatBox.appendChild(celebMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 1000);
}
