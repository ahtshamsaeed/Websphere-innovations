const faqItems = document.querySelectorAll(".solutions-faq-list details");
faqItems.forEach((item) => {
  item.querySelector("summary").addEventListener("click", () => {
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});
