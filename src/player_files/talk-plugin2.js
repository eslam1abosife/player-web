document
  .querySelector(".tp-hero-talk")
  .addEventListener("mouseenter", function () {
    document.querySelector(".tp-hero-talk-text").classList.add("active");
  });
document
  .querySelector(".tp-hero-talk")
  .addEventListener("mouseleave", function () {
    document.querySelector(".tp-hero-talk-text").classList.remove("active");
  });

document
  .querySelector(".tp-hero-talk")
  .addEventListener("click", initiatePlayer);
document
  .querySelector("#icon-close-main")
  .addEventListener("click", closePlayer);

document
  .querySelector(".btn-tutorial")
  .addEventListener("click", handleBtnTutorial);
document
  .querySelector(".btn-settings")
  .addEventListener("click", handleBtnSettings);

var tutImageSrc = { initial: "", new: "" };
function handleBtnTutorial() {
  if (document.querySelector(".settings-card").offsetHeight > 0)
    document.querySelector(".btn-settings").click();

  document.querySelector(".tutorial-card").classList.toggle("active");
  var image = document.querySelector(".btn-tutorial img");

  if (!tutImageSrc.initial.length)
    tutImageSrc.initial = image.getAttribute("src");

  tutImageSrc.new =
    tutImageSrc.initial === image.getAttribute("src")
      ? "https://tamkin.app/assets/tamkin_website/img/player/close.svg"
      : tutImageSrc.initial;

  image.setAttribute("src", tutImageSrc.new);
}

var setImageSrc = { initial: "", new: "" };
function handleBtnSettings() {
  if (document.querySelector(".tutorial-card").offsetHeight > 0)
    document.querySelector(".btn-tutorial").click();

  document.querySelector(".settings-card").classList.toggle("active");
  var image = document.querySelector(".btn-settings img");

  if (!setImageSrc.initial.length)
    setImageSrc.initial = image.getAttribute("src");

  setImageSrc.new =
    setImageSrc.initial === image.getAttribute("src")
      ? "https://tamkin.app/assets/tamkin_website/img/player/close.svg"
      : setImageSrc.initial;

  image.setAttribute("src", setImageSrc.new);
}

function closeOpenCards() {
  if (document.querySelector(".settings-card").offsetHeight > 0) {
    document.querySelector(".btn-settings").click();
  }
  if (document.querySelector(".tutorial-card").offsetHeight > 0) {
    document.querySelector(".btn-tutorial").click();
  }
}

document.querySelector("#about").addEventListener("click", function () {
  document.querySelector("#about-content").style.display = "block";
});

document
  .querySelector("#icon-close-about")
  .addEventListener("click", function () {
    document.querySelector("#about-content").style.display = "none";
  });

document.querySelector("#tutorial").addEventListener("click", function () {
  document.querySelector("#tutorial-content").style.display = "block";
});

document.querySelectorAll(".check-rate .item").forEach(function (item) {
  item.addEventListener("click", function () {
    document
      .querySelector(".rate-translate .btn-bg")
      .classList.add("btn-confirm");
  });
});

document.querySelector("#confirm-rate").addEventListener("click", function () {
  document.querySelector("#loader-finish-rate").style.display = "block";
  document.querySelector("#finish-rate").style.display = "block";

  setTimeout(function () {
    document.querySelector("#loader-finish-rate").style.display = "none";
  }, 3000);

  setTimeout(function () {
    document.querySelector("#finish-rate").style.display = "none";
  }, 6000);

  document.querySelector("#rate-translate-content").style.display = "none";
});

document
  .querySelector("#btn-tutorial-menu")
  .addEventListener("click", function () {
    document.querySelector("#tutorial-menu").classList.add("active");
  });

