import { events, profile, projects, publications, teaching, teachingSamples } from "./data.js";

const byId = (id) => document.getElementById(id);

function element(tag, { text, className, ...attributes } = {}, ...children) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children);
  return node;
}

function img(src, alt, eager = false) {
  return element("img", { src, alt, loading: eager ? "eager" : "lazy", decoding: "async" });
}

const paragraph = (text, className) => element("p", { text, className });

function figure(src, alt, caption, eager = false) {
  const node = element("figure", {}, img(src, alt, eager));
  if (caption) node.append(element("figcaption", { text: caption }));
  return node;
}

function link(href, text, className) {
  return element("a", { href, text, className, rel: "noopener noreferrer", target: "_blank" });
}

function action(text, onClick, title = text) {
  const button = element("button", { type: "button", className: "text-button", text, "aria-label": title });
  button.addEventListener("click", onClick);
  return button;
}

const viewer = byId("detail");
const detailContent = byId("detail-content");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function showDetail(title, ...children) {
  detailContent.replaceChildren(element("h2", { id: "detail-title", text: title }), ...children);
  viewer.showModal();
  viewer.scrollTop = 0;
}

function researchDetail(project) {
  const explanation = [
    element("h3", { text: project.id === "prisceo" ? "Research need" : "Research question" }),
    paragraph(project.question),
    element("h3", { text: "My contribution" }),
    paragraph(project.contribution),
    element("h3", { text: project.resultLabel }),
    paragraph(project.finding),
  ];
  const gallery = project.gallery ?? [{ image: project.image, caption: project.caption }];
  const figures = gallery.map(({ image, caption }) => figure(image, caption || project.title, caption, true));
  if (project.link) explanation.push(link(project.link, project.linkLabel, "source-link"));
  showDetail(project.title, paragraph(project.subtitle, "metadata"), ...figures, ...explanation);
}

function researchButton(project, label) {
  const accessibleName = label === project.title ? label : `${label} for ${project.title}`;
  return action(label, () => researchDetail(project), accessibleName);
}

const featured = ["sables", "agadir"].map((id) => projects.find((project) => project.id === id));
byId("hero-map").append(
  img(profile.hero, "Map of building growth in Les Sables-d’Olonne and its inland neighbourhoods", true),
  element("figcaption", { text: "Building chronology in Les Sables-d’Olonne, France, 1920–2024" }),
);

const chapterNames = ["Les Sables-d’Olonne", "Greater Agadir"];
const chapterHost = byId("featured-research");
const studyMap = byId("study-map");
const studyMedia = element("div", { className: "study-map-media" });
const studyCaption = element("figcaption", { className: "study-map-caption", "aria-live": "polite" });
studyMap.replaceChildren(studyMedia, studyCaption);

const layers = featured.map((project, index) => {
  const layer = img(project.image, `Urban chronology map of ${chapterNames[index]}`, true);
  layer.className = "study-map-layer";
  studyMedia.append(layer);
  return layer;
});

const chapters = featured.map((project) => (
  element("article", { className: "project motion-in", id: `chapter-${project.id}`, "data-project": project.id, tabindex: "-1" },
    paragraph(project.subtitle, "metadata"),
    element("h3", { text: project.title }),
    paragraph(project.finding),
    researchButton(project, "View the map and methods"),
  )
));

const chapterControls = element("div", { className: "story-controls", role: "group", "aria-label": "Choose a study site" });
const chapterButtons = chapterNames.map((name, index) => {
  const button = element("button", {
    text: name, type: "button", "aria-pressed": "false", "aria-controls": chapters[index].id,
  });
  button.addEventListener("click", () => {
    activateChapter(index);
    chapters[index].scrollIntoView({ block: "center", behavior: "instant" });
    chapters[index].focus({ preventScroll: true });
  });
  chapterControls.append(button);
  return button;
});
chapterHost.replaceChildren(chapterControls, ...chapters);

let activeChapter = -1;

function activateChapter(index) {
  if (index === activeChapter) return;
  activeChapter = index;
  for (const [step, chapter] of chapters.entries()) {
    const active = step === index;
    chapter.classList.toggle("is-current", active);
    layers[step].classList.toggle("is-active", active);
    layers[step].setAttribute("aria-hidden", String(!active));
    chapterButtons[step].setAttribute("aria-pressed", String(active));
  }
  studyCaption.textContent = `${chapterNames[index]}, ${featured[index].subtitle}`;
}

