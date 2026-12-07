(function () {
  const S = window.SITE || {};
  const { $, esc, safeUrl, ext, toast, applyTheme, mountShareButton, initTracking, hasSupabase, supabaseInsert } = window.SITE_UI;

  const ICONS = {
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/>',
    youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>',
    tiktok: '<path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.7V9.5a6.3 6.3 0 1 0 5.4 6.2V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9a4.8 4.8 0 0 1-1-.2z"/>',
    threads: '<path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.513-2.259 4.478-2.259h.044c3.194.02 5.097 1.973 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z"/>',
    x: '<path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4zm-1.2 17.9h1.9L6.9 4.2H4.9l12.1 16z"/>',
    linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
    facebook: '<path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/>',
    spotify: '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.7.7 0 0 1-1 .3c-2.8-1.7-6.4-2.1-10.6-1.2a.7.7 0 1 1-.3-1.4c4.6-1 8.5-.6 11.7 1.4.3.2.4.6.2.9zm1.5-3.3a.9.9 0 0 1-1.2.3c-3.2-2-8.2-2.6-12-1.4a.9.9 0 1 1-.5-1.7c4.4-1.3 9.9-.7 13.6 1.6.4.3.5.8.1 1.2zm.1-3.4C15.3 8.3 8.9 8.1 5.2 9.2a1.1 1.1 0 1 1-.6-2.1c4.3-1.3 11.4-1 15.8 1.6a1.1 1.1 0 0 1-1.2 1.9z"/>',
    email: '<path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm10 8.6L2.4 6.4v.2L12 13l9.6-6.4v-.2L12 12.6z"/>',
    website: '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm7.9 7h-3.4a17 17 0 0 0-1.5-4.6A10 10 0 0 1 19.9 7zM12 2c1 1.3 1.8 3 2.3 5H9.7c.5-2 1.3-3.7 2.3-5zM2.3 14a10 10 0 0 1 0-4h3.9a20 20 0 0 0 0 4H2.3zm.8 3h3.4c.4 1.7.9 3.2 1.5 4.6A10 10 0 0 1 3.1 17zm3.4-10H3.1A10 10 0 0 1 8 2.4 17 17 0 0 0 6.5 7zM12 22c-1-1.3-1.8-3-2.3-5h4.6c-.5 2-1.3 3.7-2.3 5zm2.7-7H9.3a18 18 0 0 1 0-6h5.4a18 18 0 0 1 0 6zm.3 6.6c.6-1.4 1.1-2.9 1.5-4.6h3.4a10 10 0 0 1-4.9 4.6zm2.8-7.6a20 20 0 0 0 0-4h3.9a10 10 0 0 1 0 4h-3.9z"/>'
  };

  applyTheme(S);
  mountShareButton();

  const app = document.getElementById("app");
  const add = (el) => el && app.appendChild(el);
  const section = (title, inner) => $(`<section class="section">${title ? `<h2 class="section-title">${esc(title)}</h2>` : ""}${inner}</section>`);

  // Profile
  add($(`<header class="profile">
    ${S.photo ? `<img class="avatar" src="${esc(safeUrl(S.photo))}" alt="${esc(S.name)}">` : ""}
    <h1 class="name">${esc(S.name)}</h1>
    ${S.handle ? `<div class="handle">${esc(S.handle)}</div>` : ""}
    ${S.tagline ? `<div class="tagline">${esc(S.tagline)}</div>` : ""}
    ${S.bio ? `<p class="bio">${esc(S.bio)}</p>` : ""}
    ${(S.socials || []).length ? `<nav class="socials" aria-label="Social profiles">${S.socials.map(s =>
      `<a href="${esc(safeUrl(s.url))}"${ext(s.url)} aria-label="${esc(s.type)}"><svg viewBox="0 0 24 24">${ICONS[s.type] || ICONS.website}</svg></a>`).join("")}</nav>` : ""}
  </header>`));

  // Optional featured YouTube intro
  if (S.youtubeId) {
    add(section("", `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(S.youtubeId)}" title="Featured video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`));
  }

  // Video stories (click logo/thumbnail or card to open story & donate)
  if ((S.videos || []).length) {
    add(section("Videos · Choose a person to support", `<div class="videos">${S.videos.map((v, i) => {
      const storyUrl = `./story.html?id=${encodeURIComponent(v.id || String(i))}`;
      return `
      <a class="video-card" href="${esc(storyUrl)}" data-track="video:${esc(v.name)}">
        <div class="thumb">
          <img src="${esc(safeUrl(v.thumbnail || "assets/uploads/video-logo.svg"))}" alt="${esc(v.name)}" loading="lazy">
        </div>
        <div class="body">
          ${v.badge ? `<span class="badge">${esc(v.badge)}</span>` : ""}
          <div class="vt">${esc(v.name)}</div>
          ${v.role ? `<div class="vr">${esc(v.role)}</div>` : ""}
          ${v.summary ? `<div class="vd">${esc(v.summary)}</div>` : ""}
          <div class="row">
            <span class="cta-text">Watch &amp; donate →</span>
          </div>
        </div>
      </a>`;
    }).join("")}</div>`));
  }

  // Links
  if ((S.links || []).length) {
    add(section("Links", S.links.map(l => `
      <a class="link" href="${esc(safeUrl(l.url))}"${ext(l.url)} data-track="link:${esc(l.title)}">
        ${l.emoji ? `<span class="em" aria-hidden="true">${esc(l.emoji)}</span>` : ""}
        <span class="txt"><span class="t">${esc(l.title)}</span>${l.subtitle ? `<br><span class="s">${esc(l.subtitle)}</span>` : ""}</span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`).join("")));
  }

  // Newsletter / Updates
  const n = S.newsletter;
  const sbReady = hasSupabase();
  if (n && (n.formAction || n.fallbackEmail || sbReady)) {
    const el = section("", `<div class="card signup">
      <h3>${esc(n.title)}</h3>${n.description ? `<p>${esc(n.description)}</p>` : ""}
      <form ${n.formAction ? `action="${esc(safeUrl(n.formAction))}" method="post" target="_blank"` : ""}>
        <input type="email" name="${esc(n.emailFieldName || "email")}" placeholder="you@email.com" required autocomplete="email" aria-label="Email address">
        <button class="btn" type="submit">${esc(n.button || "Subscribe")}</button>
      </form></div>`);
    const form = el.querySelector("form");
    const submitBtn = form.querySelector("button");
    form.addEventListener("submit", async (e) => {
      const email = form.querySelector("input").value.trim();
      if (n.formAction) {
        setTimeout(() => { form.outerHTML = `<p class="ok">Thanks! Check your inbox to confirm.</p>`; }, 50);
        return;
      }
      e.preventDefault();
      if (sbReady) {
        submitBtn.disabled = true;
        const origLabel = submitBtn.textContent;
        submitBtn.textContent = "Saving...";
        try {
          const table = (S.supabase && S.supabase.subscribersTable) || "subscribers";
          await supabaseInsert(table, { email });
          form.outerHTML = `<p class="ok">Thanks! You're subscribed for impact updates.</p>`;
          toast("Subscribed!");
        } catch (err) {
          if (err.status === 409 || err.code === "23505") {
            form.outerHTML = `<p class="ok">You're already on the list!</p>`;
          } else {
            submitBtn.disabled = false;
            submitBtn.textContent = origLabel;
            toast("Could not save yet — run supabase-setup.sql in Supabase first.");
          }
        }
        return;
      }
      location.href = `mailto:${n.fallbackEmail}?subject=${encodeURIComponent("Subscribe me")}&body=${encodeURIComponent("Please add " + email + " to your list.")}`;
      setTimeout(() => { form.outerHTML = `<p class="ok">Thanks! Check your inbox to confirm.</p>`; }, 50);
    });
    add(el);
  }

  // Optional supporter notes
  if ((S.testimonials || []).length) {
    add(section("Supporter notes", `<div class="quotes">${S.testimonials.map(t =>
      `<blockquote class="quote"><p>“${esc(t.quote)}”</p>${t.author ? `<cite>${esc(t.author)}</cite>` : ""}</blockquote>`).join("")}</div>`));
  }

  if (S.footer) add($(`<footer>${esc(S.footer)}</footer>`));
  initTracking();
})();
