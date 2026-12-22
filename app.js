"use strict";

const main = document.querySelector("#main");
const dialog = document.querySelector("#confirmation");
const storageKey = "rustlab-v2";
const duration = 60 * 60 * 1000;
const choiceCount = 30;
const writtenCount = 10;
const examLength = choiceCount + writtenCount;
const letters = ["A", "B", "C", "D"];
const names = ["Nền tảng Rust", "Kiểu và ownership", "Kiểm thử và xử lý lỗi", "Luồng thực thi đồng thời", "Schema và ánh xạ", "Hợp đồng RPC", "Tương thích và retry", "Tổng ôn lý thuyết"];
const pad = value => String(value).padStart(2, "0");
const escape = value => String(value).replace(/[&<>"']/g, char => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[char]);
const parse = (block, separator = "|") =>
  block.trim().split("\n").map(line => line.trim().split(separator).map(part => part.trim()));
const choiceGuide = group => {
  if (group < 21) return `ch${group + 1}`;
  if (group === 21) return "appendices";
  if (group < 26) return ["ch4", "ch9", "ch10", "ch17"][group - 22];
  return `week${group - 21}`;
};
function makeChoice(group, id, [prompt, answer, first, second, third, explanation]) {
  const [topic, scope] = choiceSections[group];
  return { id, kind: "choice", topic, scope, prompt, options: [answer, first, second, third], explanation, guide: choiceGuide(group) };
}
const originalChoiceGroups = choiceSections.map(([, , block], group) =>
  parse(block).map((columns, item) => makeChoice(group, `c${group}-${item}`, columns)));

const reviewedChoiceGroups = choiceRevisions.map((block, group) => parse(block, "§").map(
  ([slot, ...columns], item) => ({ slot: Number(slot), question: makeChoice(group, `c${group}-review-${item}`, columns) })
));
const choiceGroups = originalChoiceGroups.map((original, group) => {
  const fixed = [...original];
  const extra = [];
  // The first eight items are fixed-exam slots. Positive slots keep the previous question in rotation.
  for (const { slot, question } of reviewedChoiceGroups[group]) {
    const index = Math.abs(slot) - 1;
    if (slot === 0) {
      extra.push(question);
    } else {
      if (slot > 0) extra.push(fixed[index]);
      else {
        const old = extra.indexOf(original[index]);
        if (old >= 0) extra.splice(old, 1);
      }
      fixed[index] = question;
    }
  }
  return [...fixed, ...extra];
});
const chapterGroups = choiceGroups.slice(0, 21);
const unwindLines = text => text.replaceAll("⏎", "\n");
const writtenGuides = ["ch4", "basics", "apps", "ch10", "tools", "ch15", "advanced", "week5", "week6", "week7"];
function makeWritten(group, item, line, id = `w${group}-${item}`) {
  const [topic, scope] = writtenSections[group];
  const [form, target, code, answer, explanation] = line.trim().split("§");
  const asyncExample = scope.startsWith("Chương 16") && [3, 4, 5].includes(item);
  const prompt = (form === "fill"
    ? "Điền phần còn thiếu vào ___ để chương trình in đúng kết quả yêu cầu."
    : "Dự đoán chương trình in gì. Nếu không biên dịch, hãy nêu lý do.") +
    (asyncExample ? " Coi đoạn mã là thân của async main trên runtime Tokio." : " Coi đoạn mã là thân của fn main.");
  return {
    id, kind: "written", topic, scope, form, prompt,
    code: unwindLines(code), target: unwindLines(target), solution: unwindLines(answer), explanation, guide: writtenGuides[group],
  };
}
const originalWrittenGroups = writtenSections.map(([, , block], group) =>
  block.trim().split("\n").map((line, item) => makeWritten(group, item, line)));
const writtenGroups = originalWrittenGroups.map((group, index) => group.map((question, item) => {
  const revision = writtenTheoryRevisions[index]?.[item];
  return revision ? makeWritten(index, item, revision, `w${index}-${item}-theory`) : question;
}));
const bank = [...choiceGroups.flat(), ...writtenGroups.flat()];
const archived = [...originalChoiceGroups.flat(), ...reviewedChoiceGroups.flat().map(entry => entry.question), ...originalWrittenGroups.flat()];
const byId = new Map([...archived, ...bank].map(question => [question.id, question]));

let storageAvailable = true;
function migrateExam(exam, legacy) {
  if (exam?.items?.length !== 41) return null;
  const onlyChoice = entries => Object.fromEntries(Object.entries(entries ?? {})
    .filter(([id]) => byId.get(id)?.kind === "choice"));
  return {
    ...exam, items: exam.items.slice(0, examLength),
    answers: onlyChoice(exam.answers), flags: onlyChoice(exam.flags),
    position: Math.min(exam.position, choiceCount), legacy,
  };
}

function readState() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) return JSON.parse(raw);
    const prior = JSON.parse(localStorage.getItem("rustlab-v1") ?? "{}");
    return {
      active: migrateExam(prior.active, false),
      history: (prior.history ?? []).map(exam => migrateExam(exam, true)),
    };
  } catch {
    storageAvailable = false;
    return {};
  }
}
const stored = readState();
const validExam = exam => exam && exam.items?.length === examLength && exam.items.every(item => byId.has(item.id));
let active = validExam(stored?.active) ? stored.active : null;
let history = Array.isArray(stored?.history) ? stored.history.filter(validExam) : [];
let chapterSession = restoreChapter(stored?.chapterSession);
let view = "home";
let reviewExam;
let reviewFilter = "all";
let bankLimit = 20;
const bankFilters = { kind: "all", topic: "all", query: "" };

