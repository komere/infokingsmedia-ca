/*
  Infokings Media — work shown on the home page and the Work page.
  To add a video: upload it to the YouTube channel, then add one line at the TOP
  of this list with its YouTube id (the part after "v=" in the link).
  type is one of: "2D explainer", "Whiteboard", "3D animation", "Promo", "AI avatar", "Social ad".
*/
window.IKM_WORK = [
  { id: "Pq75OXOhE4s", title: "Massey Law Associates", type: "2D explainer" },
  { id: "MFhvjBaFtoE", title: "Wil Auto Repair", type: "2D explainer" },
  { id: "RsSMC1wRC7w", title: "Clinical Coding Tea", type: "Whiteboard" },
  { id: "fdortjPFXTI", title: "Busted", type: "3D animation" },
  { id: "hop4pZroyYY", title: "3D animation reel", type: "3D animation" },
  { id: "kFa8SVR6Rcw", title: "3D explanation video", type: "3D animation" },
  { id: "mYJjIFtknfk", title: "How to use marketing to promote your business", type: "Promo" },
  { id: "IYZ2HO0C1xI", title: "Marketing video services", type: "Promo" },
  { id: "mHjGkhhbxPE", title: "Infokings Media introduction", type: "Whiteboard" }
];

(function () {
  var work = window.IKM_WORK || [];

  function thumb(id) {
    return "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
  }

  function play(frame) {
    var id = frame.getAttribute("data-video");
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    iframe.title = frame.getAttribute("data-title") || "Video";
    iframe.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    frame.innerHTML = "";
    frame.appendChild(iframe);
    frame.classList.add("is-playing");
  }

  function poster(frame) {
    var id = frame.getAttribute("data-video");
    var title = frame.getAttribute("data-title") || "video";
    var button = document.createElement("button");
    button.type = "button";
    button.className = "play-poster";
    button.setAttribute("aria-label", "Play " + title);
    var img = document.createElement("img");
    img.src = thumb(id);
    img.alt = "";
    img.loading = "lazy";
    var icon = document.createElement("span");
    icon.className = "play-icon";
    icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
    button.appendChild(img);
    button.appendChild(icon);
    button.addEventListener("click", function () { play(frame); });
    frame.appendChild(button);
  }

  function card(item) {
    var el = document.createElement("article");
    el.className = "video-card";
    el.setAttribute("data-type", item.type);
    var frame = document.createElement("div");
    frame.className = "reel-frame";
    frame.setAttribute("data-video", item.id);
    frame.setAttribute("data-title", item.title);
    poster(frame);
    var meta = document.createElement("div");
    meta.className = "video-meta";
    var type = document.createElement("span");
    type.className = "video-type";
    type.textContent = item.type;
    var title = document.createElement("h3");
    title.textContent = item.title;
    meta.appendChild(type);
    meta.appendChild(title);
    el.appendChild(frame);
    el.appendChild(meta);
    return el;
  }

  document.querySelectorAll(".hero-reel .reel-frame").forEach(poster);

  document.querySelectorAll("[data-work-grid]").forEach(function (grid) {
    var limit = parseInt(grid.getAttribute("data-limit"), 10) || work.length;
    work.slice(0, limit).forEach(function (item) { grid.appendChild(card(item)); });
  });

  document.querySelectorAll("[data-work-filters]").forEach(function (row) {
    var types = ["All"];
    work.forEach(function (item) { if (types.indexOf(item.type) < 0) types.push(item.type); });
    types.forEach(function (type, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "filter-chip" + (index === 0 ? " is-on" : "");
      button.textContent = type;
      button.addEventListener("click", function () {
        row.querySelectorAll(".filter-chip").forEach(function (b) { b.classList.remove("is-on"); });
        button.classList.add("is-on");
        document.querySelectorAll(".video-card").forEach(function (c) {
          c.hidden = type !== "All" && c.getAttribute("data-type") !== type;
        });
      });
      row.appendChild(button);
    });
  });
})();
