"use strict";
const byId = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const simplify = (s) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96))
    .replace(/[\s、。・〜]/g, "");

function library() {
  const unit = byId("unit"),
    query = byId("query");
  const items = Array.from(document.querySelectorAll("#catalog article"));
  const buttons = document.querySelectorAll(".tabs [data-type]");
  let type = params.get("type") === "video" ? "video" : "track";
  query.value = params.get("q") || "";
  unit.value = /^[1-9]$/.test(params.get("unit")) ? params.get("unit") : "";
  const terms = items.map((item) =>
    simplify(
      item.dataset.search +
        item.querySelector("h3").textContent +
        (item.querySelector(".learn")?.textContent || ""),
    ),
  );
  function filter() {
    const q = simplify(query.value);
    const totals = { track: 0, video: 0 };
    items.forEach((item, i) => {
      const match = (!unit.value || unit.value === item.dataset.unit) && terms[i].includes(q);
      if (match) totals[item.dataset.type]++;
      item.hidden = !match || type !== item.dataset.type;
    });
    buttons.forEach((btn) => {
      const t = btn.dataset.type;
      btn.setAttribute("aria-pressed", String(t === type));
      btn.textContent = (t === "video" ? "MV " : "配信曲 ") + totals[t];
    });
    byId("count").textContent = totals[type]
      ? type === "video"
        ? "YouTubeで見る · 問いを押して答えを確かめよう"
        : "Spotifyで聴く"
      : "見つかりませんでした。短い言葉に変えるか、時代を選び直してみよう。";
    const u = new URL(location.href);
    for (const [name, value] of Object.entries({ unit: unit.value, q: query.value, type })) {
      if (value) u.searchParams.set(name, value);
      else u.searchParams.delete(name);
    }
    if (location.protocol !== "file:") history.replaceState(null, "", u);
  }
  buttons.forEach(
    (btn) =>
      (btn.onclick = () => {
        type = btn.dataset.type;
        filter();
      }),
  );
  query.oninput = filter;
  unit.onchange = filter;
  byId("reset").onclick = () => {
    query.value = "";
    unit.value = "";
    filter();
    query.focus();
  };
  filter();
}

function reader({ scenes, mv, name }) {
  const book = byId("book"),
    range = byId("range"),
    jump = byId("jump"),
    pair = byId("pair");
  let pos = 1;
  range.max = scenes.length;
  function go(n) {
    pos = Math.min(Math.max(n, 1), scenes.length);
    const [title, description, image, second] = scenes[pos - 1];
    const time = second === null ? "" : Math.floor(second / 60) + ":" + String(second % 60).padStart(2, "0");
    byId("still").src = "../../assets/rekishi/" + image + ".webp";
    byId("still").alt = title;
    byId("caption").textContent = title;
    byId("desc").textContent = description;
    byId("page").textContent = name + "　" + pos + " / " + scenes.length;
    byId("prev").disabled = pos === 1;
    byId("next").disabled = pos === scenes.length;
    range.value = pos;
    range.setAttribute("aria-valuetext", pos + "場面目 " + title);
    jump.href = mv + (time ? "&t=" + second + "s" : "");
    jump.textContent = time ? time + " から見る" : "MVを見る";
    pair.hidden = true;
    if (scenes.length === 3 && pos === 3) {
      pair.hidden = false;
      pair.href = "../iemitsu/#story";
      pair.textContent = "孫の家光の物語へ →";
    }
    if (!book.open) book.showModal();
  }
  document.querySelectorAll("[data-open]").forEach((b) => (b.onclick = () => go(Number(b.dataset.open))));
  byId("prev").onclick = () => go(pos - 1);
  byId("next").onclick = () => go(pos + 1);
  range.oninput = () => go(Number(range.value));
  book.querySelector(".x").onclick = () => book.close();
  book.addEventListener("keydown", (e) => {
    if (e.target === range) return;
    if (e.key === "ArrowLeft") go(pos - 1);
    if (e.key === "ArrowRight") go(pos + 1);
  });
  const deepLink = () => {
    const scene = location.hash.match(/^#scene-(\d+)$/);
    if (scene) go(Number(scene[1]));
  };
  deepLink();
  addEventListener("hashchange", deepLink);
  book.addEventListener("close", () => {
    if (location.hash.startsWith("#scene-") && location.protocol !== "file:")
      history.replaceState(null, "", location.pathname + "#story");
  });
}

function quiz(questions) {
  const panel = byId("question");
  let score = 0;
  function action(text, fn, css = "next") {
    const btn = document.createElement("button");
    btn.className = css;
    btn.textContent = text;
    btn.onclick = fn;
    return btn;
  }
  function step(i, focus = true) {
    panel.replaceChildren();
    if (i === 0) score = 0;
    byId("score").textContent = Math.min(i + 1, questions.length) + " / " + questions.length;
    const title = document.createElement("h3");
    title.tabIndex = -1;
    panel.append(title);
    if (i === questions.length) {
      title.textContent = questions.length + "問中、" + score + "問正解！";
      panel.append(action("もう一度挑戦する", () => step(0)));
    } else {
      const [q, choices, answer, why] = questions[i];
      title.textContent = q;
      const group = document.createElement("div");
      group.className = "choice";
      panel.append(group);
      choices.forEach((text, j) => {
        const b = action(
          "ABC"[j] + "　" + text,
          () => {
            if (answer === j) score++;
            Array.from(group.children).forEach((button, k) => {
              button.disabled = true;
              if (k === answer) button.className = "correct";
              else if (k === j) button.className = "wrong";
            });
            const result = document.createElement("p");
            result.textContent =
              (answer === j ? "正解！" : "答えは「" + choices[answer] + "」だよ。") + "　" + why;
            panel.append(
              result,
              action(i === questions.length - 1 ? "結果を見る" : "次の問題へ →", () => step(i + 1)),
            );
            result.tabIndex = -1;
            result.focus({ preventScroll: true });
            panel.lastChild.scrollIntoView({ block: "nearest" });
          },
          "",
        );
        group.append(b);
      });
    }
    if (focus) title.focus();
  }
  step(0, false);
}

if (byId("catalog")) library();
if (byId("lesson")) {
  const lesson = JSON.parse(byId("lesson").textContent);
  if (lesson.scenes) reader(lesson);
  quiz(lesson.quiz);
  byId("print").onclick = () => window.print();
}
