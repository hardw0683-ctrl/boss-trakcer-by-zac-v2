import { db, auth } from "./firebase-config.js";
import {
  ref,
  onChildAdded,
  push,
  serverTimestamp,
  get,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-database.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";

const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSendBtn = document.getElementById("chatSendBtn");

let currentUser = null;
let nickname = null;

onAuthStateChanged(auth, async (user) => {
  currentUser = user;
  if (user) {
    const userRef = ref(db, `users/${user.uid}`);
    const snapshot = await get(userRef);
    if (snapshot.exists()) {
      nickname = snapshot.val().nickname;
    }
  } else {
    nickname = null;
  }
});

const messagesRef = ref(db, "chat");

onChildAdded(messagesRef, (snapshot) => {
  const message = snapshot.val();
  const messageElement = document.createElement("div");
  messageElement.classList.add("chat-message");

  const timestamp = new Date(message.timestamp).toLocaleTimeString();

  messageElement.innerHTML = `
    <span class="message-timestamp">${timestamp}</span>
    <span class="message-user">${message.user}:</span>
    <span class="message-text">${message.text}</span>
  `;
  chatMessages.appendChild(messageElement);
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

chatSendBtn.addEventListener("click", () => {
  const messageText = chatInput.value.trim();
  if (messageText === "") {
    return;
  }

  let username = nickname || "Anonymous";

  const message = {
    user: username,
    text: messageText,
    timestamp: serverTimestamp(),
  };

  push(messagesRef, message);
  chatInput.value = "";
});

chatInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    chatSendBtn.click();
  }
});
