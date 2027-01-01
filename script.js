const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }));
}
const dialog = document.querySelector("#story-dialog");
const openStory = document.querySelector(".story-button");
const closeStory = document.querySelector(".story-dialog__close");
if (dialog && openStory && closeStory) {
  openStory.addEventListener("click", () => dialog.showModal());
  closeStory.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}
const video = document.querySelector(".hero__video");
if (video) {
  const play = video.play();
  if (play && typeof play.catch === "function") play.catch(() => {
    video.setAttribute("data-autoplay-blocked", "true");
  });
}
