const defaultProps = {
  easing: "cubic-bezier(0.5, 0, 0, 1)",
  distance: "24px",
  origin: "bottom",
  duration: 800,
  desktop: true,
  mobile: true,
};

ScrollReveal().reveal(".hero-eyebrow", {
  ...defaultProps,
  delay: 200,
  distance: "0px",
});
ScrollReveal().reveal(".hero-title", {
  ...defaultProps,
  delay: 400,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".name", {
  ...defaultProps,
  distance: "0px",
  delay: 550,
  scale: 0.96,
});
ScrollReveal().reveal(".hero-lead", {
  ...defaultProps,
  delay: 650,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".hero-cta", {
  ...defaultProps,
  delay: 800,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".hero-socials", {
  ...defaultProps,
  delay: 950,
  origin: "bottom",
});
ScrollReveal().reveal(".scroll-down-link", {
  ...defaultProps,
  delay: 1200,
  origin: "top",
});

ScrollReveal().reveal(".section-eyebrow", {
  ...defaultProps,
  delay: 150,
  distance: "0px",
});
ScrollReveal().reveal(".section-title", {
  ...defaultProps,
  delay: 250,
  distance: "0px",
});
ScrollReveal().reveal(".about-wrapper__image", {
  ...defaultProps,
  delay: 350,
  scale: 0.96,
});
ScrollReveal().reveal(".about-wrapper__info", {
  ...defaultProps,
  delay: 450,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".skill-tag", {
  ...defaultProps,
  delay: 200,
  interval: 60,
  distance: "12px",
});

ScrollReveal().reveal(".project-card", {
  ...defaultProps,
  delay: 200,
  interval: 120,
  distance: "28px",
});
ScrollReveal().reveal(".more-work", {
  ...defaultProps,
  delay: 250,
  distance: "28px",
});

ScrollReveal().reveal(".contact-panel", {
  ...defaultProps,
  delay: 250,
  distance: "28px",
});
ScrollReveal().reveal(".contact-tile", {
  ...defaultProps,
  delay: 180,
  interval: 70,
  distance: "18px",
});
