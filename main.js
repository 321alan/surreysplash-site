// Builds the term dates and fees section from term-dates.js, and loads the video on click.
(function () {
  var t = window.TERM;
  var $ = function (id) { return document.getElementById(id); };

  if (t && $("term-name")) {
    $("term-name").textContent = t.name;
    $("lesson-day").textContent = t.lessonDay;
    $("fee").textContent = t.fee;
    $("sibling-fee").textContent = t.siblingFee;

    var times = $("lesson-times");
    t.lessonTimes.forEach(function (time) {
      var li = document.createElement("li");
      li.textContent = time;
      times.appendChild(li);
    });

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var list = $("term-dates-list");
    var week = 0;
    var nextMarked = false;
    t.dates.forEach(function (d) {
      var parts = d.date.split("-");
      var day = new Date(+parts[0], +parts[1] - 1, +parts[2]);
      var li = document.createElement("li");
      var label = day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
      var num = document.createElement("span");
      num.className = "wk";
      var txt = document.createElement("span");
      txt.className = "when";
      txt.textContent = label;
      if (d.closed) {
        li.className = "closed";
        num.textContent = "–";
        var note = document.createElement("span");
        note.className = "note";
        note.textContent = d.closed;
        txt.appendChild(note);
      } else {
        week += 1;
        num.textContent = week;
        if (day < today) li.className = "past";
        else if (!nextMarked) { li.className = "next"; nextMarked = true; }
      }
      li.appendChild(num);
      li.appendChild(txt);
      list.appendChild(li);
    });
  }

  var video = document.querySelector(".video");
  if (video) {
    video.addEventListener("click", function () {
      var id = video.getAttribute("data-id");
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      frame.title = "Welcome to Surrey Splash video";
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      video.replaceWith(frame);
    });
  }

  var y = $("year");
  if (y) y.textContent = new Date().getFullYear();
})();