function updateStorageNotice() {
  if (!storageAvailable && !document.querySelector("#storage-notice")) {
    const notice = document.createElement("p");
    notice.id = "storage-notice";
    notice.className = "storage-notice container";
    notice.setAttribute("role", "status");
    notice.textContent = "Trình duyệt không cho lưu dữ liệu cục bộ. Tiến độ và lịch sử chỉ giữ trong phiên đang mở.";
    main.before(notice);
  }
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ active, history, chapterSession }));
  } catch {
    storageAvailable = false;
    updateStorageNotice();
  }
}

function restoreChapter(session) {
  if (!Number.isInteger(session?.chapter)) return null;
  const group = chapterGroups[session?.chapter];
  if (!group || !Array.isArray(session.items) || !session.items.length || !Array.isArray(session.answers)) return null;
  const { items, position, answers } = session;
  if (!Number.isInteger(position) || position < 0 || position > items.length ||
      answers.length < position || answers.length > Math.min(position + 1, items.length)) return null;
  if (!items.every(item => byId.get(item?.id)?.guide === group[0].guide &&
      byId.get(item.id).kind === "choice" && Array.isArray(item.order) &&
      item.order.length === 4 && [0, 1, 2, 3].every(option => item.order.includes(option))) ||
      !answers.every(answer => Number.isInteger(answer) && answer >= 0 && answer < 4)) return null;
  return session;
}

