const chat = document.getElementById("chat");
const input = document.getElementById("input");

let conversationHistory = [];

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = `msg ${type}`;
  div.innerHTML = formatText(text);
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function formatText(text) {
  return text
    .replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
    .replace(/\*(.*?)\*/g, "<i>$1</i>");
}

async function send() {
  const q = input.value.trim();
  if (!q) return;

  addMessage(q, "user");
  input.value = "";

  addMessage("⏳ جاري التفكير...", "ai");

  try {
    const res = await fetch("https://aifreeforever.com/api/generate-ai-answer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question: q,
        tone: "friendly",
        format: "paragraph",
        file: null,
        conversationHistory: conversationHistory
      })
    });

    const data = await res.json();
    chat.lastChild.remove();

    const answer = JSON.stringify(data, null, 2);
    addMessage(answer, "ai");

    conversationHistory.push({
      question: q,
      answer: answer
    });

  } catch (e) {
    chat.lastChild.remove();
    addMessage("❌ حصل خطأ بالاتصال بالـ API", "ai");
  }
}