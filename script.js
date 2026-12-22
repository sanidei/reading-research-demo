
// =====================================
// 文章データ
// =====================================

const passages = {
  normal: {
    title: "記憶の仕組み",
    text: `人間の記憶は、情報を取り入れること、保持すること、必要なときに思い出すことの3つの働きによって成り立っている。私たちは日常生活の中で、目や耳などからさまざまな情報を受け取っている。しかし、受け取った情報のすべてが長い間記憶に残るわけではない。

情報を覚えるためには、注意を向けることが重要である。注意を向けた情報は、短い時間だけ保持される記憶に入り、その後、繰り返し確認したり、意味を考えたりすることで、長く保持される記憶へ移りやすくなる。

また、記憶を定着させるためには、時間を空けて復習することも効果的だとされている。一度に何度も覚えようとするよりも、一定の間隔を空けて情報を思い出すことで、記憶が強くなる場合がある。

さらに、覚えた内容を自分の言葉で説明することも、記憶を整理する助けになる。情報同士のつながりを理解すると、必要なときに思い出しやすくなる。

このように、記憶は単に情報を見たり聞いたりするだけでなく、注意を向け、繰り返し確認し、内容を整理することによって定着していく。`
  },

  adjust: {
    title: "植物の光合成",
    text: `植物は、光合成という働きによって、自分が成長するために必要な栄養分を作り出している。光合成は主に葉で行われ、太陽の光と空気中の二酸化炭素、水を利用することで進む。

葉には葉緑体という小さな器官があり、その中に含まれる葉緑素が光を吸収する。吸収された光のエネルギーを利用して、植物は二酸化炭素と水から糖を作り出す。このとき、酸素も発生し、空気中に放出される。

作られた糖は、植物が成長したり、花や実を作ったりするためのエネルギー源として利用される。また、すぐに使わない糖は、でんぷんなどの形で蓄えられることもある。

光合成が十分に行われるためには、光だけでなく、水や二酸化炭素も必要である。光が強くても、水が不足している場合には、光合成の働きが弱くなることがある。

植物は光合成によって自分の成長に必要な栄養分を作るだけでなく、酸素を空気中に供給している。そのため、光合成は植物だけでなく、動物を含む多くの生物にとっても重要な働きである。`
  }
};


// =====================================
// テスト問題
// =====================================

