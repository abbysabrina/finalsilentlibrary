# Silent Library, Improved Version

This is the improved version of the Silent Library website, built to compare side by side against the current live version at https://abbysabrina.github.io/mysilentlibrary/

## What is different from the current live version

1. Mobile layout fix. The two column sections that used a large Bootstrap gutter (`g-5`) directly inside a container caused horizontal overflow on narrow phone screens. Changed to `g-3 g-lg-5` on all affected pages, so the gutter is smaller on mobile and only expands to the large size from the desktop breakpoint up.

2. New book cover artwork. All 8 book covers were redesigned as original line illustration artwork in the same visual style as the existing hero and about images, replacing the flat placeholder cards. Covers are now exported at 800 by 1200 pixels (2x) for a sharper display on high resolution screens, and the `img` tags carry explicit `width` and `height` attributes so the browser can reserve the correct space and avoid layout shift.

3. Clickable book cover. On every Book Details page, the enlarged cover image is now wrapped in a link that opens the same image in a new tab, so it behaves as an actionable "view larger image" element.

4. Accessibility, main landmark. Every page now wraps its primary content in a `<main id="main-content">` element, addressing the Lighthouse finding that the page had no main landmark.

5. Accessibility, heading order. The three footer group labels (Quick Links, Support, Visit Us) were changed from `<h6>` to a styled `<p class="sl-footer-heading">`, since they are visual labels rather than true document outline headings. This removes the "heading elements not in sequentially descending order" finding. The visual appearance is unchanged.

6. Favicon added. A favicon based on the site's existing open book logo mark was added (`images/favicon.svg`, with PNG and ICO fallbacks), removing the missing favicon console error picked up by Lighthouse.

## Not changed in this version

The audio narration tone item from testing feedback was intentionally left for a future update, since it needs new audio files to be recorded or regenerated rather than a source code change.

## How to publish this as a separate comparison site

1. Create a new, empty repository on GitHub, for example `mysilentlibrary-improved`.
2. Upload every file and folder in this package to that new repository, keeping the same folder structure (the HTML files stay in the root, alongside the `css`, `js`, `images`, `fonts`, `audio` and `video` folders).
3. In the new repository, go to Settings, then Pages, and set the source to deploy from the `main` branch, root folder.
4. GitHub will publish the site at a new URL such as `https://abbysabrina.github.io/mysilentlibrary-improved/`.
5. Keep the original repository and its Pages site exactly as they are. That gives you two live links, the current version and the improved version, to show side by side in the presentation.
