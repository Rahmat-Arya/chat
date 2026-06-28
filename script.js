const fileInput = document.getElementById("fileInput");
const chat = document.getElementById("chat");
const fileInfo = document.getElementById("fileInfo");

fileInput.addEventListener("change", () => {
  if (!fileInput.files.length) return;

  const file = fileInput.files[0];
  fileInfo.textContent = file.name;

  const reader = new FileReader();
  reader.onload = e => parseChat(e.target.result);
  reader.readAsText(file);
});

function parseChat(text) {
  chat.innerHTML = "";
  let lastDate = "";

  const lines = text.split("\n");

  lines.forEach(line => {
    const match = line.match(
      /^(\d{1,2}\/\d{1,2}\/\d{2}) (\d{2}\.\d{2}) - (.*?): (.*)$/
    );
    if (!match) return;

    const [, date, time, sender, message] = match;

    if (date !== lastDate) {
      const dateDiv = document.createElement("div");
      dateDiv.className = "date";
      dateDiv.textContent = formatDate(date);
      chat.appendChild(dateDiv);
      lastDate = date;
    }

    const msg = document.createElement("div");
    msg.className =
      "message " + (sender.includes("?siapa?") ? "right" : "left");

    msg.innerHTML = `
      <div class="sender">${sender}</div>
      <div>${escapeHTML(message)}</div>
      <div class="time">${time}</div>
    `;

    chat.appendChild(msg);
  });

  chat.scrollTo({ top: chat.scrollHeight, behavior: "smooth" });
}

function formatDate(date) {
  const [d, m, y] = date.split("/");
  const bulan = [
    "Januari","Februari","Maret","April","Mei","Juni",
    "Juli","Agustus","September","Oktober","November","Desember"
  ];
  return `${d} ${bulan[m - 1]} 20${y}`;
}

function escapeHTML(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}