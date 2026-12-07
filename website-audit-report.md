# Full Website QA Audit

## Executive summary

The site contains 78 HTML documents. The root `index.html` redirects to the homepage; the remaining 77 pages loaded successfully in Chromium. Three confirmed issues were fixed and retested: mobile overflow in one article table, missing phone-number format validation, and the contact page's missing meta description. The redundant injected global menu was also removed from project and case-study detail pages.

Follow-up fixes converted 20 large PNGs to WebP, reducing the images directory from 34.7 MiB to 14.2 MiB, and added native lazy loading to below-the-fold images (181 of 348 image tags). The contact form remains `mailto:` by choice, and its button is labeled “Submit.”

No critical or high-severity defects remain from the checks completed. The remaining limitations are the contact form's lack of server-side delivery confirmation and residual image weight. This was an automated and browser-assisted audit, not a production Lighthouse or cross-browser certification.

## Coverage and totals

| Area | Audited |
|---|---:|
| HTML routes | 78 (77 content pages plus root redirect) |
| Individual article/detail pages | 40 |
| Buttons / filters | 1 submit button; 9 CSS-only category filters |
| Anchor links | 1,295 hrefs audited; local targets and fragments checked |
| Unique external URLs | 32 checked; follow-up GET checks performed |
| Forms | 1 contact form |
| Responsive widths | 13 requested sizes |
| Responsive page/width checks | 1,001 (77 pages × 13 widths) |
| Image references | 348 |
| Image files / total size | 193 / 14.2 MiB |
| Images marked for lazy loading | 181 of 348 |
| Stylesheet references / JavaScript script blocks | 169 / 0 (no inline or external scripts) |

Viewports tested: 320, 360, 375, 390, 430, 576, 768, 992, 1024, 1280, 1366, 1440, and 1920 pixels.

## Results

### Passed

- All 77 content pages returned successfully. The root route's meta refresh to `/home/home.html` was verified.
- After fixes, all 1,001 responsive checks passed with no horizontal document overflow.
- Local hrefs among the 1,295 anchors resolve to existing files or valid fragments; no dead `#` links or orphan fragments were found. External URLs were checked separately.
- No missing local stylesheet or script references were found.
- All 348 rendered image references decoded successfully; no missing image alt attributes were found.
- All 20 newly generated WebP assets decoded in Chromium; eight key routes returned HTTP 200 with no broken rendered images.
- The 20 largest PNG assets were converted to WebP, reducing the image directory from 34.7 MiB to 14.2 MiB. Below-the-fold images now use native lazy loading while header, hero, and first-content images remain eager.
- No browser console errors, uncaught page errors, or failed browser requests were observed during the route sweep.
- After the audit, the injected global menu was removed from 12 project/case-study detail pages. All 12 still returned successfully, retained their local header links, and had no overflow at 320, 768, or 1280 pixels.
- All nine homepage project filters now use native radio inputs and CSS; each displayed the expected category card count in Chromium.
- The contact form uses browser-native HTML validation for required fields and email/phone formats; interest selection is optional because the grouped checkbox rule previously depended on JavaScript.
- Mobile navigation opened through its visible hamburger label and exposed its menu links.
- The contact form's required fields and email/phone formats use browser-native HTML validation. Interest category selection is optional because it previously depended on JavaScript. No message was submitted.
- No duplicate page titles, missing page titles, missing H1s on content pages, or unlabeled form controls were found. The root document is an intentional redirect.
- No video or iframe media was found.

### Confirmed fixes

| Page / section | Problem | Severity | Resolution |
|---|---|---|---|
| Build vs Buy article / cost table | The 620px comparison table caused horizontal page overflow at widths 320–576px. | Medium | Wrapped it in a keyboard-focusable horizontal scroller with an accessible label. Retested at all 13 widths. |
| Contact Us / phone field | `type="tel"` alone accepted arbitrary text such as `not-a-phone`. | Low | Added a format pattern and guidance title. Invalid text is now rejected while common international formats pass. |
| Contact Us / document head | The page had no meta description. | Low | Added a page-specific description. |

### Remaining issues and recommendations

| Page / section | Finding | Severity | Recommended action |
|---|---|---|---|
| Contact Us / form submission | The form uses `mailto:` and cannot confirm delivery; the visitor must send the generated draft. | Low | The user chose to keep `mailto:`. A backend is still required for site-side delivery and success/error confirmation. |
| Sitewide / image performance | The images directory is now 14.2 MiB (down from 34.7 MiB); its largest remaining asset is about 0.47 MiB. 181 of 348 image tags use lazy loading, with header/hero/first-content images kept eager. | Low | The 20 largest PNGs were converted to WebP and below-the-fold images are lazy-loaded. Consider responsive size variants if production measurements show further image transfer is a bottleneck. |
| Contact Us / contact methods | No WhatsApp deep link (`wa.me` or `api.whatsapp.com`) exists; phone and email links do exist. | Low | Add a WhatsApp link only if it is an intended contact channel. |
| External references | Follow-up ranged GET checks: 18 returned 200, six returned 206, one returned 403, six ERIC requests timed out, and one UNESCO request disconnected. No confirmed 404 was observed; the 403 and network failures are inconclusive. | Low | No confirmed dead links were found. Manually verify the ERIC references, UNESCO AI page, and Educause page if those sources are important. |

## Other checks and limitations

- The only form is the contact form; no login, signup, or newsletter forms were found.
- There are 35 `tel:` and 33 `mailto:` link references. They were checked for valid URI schemes, not activated.
- Article detail pages do not expose Previous/Next controls.
- Chromium was the only available browser in this environment. Firefox, Edge, and Safari compatibility was not tested.
- Heading, image-alt, link-target, and form-label checks were static/browser-assisted. A dedicated WCAG color-contrast scanner, full keyboard-only traversal, formal HTML validator, manual proofreading of every paragraph, and Lighthouse/Web Vitals run were not available.
- Local-preview load and transfer measurements are environment-dependent and are not production performance scores.

## Retest status

The three confirmed audit fixes passed focused validation and the complete 77-page × 13-width Chromium sweep. The navigation removal passed a separate 12-page, three-width check. After the follow-up image and form updates, eight key routes returned HTTP 200, all rendered images on those routes decoded, and all 20 WebP assets decoded in Chromium. All nine CSS-only homepage filters displayed the expected cards, and the contact form's native validation was verified without submitting it. The remaining form delivery limitation requires a backend if automatic delivery is desired.
