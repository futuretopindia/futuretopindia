// Reading Progress Bar
window.addEventListener("scroll", () => {
  const bar = document.getElementById("progressBar");
  if (!bar) return;
  const h = document.documentElement;
  const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  bar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
});

// Auto-generate Scroll-Spy TOC
document.addEventListener("DOMContentLoaded", () => {
  const tocList = document.getElementById("tocList");
  const sections = document.querySelectorAll(".doc-card section[id]");
  if (tocList && sections.length) {
    sections.forEach((sec) => {
      const heading = sec.querySelector("h2");
      if (!heading) return;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${sec.id}`;
      a.textContent = heading.textContent;
      li.appendChild(a);
      tocList.appendChild(li);
    });

    const links = tocList.querySelectorAll("a");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("active"));
            const active = tocList.querySelector(`a[href="#${entry.target.id}"]`);
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // Hub Search Filter
  const searchInput = document.getElementById("policySearch");
  if (searchInput) {
    const cards = document.querySelectorAll(".hub-card");
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.toLowerCase().trim();
      cards.forEach((card) => {
        card.style.display = card.textContent.toLowerCase().includes(q) ? "flex" : "none";
      });
    });
  }
});

// Copy Email Helper + Toast
function copyEmail(email = "futuretopindia@gmail.com") {
  navigator.clipboard.writeText(email).then(() => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = `Copied: ${email}`;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  });
}