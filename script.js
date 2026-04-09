const revealElements = document.querySelectorAll(".reveal");
const dockItems = document.querySelectorAll(".mobile-dock__item");
const sections = document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  revealElements.forEach((element) => {
    if (!element.classList.contains("is-visible")) {
      observer.observe(element);
    }
  });

  const setActiveDockItem = (sectionId) => {
    dockItems.forEach((item) => {
      item.classList.toggle("is-active", item.dataset.target === sectionId);
    });
  };

  const dockObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveDockItem(entry.target.id);
        }
      });
    },
    {
      threshold: 0.45,
      rootMargin: "-30% 0px -45% 0px",
    }
  );

  sections.forEach((section) => dockObserver.observe(section));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