// Show the tutorial card at the given index
function showCard(index, cards, links, cardsContainer) {
  var prevBtn = document.querySelector(cardsContainer + " .prevBtn");
  prevBtn.style.visibility = index == 0 ? "hidden" : "visible";

  var nextBtn = document.querySelector(cardsContainer + " .nextBtn");
  var doneBtn = document.querySelector(cardsContainer + " .doneBtn");

  if (index === cards.length - 1) {
    nextBtn.style.display = "none";
    doneBtn.style.display = "block";
    links.forEach((link) => link.classList.remove("active"));
  } else {
    nextBtn.style.display = "block";
    doneBtn.style.display = "none";
  }

  // Add highlighting border around icon close main in translation tutorial
  var iconCloseMain = document.querySelector("#icon-close-main");
  if (
    index === cards.length - 2 &&
    cardsContainer === "#translation-tutorial-container"
  ) {
    iconCloseMain.classList.add("tut-active");
  } else {
    iconCloseMain.classList.remove("tut-active");
  }

  cards.forEach((card) => (card.style.display = "none"));
  cards[index].style.display = "block";

  links.forEach((link) => link.classList.remove("active"));
  links[index].classList.add("active");
}

document
  .querySelector("#tutorial-config-btn")
  .addEventListener("click", function () {
    document.querySelector("#tutorial-menu").classList.remove("active");
    document.querySelector("#tutorial-config").classList.add("active");
    document.querySelector("#links-container").style.display = "none";
    document.querySelector("#tutorial-content").style.display = "none";
    document.querySelector(".btn-tutorial").click();
    document.querySelector(".btns-config").classList.add("active");
    document.querySelector(".btns-config").style.display = "block";

    var cards = document.querySelectorAll(".item-menu-config");
    var links = document.querySelectorAll(".btns-config .menu-link");
    var currentIndexConfig = 0;
    var cardsContainer = "#tutorial-config";

    showCard(currentIndexConfig, cards, links, cardsContainer);

    document
      .querySelector("#tutorial-config .prevBtn")
      .addEventListener("click", function () {
        currentIndexConfig =
          currentIndexConfig > 0 ? currentIndexConfig - 1 : 0;
        showCard(currentIndexConfig, cards, links, cardsContainer);
      });

    document
      .querySelector("#tutorial-config .nextBtn")
      .addEventListener("click", function () {
        currentIndexConfig++;
        showCard(currentIndexConfig, cards, links, cardsContainer);
      });

    document
      .querySelectorAll(
        "#tutorial-config .doneBtn, #tutorial-config .icon-close-side"
      )
      .forEach(function (btn) {
        btn.addEventListener("click", function () {
          links.forEach((link) => link.classList.remove("active"));
          document.querySelector("#tutorial-menu").classList.remove("active");
          document.querySelector("#tutorial-config").classList.remove("active");
          document.querySelector(".btns-config").style.display = "none";
          document.querySelector("#links-container").style.display = "block";
          document.querySelector("#tutorial-config .nextBtn").style.display =
            "block";
          document.querySelector("#tutorial-config .doneBtn").style.display =
            "none";
        });
      });
  });

// Similar changes for tutorial-info-btn, btn-tutorial-translation, and other event listeners...

function outsidePlayer(elem) {
  return (
    !elem.closest("#player-card") &&
    !elem.closest(".player-icon-container") &&
    !elem.closest(".ui-keyboard") &&
    !elem.closest(".action-tooltip") &&
    !elem.matches(".action-tooltip") &&
    !elem.matches("input,textarea") &&
    !elem.matches("body,html")
  );
}

function backupJQHandlers() {
  document.querySelectorAll("a, button").forEach(function (el) {
    if (outsidePlayer(el)) {
      var events = getEventListeners(el);
      var clickHandlers = events.click || [];
      var backedUpHandlers = [];

      clickHandlers.forEach(function (handler) {
        if (!handler.namespace) {
          handler.namespace = "default";
        }
        el.removeEventListener("click", handler.listener);
        backedUpHandlers.push(handler.listener);
      });

      if (backedUpHandlers.length) {
        el.classList.add("tamkin__backedup");
        el.dataset.handlertamkin = JSON.stringify(backedUpHandlers);
      }
    }
  });
}

function restoreJQHandlers() {
  document.querySelectorAll(".tamkin__backedup").forEach(function (el) {
    var origHandlers = JSON.parse(el.dataset.handlertamkin);
    origHandlers.forEach(function (handler) {
      el.addEventListener("click", handler);
    });
  });
}