function shuffle(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const pick = (group, fixed) => group[fixed ?? Math.floor(Math.random() * group.length)];
const numbered = number => `Đề ${pad(number + 1)}`;
const answered = (exam, item) => {
  const value = exam.answers[item.id];
  return typeof value === "number" || Boolean(value?.trim());
};
const countAnswered = (exam, items = exam.items) => items.filter(item => answered(exam, item)).length;
const isCorrect = (exam, item) => exam.answers[item.id] === 0;
const score = exam => exam.items.slice(0, choiceCount).filter(item => isCorrect(exam, item)).length;
const elapsed = exam => Math.max(0, Math.min(duration, (exam.finished || Date.now()) - exam.start));
const clock = ms => {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
};

function newExam(fixed) {
  const choices = choiceGroups.map(group => pick(group, fixed));
  const written = writtenGroups.map(group => pick(group, fixed));
  const items = [...(fixed == null ? shuffle(choices) : choices), ...written];
  const start = Date.now();
  return {
    id: `${start}-${Math.random().toString(36).slice(2, 9)}`,
    name: fixed == null ? "Đề ngẫu nhiên" : `${numbered(fixed)} · ${names[fixed]}`,
    start, deadline: start + duration, position: 0, answers: {}, flags: {},
    items: items.map(question => question.kind === "choice"
      ? { id: question.id, order: shuffle([0, 1, 2, 3]) } : { id: question.id }),
  };
}

function confirmAction(title, message, action, callback) {
  if (dialog.open) return;
  dialog.returnValue = "cancel";
  dialog.querySelector("#dialog-title").textContent = title;
  dialog.querySelector("#dialog-copy").textContent = message;
  dialog.querySelector("#dialog-action").textContent = action;
  dialog.addEventListener("close", () => {
    if (dialog.returnValue === "confirm") callback();
  }, { once: true });
  dialog.showModal();
}

function startExam(selection) {
  const fixed = selection === "random" ? null : Number(selection);
  const start = () => {
    active = newExam(fixed);
    save();
    render("exam");
  };
  if (active) {
    confirmAction("Bắt đầu đề khác?", "Bài đang làm sẽ bị thay thế. Bạn có thể hủy thao tác này để làm tiếp.", "Bắt đầu đề mới", start);
  } else {
    start();
  }
}

function finish(expired = false, openReview = true) {
  if (!active) return;
  const exam = { ...active, expired, finished: Math.min(Date.now(), active.deadline) };
  active = null;
  history.unshift(exam);
  save();
  if (openReview) showReview(exam);
}

function checkTime() {
  if (!active) return false;
  const remaining = active.deadline - Date.now();
  if (remaining <= 0) {
    const wasExam = view === "exam";
    if (dialog.open) dialog.close("cancel");
    finish(true, wasExam);
    if (!wasExam && ["home", "history"].includes(view)) render(view, false);
    return false;
  }
  const display = document.querySelector("#timer");
  if (display) {
    display.textContent = clock(remaining);
    display.classList.toggle("urgent", remaining < 5 * 60 * 1000);
  }
  return true;
}

function openSubmit() {
  if (!checkTime()) return;
  const pending = active.items.length - countAnswered(active);
  confirmAction("Nộp bài?", pending
    ? `Bạn còn ${pending} câu chưa trả lời. Sau khi nộp, bạn có thể xem đáp án và lời giải.`
    : `Bạn đã trả lời đủ ${examLength} câu. Nộp bài để xem điểm và lời giải.`, "Nộp bài", () => {
      if (checkTime()) finish();
    });
}

function render(target, focus = true) {
  view = target;
  const nav = target === "exam" ? "home" : target === "review" ? "history" : target === "chapter" ? "chapters" : target;
  for (const button of document.querySelectorAll("nav [data-view]")) {
    if (button.dataset.view === nav) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
  if (target === "home") renderHome();
  if (target === "exam") renderExam();
  if (target === "bank") renderBank();
  if (target === "chapters") renderChapters();
  if (target === "chapter") renderChapter();
  if (target === "history") renderHistory();
  if (target === "review") renderReview();
  if (focus) {
    window.scrollTo(0, 0);
    const heading = main.querySelector("h1");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }
}

function renderChapters() {
  const resume = chapterSession && chapterSession.position < chapterSession.items.length;
  main.innerHTML = `<header class="page-heading"><h1>Luyện theo chương</h1>
    <p>Chọn một chương Rust Book. Làm từng câu, xem lời giải ngay và ôn lại câu sai ở cuối lượt.</p></header>
    ${resume ? `<div class="draft chapter-draft"><div><strong>${escape(chapterGroups[chapterSession.chapter][0].topic)}</strong>
      <p>Đã trả lời ${chapterSession.answers.length}/${chapterSession.items.length} câu</p></div>
      <button class="btn primary" data-view="chapter">Làm tiếp →</button></div>` : ""}
    <div class="cards">${chapterGroups.map((group, index) => `<article class="exam-card">
      <div class="card-top"><span class="chip">${group[0].scope}</span><span class="card-time">${group.length} câu</span></div>
      <h2 class="chapter-card-title">${escape(group[0].topic)}</h2>
      <button class="card-button" data-chapter="${index}" aria-label="Luyện ${group[0].scope}, ${escape(group[0].topic)}">Luyện chương <span aria-hidden="true">→</span></button>
    </article>`).join("")}</div>`;
}

function startChapter(chapter, retryItems) {
  const group = chapterGroups[chapter];
  if (!group) return;
  const ids = retryItems ?? group.map(question => question.id);
  if (!ids.length) return;
  chapterSession = {
    chapter, position: 0, answers: [], retry: Boolean(retryItems),
    items: shuffle(ids).map(id => ({ id, order: shuffle([0, 1, 2, 3]) })),
  };
  save();
  render("chapter");
}

function chooseChapter(chapter) {
  const unfinished = chapterSession && chapterSession.position < chapterSession.items.length;
  if (unfinished && chapterSession.chapter === chapter) {
    render("chapter");
  } else if (unfinished && chapterSession.answers.length) {
    confirmAction("Chuyển sang chương khác?", "Lượt luyện đang làm sẽ được thay bằng lượt ở chương mới.", "Chuyển chương", () => startChapter(chapter));
  } else {
    startChapter(chapter);
  }
}

const chapterMistakes = session => session.items
  .slice(0, session.answers.length)
  .filter((_, index) => session.answers[index] !== 0)
  .map(item => item.id);

function choiceButtons(item, question, selected, mode) {
  const answered = selected !== undefined;
  return `<div class="choices" role="group" aria-label="Chọn một đáp án">${item.order.map((option, index) => {
    const result = !answered ? "" : option === 0 ? "correct" : option === selected ? "incorrect" : "";
    return `<button type="button" class="choice chapter-choice ${result}" data-${mode}-answer="${option}" ${answered ? "disabled" : ""}>
      <span class="letter">${letters[index]}</span><span>${escape(question.options[option])}</span>
      ${result ? `<span class="chapter-mark">${result === "correct" ? "Đáp án đúng" : "Bạn chọn"}</span>` : ""}
    </button>`;
  }).join("")}</div>`;
}

function choiceFeedback(question, selected) {
  return `<div class="answer-box chapter-feedback">
    <h3 id="choice-feedback" tabindex="-1">${selected === 0 ? "Chính xác" : "Chưa đúng"}</h3>
    ${modelAnswer(question)}
  </div>`;
}

function renderChapter() {
  if (!chapterSession) return render("chapters", false);
  const { chapter, items, position, answers, retry } = chapterSession;
  const { scope, topic } = chapterGroups[chapter][0];
  const heading = `<header class="page-heading"><button class="text-button" data-view="chapters">← Chọn chương</button>
    <h1>${escape(scope)} · ${escape(topic)}</h1></header>`;
  if (position === items.length) {
    const mistakes = chapterMistakes(chapterSession).length;
    main.innerHTML = `${heading}<section class="question-panel chapter-panel">
      <p class="chip">${retry ? "Lượt ôn câu sai" : "Hoàn tất lượt luyện"}</p>
      <h2 id="chapter-result" tabindex="-1">${items.length - mistakes}/${items.length} câu đúng</h2>
      <p>${mistakes ? `Bạn có ${mistakes} câu sai để làm lại.` : "Bạn đã trả lời đúng tất cả các câu trong lượt này."}</p>
      <div class="chapter-actions">
        ${mistakes ? '<button class="btn primary" data-action="chapter-retry">Làm lại câu sai →</button>' : ""}
        <button class="btn secondary" data-action="chapter-restart">Luyện lại cả chương</button>
        <button class="btn secondary" data-view="chapters">Chọn chương khác</button>
      </div>
    </section>`;
    return;
  }
  const item = items[position];
  const question = byId.get(item.id);
  const selected = answers[position];
  const finished = selected !== undefined;
  main.innerHTML = `${heading}<section class="question-panel chapter-panel" aria-labelledby="chapter-question">
    <div class="chapter-progress"><span class="chip">${retry ? "Ôn câu sai · " : ""}Câu ${position + 1}/${items.length}</span>
      <progress aria-label="Số câu đã trả lời" value="${answers.length}" max="${items.length}"></progress></div>
    <h2 id="chapter-question" tabindex="-1">${escape(question.prompt)}</h2>
    ${choiceButtons(item, question, selected, "chapter")}
    ${finished ? `${choiceFeedback(question, selected)}
      <div class="chapter-actions"><button class="btn primary" data-action="chapter-next">${position + 1 === items.length ? "Xem kết quả" : "Câu tiếp theo →"}</button></div>` : ""}
    </section>`;
}

function answerChapter(option) {
  if (view !== "chapter" || !chapterSession || chapterSession.position >= chapterSession.items.length ||
      chapterSession.answers.length !== chapterSession.position || ![0, 1, 2, 3].includes(option)) return;
  chapterSession.answers.push(option);
  save();
  renderChapter();
  main.querySelector("#choice-feedback").focus();
}

function nextChapterQuestion() {
  if (!chapterSession || chapterSession.position >= chapterSession.answers.length) return;
  chapterSession.position++;
  save();
  renderChapter();
  main.querySelector("#chapter-question, #chapter-result").focus();
}

function renderHome() {
  main.replaceChildren(document.querySelector("#home-template").content.cloneNode(true));
  if (active) {
    main.querySelector("#draft").innerHTML = `<div class="draft">
      <div><strong>${escape(active.name)}</strong><p>Đang làm · ${countAnswered(active)}/${examLength} câu đã trả lời · <span id="timer">${clock(active.deadline - Date.now())}</span> còn lại</p></div>
      <button class="btn primary" data-action="resume">Làm tiếp →</button>
    </div>`;
  }
  main.querySelector("#cards").innerHTML = names.map((name, index) => {
    const label = numbered(index);
    return `<article class="exam-card">
      <div class="card-top"><span class="chip">${label}</span><span class="card-time">◷ &nbsp;60 phút</span></div>
      <h3>${name}</h3>
      <p>30 trắc nghiệm · 10 tự luận</p>
      <button class="card-button" data-start="${index}" aria-label="Bắt đầu ${label}, ${name}">Bắt đầu <span aria-hidden="true">→</span></button>
    </article>`;
  }).join("");
}

function sectionInfo(index) {
  if (index < choiceCount) return { title: "Trắc nghiệm", number: index + 1, total: choiceCount };
  return { title: "Tự luận", number: index - choiceCount + 1, total: writtenCount };
}

function renderNavigator() {
  const host = document.querySelector("#navigator");
  if (!host || !active) return;
  const overview = (start, end, label) => `<section class="overview-section">
    <div class="overview-label"><strong>${label}</strong><span>${countAnswered(active, active.items.slice(start, end))}/${end - start}</span></div>
    <div class="number-grid">${active.items.slice(start, end).map((item, offset) => {
      const index = start + offset;
      const current = index === active.position;
      const done = answered(active, item);
      const flag = active.flags[item.id];
      return `<button class="number ${done ? "done" : ""} ${flag ? "flagged" : ""}" data-go="${index}"
        aria-label="${label}, câu ${offset + 1}${done ? ", đã trả lời" : ""}${flag ? ", đánh dấu" : ""}" ${current ? 'aria-current="step"' : ""}>${offset + 1}</button>`;
    }).join("")}</div>
  </section>`;
  host.innerHTML = `<h2>Phiếu làm bài</h2>
    ${overview(0, choiceCount, "Trắc nghiệm")}${overview(choiceCount, examLength, "Tự luận")}
    <p class="legend"><span></span> Đã trả lời <span></span> Đánh dấu</p>`;
  const progress = document.querySelector("#answered");
  if (progress) progress.textContent = `${countAnswered(active)}/${examLength} đã trả lời`;
}

const codeBlock = code => `<pre><code>${escape(code)}</code></pre>`;
const writtenType = question => question.form === "fill" ? "Điền mã" : "Dự đoán kết quả";
function writtenPrompt(question) {
  return codeBlock(question.code) + (question.target
    ? `<strong class="answer-label">Kết quả cần in</strong>${codeBlock(question.target)}` : "");
}

function renderExam() {
  if (!active) return render("home", false);
  const position = active.position;
  const item = active.items[position];
  const question = byId.get(item.id);
  const section = sectionInfo(position);
  const selected = active.answers[item.id];
  const flagged = Boolean(active.flags[item.id]);
  const field = question.kind === "choice" ? `${choiceButtons(item, question, selected, "exam")}
    ${selected === undefined
      ? '<p class="field-note exam-choice-note">Chọn một lần để xem đúng/sai và lời giải.</p>'
      : choiceFeedback(question, selected)}`
    : `${writtenPrompt(question)}
    <label class="answer-label" for="answer">Bài làm của bạn</label>
    <textarea id="answer" class="code-input" rows="3" spellcheck="false" placeholder="${question.form === "fill" ? "Nhập phần mã còn thiếu…" : "Nhập đầu ra hoặc lý do không biên dịch…"}"></textarea>`;
  main.innerHTML = `<div class="exam-heading">
      <div><button class="text-button" data-view="home">← Danh sách đề</button><h1>${escape(active.name)}</h1></div>
      <div class="exam-controls"><div class="timer-box"><span>◷</span> <strong id="timer" role="timer">${clock(active.deadline - Date.now())}</strong></div>
      <button class="btn primary" data-action="submit">Nộp bài</button></div>
    </div>
    <div class="exam-layout">
      <section class="question-panel">
        <div class="question-top"><span class="chip">${section.title} · ${section.number}/${section.total}</span>
          <button class="flag-button" data-action="flag" aria-pressed="${flagged}">${flagged ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu"}</button></div>
        <p class="question-scope">${escape(question.scope)} · ${escape(question.topic)}${question.kind === "written" ? ` · ${writtenType(question)}` : ""}</p>
        <h2 id="question-title">${escape(question.prompt)}</h2>
        ${field}
        <div class="question-controls">
          <button class="btn secondary" data-go="${position - 1}" ${position === 0 ? "disabled" : ""}>← Câu trước</button>
          <span id="answered"></span>
          ${position < examLength - 1 ? `<button class="btn primary" data-go="${position + 1}">Câu tiếp →</button>`
            : '<button class="btn primary" data-action="submit">Nộp bài →</button>'}
        </div>
      </section>
      <aside class="navigator" id="navigator" aria-label="Phiếu làm bài"></aside>
    </div>`;
  if (question.kind !== "choice") main.querySelector("#answer").value = selected ?? "";
  renderNavigator();
}

function answerExam(option) {
  if (view !== "exam" || !checkTime() || ![0, 1, 2, 3].includes(option)) return;
  const item = active.items[active.position];
  if (byId.get(item.id).kind !== "choice" || answered(active, item)) return;
  active.answers[item.id] = option;
  save();
  renderExam();
  main.querySelector("#choice-feedback").focus();
}

function goTo(position) {
  if (!checkTime() || position < 0 || position >= examLength) return;
  active.position = position;
  save();
  renderExam();
  const heading = document.querySelector("#question-title");
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  document.querySelector(".question-panel").scrollIntoView({ block: "nearest" });
}

const labels = { choice: "Trắc nghiệm", written: "Tự luận" };
const opt = (value, label, selected) =>
  `<option value="${escape(value)}" ${value === selected ? "selected" : ""}>${escape(label)}</option>`;

function bankTopicOptions() {
  const topics = [...new Set(bank.filter(question => bankFilters.kind === "all" || question.kind === bankFilters.kind)
    .map(question => question.topic))];
  if (!topics.includes(bankFilters.topic)) bankFilters.topic = "all";
  return opt("all", "Tất cả chủ đề", bankFilters.topic) + topics.map(topic => opt(topic, topic, bankFilters.topic)).join("");
}

function renderBank() {
  main.innerHTML = `<header class="page-heading"><h1>Ngân hàng câu hỏi</h1><p>${bank.length} câu ôn tập có đáp án và giải thích.</p></header>
    <div class="bank-filters">
      <label>Tìm kiếm <input id="bank-query" type="search" placeholder="Ví dụ: lifetime, schema, retry" value="${escape(bankFilters.query)}"></label>
      <label>Dạng bài <select id="bank-kind">${opt("all", "Tất cả dạng", bankFilters.kind)}
        ${Object.entries(labels).map(([key, label]) => opt(key, label, bankFilters.kind)).join("")}</select></label>
      <label>Chủ đề <select id="bank-topic">${bankTopicOptions()}</select></label>
    </div><p id="bank-count" class="field-note" aria-live="polite"></p><div id="bank-items" class="entry-list"></div>`;
  renderBankItems();
}

const normalize = term => term.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replaceAll("đ", "d");

function modelAnswer(question) {
  const reference = `<p><a href="on-thi-rust.html#${question.guide}" target="_blank" rel="noopener">Ôn lại mục liên quan ↗</a></p>`;
  if (question.kind === "choice") return `<strong>Đáp án đúng · ${escape(question.options[0])}</strong><p>${escape(question.explanation)}</p>${reference}`;
  const example = question.form === "fill" ? question.code.replace("___", () => question.solution) : question.solution;
  return `<strong>${question.form === "fill" ? "Một cách điền đúng" : "Kết quả và giải thích"}</strong>
    ${question.form === "compile" ? `<p>${escape(example)}</p>` : codeBlock(example)}
    <p>${escape(question.explanation)}</p>${reference}`;
}

function renderBankItems() {
  const query = normalize(bankFilters.query.trim());
  const matches = bank.filter(question =>
    (bankFilters.kind === "all" || question.kind === bankFilters.kind) &&
    (bankFilters.topic === "all" || question.topic === bankFilters.topic) &&
    normalize([question.scope, question.topic, question.code ?? "", question.kind === "written" ? writtenType(question) : "",
      question.prompt, ...(question.options ?? [])].join(" ")).includes(query)
  );
  document.querySelector("#bank-count").textContent = `${matches.length} kết quả`;
  const markup = matches.slice(0, bankLimit).map(question => `<details class="entry">
    <summary><span class="entry-meta">${labels[question.kind]} · ${escape(question.scope)} · ${escape(question.topic)}</span>
    <strong>${escape(question.kind === "written" ? `${writtenType(question)} · ${question.code.split("\n")[0]}` : question.prompt)}</strong></summary>
    <div class="entry-body">${question.kind === "written" ? `<p>${escape(question.prompt)}</p>${writtenPrompt(question)}` : ""}
    ${question.options ? `<ul class="bank-options">${shuffle(question.options).map(option => `<li>${escape(option)}</li>`).join("")}</ul>` : ""}
    <details class="answer-details"><summary>Xem lời giải</summary><div class="answer-box">${modelAnswer(question)}</div></details></div>
  </details>`).join("");
  document.querySelector("#bank-items").innerHTML = markup
    ? markup + (bankLimit < matches.length ? '<button class="btn secondary show-more" data-action="more">Hiện thêm câu hỏi</button>' : "")
    : '<div class="empty">Không tìm thấy câu hỏi phù hợp.</div>';
}

const dateText = timestamp => new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeStyle: "short" }).format(timestamp);

