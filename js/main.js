// ── Commands data ─────────────────────────────────────────────────────────────
const COMMANDS = [
  // Antinuke
  { name: "extraowner", category: "antinuke", desc: "Tambah/hapus extra owner untuk antinuke", usage: ">extraowner <add|remove> @user" },

  // Automod
  { name: "antilink", category: "automod", desc: "Aktifkan/nonaktifkan antilink di server", usage: ">antilink <on|off>" },
  { name: "antispam", category: "automod", desc: "Aktifkan/nonaktifkan antispam di server", usage: ">antispam <on|off>" },

  // Config
  { name: "247", category: "config", desc: "Bot tetap di voice channel 24/7", usage: ">247 <on|off>" },
  { name: "config", category: "config", desc: "Lihat konfigurasi server saat ini", usage: ">config" },
  { name: "ignore", category: "config", desc: "Set channel yang diabaikan bot", usage: ">ignore <#channel>" },
  { name: "preset", category: "config", desc: "Load preset konfigurasi server", usage: ">preset <name>" },
  { name: "setprefix", category: "config", desc: "Ganti prefix bot di server ini", usage: ">setprefix <prefix>" },
  { name: "toggle", category: "config", desc: "Toggle fitur bot on/off", usage: ">toggle <feature>" },
  { name: "boost", category: "config", desc: "Boost server menggunakan akun premium", usage: ">boost" },

  // Extra
  { name: "autoreact", category: "extra", desc: "Atur auto react di channel tertentu", usage: ">autoreact <add|remove|list>" },
  { name: "autoresponder", category: "extra", desc: "Buat auto-reply untuk kata tertentu", usage: ">autoresponder <add|remove|list>" },

  // Fun
  { name: "dare", category: "fun", desc: "Dapat tantangan dare acak", usage: ">dare" },
  { name: "hack", category: "fun", desc: "Pura-pura hack seseorang", usage: ">hack @user" },
  { name: "howdumb", category: "fun", desc: "Seberapa bodoh kamu?", usage: ">howdumb @user" },
  { name: "howgay", category: "fun", desc: "Seberapa gay kamu?", usage: ">howgay @user" },
  { name: "kill", category: "fun", desc: "Bunuh seseorang (bercanda)", usage: ">kill @user" },
  { name: "lick", category: "fun", desc: "Jilat seseorang", usage: ">lick @user" },
  { name: "meme", category: "fun", desc: "Kirim meme acak", usage: ">meme" },
  { name: "nitro", category: "fun", desc: "Pura-pura beri Nitro", usage: ">nitro @user" },
  { name: "pfpmaker", category: "fun", desc: "Buat pfp keren dari avatar", usage: ">pfpmaker [@user]" },
  { name: "pickup", category: "fun", desc: "Pickup line acak", usage: ">pickup" },
  { name: "texttoemoji", category: "fun", desc: "Ubah teks jadi emoji huruf", usage: ">texttoemoji <teks>" },
  { name: "truth", category: "fun", desc: "Dapat pertanyaan truth acak", usage: ">truth" },

  // GlobalChat
  { name: "globalchat setup", category: "globalchat", desc: "Daftarkan channel ini ke global chat lintas server", usage: ">globalchat setup" },
  { name: "globalchat remove", category: "globalchat", desc: "Nonaktifkan global chat di server ini", usage: ">globalchat remove" },
  { name: "globalchat ban", category: "globalchat", desc: "Ban user dari global chat (owner bot)", usage: ">globalchat ban @user [alasan]" },
  { name: "globalchat unban", category: "globalchat", desc: "Unban user dari global chat (owner bot)", usage: ">globalchat unban @user" },
  { name: "globalchat rules", category: "globalchat", desc: "Lihat aturan global chat", usage: ">globalchat rules" },

  // Image
  { name: "achi", category: "image", desc: "Buat gambar achievement custom", usage: ">achi <teks>" },
  { name: "beautiful", category: "image", desc: "Gambar beautiful meme", usage: ">beautiful [@user]" },
  { name: "cat", category: "image", desc: "Gambar kucing acak", usage: ">cat" },
  { name: "dog", category: "image", desc: "Gambar anjing acak", usage: ">dog" },
  { name: "hug", category: "image", desc: "Peluk seseorang dengan GIF", usage: ">hug @user" },
  { name: "kiss", category: "image", desc: "Cium seseorang dengan GIF", usage: ">kiss @user" },
  { name: "ship", category: "image", desc: "Ship dua orang", usage: ">ship @user1 @user2" },
  { name: "slapgif", category: "image", desc: "Tampar seseorang dengan GIF", usage: ">slapgif @user" },

  // Information
  { name: "help", category: "information", desc: "Tampilkan semua command dengan menu interaktif", usage: ">help" },
  { name: "ping", category: "information", desc: "Cek ping dan latensi bot", usage: ">ping" },
  { name: "support", category: "information", desc: "Link server support", usage: ">support" },
  { name: "team", category: "information", desc: "Lihat tim developer bot", usage: ">team" },
  { name: "vote", category: "information", desc: "Link vote bot di top.gg", usage: ">vote" },

  // Moderation
  { name: "ban", category: "moderation", desc: "Ban member dari server", usage: ">ban @user [alasan]" },
  { name: "hackban", category: "moderation", desc: "Ban user melalui ID (tidak harus di server)", usage: ">hackban <id> [alasan]" },
  { name: "kick", category: "moderation", desc: "Kick member dari server", usage: ">kick @user [alasan]" },
  { name: "mute", category: "moderation", desc: "Timeout/mute member", usage: ">mute @user <durasi> [alasan]" },
  { name: "unmute", category: "moderation", desc: "Hapus timeout member", usage: ">unmute @user" },
  { name: "purge", category: "moderation", desc: "Hapus pesan dalam jumlah tertentu", usage: ">purge <jumlah>" },
  { name: "purgebots", category: "moderation", desc: "Hapus pesan dari bot", usage: ">purgebots <jumlah>" },
  { name: "lock", category: "moderation", desc: "Kunci channel", usage: ">lock [#channel]" },
  { name: "unlock", category: "moderation", desc: "Buka kunci channel", usage: ">unlock [#channel]" },
  { name: "unlockall", category: "moderation", desc: "Buka kunci semua channel", usage: ">unlockall" },
  { name: "hide", category: "moderation", desc: "Sembunyikan channel", usage: ">hide [#channel]" },
  { name: "unhide", category: "moderation", desc: "Tampilkan channel yang tersembunyi", usage: ">unhide [#channel]" },
  { name: "unhideall", category: "moderation", desc: "Tampilkan semua channel tersembunyi", usage: ">unhideall" },
  { name: "nuke", category: "moderation", desc: "Nuke channel (hapus & buat ulang)", usage: ">nuke" },
  { name: "unban", category: "moderation", desc: "Unban member", usage: ">unban <id|@user>" },
  { name: "unbanall", category: "moderation", desc: "Unban semua member", usage: ">unbanall" },
  { name: "role", category: "moderation", desc: "Beri/hapus role ke member", usage: ">role @user @role" },
  { name: "roleicon", category: "moderation", desc: "Set ikon role", usage: ">roleicon @role <emoji|url>" },
  { name: "rolemenu", category: "moderation", desc: "Buat menu pilih role", usage: ">rolemenu" },
  { name: "steal", category: "moderation", desc: "Steal emoji dari server lain", usage: ">steal <emoji>" },
  { name: "stealsticker", category: "moderation", desc: "Steal sticker dari server lain", usage: ">stealsticker" },
  { name: "list", category: "moderation", desc: "Lihat daftar ban/mute server", usage: ">list <ban|mute>" },

  // Music
  { name: "play", category: "music", desc: "Putar lagu dari YouTube/Spotify/SoundCloud", usage: ">play <judul|url>" },
  { name: "pause", category: "music", desc: "Pause lagu yang sedang diputar", usage: ">pause" },
  { name: "resume", category: "music", desc: "Lanjutkan lagu yang di-pause", usage: ">resume" },
  { name: "skip", category: "music", desc: "Skip ke lagu berikutnya", usage: ">skip" },
  { name: "stop", category: "music", desc: "Stop musik dan kosongkan queue", usage: ">stop" },
  { name: "queue", category: "music", desc: "Lihat daftar antrian lagu", usage: ">queue" },
  { name: "nowplaying", category: "music", desc: "Lihat lagu yang sedang diputar", usage: ">nowplaying" },
  { name: "volume", category: "music", desc: "Atur volume musik (0-100)", usage: ">volume <0-100>" },
  { name: "loop", category: "music", desc: "Loop lagu atau queue", usage: ">loop <song|queue|off>" },
  { name: "shuffle", category: "music", desc: "Acak urutan queue", usage: ">shuffle" },
  { name: "search", category: "music", desc: "Cari lagu dan pilih dari daftar", usage: ">search <judul>" },
  { name: "seek", category: "music", desc: "Skip ke menit/detik tertentu", usage: ">seek <waktu>" },
  { name: "remove", category: "music", desc: "Hapus lagu dari queue", usage: ">remove <nomor>" },
  { name: "clear", category: "music", desc: "Kosongkan seluruh queue", usage: ">clear" },
  { name: "forceskip", category: "music", desc: "Paksa skip tanpa vote", usage: ">forceskip" },
  { name: "skipto", category: "music", desc: "Skip langsung ke nomor lagu tertentu", usage: ">skipto <nomor>" },
  { name: "lyrics", category: "music", desc: "Tampilkan lirik lagu", usage: ">lyrics [judul]" },
  { name: "grab", category: "music", desc: "Kirim info lagu ke DM", usage: ">grab" },
  { name: "join", category: "music", desc: "Suruh bot join voice channel", usage: ">join" },
  { name: "leave", category: "music", desc: "Suruh bot leave voice channel", usage: ">leave" },
  { name: "autoplay", category: "music", desc: "Aktifkan autoplay lagu serupa", usage: ">autoplay <on|off>" },
  { name: "filter", category: "music", desc: "Terapkan filter audio pada musik", usage: ">filter <nama>" },

  // Pfps
  { name: "animes", category: "pfps", desc: "Pfp anime acak", usage: ">animes" },
  { name: "banners", category: "pfps", desc: "Banner Discord acak", usage: ">banners" },
  { name: "boys", category: "pfps", desc: "Pfp cowok anime acak", usage: ">boys" },
  { name: "couples", category: "pfps", desc: "Pfp couple anime acak", usage: ">couples" },
  { name: "girls", category: "pfps", desc: "Pfp cewek anime acak", usage: ">girls" },

  // Playlist
  { name: "plcreate", category: "playlist", desc: "Buat playlist pribadi", usage: ">plcreate <nama>" },
  { name: "pldelete", category: "playlist", desc: "Hapus playlist pribadi", usage: ">pldelete <nama>" },
  { name: "pllist", category: "playlist", desc: "Lihat semua playlist kamu", usage: ">pllist" },
  { name: "plload", category: "playlist", desc: "Load playlist ke queue", usage: ">plload <nama>" },
  { name: "plrename", category: "playlist", desc: "Rename playlist", usage: ">plrename <lama> <baru>" },
  { name: "removetrack", category: "playlist", desc: "Hapus lagu dari playlist", usage: ">removetrack <playlist> <nomor>" },

  // Profile
  { name: "bioset", category: "profile", desc: "Set bio profil Discord kamu", usage: ">bioset <teks>" },
  { name: "bioreset", category: "profile", desc: "Reset bio profil", usage: ">bioreset" },

  // Role
  { name: "autorole", category: "role", desc: "Set role otomatis untuk member baru", usage: ">autorole <@role|off>" },
  { name: "friend", category: "role", desc: "Beri role friend ke seseorang", usage: ">friend @user" },
  { name: "girl", category: "role", desc: "Beri role girl ke seseorang", usage: ">girl @user" },
];

