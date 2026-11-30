(() => {
  const data = window.categoryArchive;
  const grid = document.getElementById("category-post-grid");
  const title = document.querySelector("[data-category-title]");
  const count = document.querySelector("[data-category-count]");
  const description = document.querySelector("[data-category-description]");

  if (!data || !Array.isArray(data.posts) || !grid || !title || !count) {
    throw new Error("Category archive page is missing required content or data.");
  }

  document.title = `${data.title} | WebSphere Innovations`;
  title.textContent = data.title;
  count.textContent = `${data.posts.length} ${data.posts.length === 1 ? "entry" : "entries"}`;
  if (description) description.remove();

  document.querySelectorAll(".category-nav a").forEach((link) => {
    if (link.dataset.category === data.slug) {
      link.setAttribute("aria-current", "page");
    }
  });

  const createArticleLink = (post, className, label) => {
    const link = document.createElement("a");
    link.className = className;
    link.href = `../article.html?post=${encodeURIComponent(post.slug)}`;
    if (label) link.textContent = label;
    return link;
  };

  data.posts.forEach((post) => {
    const article = document.createElement("article");
    article.className = "category-post-card";

    if (post.image) {
      const imageLink = createArticleLink(post, "category-post-image");
      const image = document.createElement("img");
      image.src = `../images/blogs/${data.slug}/${post.image}`;
      image.alt = post.title;
      image.loading = "lazy";
      image.decoding = "async";
      imageLink.append(image);
      article.append(imageLink);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "category-post-placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.textContent = "No featured image";
      article.append(placeholder);
    }

    const copy = document.createElement("div");
    copy.className = "category-post-copy";

    const heading = document.createElement("h2");
    heading.append(createArticleLink(post, "", post.title));

    const excerpt = document.createElement("p");
    excerpt.textContent = post.excerpt;

    const readLink = createArticleLink(post, "category-post-link", "Read more");
    readLink.setAttribute("aria-label", `Read more about ${post.title}`);
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    readLink.append(arrow);

    copy.append(heading, excerpt, readLink);
    article.append(copy);
    grid.append(article);
  });
})();