function renderHistory() {
  main.innerHTML = `<header class="page-heading"><h1>Lịch sử làm bài</h1><p>Xem điểm trắc nghiệm và đối chiếu bài làm đã nộp.</p></header>
    ${history.length ? `<div class="entry-list">${history.map(exam => `<article class="history-row">
      <div><h2>${escape(exam.name)}</h2><p>${dateText(exam.finished)} · ${clock(elapsed(exam))}${exam.expired ? " · Hết giờ" : ""}${exam.legacy ? " · Định dạng cũ" : ""}</p></div>
      <div class="history-actions"><strong>${score(exam)}/${choiceCount}</strong><button class="btn secondary" data-review="${escape(exam.id)}">Xem lại →</button></div>
    </article>`).join("")}</div>`
    : '<div class="empty"><p>Bạn chưa nộp bài nào.</p><button class="btn primary" data-view="home">Chọn đề thi</button></div>'}`;
}

function showReview(exam) {
  if (!exam) return;
  reviewExam = exam;
  reviewFilter = "all";
  render("review");
}

function renderReview() {
  const exam = reviewExam;
  const stats = exam.items.slice(0, choiceCount);
  const correct = score(exam);
  const empty = choiceCount - countAnswered(exam, stats);
  main.innerHTML = `<header class="page-heading"><button class="text-button" data-view="history">← Lịch sử</button>
    <h1>Kết quả làm bài</h1><p>${escape(exam.name)} · ${exam.expired ? "Tự nộp khi hết giờ" : "Đã nộp"} · ${clock(elapsed(exam))}</p></header>
    <section class="result-metrics">
      <div><strong>${correct}/${choiceCount}</strong><span>Điểm trắc nghiệm</span></div>
      <div><strong>${choiceCount - correct - empty}</strong><span>Câu sai</span></div>
      <div><strong>${empty}</strong><span>Trắc nghiệm bỏ trống</span></div>
      ${exam.legacy ? "" : `<div><strong>${countAnswered(exam, exam.items.slice(choiceCount))}/${writtenCount}</strong><span>Tự luận đã làm</span></div>`}
    </section>
    <div class="review-heading"><div><h2>Đáp án và lời giải</h2><p>${exam.legacy ? "Bài theo định dạng cũ hiển thị phần trắc nghiệm." : "Đối chiếu đầu ra và cách điền mã của bạn với lời giải mẫu."}</p></div>
      <label>Lọc <select id="review-filter">${opt("all", `Tất cả ${exam.legacy ? choiceCount : examLength} câu`, reviewFilter)}
        ${opt("mistakes", "Trắc nghiệm sai hoặc bỏ trống", reviewFilter)}
        ${exam.legacy ? "" : opt("written", "Tự luận", reviewFilter)}</select></label></div>
    <div id="review-items" class="entry-list"></div>`;
  renderReviewItems();
}