const questions = {
  normal: [
    {
      type: "text",
      question: "記憶は、情報を取り入れること、保持すること、必要なときに（　　　）ことの3つの働きによって成り立っている。",
      answer: "思い出す"
    },
    {
      type: "text",
      question: "情報を覚えるためには、情報に（　　　）を向けることが重要である。",
      answer: "注意"
    },
    {
      type: "text",
      question: "時間を空けて（　　　）することは、記憶の定着に効果的だとされている。",
      answer: "復習"
    },
    {
      type: "choice",
      question: "覚えた内容を自分の言葉で説明することには、どのような効果があるか。",
      choices: [
        "記憶を整理する助けになる",
        "情報をすべて忘れやすくする",
        "注意を向けなくてもよくなる",
        "記憶する時間が必要なくなる"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "長く記憶に残すために効果的だとされている方法はどれか。",
      choices: [
        "一度だけ情報を見る",
        "時間を空けて復習する",
        "内容を考えずに読む",
        "すべての情報を同時に覚える"
      ],
      answer: 1
    }
  ],

  adjust: [
    {
      type: "text",
      question: "植物は（　　　）という働きによって、成長に必要な栄養分を作り出している。",
      answer: "光合成"
    },
    {
      type: "text",
      question: "葉にある葉緑体には、光を吸収する（　　　）が含まれている。",
      answer: "葉緑素"
    },
    {
      type: "text",
      question: "光合成では、糖が作られると同時に（　　　）も発生する。",
      answer: "酸素"
    },
    {
      type: "choice",
      question: "植物が光合成を行うために必要なものの組み合わせはどれか。",
      choices: [
        "光・二酸化炭素・水",
        "酸素・糖・土",
        "光・酸素・でんぷん",
        "水・酸素・葉緑素"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "すぐに使わない糖は、どのような形で蓄えられることがあるか。",
      choices: [
        "酸素",
        "二酸化炭素",
        "でんぷん",
        "水"
      ],
      answer: 2
    }
  ]
};


// =====================================
// 画面・状態管理
// =====================================

const screens = document.querySelectorAll(".screen");

const homeScreen = document.getElementById("homeScreen");
const normalIntroScreen = document.getElementById("normalIntroScreen");
const readingScreen = document.getElementById("readingScreen");
const testScreen = document.getElementById("testScreen");
const testResultScreen = document.getElementById("testResultScreen");
const practiceScreen = document.getElementById("practiceScreen");
const resultScreen = document.getElementById("resultScreen");

const readingTitle = document.getElementById("readingTitle");
const readingCondition = document.getElementById("readingCondition");
const readingText = document.getElementById("readingText");
const countdownArea = document.getElementById("countdownArea");
const leverArea = document.getElementById("leverArea");
const darknessSlider = document.getElementById("darknessSlider");
const leverStatus = document.getElementById("leverStatus");
const pauseButton = document.getElementById("pauseButton");
const finishReadingButton = document.getElementById("finishReadingButton");
const readingMessage = document.getElementById("readingMessage");

const practiceText = document.getElementById("practiceText");
const practiceSlider = document.getElementById("practiceSlider");
const practiceLeverStatus = document.getElementById("practiceLeverStatus");
const practiceCountdown = document.getElementById("practiceCountdown");
const practiceMessage = document.getElementById("practiceMessage");
const practicePauseButton = document.getElementById("practicePauseButton");
const startAdjustButton = document.getElementById("startAdjustButton");

const testTitle = document.getElementById("testTitle");
const testForm = document.getElementById("testForm");
const questionsArea = document.getElementById("questionsArea");

let currentCondition = "normal";
let readingCount = 1;

let normalScore = null;
let adjustScore = null;

let currentQuestions = [];

let cursorTimer = null;
let countdownTimer = null;

let practiceCursorTimer = null;
let practiceCountdownTimer = null;

let cursorIndex = 0;
let practiceCursorIndex = 0;

let isPaused = false;
let practicePaused = false;
let isReadingFinished = false;
let practiceFinished = false;


// =====================================
// 画面切り替え
// =====================================

function showScreen(targetScreen) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  targetScreen.classList.add("active");
}


// =====================================
// タイマー停止
// =====================================

function clearAllTimers() {
  if (cursorTimer !== null) {
    clearInterval(cursorTimer);
    cursorTimer = null;
  }

  if (countdownTimer !== null) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }

  if (practiceCursorTimer !== null) {
    clearInterval(practiceCursorTimer);
    practiceCursorTimer = null;
  }

  if (practiceCountdownTimer !== null) {
    clearInterval(practiceCountdownTimer);
    practiceCountdownTimer = null;
  }
}


// =====================================
// 文字色
// =====================================

function getDarknessColor(value) {
  const level = Number(value);

  if (level === 1) {
    return "#000000";
  }

  if (level === -1) {
    return "#D9D9D9";
  }

  return "#888888";
}

function getDarknessName(value) {
  const level = Number(value);

  if (level === 1) {
    return "濃い";
  }

  if (level === -1) {
    return "薄い";
  }

  return "変更なし";
}

function updateLeverStatus(slider, statusElement) {
  statusElement.textContent =
    "現在：" + getDarknessName(slider.value);
}

darknessSlider.addEventListener("input", () => {
  updateLeverStatus(darknessSlider, leverStatus);
});

practiceSlider.addEventListener("input", () => {
  updateLeverStatus(practiceSlider, practiceLeverStatus);
});


// =====================================
// 文章を1文字ずつ表示
// =====================================

function createReadingCharacters(element, text) {
  element.innerHTML = "";

  for (const character of text) {
    const span = document.createElement("span");

    span.className = "reading-char";
    span.textContent = character;
    span.style.color = "#888888";

    element.appendChild(span);
  }
}