activateChapter(0);

if ("IntersectionObserver" in window) {
  const visible = new Set();
  const updateChapter = (changes) => {
    for (const change of changes) {
      if (change.isIntersecting) visible.add(change.target);
      else visible.delete(change.target);
    }
    const middle = window.innerHeight / 2;
    const distance = (chapter) => {
      const { top, height } = chapter.getBoundingClientRect();
      return Math.abs(top + height / 2 - middle);
    };
    const nearest = [...visible].sort((first, second) => distance(first) - distance(second))[0];
    if (nearest) activateChapter(chapters.indexOf(nearest));
  };
  function observeChapters() {
    const top = Math.round(window.innerHeight * 0.41);
    const bottom = Math.round(window.innerHeight * 0.39);
    const observer = new IntersectionObserver(updateChapter, { rootMargin: `-${top}px 0px -${bottom}px 0px` });
    chapters.forEach((chapter) => observer.observe(chapter));
    return observer;
  }
  let observer = observeChapters();
  window.addEventListener("resize", () => {
    observer.disconnect();
    visible.clear();
    observer = observeChapters();
  });
}

const researchIndex = element("ul", { className: "research-index" });
for (const project of projects.filter((item) => !featured.includes(item))) {
  researchIndex.append(element("li", {},
    researchButton(project, project.title),
    element("span", { text: project.subtitle }),
  ));
}
byId("more-research").append(element("details", {},
  element("summary", { text: "More research projects" }),
  researchIndex,
));

byId("profile-portrait").append(img(profile.portrait, "Portrait of Mohamed Rabii Simou"));
byId("profile-summary").append(paragraph(profile.summary), paragraph(profile.additionalSummary));

const publicationList = byId("publication-list");
const publicationCount = byId("publication-count");
const filters = [...document.querySelectorAll(".filters [data-kind]")];
let publicationKind = "all";
let newestFirst = true;

const sort = action("Oldest first", () => {
  newestFirst = !newestFirst;
  const label = newestFirst ? "Oldest first" : "Newest first";
  sort.textContent = label;
  sort.setAttribute("aria-label", `Sort publications by year, ${label.toLowerCase()}`);
  renderPublications();
}, "Sort publications by year, oldest first");
publicationCount.before(sort);

function publicationByline(authors) {
  return element("p", { className: "byline" }, ...authors.split(/(Simou, M\. R\.)/).map((name) => (
    name === "Simou, M. R." ? element("strong", { text: name }) : document.createTextNode(name)
  )));
}

function publicationItem(record) {
  const citation = element("div", {},
    element("h3", { text: record.title }),
    publicationByline(record.authors),
    paragraph(record.venue),
  );
  if (record.ranking) citation.append(paragraph(record.ranking, "rank"));
  const doi = link(record.url, record.doiScope === "volume" ? "Volume DOI" : "DOI");
  doi.title = record.doi;
  doi.setAttribute("aria-label", `${doi.textContent} ${record.doi} for ${record.title}`);
  return element("li", { className: "publication" },
    element("span", { className: "year", text: String(record.year) }),
    citation,
    doi,
  );
}

function renderPublications() {
  const results = publications
    .filter((record) => publicationKind === "all" || record.kind === publicationKind)
    .sort((first, second) => newestFirst ? second.year - first.year : first.year - second.year);
  publicationCount.textContent = `${results.length} ${results.length === 1 ? "publication" : "publications"}`;
  publicationList.replaceChildren(...results.map(publicationItem));
}

for (const filter of filters) {
  filter.addEventListener("click", () => {
    publicationKind = filter.dataset.kind;
    for (const option of filters) option.setAttribute("aria-pressed", String(filter === option));
    renderPublications();
  });
}
renderPublications();

for (const institution of new Set(teaching.map((course) => course.institution))) {
  const courses = teaching.filter((course) => course.institution === institution);
  const group = element("section", {},
    element("h3", { className: "teaching-place", text: institution }),
  );
  for (const course of courses) {
    const node = element("article", { className: "course" },
      element("h4", { text: course.title }),
      paragraph(course.subtitle, "context"),
    );
    if (course.description) node.append(paragraph(course.description, "description"));
    group.append(node);
  }
  const materials = teachingSamples.filter(({ image }) => (
    institution === "Nantes Université" ? !image.includes("map-layout") : image.includes("map-layout")
  ));
  group.append(element("details", {},
    element("summary", { text: "Teaching examples" }),
    element("ul", {}, ...materials.map((material) => element("li", {},
      action(material.title, () => showDetail(material.title, figure(material.image, material.title, "", true))),
    ))),
  ));
  byId("teaching-list").append(group);
}