const CATEGORIES = [
  "all", "antinuke", "automod", "config", "extra", "fun",
  "globalchat", "image", "information", "moderation", "music",
  "pfps", "playlist", "profile", "role"
];

// ── State ────────────────────────────────────────────────────────────────────
let currentFilter = "all";
let searchQuery = "";

// ── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initCommandsPage();
  initAnimations();
});

// ── Navbar ───────────────────────────────────────────────────────────────────
function initNavbar() {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  // Active link highlight
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === current) a.classList.add("active");
  });
}

// ── Commands Page ─────────────────────────────────────────────────────────────
function initCommandsPage() {
  const grid = document.getElementById("cmdGrid");
  if (!grid) return;

  renderFilterBtns();
  renderCommands();

  const search = document.getElementById("cmdSearch");
  if (search) {
    search.addEventListener("input", e => {
      searchQuery = e.target.value.toLowerCase();
      renderCommands();
    });
  }
}

function renderFilterBtns() {
  const container = document.getElementById("cmdFilter");
  if (!container) return;

  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === "all" ? " active" : "");
    btn.textContent = cat === "all" ? "Semua" : cat.charAt(0).toUpperCase() + cat.slice(1);
    btn.addEventListener("click", () => {
      currentFilter = cat;
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCommands();
    });
    container.appendChild(btn);
  });
}

function renderCommands() {
  const grid = document.getElementById("cmdGrid");
  const noResults = document.getElementById("noResults");
  if (!grid) return;

  const filtered = COMMANDS.filter(cmd => {
    const matchCat = currentFilter === "all" || cmd.category === currentFilter;
    const matchSearch = !searchQuery ||
      cmd.name.toLowerCase().includes(searchQuery) ||
      cmd.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  grid.innerHTML = "";

  if (filtered.length === 0) {
    if (noResults) noResults.style.display = "block";
    return;
  }
  if (noResults) noResults.style.display = "none";

  filtered.forEach((cmd, i) => {
    const card = document.createElement("div");
    card.className = "cmd-card";
    card.style.animationDelay = `${i * 0.03}s`;
    card.innerHTML = `
      <div class="cmd-header">
        <span class="cmd-name">${cmd.name}</span>
        <span class="cmd-badge badge-${cmd.category}">${cmd.category}</span>
      </div>
      <p class="cmd-desc">${cmd.desc}</p>
      <span class="cmd-usage">${cmd.usage}</span>
    `;
    grid.appendChild(card);
  });
}

// ── Scroll animations ─────────────────────────────────────────────────────────
function initAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".feature-card, .step, .cmd-card").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
}