// =====================================
// 最初の画面
// =====================================

document.getElementById("startButton").addEventListener("click", () => {
  showScreen(normalIntroScreen);
});

document.getElementById("startNormalButton").addEventListener("click", () => {
  currentCondition = "normal";
  readingCount = 1;

  startNormalReading();
});


// =====================================
// 通常条件の読書
// =====================================

function startNormalReading() {
  clearAllTimers();

  showScreen(readingScreen);

  readingTitle.textContent = passages.normal.title;
  readingCondition.textContent =
    `通常条件：${readingCount}回目`;

  createReadingCharacters(
    readingText,
    passages.normal.text
  );

  leverArea.hidden = true;
  countdownArea.hidden = true;
  pauseButton.hidden = true;
  finishReadingButton.hidden = false;

  readingMessage.textContent =
    "文章を自分のペースで読んでください。";

  finishReadingButton.textContent =
    readingCount === 1
      ? "1回目を読み終える"
      : "2回目を読み終える";
}


// =====================================
// 濃淡調整条件の1回目
// =====================================

function startAdjustmentFirstReading() {
  clearAllTimers();

  currentCondition = "adjust";
  readingCount = 1;

  showScreen(readingScreen);

  readingTitle.textContent = passages.adjust.title;
  readingCondition.textContent = "濃淡調整条件：1回目";

  createReadingCharacters(
    readingText,
    passages.adjust.text
  );

  leverArea.hidden = true;
  countdownArea.hidden = true;
  pauseButton.hidden = true;
  finishReadingButton.hidden = false;

  readingMessage.textContent =
    "まずは普通に文章を読んでください。自分のペースで読み進められます。";

  finishReadingButton.textContent = "1回目を読み終える";
}


// =====================================
// 濃淡調整条件の2回目
// =====================================

function startAdjustmentSecondReading() {
  clearAllTimers();

  currentCondition = "adjust";
  readingCount = 2;

  isPaused = false;
  isReadingFinished = false;

  showScreen(readingScreen);

  readingTitle.textContent = passages.adjust.title;
  readingCondition.textContent = "濃淡調整条件：2回目";

  createReadingCharacters(
    readingText,
    passages.adjust.text
  );

  leverArea.hidden = false;
  countdownArea.hidden = true;

  darknessSlider.value = 0;
  darknessSlider.disabled = false;

  updateLeverStatus(darknessSlider, leverStatus);

  pauseButton.hidden = true;
  pauseButton.textContent = "一時停止";

  finishReadingButton.hidden = false;
  finishReadingButton.textContent = "読書を終了する";

  readingMessage.textContent =
    "10秒後にカーソルが動き始めます。レバーを操作してください。";

  startCountdown(countdownArea, 10, () => {
    startMainCursor();
  }, false);
}


// =====================================
// 読書終了ボタン
// =====================================

finishReadingButton.addEventListener("click", () => {

  // 通常条件
  if (currentCondition === "normal") {

    if (readingCount === 1) {
      // 1回目終了 → 2回目へ
      readingCount = 2;
      startNormalReading();

    } else {
      // 2回目終了 → テストへ
      startTest("normal");
    }

    return;
  }


  // 濃淡調整条件
  if (currentCondition === "adjust") {

    if (readingCount === 1) {
      // 1回目終了 → 2回目へ
      readingCount = 2;
      startAdjustmentSecondReading();

    } else {
      // 2回目終了 → テストへ
      finishAdjustmentReading();
    }
  }
});


// =====================================
// カウントダウン
// =====================================

function startCountdown(element, seconds, callback, isPractice) {
  let remaining = seconds;

  element.hidden = false;
  element.textContent = remaining;

  const timer = setInterval(() => {
    remaining--;

    if (remaining <= 0) {
      clearInterval(timer);

      if (isPractice) {
        practiceCountdownTimer = null;
      } else {
        countdownTimer = null;
      }

      element.hidden = true;
      callback();

      return;
    }

    element.textContent = remaining;

  }, 1000);

  if (isPractice) {
    practiceCountdownTimer = timer;
  } else {
    countdownTimer = timer;
  }
}