const eventPosts = {
  "ifrane-keynote": "https://www.linkedin.com/posts/mohamedrabiisimou_aiss2026-geoai-alakhawaynuniversity-activity-7489762163465719808-bu0m",
  "geoadvances-istanbul": "https://www.linkedin.com/posts/mohamedrabiisimou_im-happy-to-share-our-experience-at-the-activity-7154468865253535744-lw3C",
  "ieee-climate-hackathon": "https://www.linkedin.com/posts/mohamedrabiisimou_im-happy-to-be-a-part-of-the-amazing-event-activity-7132366362278010882-a9Y4",
};

const eventGallery = byId("event-gallery");

for (const event of events) {
  const trigger = element("button", {
    type: "button",
    className: "photo-trigger",
    "aria-label": `Enlarge photo from ${event.title}`,
  }, img(event.image, event.alt));
  const source = eventPosts[event.id];
  trigger.addEventListener("click", () => showDetail(event.title,
    figure(event.image, event.alt, event.subtitle, true),
    paragraph(event.talk),
    ...(source ? [link(source, "View the event post on LinkedIn", "source-link")] : []),
  ));
  const entry = element("article", { className: "event" },
    element("figure", {}, trigger),
    element("h3", { text: event.title }),
    paragraph(event.subtitle),
    paragraph(event.talk),
  );
  if (source) entry.append(element("p", { className: "event-source" }, link(source, "LinkedIn post")));
  eventGallery.append(entry);
}

const galleryButtons = [byId("event-prev"), byId("event-next")];

function updateGalleryButtons() {
  const remaining = eventGallery.scrollWidth - eventGallery.clientWidth - eventGallery.scrollLeft;
  galleryButtons[0].disabled = eventGallery.scrollLeft < 2;
  galleryButtons[1].disabled = remaining < 2;
}

function shiftGallery(direction) {
  const edge = eventGallery.getBoundingClientRect().left;
  const offsets = [...eventGallery.children].map((item) => item.getBoundingClientRect().left - edge);
  const ahead = offsets.find((offset) => offset > 4);
  const behind = offsets.findLast((offset) => offset < -4);
  const delta = direction > 0 ? ahead : behind;
  if (delta !== undefined) {
    eventGallery.scrollBy({ left: delta, behavior: reducedMotion.matches ? "instant" : "smooth" });
  }
}

galleryButtons[0].addEventListener("click", () => shiftGallery(-1));
galleryButtons[1].addEventListener("click", () => shiftGallery(1));
eventGallery.addEventListener("scroll", updateGalleryButtons, { passive: true });
window.addEventListener("resize", updateGalleryButtons);
updateGalleryButtons();

const otherTalks = [
  {
    title: "Six Decades of Coastal Urban Expansion in Greater Agadir (1967–2025)",
    event: "GeoAdvances 2026 · Online oral presentation hosted by Dhofar University, Salalah, Oman · September 2026",
  },
  {
    title: "Using YOLOv5 to Detect Plastic Greenhouses in Morocco",
    event: "Geoinformation Week · Online presentation hosted in Malaysia · November 2022",
  },
  {
    title: "The Role of GIS in Addressing Environmental, Social and Touristic Challenges in Mohammedia City, Morocco",
    event: "GeoAdvances · Online presentation · October 2021",
  },
  {
    title: "GIS and multicriteria analysis in Mohammedia",
    event: "6th Geoinformation Research Colloquium · English Day, FSAC, Casablanca · June 2021",
  },
];

byId("event-list").append(element("details", {},
  element("summary", { text: "Other presentations" }),
  element("ul", { className: "talk-list" }, ...otherTalks.map((talk) => element("li", {},
    element("strong", { text: talk.title }),
    element("span", { text: talk.event }),
  ))),
));

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const motion = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        motion.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -36px 0px", threshold: 0.05 });
  document.documentElement.classList.add("motion-ready");
  document.querySelectorAll(".motion-in").forEach((node) => motion.observe(node));
}
