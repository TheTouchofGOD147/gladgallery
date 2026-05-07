const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach((card) => {
  const video = card.querySelector("video");
  const button = card.querySelector(".play-btn");

  if (!video || !button) return;

  button.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      button.textContent = "Ⅱ";
    } else {
      video.pause();
      button.textContent = "▶";
    }
  });
});