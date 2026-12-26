// Configure your GitHub OAuth App Client ID here for live OAuth redirect.
const GITHUB_CLIENT_ID = "";
const REDIRECT_URI = window.location.origin + window.location.pathname;
const SERVER_IP = "lotion-controlling.tun.ply.gg";

const MODES = {
  kitpvp: {
    tb: "KitPvP",
    title: "KitPvP & Duel Bots",
    heading: "Classic 1.8 soup KitPvP with real Duel Bots",
    desc: "34 kits, sword blocking, Arena Wardens & Skeletons, live Top 10 leaderboards, plus Normal, Hard, Hacker, and secret NuLLBot Mineflayer duels.",
    pills: ["34 Kits", "Colosseum Arena", "Live Leaderboards"]
  },
  bedwars: {
    tb: "BedWars",
    title: "BedWars",
    heading: "Fast Hypixel-style BedWars",
    desc: "16 upgraded maps with sculpted floating islands, team base banners, diamond shrine spires, emerald generators, and Chaos mode.",
    pills: ["16 Maps", "Team Banners", "Chaos Mode"]
  },
  luckybw: {
    tb: "Lucky BedWars",
    title: "Lucky Block BedWars",
    heading: "Wild Lucky Block BedWars",
    desc: "Dedicated Lucky Block BedWars server with 6 custom maps, custom texture pack support, and explosive random outcomes every match.",
    pills: ["6 Maps", "Custom Pack", "Separate Server"]
  },
  skywars: {
    tb: "SkyWars",
    title: "Solo SkyWars",
    heading: "Normal & Insane Solo SkyWars",
    desc: "Uses your separate skywarlobby, 6 maps (Shire, Atuin, Chronos, Tribute, Aegis, Overfall), 8 kits, 10 cages, Soul Well, perks, and Doom Event.",
    pills: ["6 Maps", "10 Cages", "Soul Well"]
  },
  luckysw: {
    tb: "Lucky SkyWars",
    title: "Lucky Block SkyWars",
    heading: "1:1 Hypixel Lucky Block SkyWars",
    desc: "40+ outcomes including Bridge Egg, Disco Armor, Frog Potion, Meteor TNT Rain, Void Swap, and color-coded Lucky Block tiers.",
    pills: ["6 Maps", "40+ Outcomes", "Refills + Doom"]
  }
};

const MAPS = {
  bw: ["Acropolis", "Atlantis", "Castle", "Crystal Cave", "Cyberpunk", "Glacier", "Jungle", "Lighthouse",
       "Mushroom", "Orchestra", "Sakura", "Sandcastle", "Space Station", "Speedway", "Steampunk", "Volcano"],
  lbbw: ["Candy Carnival", "Emerald Oasis", "Fortune Temple", "Golden Vault", "Prism Citadel", "Rainbow Sky"],
  sw: ["Shire", "Atuin", "Chronos", "Tribute", "Aegis", "Overfall"],
  lbsw: ["Rainbow Mesa", "Lucky Shrine", "Starlight Ruins", "Emerald Spire", "Magma Keep", "Cloud Citadel"]
};

// Live desktop topbar clock
const tbClock = document.getElementById("tbClock");
function updateClock() {
  if (!tbClock) return;
  const now = new Date();
  tbClock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
updateClock();
setInterval(updateClock, 30000);

// Theme toggle
const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("blueberry_theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
themeBtn?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const next = cur ? (cur === "dark" ? "light" : "dark") : (prefersDark ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("blueberry_theme", next);
});

// Toast helper
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2200);
}

// CutefishOS Dock switcher with smooth window transition
const dockItems = document.querySelectorAll(".dock-item");
const appWindow = document.getElementById("appWindow");
const tbMode = document.getElementById("tbMode");
const modeTitle = document.getElementById("modeWindowTitle");
const modeHeading = document.getElementById("modeHeading");
const modeDesc = document.getElementById("modeDesc");
const modeMeta = document.getElementById("modeMeta");

dockItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = MODES[btn.dataset.mode];
    if (!data) return;
    dockItems.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("current", active);
      b.setAttribute("aria-selected", String(active));
    });
    appWindow?.classList.add("switching");
    setTimeout(() => {
      tbMode.textContent = data.tb;
      modeTitle.textContent = data.title;
      modeHeading.textContent = data.heading;
      modeDesc.textContent = data.desc;
      modeMeta.innerHTML = data.pills.map((p) => `<span>${p}</span>`).join("");
      appWindow?.classList.remove("switching");
    }, 130);
  });
});

// Map chip tabs
const mapTabs = document.querySelectorAll(".map-tab");
const mapChips = document.getElementById("mapChips");
function renderMaps(key) {
  if (!mapChips || !MAPS[key]) return;
  mapChips.innerHTML = MAPS[key].map((name) => `<span class="map-chip">${name}</span>`).join("");
}
renderMaps("bw");
mapTabs.forEach((t) => {
  t.addEventListener("click", () => {
    mapTabs.forEach((x) => x.classList.toggle("current", x === t));
    renderMaps(t.dataset.mapgroup);
  });
});

// Copy IP buttons
async function copyIp(badgeEl) {
  try {
    await navigator.clipboard.writeText(SERVER_IP);
    showToast(`Copied ${SERVER_IP}`);
    if (badgeEl) {
      const old = badgeEl.textContent;
      badgeEl.textContent = "Copied!";
      setTimeout(() => (badgeEl.textContent = old), 1800);
    }
  } catch {
    showToast(SERVER_IP);
  }
}
document.getElementById("copyIpBtn")?.addEventListener("click", () => copyIp(document.getElementById("copyBadge")));
document.getElementById("copyIpBtn2")?.addEventListener("click", () => copyIp(document.getElementById("copyIpBtn2")));

// GitHub Auth modal
const authBtn = document.getElementById("authBtn");
const heroAuthBtn = document.getElementById("heroAuthBtn");
const authBtnText = document.getElementById("authBtnText");
const authModal = document.getElementById("authModal");
const modalClose = document.getElementById("modalClose");
const modalCloseBg = document.getElementById("modalCloseBg");
const ghOauthStart = document.getElementById("ghOauthStart");
const demoSignIn = document.getElementById("demoSignIn");
const profileBox = document.getElementById("profileBox");
const profileName = document.getElementById("profileName");
const profileSub = document.getElementById("profileSub");
const profileAvatar = document.getElementById("profileAvatar");
const signOutBtn = document.getElementById("signOutBtn");

function openModal() { authModal.classList.remove("hidden"); }
function closeModal() { authModal.classList.add("hidden"); }

authBtn?.addEventListener("click", openModal);
heroAuthBtn?.addEventListener("click", openModal);
modalClose?.addEventListener("click", closeModal);
modalCloseBg?.addEventListener("click", closeModal);

function renderUser(user) {
  if (!user) {
    authBtnText.textContent = "";
    heroAuthBtn.textContent = "Sign in with GitHub";
    profileBox.classList.add("hidden");
    return;
  }
  authBtnText.textContent = user.name;
  heroAuthBtn.textContent = `Signed in: ${user.name}`;
  profileName.textContent = user.name;
  profileSub.textContent = user.note;
  profileAvatar.textContent = user.name.charAt(0).toUpperCase();
  profileBox.classList.remove("hidden");
}

ghOauthStart?.addEventListener("click", () => {
  if (!GITHUB_CLIENT_ID) {
    showToast("Add GITHUB_CLIENT_ID in app.js for live OAuth");
    return;
  }
  const state = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  sessionStorage.setItem("gh_oauth_state", state);
  window.location.href = `https://github.com/login/oauth/authorize?client_id=${encodeURIComponent(GITHUB_CLIENT_ID)}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=read:user&state=${encodeURIComponent(state)}`;
});

demoSignIn?.addEventListener("click", () => {
  const user = { name: "jabirDx", note: "Local preview profile (no credentials stored)" };
  localStorage.setItem("blueberry_user", JSON.stringify(user));
  renderUser(user);
  showToast("Signed in locally as jabirDx");
});

signOutBtn?.addEventListener("click", () => {
  localStorage.removeItem("blueberry_user");
  renderUser(null);
  showToast("Signed out");
});

try {
  const saved = JSON.parse(localStorage.getItem("blueberry_user") || "null");
  if (saved) renderUser(saved);
} catch {
  localStorage.removeItem("blueberry_user");
}
