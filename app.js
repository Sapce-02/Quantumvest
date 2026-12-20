/* =========================================================
   QUANTUMVEST — SHARED APP HELPERS
   ========================================================= */
(function() {
  const firebaseConfig = {
    apiKey: "AIzaSyDFY5V4Ng4Q3TYhWsOmw6vEKAWGvAaNHkQ",
    authDomain: "strak-6389d.firebaseapp.com",
    projectId: "strak-6389d",
    storageBucket: "strak-6389d.firebasestorage.app",
    messagingSenderId: "295093918175",
    appId: "1:295093918175:web:1c84a7b03e8d83168bcc6a"
  };
  
  if (!window.firebase) {
    console.error("Firebase SDK not loaded.");
    return;
  }
  
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  
  const auth = firebase.auth();
  const db = firebase.firestore();
  const ADMIN_EMAIL = "ghhtbv33@gmail.com";
  
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
  
  function fmtMoney(value, code) {
    const n = Number(value || 0);
    const safeCode = code || "USD";
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: safeCode,
        minimumFractionDigits: safeCode === "KRW" ? 0 : 2,
        maximumFractionDigits: safeCode === "KRW" ? 0 : 2
      }).format(n);
    } catch (err) {
      return "$" + n.toFixed(2);
    }
  }
  
  function fmtDate(ts) {
    if (!ts) return "—";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    if (isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }
  
  function clampPercent(v) {
    const n = Number(v || 0);
    return Math.max(0, Math.min(100, n));
  }
  
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  
  function setupDrawer() {
    const drawer = document.getElementById("drawer");
    const overlay = document.getElementById("drawerOverlay");
    const openBtn = document.getElementById("hamburgerBtn");
    const closeBtn = document.getElementById("drawerClose");
    
    if (!drawer || !overlay || !openBtn || !closeBtn) return;
    
    function openDrawer() {
      drawer.classList.add("open");
      overlay.classList.add("open");
    }
    
    function closeDrawer() {
      drawer.classList.remove("open");
      overlay.classList.remove("open");
    }
    
    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    overlay.addEventListener("click", closeDrawer);
    
    window.QV.closeDrawer = closeDrawer;
  }
  
  function bindLogout(ids, redirectUrl) {
    const list = ids || ["logoutBtn", "blockLogoutBtn"];
    list.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", async () => {
        try {
          await auth.signOut();
        } catch (err) {
          console.error(err);
        }
        window.location.href = redirectUrl || "login.html";
      });
    });
  }
  
  window.QV = {
    firebaseConfig,
    auth,
    db,
    ADMIN_EMAIL,
    escapeHtml,
    fmtMoney,
    fmtDate,
    clampPercent,
    toast,
    setupDrawer,
    bindLogout,
    closeDrawer: null
  };
})();