(() => {
  const projectRoot = new URL(".", document.currentScript.src);
  const navigation = document.createElement("nav");
  navigation.className = "global-site-navigation";
  navigation.setAttribute("aria-label", "Main navigation");

  const links = [
    { label: "Home", path: "home/home.html#home" },
    { label: "About", path: "about/about.html" },
    { label: "Our Services", path: "services/services.html" },
    { label: "Solutions", path: "solutions/solutions.html" },
    { label: "Case Studies", path: "case-studies/case-studies.html" },
    { label: "Industries", path: "industries/industries.html" },
    { label: "Projects", path: "projects/projects.html" },
    { label: "Contact us", path: "contact-us/contact-us.html" },
    {
      label: "Get A Quote",
      path: "contact-us/contact-us.html#contact-form",
      className: "global-site-navigation-quote",
    },
  ];

  links.forEach(({ label, path, className }) => {
    const link = document.createElement("a");
    const target = new URL(path, projectRoot);

    link.href = target.href;
    link.textContent = label;
    if (className) {
      link.className = className;
    }
    if (target.pathname === window.location.pathname) {
      link.setAttribute("aria-current", "page");
    }
    navigation.append(link);
  });

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("site-navigation.css", projectRoot).href;
  document.head.append(stylesheet);

  const header = document.querySelector("header");
  if (header && header.parentNode) {
    header.parentNode.insertBefore(navigation, header);
  } else {
    document.body.prepend(navigation);
  }
})();
