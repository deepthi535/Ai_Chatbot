console.log("Export loaded");

// Get chat history from localStorage
function getChatHistory() {
  return JSON.parse(localStorage.getItem("chatHistory")) || [];
}

/*  CSV EXPORT  */
function exportCSV() {
  const history = getChatHistory();
  if (history.length === 0) {
    alert("No chat history to export");
    return;
  }

  let csv = "Sender,Message,Time\n";
  history.forEach(h => {
    csv += `${h.sender},"${h.message.replace(/"/g, '""')}",${h.time}\n`;
  });

  downloadFile(csv, "chat_history.csv", "text/csv");
}

/* EXCEL EXPORT */
function exportExcel() {
  const history = getChatHistory();
  if (history.length === 0) {
    alert("No chat history to export");
    return;
  }

  let table = `
    <table border="1">
      <tr>
        <th>Sender</th>
        <th>Message</th>
        <th>Time</th>
      </tr>
  `;

  history.forEach(h => {
    table += `
      <tr>
        <td>${h.sender}</td>
        <td>${h.message}</td>
        <td>${h.time}</td>
      </tr>
    `;
  });

  table += "</table>";

  downloadFile(table, "chat_history.xls", "application/vnd.ms-excel");
}

/*  PDF EXPORT  */
function exportPDF() {
  const history = getChatHistory();
  if (history.length === 0) {
    alert("No chat history to export");
    return;
  }

  let content = "Chat History\n\n";
  history.forEach(h => {
    content += `[${h.time}] ${h.sender}: ${h.message}\n\n`;
  });

  const win = window.open("", "", "width=800,height=600");
  win.document.write(`<pre>${content}</pre>`);
  win.print();
  win.close();
}

/*DOWNLOAD*/
function downloadFile(data, filename, type) {
  const blob = new Blob([data], { type });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}
