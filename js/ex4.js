
// Exercise 4 – FormData key/value pairs
const form = document.getElementById("demoForm");
const table = document.getElementById("kvTable");

function renderKV(entries) {
  while (table.rows.length > 1) table.deleteRow(1);
  for (const [k, v] of entries) {
    const tr = document.createElement("tr");
    const tdK = document.createElement("td"); tdK.textContent = k;
    const tdV = document.createElement("td"); tdV.textContent = v;
    tr.append(tdK, tdV);
    table.appendChild(tr);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const entries = [...fd.entries()];
  renderKV(entries);
});
