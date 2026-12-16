/**
 * Gallery loader
 * ---------------------------------------------------------------
 * Nothing in this file needs editing to add photos.
 * Drop image files into  src/gallery/<event-folder>/  and they appear
 * on the website automatically. See src/gallery/README.md.
 */

// Every image anywhere under src/gallery (Vite resolves + hashes the URLs)
const imageModules = import.meta.glob(
  "/src/gallery/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
  { eager: true, query: "?url", import: "default" }
);

// Optional event.json inside each event folder
const metaModules = import.meta.glob("/src/gallery/*/event.json", {
  eager: true,
  import: "default",
});

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const titleCase = (s) =>
  s
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (w === w.toUpperCase() ? w : w[0].toUpperCase() + w.slice(1)))
    .join(" ");

/** "2025-10-imc-india-mobile-congress" -> { sortKey, dateLabel, title } */
function parseFolder(folder) {
  const m = folder.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?[-_ ]+(.+)$/);
  if (!m) {
    return { sortKey: "0000", dateLabel: "", title: titleCase(folder.replace(/[-_]+/g, " ")) };
  }
  const [, y, mo, d, rest] = m;
  const monthName = MONTHS[Number(mo) - 1] || "";
  const dateLabel = d ? `${Number(d)} ${monthName} ${y}` : `${monthName} ${y}`;
  return {
    sortKey: `${y}${mo}${d || "00"}`,
    dateLabel,
    title: titleCase(rest.replace(/[-_]+/g, " ")),
  };
}

/** "03-our-booth.jpg" -> "Our booth"; camera names like IMG_4521.jpg -> "" */
function captionFromFile(file) {
  const base = file.replace(/\.[^.]+$/, "");
  if (/^(img|dsc|dscn|pxl|photo|image|whatsapp|screenshot|p\d)/i.test(base)) return "";
  const cleaned = base
    .replace(/^\d+[-_. ]+/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  if (!cleaned || /^\d+$/.test(cleaned)) return "";
  return cleaned[0].toUpperCase() + cleaned.slice(1);
}

const byName = (a, b) =>
  a.file.localeCompare(b.file, undefined, { numeric: true, sensitivity: "base" });

function build() {
  const groups = new Map();

  for (const [path, src] of Object.entries(imageModules)) {
    const parts = path.split("/").slice(3); // drop "", "src", "gallery"
    const file = parts[parts.length - 1];
    const folder = parts.length > 1 ? parts[0] : "";
    if (!groups.has(folder)) groups.set(folder, []);
    groups.get(folder).push({ src, file });
  }

  const events = [];
  for (const [folder, items] of groups) {
    const meta = metaModules[`/src/gallery/${folder}/event.json`] || {};
    const parsed = folder
      ? parseFolder(folder)
      : { sortKey: "0000", dateLabel: "", title: "Highlights" };

    const title = meta.title || parsed.title;
    items.sort(byName);

    events.push({
      id: folder || "highlights",
      sortKey: parsed.sortKey,
      title,
      dateLabel: meta.date || parsed.dateLabel,
      location: meta.location || "",
      description: meta.description || "",
      photos: items.map((p) => ({
        src: p.src,
        caption: captionFromFile(p.file),
        eventTitle: title,
      })),
    });
  }

  // newest event first
  events.sort((a, b) => b.sortKey.localeCompare(a.sortKey));
  return events;
}

export const galleryEvents = build();
export const totalPhotos = galleryEvents.reduce((n, e) => n + e.photos.length, 0);