(() => {
  const archives = window.categoryArchives;
  const postSlug = new URLSearchParams(window.location.search).get("post");
  const title = document.querySelector("[data-article-title]");
  const categoryLabel = document.querySelector("[data-article-category]");
  const imageContainer = document.querySelector("[data-article-image]");
  const excerpt = document.querySelector("[data-article-excerpt]");
  const categoryLink = document.querySelector("[data-article-category-link]");

  if (
    !archives ||
    !postSlug ||
    !title ||
    !categoryLabel ||
    !imageContainer ||
    !excerpt ||
    !categoryLink
  ) {
    throw new Error("Article page is missing required content or archive data.");
  }

  let archive;
  let post;
  Object.values(archives).some((candidate) => {
    const found = candidate.posts.find((item) => item.slug === postSlug);
    if (!found) return false;
    archive = candidate;
    post = found;
    return true;
  });

  if (!archive || !post) {
    throw new Error(`Article not found: ${postSlug}`);
  }

  document.title = `${post.title} | WebSphere Innovations`;
  title.textContent = post.title;
  categoryLabel.textContent = archive.title;
  categoryLink.href = `./${archive.slug}/`;
  categoryLink.textContent = `Back to ${archive.title}`;
  excerpt.textContent = post.excerpt;

  if (post.image) {
    const image = document.createElement("img");
    image.src = `images/blogs/${archive.slug}/${post.image}`;
    image.alt = post.title;
    image.decoding = "async";
    imageContainer.append(image);
  } else {
    imageContainer.classList.add("category-article-placeholder");
    imageContainer.textContent = "No featured image";
    imageContainer.setAttribute("aria-hidden", "true");
  }
})();
