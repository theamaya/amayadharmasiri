// ============================================================================
// PAGE RENDERER — builds the page from data.js. You shouldn't need to edit
// this file to update site content; edit data.js instead.
// ============================================================================

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

function highlightSelf(name) {
  const escaped = escapeHtml(name);
  return name === SITE_DATA.profile.name
    ? `<span class="me">${escaped}</span>`
    : escaped;
}

function renderProfile() {
  const p = SITE_DATA.profile;

  document.title = p.name;
  document.getElementById("profile-name").textContent = p.name;

  const photoLink = document.getElementById("profile-photo-link");
  const photoImg = document.getElementById("profile-photo-img");
  photoLink.href = p.photo;
  photoImg.src = p.photo;

  const bioEl = document.getElementById("profile-bio");
  bioEl.innerHTML = p.bio.map(paragraph => `<p>${paragraph}</p>`).join("\n");

  const interestsEl = document.getElementById("profile-interests");
  interestsEl.innerHTML =
    `<p>${escapeHtml(p.interestsIntro)}</p>` +
    `<ul>${p.interests.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;

  const linksEl = document.getElementById("profile-links");
  linksEl.innerHTML = p.links
    .map(l => `<a href="${escapeHtml(l.url)}">${escapeHtml(l.label)}</a>`)
    .join(" &nbsp/&nbsp ");
}

function renderLink(l) {
  return `<a href="${escapeHtml(l.url)}"${l.newTab ? ' target="_blank"' : ""}>${escapeHtml(l.label)}</a>`;
}

function renderResearch() {
  const container = document.getElementById("research-list");
  container.innerHTML = SITE_DATA.research.map(entry => {
    const authorsHtml = entry.authors.map(highlightSelf).join(", ");

    const allLinks = entry.links || [];
    // The "Paper" link (if any) becomes the title's link instead of appearing in the links row.
    const paperLink = allLinks.find(l => l.label.toLowerCase() === "paper");
    // A "Project Page" link (if any) moves up next to the venue instead of the links row.
    const projectLink = allLinks.find(l => l.label.toLowerCase() === "project page");
    const remainingLinks = allLinks.filter(l => l !== paperLink && l !== projectLink);

    const titleHtml = paperLink
      ? `<a href="${escapeHtml(paperLink.url)}"${paperLink.newTab ? ' target="_blank"' : ""}>${escapeHtml(entry.title)}</a>`
      : escapeHtml(entry.title);

    let venueHtml = "";
    if (entry.venueLinkText && entry.venueLinkUrl) {
      venueHtml = `<a href="${escapeHtml(entry.venueLinkUrl)}">${escapeHtml(entry.venueLinkText)}</a>`;
      if (entry.venue) venueHtml += ` - ${escapeHtml(entry.venue)}`;
      venueHtml = `<em>${venueHtml}</em>`;
    } else if (entry.venue) {
      venueHtml = `<em>${escapeHtml(entry.venue)}</em>`;
    }
    if (projectLink) {
      const projectHtml = renderLink(projectLink);
      venueHtml = venueHtml ? `${venueHtml} &nbsp/&nbsp ${projectHtml}` : projectHtml;
    }

    const linksHtml = remainingLinks.map(renderLink).join("");

    return `
      <table class="research-table"><tbody>
        <tr class="research-row">
          <td>
            <papertitle class="entry-title">${titleHtml}</papertitle>
            <br>
            ${authorsHtml}
            <br>
            ${venueHtml ? `${venueHtml}<br>` : ""}
            ${linksHtml ? `<span class="entry-links">${linksHtml}</span>` : ""}
          </td>
        </tr>
      </tbody></table>`;
  }).join("\n");
}

function renderLogo(entry) {
  if (entry.imgMode === "fit") {
    return `
      <div style="width:200px; height:120px; overflow:hidden; display:flex; align-items:center; justify-content:center; border-radius:8px;">
        <img src="${escapeHtml(entry.img)}" alt="${escapeHtml(entry.imgAlt || "")}" style="border-style: none; width:auto; height:100%; object-fit:cover;">
      </div>`;
  }
  return `<img src="${escapeHtml(entry.img)}" alt="${escapeHtml(entry.imgAlt || "")}" style="border-style: none" width="${entry.imgWidth || 150}">`;
}

function renderEntryList(containerId, entries) {
  const container = document.getElementById(containerId);
  container.innerHTML = entries.map(entry => `
    <table style="width:100%;border:0px;border-spacing:0px;border-collapse:separate;margin-right:auto;margin-left:auto;"><tbody>
      <tr>
        <td style="padding:20px;width:25%;vertical-align:middle">
          ${renderLogo(entry)}
        </td>
        <td style="padding:20px;width:75%;vertical-align:middle">
          <papertitle>${escapeHtml(entry.title)}</papertitle>
          <br>
          ${entry.lines.join("<br>\n")}
          <p></p>
          <p></p>
        </td>
      </tr>
    </tbody></table>`).join("\n");
}

function renderPage() {
  renderProfile();
  renderResearch();
  renderEntryList("teaching-list", SITE_DATA.teaching);
  renderEntryList("experience-list", SITE_DATA.experience);
  renderEntryList("education-list", SITE_DATA.education);
}

renderPage();
