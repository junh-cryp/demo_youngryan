(function () {
  const SHARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14"/></svg>';

  const $ = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  const safeUrl = (u) => /^(https?:|mailto:|tel:|assets\/|\.\/|#)/i.test(u || "") ? u : "#";
  const ext = (u) => /^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "";

  function toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function applyTheme(site, title, description) {
    document.documentElement.dataset.theme = site.theme === "dark" ? "dark" : "light";
    if (site.accent) document.documentElement.style.setProperty("--accent", site.accent);
    document.title = title || site.pageTitle || site.name || "Donations";
    const md = document.querySelector('meta[name="description"]');
    if (md) md.content = description || site.pageDescription || site.bio || "";
  }

  function mountShareButton() {
    const top = $(`<div class="top-actions"><button class="icon-btn" aria-label="Share this page">${SHARE_ICON}</button></div>`);
    top.querySelector("button").onclick = async () => {
      const data = { title: document.title, url: location.href };
      try {
        if (navigator.share) return await navigator.share(data);
        await navigator.clipboard.writeText(location.href);
        toast("Link copied");
      } catch (e) { /* user cancelled */ }
    };
    document.body.appendChild(top);
  }

  function initTracking() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-track]");
      if (!a) return;
      const name = a.dataset.track;
      if (window.plausible) window.plausible("Click", { props: { target: name } });
      if (window.gtag) window.gtag("event", "click", { event_label: name });
    });
  }

  function hasSupabase() {
    const sb = (window.SITE || {}).supabase;
    return Boolean(sb && sb.url && sb.publishableKey);
  }

  async function supabaseInsert(table, payload) {
    const sb = (window.SITE || {}).supabase;
    if (!sb || !sb.url || !sb.publishableKey) {
      throw new Error("Supabase is not configured.");
    }
    const base = sb.url.replace(/\/+$/, "");
    const res = await fetch(`${base}/rest/v1/${encodeURIComponent(table)}`, {
      method: "POST",
      headers: {
        "apikey": sb.publishableKey,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      let body = null;
      try { body = await res.json(); } catch (e) { /* ignore non-JSON */ }
      const err = new Error((body && body.message) || `Request failed (${res.status})`);
      err.status = res.status;
      err.code = body && body.code;
      throw err;
    }
  }

  window.SITE_UI = {
    $, esc, safeUrl, ext, toast, applyTheme, mountShareButton, initTracking,
    hasSupabase, supabaseInsert
  };
})();