// =====================================
// 本番のカーソル
// =====================================

function startMainCursor() {
  const characters =
    readingText.querySelectorAll(".reading-char");

  cursorIndex = 0;
  isPaused = false;
  isReadingFinished = false;

  pauseButton.hidden = false;
  pauseButton.textContent = "一時停止";

  readingMessage.textContent =
    "カーソルが通過する文字の濃さをレバーで調整してください。";

  cursorTimer = setInterval(() => {

    if (isPaused || isReadingFinished) {
      return;
    }

    // 最後まで到達したら終了
    if (cursorIndex >= characters.length) {
      finishAdjustmentReading();
      return;
    }

    // 前のカーソル表示を消す
    if (cursorIndex > 0) {
      characters[cursorIndex - 1].classList.remove("current");
    }

    // 現在の文字に濃淡を適用
    const currentCharacter = characters[cursorIndex];

    currentCharacter.style.color =
      getDarknessColor(darknessSlider.value);

    currentCharacter.classList.add("current");

    cursorIndex++;

  }, 250);
}


// =====================================
// 本番の一時停止・再開
// =====================================

pauseButton.addEventListener("click", () => {
  isPaused = !isPaused;

  pauseButton.textContent =
    isPaused ? "再開する" : "一時停止";

  readingMessage.textContent = isPaused
    ? "一時停止中です。"
    : "カーソルが通過する文字の濃さをレバーで調整してください。";
});


// =====================================
// 濃淡調整条件の読書終了
// =====================================

function finishAdjustmentReading() {
  if (isReadingFinished) {
    return;
  }

  isReadingFinished = true;

  if (cursorTimer !== null) {
    clearInterval(cursorTimer);
    cursorTimer = null;
  }

  if (countdownTimer !== null) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }

  countdownArea.hidden = true;
  pauseButton.hidden = true;
  finishReadingButton.hidden = true;

  darknessSlider.disabled = true;

  const characters =
    readingText.querySelectorAll(".reading-char");

  characters.forEach(character => {
    character.classList.remove("current");
  });

  readingMessage.textContent =
    "読書が終了しました。テストに進みます。";

  setTimeout(() => {
    startTest("adjust");
  }, 800);
}


// =====================================
// レバー練習画面
// =====================================

function startPractice() {
  clearAllTimers();

  showScreen(practiceScreen);

  practiceFinished = false;
  practicePaused = false;
  practiceCursorIndex = 0;

  practiceSlider.value = 0;
  practiceSlider.disabled = false;

  updateLeverStatus(
    practiceSlider,
    practiceLeverStatus
  );

  practiceCountdown.hidden = true;
  practicePauseButton.hidden = true;

  practiceMessage.textContent =
    "練習を開始すると、10秒後にカーソルが動き始めます。";

  startAdjustButton.disabled = false;
  startAdjustButton.textContent = "練習を開始する";

  createReadingCharacters(
    practiceText,
    "これはレバー操作の練習用の文章です。カーソルが移動している間に、レバーを動かして文字の濃さを変更してください。濃くしたり薄くしたりしながら、操作方法を確認しましょう。"
  );
}


// =====================================
// 練習開始ボタン
// =====================================

startAdjustButton.addEventListener("click", () => {

  // 練習終了後なら本番へ
  if (practiceFinished) {
    startAdjustmentFirstReading();
    return;
  }

  // 二重開始を防止
  if (
    practiceCountdownTimer !== null ||
    practiceCursorTimer !== null
  ) {
    return;
  }

  startAdjustButton.disabled = true;

  practiceMessage.textContent =
    "10秒後にカーソルが動き始めます。";

  startCountdown(
    practiceCountdown,
    10,
    () => {
      startPracticeCursor();
    },
    true
  );
});


// =====================================
// 練習用カーソル
// =====================================

