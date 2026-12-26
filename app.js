// Configure your GitHub OAuth App Client ID here for live OAuth redirect.
const GITHUB_CLIENT_ID = "Ov23li6wAvLmiSxzA1Nv";
const REDIRECT_URI = "https://jabirking-ux.github.io/blueberry-web/callback.html";
const SERVER_IP = "lotion-controlling.tun.ply.gg";

const MODES = {
  kitpvp: {
    tb: "KitPvP",
    title: "KitPvP & Duel Bots",
    heading: "Classic 1.8 soup KitPvP with real Duel Bots",
    desc: "34 kits, sword blocking, Arena Wardens & Skeletons, live Top 10 leaderboards, plus Normal, Hard, and Hacker Mineflayer duels.",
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
  themeBtn.classList.remove("spin");
  void themeBtn.offsetWidth;
  themeBtn.classList.add("spin");
});

// Toast helper (smooth exit)
const toast = document.getElementById("toast");
let toastTimer;
let toastHideTimer;
function showToast(msg) {
  if (!toast) return;
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  toast.textContent = msg;
  toast.classList.remove("hidden", "hiding");
  toastTimer = setTimeout(() => {
    toast.classList.add("hiding");
    toastHideTimer = setTimeout(() => toast.classList.add("hidden"), 190);
  }, 2100);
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

// Header scroll shadow, progress hairline, and subtle desktop frame parallax
const siteHeader = document.querySelector(".site-header");
const desktopFrame = document.querySelector(".desktop-frame");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (siteHeader || desktopFrame) {
  let ticking = false;
  const updateScroll = () => {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 8);
      siteHeader.style.setProperty("--scroll-progress", String(Math.min(1, y / max)));
    }
    if (desktopFrame && !reducedMotion && y < 900) {
      desktopFrame.style.transform = `translate3d(0, ${(y * 0.045).toFixed(1)}px, 0)`;
    }
    ticking = false;
  };
  updateScroll();
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
}

// Map chip tabs (clean crossfade instead of staggered bounce)
const mapTabs = document.querySelectorAll(".map-tab");
const mapChips = document.getElementById("mapChips");
function renderMaps(key, animate = false) {
  if (!mapChips || !MAPS[key]) return;
  const html = MAPS[key].map((name) => `<span class="map-chip">${name}</span>`).join("");
  if (!animate) {
    mapChips.innerHTML = html;
    return;
  }
  mapChips.classList.add("swapping");
  setTimeout(() => {
    mapChips.innerHTML = html;
    mapChips.classList.remove("swapping");
  }, 110);
}
renderMaps("bw");
mapTabs.forEach((t) => {
  t.addEventListener("click", () => {
    if (t.classList.contains("current")) return;
    mapTabs.forEach((x) => x.classList.toggle("current", x === t));
    renderMaps(t.dataset.mapgroup, true);
  });
});

// Quiet section reveal
const revealEls = document.querySelectorAll(".feature, .news");
if (revealEls.length && "IntersectionObserver" in window) {
  revealEls.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => io.observe(el));
}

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
const authBtnMedia = document.getElementById("authBtnMedia");
const heroAuthBtn = document.getElementById("heroAuthBtn");
const authBtnText = document.getElementById("authBtnText");
const DEFAULT_AUTH_ICON = authBtnMedia ? authBtnMedia.innerHTML : "";
const authModal = document.getElementById("authModal");
const modalClose = document.getElementById("modalClose");
const modalCloseBg = document.getElementById("modalCloseBg");
const ghOauthStart = document.getElementById("ghOauthStart");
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
    authBtn?.classList.remove("signed-in");
    if (authBtn) {
      authBtn.title = "Sign in with GitHub";
      authBtn.setAttribute("aria-label", "Sign in with GitHub");
    }
    if (authBtnMedia) authBtnMedia.innerHTML = DEFAULT_AUTH_ICON;
    authBtnText.textContent = "";
    heroAuthBtn.textContent = "Sign in with GitHub";
    profileBox.classList.add("hidden");
    return;
  }
  authBtn?.classList.add("signed-in");
  if (authBtn) {
    authBtn.title = user.name;
    authBtn.setAttribute("aria-label", user.name);
  }
  if (authBtnMedia) {
    if (user.avatar) {
      authBtnMedia.innerHTML = "";
      const img = document.createElement("img");
      img.src = user.avatar;
      img.alt = user.name || "Avatar";
      img.className = "auth-avatar";
      authBtnMedia.appendChild(img);
    } else {
      authBtnMedia.innerHTML = DEFAULT_AUTH_ICON;
    }
  }
  authBtnText.textContent = user.name;
  heroAuthBtn.textContent = `Signed in: ${user.name}`;
  profileName.textContent = user.name;
  profileSub.textContent = user.note;
  if (user.avatar) {
    profileAvatar.innerHTML = "";
    const pImg = document.createElement("img");
    pImg.src = user.avatar;
    pImg.alt = user.name || "Avatar";
    pImg.style.cssText = "width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;";
    profileAvatar.appendChild(pImg);
  } else {
    profileAvatar.textContent = user.name.charAt(0).toUpperCase();
  }
  profileBox.classList.remove("hidden");
}

ghOauthStart?.addEventListener("click", () => {
  if (!GITHUB_CLIENT_ID) {
    showToast("GitHub sign-in isn't configured yet.");
    return;
  }
  const state = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  sessionStorage.setItem("gh_oauth_state", state);
  window.location.href = `https://github.com/login/oauth/authorize?client_id=${encodeURIComponent(GITHUB_CLIENT_ID)}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=read:user&state=${encodeURIComponent(state)}`;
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
