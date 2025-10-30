
// Exercise 1 – Famous Paintings
// Fetch from the given JSON endpoint and populate the table.
const table = document.getElementById("paintings");

fetch("https://raw.githubusercontent.com/bpesquet/thejsway/master/resources/paintings.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Network response was not ok (${response.status})`);
    }
    return response.json();
  })
  .then((paintings) => {
    paintings.forEach(({ name, year, artist }) => {
      const tr = document.createElement("tr");
      [name, year, artist].forEach((val) => {
        const td = document.createElement("td");
        td.textContent = val;
        tr.appendChild(td);
      });
      table.appendChild(tr);
    });
  })
  .catch((err) => {
    console.error("Failed to load paintings:", err);
  });