function renderReviewItems() {
  const exam = reviewExam;
  const markup = exam.items.map((item, index) => {
    const question = byId.get(item.id);
    const section = sectionInfo(index);
    const correct = question.kind === "choice" && isCorrect(exam, item);
    if (exam.legacy && question.kind !== "choice") return "";
    if (reviewFilter === "mistakes" && (question.kind !== "choice" || correct)) return "";
    if (reviewFilter === "written" && question.kind !== "written") return "";
    const value = exam.answers[item.id];
    let response = "Bỏ trống";
    if (answered(exam, item)) {
      response = question.kind === "choice" ? `${letters[item.order.indexOf(value)]}. ${question.options[value]}` : value;
    }
    const status = question.kind === "choice" ? (correct ? "Đúng" : answered(exam, item) ? "Sai" : "Bỏ trống")
      : answered(exam, item) ? "Tự đối chiếu" : "Bỏ trống";
    return `<details class="entry">
      <summary><span class="entry-meta">${section.title} ${section.number} · ${escape(question.scope)} ·
      <span class="${correct ? "status-good" : "status-neutral"}">${status}</span></span><strong>${escape(question.kind === "written" ? `${writtenType(question)} · ${question.topic}` : question.prompt)}</strong></summary>
      <div class="entry-body">${question.kind === "written" ? `<p>${escape(question.prompt)}</p>${writtenPrompt(question)}` : ""}
      <p><strong>Bài làm của bạn</strong></p>
      ${question.kind === "written" && answered(exam, item) ? codeBlock(response) : `<p class="response">${escape(response)}</p>`}
      <div class="answer-box">${question.kind === "choice" ? `<span class="field-note correct-letter">Lựa chọn ${letters[item.order.indexOf(0)]}</span>` : ""}${modelAnswer(question)}</div></div>
    </details>`;
  }).join("");
  document.querySelector("#review-items").innerHTML = markup || '<div class="empty">Không có mục nào trong bộ lọc này.</div>';
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { view: destination, start, go, review, action, chapter, chapterAnswer, examAnswer } = button.dataset;
  if (destination) render(destination);
  else if (start != null) startExam(start);
  else if (go != null) goTo(Number(go));
  else if (review) showReview(history.find(exam => exam.id === review));
  else if (chapter != null) chooseChapter(Number(chapter));
  else if (chapterAnswer != null) answerChapter(Number(chapterAnswer));
  else if (examAnswer != null) answerExam(Number(examAnswer));
  else if (action === "chapter-next") nextChapterQuestion();
  else if (action === "chapter-retry" && chapterSession) startChapter(chapterSession.chapter, chapterMistakes(chapterSession));
  else if (action === "chapter-restart" && chapterSession) startChapter(chapterSession.chapter);
  else if (action === "resume" && checkTime()) render("exam");
  else if (action === "submit") openSubmit();
  else if (action === "more") {
    const previousLimit = bankLimit;
    bankLimit += 20;
    renderBankItems();
    document.querySelectorAll("#bank-items > details > summary")[previousLimit]?.focus();
  } else if (action === "flag" && checkTime()) {
    const item = active.items[active.position];
    const flagged = active.flags[item.id] = !active.flags[item.id];
    button.textContent = flagged ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu";
    button.setAttribute("aria-pressed", String(flagged));
    save();
    renderNavigator();
  }
});

main.addEventListener("input", event => {
  const input = event.target;
  if (input.id === "bank-query") {
    bankFilters.query = input.value;
    bankLimit = 20;
    renderBankItems();
  } else if (input.id === "answer" && checkTime()) {
    active.answers[active.items[active.position].id] = input.value;
    save();
    renderNavigator();
  }
});

main.addEventListener("change", event => {
  const input = event.target;
  if (input.id === "bank-kind" || input.id === "bank-topic") {
    bankFilters[input.id.slice(5)] = input.value;
    if (input.id === "bank-kind") {
      document.querySelector("#bank-topic").innerHTML = bankTopicOptions();
    }
    bankLimit = 20;
    renderBankItems();
  } else if (input.id === "review-filter") {
    reviewFilter = input.value;
    renderReviewItems();
  }
});

if (active?.deadline <= Date.now()) finish(true, false);
render(window.location.hash === "#luyen-chuong" ? "chapters" : "home", false);
updateStorageNotice();
window.setInterval(checkTime, 250);
document.addEventListener("visibilitychange", checkTime);
