(function () {
  const S = window.SITE || {};
  const { $, esc, safeUrl, ext, toast, applyTheme, mountShareButton, initTracking, hasSupabase, supabaseInsert } = window.SITE_UI;

  const REEL_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>';

  const videos = S.videos || [];
  const params = new URLSearchParams(location.search);
  const rawId = params.get("id");
  const story = rawId == null
    ? videos[0]
    : videos.find((v, idx) => v.id === rawId || String(idx) === rawId);

  applyTheme(
    S,
    story ? `${story.name} | ${S.name || "Donate"}` : `Not found | ${S.name || "Donate"}`,
    story ? (story.summary || story.description) : S.pageDescription
  );
  mountShareButton();

  const app = document.getElementById("app");
  app.appendChild($(`<a class="back-link" href="./index.html">← All video stories</a>`));

  if (!story) {
    app.appendChild($(`<div class="card">
      <h3>Story not found</h3>
      <p>This video story may have moved or been removed.</p>
      <a class="btn" href="./index.html">Back to home</a>
    </div>`));
    return;
  }

  function extractYouTubeId(url) {
    const m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
    return m ? m[1] : "";
  }

  function renderVideoBlock(v) {
    const ytId = extractYouTubeId(v.videoUrl);
    if (ytId) {
      return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}" title="${esc(v.name)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    }
    if (v.videoUrl) {
      return `<div class="video"><video src="${esc(safeUrl(v.videoUrl))}" poster="${esc(safeUrl(v.thumbnail || "assets/uploads/video-logo.svg"))}" controls playsinline></video></div>`;
    }
    return `<div class="video-placeholder">
      <img src="${esc(safeUrl(v.thumbnail || "assets/uploads/video-logo.svg"))}" alt="${esc(v.name)}">
      <span>Video preview coming soon</span>
    </div>`;
  }

  const currency = story.currency || "$";
  const amounts = (story.amounts && story.amounts.length) ? story.amounts : [5, 10, 25, 50, 100];
  let selectedAmount = amounts[1] || amounts[0];

  app.appendChild($(`<header class="story-head">
    ${story.badge ? `<span class="badge">${esc(story.badge)}</span>` : ""}
    ${story.role ? `<div class="role">${esc(story.role)}</div>` : ""}
    <h1>${esc(story.name)}</h1>
  </header>`));

  app.appendChild($(renderVideoBlock(story)));

  if (story.description || story.summary) {
    app.appendChild($(`<p class="story-desc">${esc(story.description || story.summary)}</p>`));
  }

  if (story.reelUrl) {
    app.appendChild($(`<div class="reel-row">
      <a class="btn ghost" href="${esc(safeUrl(story.reelUrl))}"${ext(story.reelUrl)} data-track="reel:${esc(story.name)}">
        ${REEL_ICON}
        <span>${esc(story.reelLabel || "Watch on Instagram Reels")}</span>
      </a>
    </div>`));
  }

  const donateBox = $(`<section class="card donate-box" aria-label="Choose donation amount">
    <h2>Support ${esc(story.name)}</h2>
    <p>Choose an amount to donate directly.</p>
    <div class="amount-grid">
      ${amounts.map(a => `<button type="button" class="amt-btn${a === selectedAmount ? " active" : ""}" data-amount="${esc(a)}">${esc(currency)}${esc(a)}</button>`).join("")}
    </div>
    <label class="custom-amt">
      <span>${esc(currency)}</span>
      <input type="number" min="1" step="1" inputmode="decimal" placeholder="Enter custom amount" aria-label="Custom donation amount">
    </label>
    <div class="donor-fields">
      <input type="text" id="donor-name" maxlength="80" placeholder="Your name (optional)" aria-label="Your name (optional)">
      <input type="text" id="donor-note" maxlength="200" placeholder="Leave a kind message (optional)" aria-label="Leave a kind message (optional)">
    </div>
    <button type="button" class="btn block" id="donate-btn" data-track="donate:${esc(story.name)}">Donate ${esc(currency)}${esc(selectedAmount)}</button>
    <div class="donate-status" id="donate-status" hidden></div>
  </section>`);

  const amtBtns = donateBox.querySelectorAll(".amt-btn");
  const customInput = donateBox.querySelector('.custom-amt input');
  const donorNameInput = donateBox.querySelector("#donor-name");
  const donorNoteInput = donateBox.querySelector("#donor-note");
  const donateBtn = donateBox.querySelector("#donate-btn");
  const statusBox = donateBox.querySelector("#donate-status");

  function updateDonateLabel() {
    donateBtn.textContent = selectedAmount > 0
      ? `Donate ${currency}${selectedAmount} to ${story.name}`
      : "Enter an amount to donate";
  }

  amtBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      amtBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      customInput.value = "";
      selectedAmount = Number(btn.dataset.amount);
      statusBox.hidden = true;
      updateDonateLabel();
    });
  });

  customInput.addEventListener("input", () => {
    amtBtns.forEach((b) => b.classList.remove("active"));
    const val = Number(customInput.value);
    selectedAmount = Number.isFinite(val) && val > 0 ? val : 0;
    statusBox.hidden = true;
    updateDonateLabel();
  });

  donateBtn.addEventListener("click", async () => {
    if (!selectedAmount || selectedAmount <= 0) {
      toast("Please select or enter a donation amount");
      customInput.focus();
      return;
    }

    const donorName = donorNameInput.value.trim();
    const donorNote = donorNoteInput.value.trim();

    if (hasSupabase()) {
      donateBtn.disabled = true;
      donateBtn.textContent = "Recording donation...";
      try {
        const table = (S.supabase && S.supabase.donationsTable) || "donations";
        await supabaseInsert(table, {
          story_id: story.id || "",
          story_name: story.name,
          amount: selectedAmount,
          currency,
          donor_name: donorName || null,
          message: donorNote || null,
          status: story.donateUrl ? "redirected" : "pledged"
        });
      } catch (err) {
        donateBtn.disabled = false;
        updateDonateLabel();
        statusBox.textContent = "Could not save donation to Supabase yet. Run supabase-setup.sql in your Supabase SQL Editor first.";
        statusBox.hidden = false;
        toast("Supabase table not ready");
        return;
      }
      donateBtn.disabled = false;
      updateDonateLabel();
    }

    if (story.donateUrl) {
      window.open(safeUrl(story.donateUrl), "_blank", "noopener");
      statusBox.textContent = `Opening payment page for ${currency}${selectedAmount} to ${story.name}.`;
      statusBox.hidden = false;
      return;
    }

    toast(`Recorded ${currency}${selectedAmount} for ${story.name}`);
    statusBox.textContent = `Thank you! Recorded ${currency}${selectedAmount} donation for ${story.name}.${story.donateUrl ? "" : " Add a payment link (donateUrl) in config.js when ready for live checkout."}`;
    statusBox.hidden = false;
    donorNameInput.value = "";
    donorNoteInput.value = "";
  });

  updateDonateLabel();
  app.appendChild(donateBox);

  if (S.footer) app.appendChild($(`<footer>${esc(S.footer)}</footer>`));
  initTracking();
})();