function startPracticeCursor() {
  const characters =
    practiceText.querySelectorAll(".reading-char");

  practiceCursorIndex = 0;
  practicePaused = false;

  practicePauseButton.hidden = false;
  practicePauseButton.textContent = "一時停止";

  practiceMessage.textContent =
    "カーソルが通過する文字の濃さをレバーで調整してください。";

  practiceCursorTimer = setInterval(() => {

    if (practicePaused) {
      return;
    }

    // 最後まで到達
    if (practiceCursorIndex >= characters.length) {
      finishPractice();
      return;
    }

    // 前のカーソルを消す
    if (practiceCursorIndex > 0) {
      characters[practiceCursorIndex - 1]
        .classList.remove("current");
    }

    // 現在の文字に色を適用
    const currentCharacter =
      characters[practiceCursorIndex];

    currentCharacter.style.color =
      getDarknessColor(practiceSlider.value);

    currentCharacter.classList.add("current");

    practiceCursorIndex++;

  }, 250);
}


// =====================================
// 練習終了
// =====================================

function finishPractice() {
  if (practiceCursorTimer !== null) {
    clearInterval(practiceCursorTimer);
    practiceCursorTimer = null;
  }

  const characters =
    practiceText.querySelectorAll(".reading-char");

  characters.forEach(character => {
    character.classList.remove("current");
  });

  practiceFinished = true;

  practicePauseButton.hidden = true;
  practiceSlider.disabled = true;

  practiceMessage.textContent =
    "練習終了です。操作方法を確認できたら、本番に進んでください。";

  startAdjustButton.disabled = false;
  startAdjustButton.textContent = "本番の文章へ進む";
}


// =====================================
// 練習の一時停止・再開
// =====================================

practicePauseButton.addEventListener("click", () => {
  practicePaused = !practicePaused;

  practicePauseButton.textContent =
    practicePaused ? "再開する" : "一時停止";

  practiceMessage.textContent = practicePaused
    ? "一時停止中です。"
    : "カーソルが通過する文字の濃さをレバーで調整してください。";
});


// =====================================
// テスト開始
// =====================================

function startTest(condition) {
  clearAllTimers();

  currentCondition = condition;
  currentQuestions = questions[condition];

  showScreen(testScreen);

  testTitle.textContent =
    condition === "normal"
      ? "記憶の確認テスト（通常条件）"
      : "記憶の確認テスト（濃淡調整条件）";

  questionsArea.innerHTML = "";

  currentQuestions.forEach((question, index) => {

    const questionBox = document.createElement("div");
    questionBox.className = "question";

    const heading = document.createElement("h3");
    heading.textContent = `問題${index + 1}`;

    questionBox.appendChild(heading);

    const questionText = document.createElement("p");
    questionText.textContent = question.question;

    questionBox.appendChild(questionText);

    if (question.type === "text") {

      const input = document.createElement("input");

      input.type = "text";
      input.name = `question${index}`;
      input.placeholder = "回答を入力してください";
      input.required = true;

      questionBox.appendChild(input);

    } else {

      question.choices.forEach((choice, choiceIndex) => {

        const label = document.createElement("label");
        label.className = "choice-option";

        const input = document.createElement("input");

        input.type = "radio";
        input.name = `question${index}`;
        input.value = choiceIndex;
        input.required = true;

        label.appendChild(input);
        label.appendChild(
          document.createTextNode(choice)
        );

        questionBox.appendChild(label);
      });
    }

    questionsArea.appendChild(questionBox);
  });
}


// =====================================
// テスト採点
// =====================================

testForm.addEventListener("submit", event => {
  event.preventDefault();

  const formData = new FormData(testForm);

  let score = 0;
  const answers = [];

  currentQuestions.forEach((question, index) => {

    const userAnswer =
      formData.get(`question${index}`);

    let correct = false;
    let correctAnswer = "";
    let displayedAnswer = "";

    if (question.type === "text") {

      const normalizedUser =
        normalizeAnswer(userAnswer || "");

      const normalizedCorrect =
        normalizeAnswer(question.answer);

      correct = normalizedUser === normalizedCorrect;

      correctAnswer = question.answer;
      displayedAnswer = userAnswer || "未回答";

    } else {

      correct = Number(userAnswer) === question.answer;

      correctAnswer =
        question.choices[question.answer];

      displayedAnswer =
        question.choices[Number(userAnswer)];
    }

    if (correct) {
      score++;
    }

    answers.push({
      question: question.question,
      userAnswer: displayedAnswer,
      correctAnswer: correctAnswer,
      correct: correct
    });
  });

  if (currentCondition === "normal") {
    normalScore = score;
  } else {
    adjustScore = score;
  }

  showTestResult(score, answers);
});


