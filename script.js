const questions = [
  "宝贝，你爱我吗？",
  "以后也会一直爱我吗？",
  "我不开心的时候，你会抱抱我吗？",
  "我们要一起吃很多很多顿饭，好不好？",
  "最后确认一次：你最爱的人是我，对不对？",
];

const acceptedNames = ["艾宇", "高曼郡"];

let step = 0;
let isChanging = false;

const loginShell = document.getElementById("login-shell");
const loginForm = document.getElementById("login-form");
const yourNameInput = document.getElementById("your-name");
const loverNameInput = document.getElementById("lover-name");
const loginError = document.getElementById("login-error");
const memoryShell = document.getElementById("memory-shell");
const memoryGreeting = document.getElementById("memory-greeting");
const openLetterButton = document.getElementById("open-letter");
const letterShell = document.getElementById("letter-shell");
const letterRecipient = document.getElementById("letter-recipient");
const paper = document.getElementById("letter-paper");
const content = document.getElementById("letter-content");
const progressCount = document.getElementById("progress-count");
const progressDots = document.getElementById("progress-dots");
const footerCopy = document.getElementById("footer-copy");

function normalizeName(value) {
  return value.trim().replace(/\s+/g, "");
}

function showLoginError(message) {
  loginError.textContent = message;
  loginForm.classList.remove("has-error");
  window.requestAnimationFrame(() => loginForm.classList.add("has-error"));
}

function enterMemory(name, lover) {
  loginError.textContent = "";
  loginForm.classList.remove("has-error");
  loginShell.classList.add("is-opening");
  memoryGreeting.textContent = `欢迎回来，${name}`;
  letterRecipient.textContent = lover;

  window.setTimeout(() => {
    loginShell.hidden = true;
    memoryShell.hidden = false;
    memoryShell.classList.add("is-revealed");
    openLetterButton.focus();
  }, 420);
}

function enterLetter() {
  memoryShell.classList.add("is-opening");

  window.setTimeout(() => {
    memoryShell.hidden = true;
    letterShell.hidden = false;
    letterShell.classList.add("is-revealed");
    renderQuestion();
    document.getElementById("love-button").focus();
  }, 420);
}

function verifyNames(event) {
  event.preventDefault();

  const name = normalizeName(yourNameInput.value);
  const lover = normalizeName(loverNameInput.value);
  const nameIsKnown = acceptedNames.includes(name);
  const loverIsKnown = acceptedNames.includes(lover);
  const isValidPair = nameIsKnown && loverIsKnown && name !== lover;

  yourNameInput.setAttribute(
    "aria-invalid",
    String(!nameIsKnown || (name === lover && Boolean(name))),
  );
  loverNameInput.setAttribute(
    "aria-invalid",
    String(!loverIsKnown || (name === lover && Boolean(lover))),
  );

  if (!name || !lover) {
    showLoginError("要把两个名字都写完整，信封才会打开哦。");
    (!name ? yourNameInput : loverNameInput).focus();
    return;
  }

  if (!isValidPair) {
    showLoginError("要输入艾宇和高曼郡两个人的名字，顺序可以互换哦。");
    return;
  }

  yourNameInput.setAttribute("aria-invalid", "false");
  loverNameInput.setAttribute("aria-invalid", "false");
  enterMemory(name, lover);
}

function renderQuestion() {
  progressCount.textContent = `${step + 1} / ${questions.length}`;
  progressCount.setAttribute(
    "aria-label",
    `进度 ${step + 1} / ${questions.length}`,
  );

  content.innerHTML = `
    <div class="seal" aria-hidden="true"><span>爱</span></div>
    <p class="question-number">第 ${step + 1} 个小问题</p>
    <h2>${questions[step]}</h2>
    <p class="question-note">答案只能有一个，我已经替你准备好啦。</p>
    <button class="love-button" id="love-button" type="button">
      当然爱你 <span aria-hidden="true">❤</span>
    </button>
  `;

  updateDots();
  document.getElementById("love-button").addEventListener("click", confirmLove);
}

function renderSuccess() {
  paper.classList.add("is-complete");
  progressCount.textContent = "完成";
  progressCount.setAttribute("aria-label", "五个问题已全部回答");
  footerCopy.textContent = "这封情书，只写给你。";

  content.innerHTML = `
    <div class="success-content">
      <div class="success-heart" aria-hidden="true">♥</div>
      <p class="question-number">爱心认证成功</p>
      <h2>你已经连续五次选择爱我</h2>
      <p class="love-note">
        恭喜获得：永久抱抱卡一张。<br />
        有效期是一辈子，不接受退换。
      </p>
      <button class="love-button close-button" id="close-button" type="button">
        关闭程序（先抱一下）
      </button>
      <p class="closing-message" id="closing-message" hidden></p>
    </div>
  `;

  updateDots();
  document.getElementById("close-button").addEventListener("click", closeLetter);
}

function updateDots() {
  progressDots.innerHTML = questions
    .map((_, index) => {
      const active = index < step || (index === step && step < questions.length);
      return `<span${active ? ' class="active"' : ""}></span>`;
    })
    .join("");
}

function confirmLove() {
  if (isChanging) return;
  isChanging = true;
  paper.classList.add("is-changing");

  window.setTimeout(() => {
    step += 1;
    if (step >= questions.length) {
      renderSuccess();
    } else {
      renderQuestion();
    }
  }, 180);

  window.setTimeout(() => {
    paper.classList.remove("is-changing");
    isChanging = false;
  }, 420);
}

function closeLetter() {
  const message = document.getElementById("closing-message");
  message.hidden = false;
  message.textContent = "情书已经收好啦，现在可以关闭这个页面了 ❤";
  window.setTimeout(() => window.close(), 160);
}

loginForm.addEventListener("submit", verifyNames);
openLetterButton.addEventListener("click", enterLetter);

[yourNameInput, loverNameInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    loginError.textContent = "";
    loginForm.classList.remove("has-error");
  });
});

yourNameInput.focus();
