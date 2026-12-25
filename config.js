/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Siti Sacintu",
  photo: "./f1.jpg",
  music: "./lagu1.mp3",

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Hi",
      subtitle: "Barakallah Fii Umrik ya uri Army...",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "Udah 23 ya Alhamdulillah,",
    },
    {
      type: "ideas",
      lines: [
        `Diumur segini, waktunya bingung`,
        `memulai dari mana,`,
        `Ambisi, mimpi semuanya jadi`,
        `bias banget, kepentok sama`,
        `kenyataan yang ada.`,
        `"Ohh hidup tuh gini`,
        `ya"`,
        `"Ohh mau jadi ini`,
        `tuh susah banget ya"`,
        `"Gimana nanti aku kedepannya?"`,
        `"Mereka ko udah disana`,
        `ya, ko aku masih`,
        `gini aja"`,
        `"Apa nikah aja gitu,`,
        `ada yang ngurus, ada`,
        `yang nafkahin"`,
        `dan tuntutan-tutan lain dari`,
        `keluarga yang minta feedback`,
        `dari titel sarjana.`,
        `Semuanya muter dikepala,`,
        `tapi gaada yang bisa`,
        `diputusin kelanjutannya gimana kan`,
        `ya?`,
        `Kita udah terbiasa mikirin`,
        `hal-hal yang kita takutin`,
        `duluan,`,
        `trus so soan ngejudge`,
        `tahu hasilnya bakal kaya`,
        `gimana`,
        `Yang aku dapet dari`,
        `umur 23,`,
        `Ternyata emang begitu,`,
        `ternyata semua hal yang`,
        `kita pusingin tuh`,
        `emang yang mereka sebutin`,
        `tumbuh jadi dewasa,`,
        `dan gaada yang kasih`,
        `kelas khusus buat jadi`,
        `dewasa,`,
        `kalau ada kayanya udah`,
        `4 sks di kampus`,
        `(walaupun aku belum kuliah,`,
        `tapi insha Allah anggep`,
        `aja udah S2 di`,
        `Belanda, hehe).`,
        `Jadi ya emang gini,`,
        `tiba-tiba dari segala arah`,
        `nuntut harus sesuai standar`,
        `orang-orang`,
        `dari mulai perilaku,`,
        `pasangan nanti,`,
        `karir`,
        `dan mungkin`,
        `sampai tampilan dan tetek`,
        `bengeknya.`,
        `Dari pemikiran itu aku`,
        `sedikit sadar,`,
        `kalau orang-orang yang layu`,
        `sebelum mekar itu yang`,
        `banyak ngelewatin momennya,`,
        `khususnya diumur seginian.`,
        `Alasannya?`,
        `karena TAKUT.`,
        `Takut ujungnya gak seindah`,
        `sesuai validasi orang-orang sukses`,
        `lainnya.`,
        `Padahal ya, takut itu`,
        `wajar,`,
        `semua orang ngerasa gitu,`,
        `kan`,
        `ini pertama kali ya`,
        `buat kita diumuran segini,`,
        `buktinya Idgitaf bikin lagu`,
        `Takut`,
        `yang liriknya emang bahas`,
        `ketakutan yang dirasain anak`,
        `umur 20-an.`,
        `Tapi kita gaboleh trus`,
        `bikin lingkaran setan`,
        `diketakutan itu.`,
        `Kita kan gausah jadi`,
        `sukses`,
        `yang sama kaya orang-orang,`,
        `kita cukup buat sukses`,
        `versi terbaik`,
        `bagi hidup kita aja.`,
        `Gausah jadi milyarder juga,`,
        `beneran cukup yang terbaik`,
        `buat diri kita aja,`,
        `dan kita sendiri yang`,
        `tau, batasan terbaiknya sampai`,
        `mana.`,
        `Poinnya itu`,
        `bukan di output hasil`,
        `sukses kita`,
        `jadi orang yang punya`,
        `banyak uang`,
        `atau rumah trus kendaraan`,
        `dimana-mana,`,
        `bukan banget!`,
        `Poinnya itu tolong berusaha`,
        `dulu`,
        `sebelum menyerahkan alur hidup`,
        `sama Allah.`,
        `Karena Allah nyuruh banget`,
        `kita berusaha dulu,`,
        `toh segala potensinya udah`,
        `dikasih.`,
        `(Q.S. Ar-Rad:11).`,
        `Sekarang, Alhamdulillah kita sama-sama`,
        `tau kalau tujuan hidup`,
        `itu untuk mencari ridho`,
        `Allah. Itu hint yang`,
        `besar banget, karena dari`,
        `situ kita udah satu`,
        `langkah jadi lebih baik.`,
        `Kita udah jadi manusia`,
        `yang bisa ngebedain benar`,
        `dan salah. Sisanya apa?`,
        `Sisa selanjutnya adalah berusaha,`,
        `kalau pake konsep terima`,
        `kasih, kita harus menyadari`,
        `kalau kita udah terima`,
        `banyak potensi dari Allah.`,
        `Menjadi S1 meskipun dibidang`,
        `Manajemen yang terlalu umum`,
        `ini juga rezeki, karena`,
        `banyak orang yang gak`,
        `dapetin nikmat kuliah. Kita`,
        `itu seharusnya udah jadi`,
        `manusia yang baik secara`,
        `akal. Jadi dengan potensi`,
        `itu ayo kita kasih`,
        `sesuatu buat dunia ini`,
        `(khususnya dunia kita masing-masing)`,
        `karena Allah, cuman buat`,
        `Allah gausah mikirin omongan`,
        `manusia, apalagi yang jelas-jelas`,
        `cuman berkomentar aja.`,
        `Ayo kita sukses dengan`,
        `versi kita masing-masing,`,
        `dengan waktu kita masing-masing`,
        `dan buktiin kalau kita`,
        `bersyukur atas banyak potensi`,
        `Allah.`,
        `Jadi Sayangku Cinta, aku`,
        `gak maksud menggurui,`,
        `karena aku nulis ini`,
        `juga buat reminder bagi`,
        `diri aku sendiri.`,
        `Karena sendirian akan lebih`,
        `menyusahkan,`,
        `dan kesuksesan akan terlalu`,
        `menggembirakan kalau dirasain sendiri.`,
        `So,`,
        `aku pengen ajak kamu,`,
        `Ayo Menjadi lebih berani,`,
        `Ayo Menjadi lebih Konsisten,`,
        `Ayo Berusaha lagi,`,
        `Ayo Rasain bareng nano-nanonya`,
        `perjuangan,`,
        `Kita belum tau batas`,
        `kita dimana,`,
        `Tapi kita tau kita`,
        `punya potensi.`,
        `Let's be the best`,
        `version of us because`,
        `of Allah.`,
        `Semoga Allah permudah segala`,
        `niat baik kita.`,
        `Once again,`,
        `Barakallah Fii Umrik ya`,
        `uri Army...`,
        `Be healthy and feel`,
        `grateful always ya biar`,
        `bahagia,`,
        `Selamat menikmati akhir tahun`,
        `juga,`,
        `semoga kita dan keluarga`,
        `semua panjang umur`,
        `dan menjadi lebih baik`,
        `di tahun 2026 dan`,
        `seterusnya.`,
        `You never know that`,
        `I love you and`,
        `am so grateful to`,
        `have you in my`,
        `circle,`,
        `Allah is the best`,
        `planner. <3 <3 <3`,
      ],
      bigLetters: "23",
    },
    {
      type: "quote",
      text: "Sesungguhnya Allah tidak mengubah keadaan sesuatu kaum sehingga mereka mengubah keadaan yang ada pada diri mereka sendiri.",
      author: "QS. Ar-Ra'd: 11",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday, Siti Sacintu!",
      wishText: "Semoga sehat selalu dan tetap jadi anak yang baik hati.",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "You never know that I love you and am so grateful to have you in my circle, Allah is the best planner. <3 <3 <3",
      replayText: "Or click, if you want to watch it again.",
    },
  ],
};
// ── Tombol Pause / Lanjut ─────────────────────────────
(() => {
  let paused = false, root = null, anims = [];
  const queue = [];
  const _setTimeout = window.setTimeout.bind(window);
  const _clearTimeout = window.clearTimeout.bind(window);
  const _setInterval = window.setInterval.bind(window);
  const cancelled = new Set();

  // Tahan timer selama pause
  window.setTimeout = (fn, ms, ...args) => {
    if (typeof fn !== "function") return _setTimeout(fn, ms, ...args);
    const id = _setTimeout(function run() {
      if (cancelled.has(id)) return;
      if (paused) queue.push(run);
      else fn(...args);
    }, ms);
    return id;
  };
  window.clearTimeout = (id) => { cancelled.add(id); _clearTimeout(id); };
  window.setInterval = (fn, ms, ...args) =>
    _setInterval(() => { if (!paused) fn(...args); }, ms);

  function toggle() {
    paused = !paused;
    if (paused) {
      if (window.gsap?.globalTimeline) gsap.globalTimeline.pause();
      else if (window.TimelineLite) { root = TimelineLite.exportRoot(); root.pause(); }
      anims = (document.getAnimations?.() || []).filter(a => a.playState === "running");
      anims.forEach(a => a.pause());
    } else {
      if (window.gsap?.globalTimeline) gsap.globalTimeline.resume();
      else if (root) root.resume();
      anims.forEach(a => a.play());
      queue.splice(0).forEach(run => run());
    }
  }

  function addButton() {
    const btn = document.createElement("button");
    btn.textContent = "⏸ Pause";
    btn.style.cssText =
      "position:fixed;left:16px;bottom:16px;z-index:99999;padding:10px 18px;" +
      "border:0;border-radius:999px;background:#f472b6;color:#fff;font-size:14px;";
    btn.onclick = (e) => {
      e.stopPropagation();
      toggle();
      btn.textContent = paused ? "▶ Lanjut" : "⏸ Pause";
    };
    document.body.appendChild(btn);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", addButton);
  else addButton();
})();