// =====================================
// 回答の表記を整理
// =====================================

function normalizeAnswer(value) {
  return String(value)
    .trim()
    .replace(/\s/g, "")
    .replace(/[。、，,.！!？?]/g, "");
}


// =====================================
// 個別テスト結果
// =====================================

function showTestResult(score, answers) {
  showScreen(testResultScreen);

  const percentage = score * 20;

  document.getElementById("individualTitle").textContent =
    currentCondition === "normal"
      ? "通常条件のテスト結果"
      : "濃淡調整条件のテスト結果";

  document.getElementById("individualScore").textContent =
    `${score} / 5点`;

  document.getElementById("individualPercentage").textContent =
    `${percentage}%`;

  let message = "";

  if (score === 5) {
    message = "全問正解です。";
  } else if (score >= 3) {
    message = "よくできました。";
  } else {
    message = "回答お疲れさまでした。";
  }

  document.getElementById("individualMessage").textContent =
    message;

  const review =
    document.getElementById("answerReview");

  review.innerHTML = "";

  answers.forEach((answer, index) => {

    const item = document.createElement("div");
    item.className = "answer-item";

    const question = document.createElement("p");
    question.textContent =
      `問題${index + 1}：${answer.question}`;

    item.appendChild(question);

    const user = document.createElement("p");
    user.textContent =
      `あなたの回答：${answer.userAnswer}`;

    item.appendChild(user);

    const result = document.createElement("p");
    result.textContent =
      answer.correct ? "正解" : "不正解";

    result.className =
      answer.correct
        ? "answer-correct"
        : "answer-incorrect";

    item.appendChild(result);

    const model = document.createElement("p");
    model.textContent =
      `模範解答：${answer.correctAnswer}`;

    item.appendChild(model);

    review.appendChild(item);
  });

  document.getElementById("nextStepButton").textContent =
    currentCondition === "normal"
      ? "レバー操作の練習へ進む"
      : "最終結果を見る";
}


// =====================================
// テスト結果から次へ
// =====================================

document.getElementById("nextStepButton").addEventListener("click", () => {

  if (currentCondition === "normal") {
    startPractice();
  } else {
    showFinalResult();
  }
});


// =====================================
// 最終結果
// =====================================

function showFinalResult() {
  showScreen(resultScreen);

  document.getElementById("normalScore").textContent =
    `${normalScore} / 5点`;

  document.getElementById("adjustScore").textContent =
    `${adjustScore} / 5点`;

  let comparison = "";

  if (normalScore > adjustScore) {
    comparison =
      "通常条件の得点の方が高い結果となりました。";

  } else if (adjustScore > normalScore) {
    comparison =
      "濃淡調整条件の得点の方が高い結果となりました。";

  } else {
    comparison =
      "2つの条件の得点は同じでした。";
  }

  document.getElementById("comparison").textContent =
    comparison;
}


// =====================================
// 最初からやり直す
// =====================================

document.getElementById("restartButton").addEventListener("click", () => {

  clearAllTimers();

  normalScore = null;
  adjustScore = null;

  currentCondition = "normal";
  readingCount = 1;

  cursorIndex = 0;
  practiceCursorIndex = 0;

  isPaused = false;
  practicePaused = false;

  isReadingFinished = false;
  practiceFinished = false;

  darknessSlider.value = 0;
  practiceSlider.value = 0;

  darknessSlider.disabled = false;
  practiceSlider.disabled = false;

  updateLeverStatus(darknessSlider, leverStatus);
  updateLeverStatus(practiceSlider, practiceLeverStatus);

  showScreen(homeScreen);
});
