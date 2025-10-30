
// Exercise 2 – GitHub Profile (uses GitHub REST API v3)
const apiBase = "https://api.github.com/users/";
const avatarP = document.getElementById("avatar");
const table = document.getElementById("profile");
const input = document.getElementById("login");
const btn = document.getElementById("lookup");

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

function clearTableKeepHeader(tbl) {
  while (tbl.rows.length > 1) tbl.deleteRow(1);
}

async function lookup() {
  const login = input.value.trim();
  if (!login) {
    alert("Enter a GitHub login.");
    input.focus();
    return;
  }
  clearTableKeepHeader(table);
  avatarP.innerHTML = "";

  try {
    const resp = await fetch(`${apiBase}${encodeURIComponent(login)}`);
    if (!resp.ok) throw new Error(`GitHub error: ${resp.status}`);
    const data = await resp.json();

    // Picture in paragraph
    const img = document.createElement("img");
    img.src = data.avatar_url;
    img.alt = `${data.login} avatar`;
    img.width = 120;
    img.height = 120;
    img.style.borderRadius = "8px";
    img.style.border = "1px solid #000";
    img.decoding = "async";
    avatarP.appendChild(img);

    // Table row
    const tr = document.createElement("tr");
    const name = data.name || "(no name)";
    const blog = data.blog ? `<a href="${data.blog}" target="_blank" rel="noopener noreferrer">${data.blog}</a>` : "(none)";
    const created = formatDate(data.created_at);

    [name, blog, created].forEach((html) => {
      const td = document.createElement("td");
      td.innerHTML = html;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  } catch (err) {
    console.error("Failed to fetch user:", err);
    alert("Could not fetch that user. See console for details.");
  }
}

btn.addEventListener("click", lookup);
input.addEventListener("keydown", (e) => { if (e.key === "Enter") lookup(); });
