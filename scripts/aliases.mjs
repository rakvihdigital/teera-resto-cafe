import { copyFile } from "node:fs/promises";
// Preserve bookmarks to the original static pages, including their URL fragments.
for (const slug of ["our-cafe", "menu", "contact", "gallery", "events"]) {
  await copyFile("out/" + slug + "/index.html", "out/" + slug + ".html");
}
