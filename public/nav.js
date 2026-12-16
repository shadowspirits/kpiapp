// nav.js - top bar: active link, page change effect, user menu and logout

// ---------- 1. Highlight the link of the page that is open now ----------
document.querySelectorAll("#topNav .links a").forEach(link => {
  if (location.pathname.endsWith(link.getAttribute("href"))) {
    link.classList.add("active");
  }
});

// ---------- 2. Smooth page change ----------
// Fade the page out first, then open the new page (the new page fades in by CSS)
document.querySelectorAll("#topNav a").forEach(link => {
  link.addEventListener("click", event => {
    const normalClick = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey;
    if (!normalClick) return;                       // let "open in new tab" work

    event.preventDefault();
    if (link.classList.contains("active")) return;  // already on this page

    document.body.classList.add("leaving");
    setTimeout(() => { location.href = link.href; }, 200);
  });
});

// Back button: make sure the page is visible again
window.addEventListener("pageshow", () => document.body.classList.remove("leaving"));

// ---------- 3. User button with About / Help menu ----------
const userInfo = document.getElementById("userInfo");

userInfo.innerHTML = `
  <button id="userBtn" class="userBtn">
    <img class="avatar" src="icons/logged In.png" alt="">
    <span id="userName"></span>
    <span class="caret">&#9662;</span>
  </button>

  <div id="userMenu" class="userMenu">
    <div class="menuTabs">
      <button class="menuTab active" data-tab="aboutBody">About</button>
      <button class="menuTab" data-tab="helpBody">Help</button>
    </div>
    <div id="aboutBody" class="menuBody">
      <b>KPI Tracker Portal</b><br>
      Version v1.0.0
    </div>
    <div id="helpBody" class="menuBody">
      Contact with your administrator
    </div>
  </div>
`;

const userMenu = document.getElementById("userMenu");

// Open / close the menu when the user is clicked
document.getElementById("userBtn").onclick = event => {
  event.stopPropagation();
  userMenu.classList.toggle("open");
};

// Switch between the About and Help tabs
document.querySelectorAll(".menuTab").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".menuTab").forEach(t => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".menuBody").forEach(b => {
      b.style.display = (b.id === tab.dataset.tab) ? "block" : "none";
    });
  };
});

// Close the menu: click outside it, or press Escape
userMenu.onclick = event => event.stopPropagation();
document.addEventListener("click", () => userMenu.classList.remove("open"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") userMenu.classList.remove("open");
});

// ---------- 4. Show the login name (only the name, no department) ----------
// The name is remembered, so it appears at once on every page
document.getElementById("userName").textContent = sessionStorage.getItem("loginName") || "";

// Ask the server who is logged in (also sends an unknown visitor to the login page)
async function loadUser() {
  const res = await fetch("/api/me");

  // not logged in -> go to the login page
  if (res.status === 401) {
    location.href = "/login.html";
    return;
  }

  const user = await res.json();
  sessionStorage.setItem("loginName", user.login_name);
  document.getElementById("userName").textContent = user.login_name;
}

// ---------- 5. Logout button ----------
document.getElementById("logoutBtn").onclick = async () => {
  await fetch("/api/logout", { method: "POST" });
  sessionStorage.removeItem("loginName");
  location.href = "/login.html";
};

loadUser();
