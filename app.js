// Configure your GitHub OAuth App Client ID here for live OAuth redirect.
// Leave empty to use local profile preview mode on GitHub Pages.
const GITHUB_CLIENT_ID = "";
const REDIRECT_URI = window.location.origin + window.location.pathname;
const SERVER_IP = "mc.blueberry.gg";

const MODES = {
  kitpvp: {
    title: "Blueberry • KitPvP & Duel Bots",
    heading: "Classic 1.8 soup KitPvP with real Duel Bots",
    desc: "34 kits, sword blocking, Arena Wardens & Skeletons, plus Normal, Hard, Hacker, and secret NuLLBot Mineflayer duels inside a dedicated Colosseum world.",
    pills: ["34 Kits", "Dedicated Duels World", "1.8–26.4"],
    maps: "Custom Arena + Colosseum"
  },
  bedwars: {
    title: "Blueberry • BedWars",
    heading: "Fast Hypixel-style BedWars",
    desc: "16 upgraded maps with sculpted floating islands, team base banners, diamond shrine spires, emerald generators, and Chaos mode.",
    pills: ["16 Maps", "Team Banners", "Chaos Mode"],
    maps: "16 Separate Map Files"
  },
  luckybw: {
    title: "Blueberry • Lucky Block BedWars",
    heading: "Wild Lucky Block BedWars",
    desc: "Dedicated Lucky Block BedWars server with 6 custom maps, custom texture pack support, and explosive random outcomes every match.",
    pills: ["6 Maps", "Custom Pack", "Separate Server"],
    maps: "6 Separate Map Files"
  },
  skywars: {
    title: "Blueberry • Solo SkyWars",
    heading: "Normal & Insane Solo SkyWars",
    desc: "Your dedicated skywarlobby, 6 maps (Shire, Atuin, Chronos, Tribute, Aegis, Overfall), 8 kits, 10 cages, Soul Well, perks, and Doom Event.",
    pills: ["6 Maps", "10 Cages", "Soul Well"],
    maps: "6 Separate Map Files"
  },
  luckysw: {
    title: "Blueberry • Lucky Block SkyWars",
    heading: "1:1 Hypixel Lucky Block SkyWars",
    desc: "40+ outcomes including Bridge Egg, Disco Armor, Frog Potion, Meteor TNT Rain, Void Swap, and color-coded Lucky Block tiers.",
    pills: ["6 Maps", "40+ Outcomes", "Refills + Doom"],
    maps: "6 Separate Map Files"
  }
};

// Mode switcher tabs (Cutefish gallery style)
const tabs = document.querySelectorAll(".gallery-tab");
const modeTitle = document.getElementById("modeWindowTitle");
const modeHeading = document.getElementById("modeHeading");
const modeDesc = document.getElementById("modeDesc");
const modeMeta = document.getElementById("modeMeta");
const modeMaps = document.getElementById("modeMaps");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const data = MODES[tab.dataset.mode];
    if (!data) return;
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("current", active);
      t.setAttribute("aria-selected", String(active));
    });
    modeTitle.textContent = data.title;
    modeHeading.textContent = data.heading;
    modeDesc.textContent = data.desc;
    modeMaps.textContent = data.maps;
    modeMeta.innerHTML = data.pills.map((p) => `<span class="meta-pill">${p}</span>`).join("");
  });
});

// Copy server IP
const copyIpBtn = document.getElementById("copyIpBtn");
const copyBadge = document.getElementById("copyBadge");
copyIpBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SERVER_IP);
    copyBadge.textContent = "Copied!";
    setTimeout(() => (copyBadge.textContent = `Copy IP: ${SERVER_IP}`), 1800);
  } catch {
    copyBadge.textContent = SERVER_IP;
  }
});

// GitHub Auth modal
const authBtn = document.getElementById("authBtn");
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
modalClose?.addEventListener("click", closeModal);
modalCloseBg?.addEventListener("click", closeModal);

function renderUser(user) {
  if (!user) {
    authBtnText.textContent = "Sign in with GitHub";
    profileBox.classList.add("hidden");
    return;
  }
  authBtnText.textContent = user.name;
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
