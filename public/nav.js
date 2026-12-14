// nav.js - top bar: icons, logged in user and logout

// Put the icons in the top bar
function setupNav() {
  document.querySelectorAll("#topNav [data-icon]").forEach(el => {
    el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon));
  });

  document.getElementById("logoutBtn").innerHTML = icon("logout") + "<span>Logout</span>";

  // highlight the link of the current page
  document.querySelectorAll("#topNav .links a").forEach(link => {
    if (location.pathname.endsWith(link.getAttribute("href"))) {
      link.classList.add("active");
    }
  });
}

// Show the logged in user (avatar with initials + name)
async function loadUser() {
  const res = await fetch("/api/me");

  // not logged in -> go to the login page
  if (res.status === 401) {
    location.href = "/login.html";
    return;
  }

  const user = await res.json();

  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = (user.login_name[0] + user.department[0]).toUpperCase();

  const info = document.getElementById("userInfo");
  info.innerHTML = "";
  info.appendChild(avatar);
  info.appendChild(document.createTextNode(user.login_name + " (" + user.department + ")"));
}

document.getElementById("logoutBtn").onclick = async () => {
  await fetch("/api/logout", { method: "POST" });
  location.href = "/login.html";
};

setupNav();
loadUser();
