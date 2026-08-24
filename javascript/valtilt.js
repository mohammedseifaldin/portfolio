const tilt = document.querySelectorAll(".rounded");
if (tilt.length && window.VanillaTilt && window.innerWidth > 768) {
  VanillaTilt.init(tilt, {
    max: 4,
    speed: 600,
    scale: 1.02,
    glare: true,
    "max-glare": 0.18,
  });
}
