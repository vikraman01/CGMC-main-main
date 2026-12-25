(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const searchInput = $("#eventSearch");
  const categoryFilter = $("#categoryFilter");
  const yearFilter = $("#yearFilter");
  const eventGrid = $("#eventGrid");
  const emptyState = $("#emptyState");
  const loadError = $("#loadError");
  const resultSummary = $("#resultSummary");
  const eventDialog = $("#eventDialog");
  const dialogBody = $("#dialogBody");

  let allEvents = [];
  let categories = [];
  let activeEvent = null;
  let activePhotos = [];
  let viewMode = "details";
  let currentPhotoIndex = 0;

  const escapeHTML = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const getCategory = (id) => categories.find((item) => item.id === id);
  const categoryName = (id) => {
    const item = getCategory(id);
    return item ? item.name : "Other";
  };

  const formatDate = (value) => {
    if (!value) return "Date not specified";
    const parsed = new Date(value + "T12:00:00");
    if (Number.isNaN(parsed.getTime())) return value;
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric", month: "long", year: "numeric"
    }).format(parsed);
  };

  const safeImagePath = (value) => {
    const path = String(value || "");
    if (!/^(photos|assets)\//.test(path) || path.includes("..")) return "";
    return path;
  };

  const photoInfo = (item) => {
    if (typeof item === "string") return { src: safeImagePath(item), alt: "", caption: "" };
    return {
      src: safeImagePath(item && item.src),
      alt: String(item && item.alt || ""),
      caption: String(item && item.caption || "")
    };
  };

  const getPhotos = (event) => Array.isArray(event.photos)
    ? event.photos.map(photoInfo).filter((photo) => photo.src)
    : [];

  const renderFilters = () => {
    categoryFilter.innerHTML = '<option value="all">All categories</option>' +
      categories.map((item) => '<option value="' + escapeHTML(item.id) + '">' + escapeHTML(item.name) + '</option>').join("");

    const years = Array.from(new Set(allEvents.map((event) => String(event.date || "").slice(0, 4)).filter((year) => /^\d{4}$/.test(year)))).sort().reverse();
    yearFilter.innerHTML = '<option value="all">All years</option>' +
      years.map((year) => '<option value="' + year + '">' + year + '</option>').join("");
  };

  const renderStats = () => {
    const photoCount = allEvents.reduce((total, event) => total + getPhotos(event).length, 0);
    $("#eventCount").textContent = allEvents.length;
    $("#photoCount").textContent = photoCount;
    $("#categoryCount").textContent = categories.length;
  };

  const eventCard = (event) => {
    const photos = getPhotos(event);
    const cover = safeImagePath(event.coverImage) || (photos[0] && photos[0].src) || "";
    const media = cover
      ? '<div class="event-card__cover"><img src="' + escapeHTML(cover) + '" alt="' + escapeHTML(event.title || "Event photograph") + '" loading="lazy"></div>'
      : '<div class="event-card__cover event-card__cover--empty"><i class="bi bi-images" aria-hidden="true"></i><span class="event-card__cover-label">' + escapeHTML(event.title || "Event highlight") + '</span></div>';

    const photoLabel = photos.length === 1 ? "1 photograph" : photos.length + " photographs";
    const secondaryLabel = event.externalLink ? "Event highlight" : (photos.length ? photoLabel : "Gallery being updated");
    const department = event.department ? '<span><i class="bi bi-building me-1"></i>' + escapeHTML(event.department) + '</span>' : "";

    return '<article class="event-card">' +
      '<button class="event-card__open" type="button" data-event-id="' + escapeHTML(event.id) + '" aria-label="View ' + escapeHTML(event.title || "event") + '">' +
        media +
        '<div class="event-card__body">' +
          '<div class="event-card__meta"><span class="event-card__category">' + escapeHTML(categoryName(event.category)) + '</span><span><i class="bi bi-calendar3 me-1"></i>' + escapeHTML(formatDate(event.date)) + '</span></div>' +
          '<h3>' + escapeHTML(event.title || "Untitled event") + '</h3>' +
          '<p class="event-card__description">' + escapeHTML(event.description || "Explore photographs and highlights from this event.") + '</p>' +
          '<div class="event-card__bottom"><span>' + secondaryLabel + '</span><strong>View event <i class="bi bi-arrow-up-right"></i></strong></div>' +
          department +
        '</div>' +
      '</button>' +
    '</article>';
  };

  const renderEvents = () => {
    const term = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedYear = yearFilter.value;

    const filtered = allEvents.filter((event) => {
      const searchable = [
        event.title, event.description, event.department, event.venue,
        categoryName(event.category), ...(Array.isArray(event.keywords) ? event.keywords : [])
      ].join(" ").toLowerCase();
      const matchesTerm = !term || searchable.includes(term);
      const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
      const matchesYear = selectedYear === "all" || String(event.date || "").startsWith(selectedYear);
      return matchesTerm && matchesCategory && matchesYear;
    }).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

    eventGrid.innerHTML = filtered.map(eventCard).join("");
    eventGrid.hidden = filtered.length === 0;
    emptyState.hidden = filtered.length !== 0;
    resultSummary.textContent = filtered.length + (filtered.length === 1 ? " event found" : " events found");
  };

  const externalLinkHTML = (link) => {
    if (!link) return "";
    const url = typeof link === "string" ? link : link.url;
    const label = typeof link === "string" ? "Open event link" : (link.label || "Open event link");
    if (!/^https?:\/\//i.test(String(url || ""))) return "";
    return '<a class="event-detail__external" href="' + escapeHTML(url) + '" target="_blank" rel="noopener noreferrer">' +
      '<i class="bi bi-box-arrow-up-right"></i>' + escapeHTML(label) + '</a>';
  };

  const showEventDetails = (event) => {
    activeEvent = event;
    activePhotos = getPhotos(event);
    viewMode = "details";

    const facts = [];
    if (event.department) facts.push('<span><i class="bi bi-building me-1"></i>' + escapeHTML(event.department) + '</span>');
    if (event.venue) facts.push('<span><i class="bi bi-geo-alt me-1"></i>' + escapeHTML(event.venue) + '</span>');
    const photosHTML = activePhotos.length
      ? '<div class="event-photo-grid">' + activePhotos.map((photo, index) =>
          '<button type="button" class="event-photo" data-photo-index="' + index + '" aria-label="Open photograph ' + (index + 1) + '">' +
            '<img src="' + escapeHTML(photo.src) + '" alt="' + escapeHTML(photo.alt || event.title || "Event photograph") + '" loading="lazy">' +
          '</button>').join("") + '</div>'
      : '<div class="event-detail__no-photos"><i class="bi bi-images me-2"></i>Photographs for this event have not been added yet.</div>';

    dialogBody.innerHTML =
      '<div class="event-detail">' +
        '<div class="event-detail__category">' + escapeHTML(categoryName(event.category)) + '</div>' +
        '<h2>' + escapeHTML(event.title || "Event details") + '</h2>' +
        '<div class="event-detail__date"><i class="bi bi-calendar-event me-1"></i>' + escapeHTML(formatDate(event.date)) + '</div>' +
        '<p class="event-detail__description">' + escapeHTML(event.description || "") + '</p>' +
        (facts.length ? '<div class="event-detail__facts">' + facts.join("") + '</div>' : '') +
        '<h3 class="event-detail__photos-title">Event photographs <span class="text-secondary fs-6 fw-normal">(' + activePhotos.length + ')</span></h3>' +
        photosHTML +
        externalLinkHTML(event.externalLink) +
      '</div>';
  };

  const showPhoto = (index) => {
    if (!activePhotos.length) return;
    currentPhotoIndex = (index + activePhotos.length) % activePhotos.length;
    viewMode = "photo";
    const photo = activePhotos[currentPhotoIndex];

    dialogBody.innerHTML =
      '<div class="photo-viewer">' +
        '<button type="button" class="photo-viewer__back" data-back-to-details><i class="bi bi-arrow-left me-2"></i>Back to event</button>' +
        '<div class="photo-viewer__image-wrap"><img src="' + escapeHTML(photo.src) + '" alt="' + escapeHTML(photo.alt || activeEvent.title || "Event photograph") + '"></div>' +
        '<p class="photo-viewer__caption">' + escapeHTML(photo.caption || photo.alt || activeEvent.title || "") + '</p>' +
        '<div class="photo-viewer__controls">' +
          '<button type="button" data-photo-prev><i class="bi bi-chevron-left me-1"></i>Previous</button>' +
          '<span>' + (currentPhotoIndex + 1) + ' / ' + activePhotos.length + '</span>' +
          '<button type="button" data-photo-next>Next<i class="bi bi-chevron-right ms-1"></i></button>' +
        '</div>' +
      '</div>';
  };

  const openEvent = (event) => {
    showEventDetails(event);
    if (!eventDialog.open) eventDialog.showModal();
  };

  eventGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-event-id]");
    if (!button) return;
    const item = allEvents.find((entry) => entry.id === button.dataset.eventId);
    if (item) openEvent(item);
  });

  dialogBody.addEventListener("click", (event) => {
    if (event.target.closest("[data-photo-index]")) {
      showPhoto(Number(event.target.closest("[data-photo-index]").dataset.photoIndex));
    } else if (event.target.closest("[data-back-to-details]")) {
      showEventDetails(activeEvent);
    } else if (event.target.closest("[data-photo-prev]")) {
      showPhoto(currentPhotoIndex - 1);
    } else if (event.target.closest("[data-photo-next]")) {
      showPhoto(currentPhotoIndex + 1);
    }
  });

  eventDialog.addEventListener("click", (event) => {
    if (event.target === eventDialog || event.target.closest("[data-close-dialog]")) eventDialog.close();
  });

  document.addEventListener("keydown", (event) => {
    if (!eventDialog.open || viewMode !== "photo") return;
    if (event.key === "ArrowLeft") showPhoto(currentPhotoIndex - 1);
    if (event.key === "ArrowRight") showPhoto(currentPhotoIndex + 1);
  });

  const clearFilters = () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    yearFilter.value = "all";
    renderEvents();
  };
  $("#clearFilters").addEventListener("click", clearFilters);
  $("#emptyClearFilters").addEventListener("click", clearFilters);
  searchInput.addEventListener("input", renderEvents);
  categoryFilter.addEventListener("change", renderEvents);
  yearFilter.addEventListener("change", renderEvents);

  fetch("data/events.json", { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error("Could not load data/events.json");
      return response.json();
    })
    .then((data) => {
      categories = Array.isArray(data.categories) ? data.categories : [];
      allEvents = Array.isArray(data.events) ? data.events : [];
      renderFilters();
      renderStats();
      renderEvents();
    })
    .catch((error) => {
      console.error("CGMC event gallery:", error);
      eventGrid.hidden = true;
      emptyState.hidden = true;
      loadError.hidden = false;
      resultSummary.textContent = "Unable to load events";
    });
})();