function initiatePlayer() {
  console.log("ok");
  wrapTextNodes(
    document.querySelectorAll(
      "div,header,aside,main,footer,nav,section,article"
    )
  );
  if (!window.attachedPlayerListeners) {
    attachPlayerListeners();
  }
  backupJQHandlers();

  var loadingTime = 6000;
  document.querySelector(".tp-hero-talk").style.display = "none";
  document.querySelector("#player-card").classList.add("player-active");
  document.querySelector("#loader").style.display = "block";
  setTimeout(
    () => (document.querySelector("#loader").style.display = "none"),
    loadingTime / 2
  );
  document.querySelector("#loader-hand").style.display = "block";
  setTimeout(
    () => (document.querySelector("#loader-hand").style.display = "none"),
    loadingTime
  );
  setTimeout(() => document.body.classList.add("player-actived"), loadingTime);
  document.querySelector("#loader-finish-rate").style.display = "none";
  document.querySelector("#finish-rate").style.display = "none";
  document.querySelector("#loader-get-translation").style.display = "none";

  localStorage.setItem("tamkinPlayerOpen", 1);
}

function closePlayer() {
  restoreJQHandlers();
  document.querySelector(".tp-hero-talk").style.display = "block";
  document.querySelector("#player-card").classList.remove("player-active");
  document.body.classList.remove("player-actived");
  document
    .querySelectorAll(".tp-hero-talk-text")
    .forEach((el) => el.classList.remove("active"));
  document
    .querySelectorAll(
      ".side-menu-card .icon-close-side:not(#asl-translate-menu .icon-close-side)"
    )
    .forEach((el) => el.click());
  document
    .querySelectorAll(".side-menu-card")
    .forEach((el) => el.classList.remove("active"));
  removeHoverClasses();
  localStorage.removeItem("tamkinPlayerOpen");
}

function playerCardActive() {
  return document.body.classList.contains("player-actived");
}

function handleTextClick(e) {
  var el = e.target;
  if (outsidePlayer(el) && playerCardActive()) {
    closeOpenCards();
    if (
      el.textContent.trim() !== "" &&
      !window.getComputedStyle(el).cursor.includes("icon-warning")
    ) {
      var userTriggered = e.isTrusted;
      if (userTriggered) {
        window.clickedText = el.textContent;
        document.querySelector("#loader-get-translation").style.display =
          "block";
        setTimeout(() => {
          document.querySelector("#loader-get-translation").style.display =
            "none";
          changePlayIcon(true);
        }, 3000);

        if (el.matches("a, button") || el.closest("a, button")) {
          el = el.closest("a, button") || el;
          e.preventDefault();
          showActionTooltip(el, el);
        }
      }
    } else {
      handleNonTextClick(e);
    }
  }
}

function showActionTooltip(el, elPosition) {
  document.querySelectorAll(".action-tooltip").forEach((tip) => tip.remove());

  var actionTooltip = document.createElement("div");
  actionTooltip.classList.add("action-tooltip");
  actionTooltip.textContent = " " + window.tmk_trans_access_link + " ";
  actionTooltip.innerHTML =
    '<svg width="24" height="24" ...>SVG_CONTENT</svg>' +
    actionTooltip.innerHTML;
  document.body.appendChild(actionTooltip);

  var offset = elPosition.getBoundingClientRect();
  actionTooltip.style.top = offset.top + elPosition.offsetHeight + 11 + "px";
  actionTooltip.style.left =
    offset.left +
    (elPosition.offsetWidth - actionTooltip.offsetWidth) / 2 +
    "px";
  actionTooltip.style.cursor = "pointer";
  actionTooltip.style.display = "block";

  actionTooltip.addEventListener("click", function (e) {
    e.stopPropagation();
    var origHandlers = JSON.parse(el.dataset.handlertamkin || "[]");
    if (origHandlers.length > 0) {
      origHandlers.forEach(function (handler) {
        handler(e);
      });
    } else {
      el.click();
    }
    actionTooltip.remove();
  });
}

function handleNonTextClick(e) {
  var el = e.target;
  if (
    outsidePlayer(el) &&
    playerCardActive() &&
    window.getComputedStyle(el).cursor.includes("icon-warning")
  ) {
    showWarning();
  }
}

