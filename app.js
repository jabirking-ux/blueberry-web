// Configure your GitHub OAuth App Client ID here for live OAuth redirect.
const GITHUB_CLIENT_ID = "";
const REDIRECT_URI = window.location.origin + window.location.pathname;
const SERVER_IP = "lotion-controlling.tun.ply.gg";

const MODES = {
  kitpvp: {
    tb: "KitPvP",
    title: "KitPvP & Duel Bots",
    heading: "Classic 1.8 soup KitPvP with real Duel Bots",
    desc: "34 kits, sword blocking, Arena Wardens & Skeletons, plus Normal, Hard, Hacker, and secret NuLLBot Mineflayer duels inside a dedicated Colosseum world.",
    pills: ["34 Kits", "Colosseum Arena", "$0 Forever"]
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

// CutefishOS Dock switcher
const dockItems = document.querySelectorAll(".dock-item");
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
    tbMode.textContent = data.tb;
    modeTitle.textContent = data.title;
    modeHeading.textContent = data.heading;
    modeDesc.textContent = data.desc;
    modeMeta.innerHTML = data.pills.map((p) => `<span>${p}</span>`).join("");
  });
});

// Copy IP
const copyIpBtn = document.getElementById("copyIpBtn");
const copyBadge = document.getElementById("copyBadge");
copyIpBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SERVER_IP);
    copyBadge.textContent = "Copied!";
    setTimeout(() => (copyBadge.textContent = "Copy IP"), 1800);
  } catch {
    copyBadge.textContent = SERVER_IP;
  }
});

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
    alert("Set GITHUB_CLIENT_ID in app.js with your GitHub OAuth App ID to enable live OAuth login.");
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
});

signOutBtn?.addEventListener("click", () => {
  localStorage.removeItem("blueberry_user");
  renderUser(null);
});

try {
  const saved = JSON.parse(localStorage.getItem("blueberry_user") || "null");
  if (saved) renderUser(saved);
} catch {
  localStorage.removeItem("blueberry_user");
}
