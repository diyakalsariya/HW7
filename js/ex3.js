
// Exercise 3 – Send JSON to server
const nameInput = document.getElementById("yourName");
const countryInput = document.getElementById("countryName");
const yearInput = document.getElementById("yearVisited");
const addBtn = document.getElementById("addCountry");
const sendBtn = document.getElementById("send");
const table = document.getElementById("countriesTable");
const resultDiv = document.getElementById("result");

/** @type {{name:string, countries:{name:string, year:number}[]}} */
const payload = { name: "", countries: [] };

function renderTable() {
  while (table.rows.length > 1) table.deleteRow(1);
  payload.countries.forEach((c, idx) => {
    const tr = document.createElement("tr");
    const tdName = document.createElement("td"); tdName.textContent = c.name;
    const tdYear = document.createElement("td"); tdYear.textContent = c.year;
    const tdRm = document.createElement("td");
    const rm = document.createElement("button");
    rm.textContent = "Remove";
    rm.className = "btn";
    rm.addEventListener("click", () => { payload.countries.splice(idx, 1); renderTable(); });
    tdRm.appendChild(rm);
    tr.append(tdName, tdYear, tdRm);
    table.appendChild(tr);
  });
}

addBtn.addEventListener("click", () => {
  const n = countryInput.value.trim();
  const y = parseInt(yearInput.value, 10);
  if (!n || !Number.isInteger(y)) {
    alert("Enter a country and a valid year.");
    return;
  }
  payload.countries.push({ name: n, year: y });
  countryInput.value = ""; yearInput.value = "";
  renderTable();
});

sendBtn.addEventListener("click", async () => {
  payload.name = nameInput.value.trim() || "Anonymous";
  resultDiv.textContent = "Sending...";
  try {
    const resp = await fetch("https://thejsway-server.herokuapp.com/api/countries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const text = await resp.text();
    console.log("Server response:", text);
    resultDiv.textContent = text;
  } catch (err) {
    console.error("Request failed:", err);
    resultDiv.textContent = "Request failed (see console). The demo server may be unavailable.";
  }
});

renderTable();