function showWarning() {
  document
    .querySelector("#warning-menu.side-menu-card")
    .classList.add("active");
}

function changePlayIcon(play) {
  var playButton = document.querySelector(".btn-play");
  playButton.classList.add("translating");
  var image = playButton.querySelector("img");

  if (!playImageSrc.initial) {
    playImageSrc.initial = image.src;
  }
  playImageSrc.new =
    playImageSrc.initial === image.src
      ? "https://tamkin.app/assets/tamkin_website/img/player/pause.svg"
      : playImageSrc.initial;
  image.src = playImageSrc.new;

  rateable(false);
  if (play) {
    setTimeout(() => {
      playButton.classList.remove("translating");
      image.src = playImageSrc.initial;
      rateable(true);
    }, 3000);
  }
}

function rateable(canRate) {
  var rateTranslate = document.querySelector(".btn-rate-translate");
  if (canRate) {
    rateTranslate.querySelector("#icon-rate-before").style.display = "none";
    rateTranslate.querySelector("#icon-rate-after").style.display = "block";
  } else {
    rateTranslate.querySelector("#icon-rate-after").style.display = "none";
    rateTranslate.querySelector("#icon-rate-before").style.display = "block";
  }
}

function removeHoverClasses() {
  document
    .querySelectorAll(".translatable-tamkin,.non-translatable-tamkin")
    .forEach((el) => {
      el.classList.remove("translatable-tamkin", "non-translatable-tamkin");
    });
}

function backupHref(el) {
  if (el.getAttribute("href")) {
    el.dataset.hreftamkin = el.getAttribute("href");
    el.setAttribute("href", "javascript:void(0);");
  }
  if (el.getAttribute("onclick")) {
    el.dataset.onclicktamkin = el.getAttribute("onclick");
    el.removeAttribute("onclick");
  }
  if (el.getAttribute("data-bs-toggle")) {
    el.dataset.data_bs_toggletamkin = el.getAttribute("data-bs-toggle");
    el.removeAttribute("data-bs-toggle");
  }
}

function restoreHref(el) {
  if (el.dataset.hreftamkin) {
    el.setAttribute("href", el.dataset.hreftamkin);
  } else if (el.closest("a, button")?.dataset.hreftamkin) {
    el = el.closest("a, button");
    el.setAttribute("href", el.dataset.hreftamkin);
  }

  if (el.dataset.onclicktamkin) {
    el.setAttribute("onclick", el.dataset.onclicktamkin);
  } else if (el.closest("a, button")?.dataset.onclicktamkin) {
    el = el.closest("a, button");
    el.setAttribute("onclick", el.dataset.onclicktamkin);
  }

  if (el.dataset.data_bs_toggletamkin) {
    el.setAttribute("data-bs-toggle", el.dataset.data_bs_toggletamkin);
  } else if (el.closest("a, button")?.dataset.data_bs_toggletamkin) {
    el = el.closest("a, button");
    el.setAttribute("data-bs-toggle", el.dataset.data_bs_toggletamkin);
  }
}

function attachPlayerListeners() {
  window.attachedPlayerListeners = true;
  var textElemSelector =
    "a,button,p,h1,h2,h3,h4,h5,h6,span,mark,li,td,th,label,legend,strong,em,b,pre,code,abbr,figcaption,address,cite,blockquote,q,dl,dt,dd,div,header,aside,main,footer,nav,section,article";
  var textSelector = textElemSelector + ",.transWrap";

  document.querySelectorAll(textSelector).forEach((el) => {
    el.addEventListener("mouseenter", function (e) {
      if (outsidePlayer(el)) {
        el.classList.add(
          el.textContent.trim()
            ? "translatable-tamkin"
            : "non-translatable-tamkin"
        );
      }
    });

    el.addEventListener("mouseleave", function (e) {
      el.classList.remove("translatable-tamkin", "non-translatable-tamkin");
    });

    el.addEventListener("click", handleTextClick);
  });

  document.body.addEventListener("click", function (e) {
    if (!outsidePlayer(e.target)) {
      closePlayer();
    }
  });
}
