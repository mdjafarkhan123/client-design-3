/**
 * videos.js
 * Job videos stored on the site: pressing a video card's play link opens the clip in a dialog instead of
 * leaving the page. It starts muted with controls and stops when the dialog closes. Without scripts the
 * link opens the video file itself. Safe on pages without video links.
 * Loaded when the work section approaches the viewport.
 */

let dialog;
let video;

const build = (closeLabel) => {
    dialog = document.createElement("dialog");
    dialog.className = "video-dialog";
    dialog.innerHTML = `
        <button class="video-dialog__close" type="button">
            <svg class="icon" width="20" height="20" aria-hidden="true" focusable="false"><use href="${import.meta.env.BASE_URL.replace(/\/$/, "")}/abovethefold.svg#x"></use></svg>
        </button>
        <video class="video-dialog__video" controls muted playsinline preload="metadata"></video>`;
    video = dialog.querySelector("video");
    const close = dialog.querySelector(".video-dialog__close");
    close.setAttribute("aria-label", closeLabel);
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close(); // backdrop
    });
    // Upright phone clips keep the narrow dialog; landscape clips get a wide one.
    video.addEventListener("loadedmetadata", () => {
        dialog.classList.toggle("video-dialog--wide", video.videoWidth > video.videoHeight);
    });
    dialog.addEventListener("close", () => {
        dialog.classList.remove("video-dialog--wide");
        video.pause();
        video.removeAttribute("src");
        video.load();
    });
    document.body.append(dialog);
};

const open = (link) => {
    if (!dialog) build(link.dataset.videoClose || "Close");
    dialog.setAttribute("aria-label", link.dataset.videoTitle || "");
    video.src = link.href;
    dialog.showModal();
    video.play().catch(() => {}); // muted, so browsers allow it; the controls stay if they refuse
};

export function init() {
    if (init.done) return;
    init.done = true;
    document.addEventListener("click", (event) => {
        const link = event.target.closest("[data-video]");
        if (!link) return;
        event.preventDefault();
        open(link);
    });
}
