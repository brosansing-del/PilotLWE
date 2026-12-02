NEW CONTENT UPDATE - THE NAXAL ARCHIVE

Copy these files into the matching locations under PilotLWE/.
This package adds content to New Beginnings and Victims' Corner without deleting existing entries.

FILES:
 src/pages/new-beginnings/index.astro
 src/utils/articleImages.ts
 src/data/victimsArticles.ts
 src/data/archiveVideos.ts
 src/components/VictimsMediaGallery.astro
 public/images/new-beginnings/bastar-student-hostel-clipping.png

New Beginnings: one Indian Express article, three YouTube videos/Shorts, and a supplied newspaper clipping.
Victims' Corner: six news reports and one YouTube video.

Article thumbnails are retrieved from publishers' og:image metadata during build where possible.
Some publishers block automated retrieval, so not every thumbnail is guaranteed.
YouTube titles/publishers were not identified from the supplied URLs alone. The new videos use neutral provisional labels; update them after reviewing the original videos.
The supplied newspaper clipping has no verified original URL; it is shown without a Read Original link.

To preview on Windows: npm.cmd run dev
Before copying, back up the five existing source files.
This package is not a complete website and does not publish to GitHub.
