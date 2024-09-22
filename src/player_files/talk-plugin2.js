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
  if (document.querySelector(".settings-card").style.display !== "none") {
    document.querySelector(".btn-settings").click();
  }
  document.querySelector(".tutorial-card").style.display =
    document.querySelector(".tutorial-card").style.display === "none"
      ? "block"
      : "none";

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
  if (document.querySelector(".tutorial-card").style.display !== "none") {
    document.querySelector(".btn-tutorial").click();
  }
  document.querySelector(".settings-card").style.display =
    document.querySelector(".settings-card").style.display === "none"
      ? "block"
      : "none";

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
  if (document.querySelector(".settings-card").style.display !== "none") {
    document.querySelector(".btn-settings").click();
  }
  if (document.querySelector(".tutorial-card").style.display !== "none") {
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

function showCard(index, cards, links, cardsContainer) {
  var prevBtn = document.querySelector(cardsContainer + " .prevBtn");

  prevBtn.style.visibility = index == 0 ? "hidden" : "visible";

  if (index === cards.length - 1) {
    document.querySelector(cardsContainer + " .nextBtn").style.display = "none";
    document.querySelector(cardsContainer + " .doneBtn").style.display =
      "block";
    links.forEach(function (link) {
      link.classList.remove("active");
    });
  } else {
    document.querySelector(cardsContainer + " .doneBtn").style.display = "none";
    document.querySelector(cardsContainer + " .nextBtn").style.display =
      "block";
  }

  if (
    index === cards.length - 2 &&
    cardsContainer === "#translation-tutorial-container"
  ) {
    document.querySelector("#icon-close-main").classList.add("tut-active");
  } else {
    document.querySelector("#icon-close-main").classList.remove("tut-active");
  }

  cards.forEach(function (card) {
    card.style.display = "none";
  });

  cards[index].style.display = "block";

  links.forEach(function (link) {
    link.classList.remove("active");
  });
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

    var $cards = document.querySelectorAll(".item-menu-config");
    var $links = document.querySelectorAll(".btns-config .menu-link");
    var currentIndexConfig = 0;
    var cardsContainer = "#tutorial-config";

    showCard(currentIndexConfig, $cards, $links, cardsContainer);

    document
      .querySelector("#tutorial-config .prevBtn")
      .addEventListener("click", function () {
        currentIndexConfig =
          currentIndexConfig > 0 ? currentIndexConfig - 1 : 0;
        showCard(currentIndexConfig, $cards, $links, cardsContainer);
      });

    document
      .querySelector("#tutorial-config .nextBtn")
      .addEventListener("click", function () {
        currentIndexConfig++;
        showCard(currentIndexConfig, $cards, $links, cardsContainer);
      });

    document
      .querySelectorAll(
        "#tutorial-config .doneBtn, #tutorial-config .icon-close-side"
      )
      .forEach(function (btn) {
        btn.addEventListener("click", function () {
          $links.forEach(function (link) {
            link.classList.remove("active");
          });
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

// More event listeners can be added similarly using native JavaScript.
function wrapTextNodes(elem) {
  if (outsidePlayer(elem)) {
    var childNodes = elem.childNodes;
    for (var i = 0; i < childNodes.length; i++) {
      var node = childNodes[i];
      if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() !== "") {
        var span = document.createElement("span");
        span.className = "transWrap";
        node.parentNode.insertBefore(span, node);
        span.appendChild(node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        wrapTextNodes(node);
      }
    }
  }
}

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

function initiatePlayer() {
  wrapTextNodes(document.querySelector("body"));
  if (!window.attachedPlayerListeners) attachPlayerListeners();
  var loadingTime = 6000;
  setTimeout(function () {
    document.querySelector(".tp-hero-talk").style.display = "none";
  }, 300);
  document.querySelector("#player-card").classList.add("player-active");
  var loader = document.querySelector("#loader");
  loader.style.display = "block";
  setTimeout(function () {
    loader.style.display = "none";
  }, loadingTime / 2);
  var loaderHand = document.querySelector("#loader-hand");
  loaderHand.style.display = "block";
  setTimeout(function () {
    loaderHand.style.display = "none";
  }, loadingTime);
  setTimeout(function () {
    document.body.classList.add("player-actived");
  }, loadingTime);
  document.querySelector("#loader-finish-rate").style.display = "none";
  document.querySelector("#finish-rate").style.display = "none";
  document.querySelector("#loader-get-translation").style.display = "none";
  localStorage.setItem("tamkinPlayerOpen", 1);
}

function closePlayer() {
  document.querySelector(".tp-hero-talk").style.display = "";
  document.querySelector("#player-card").classList.remove("player-active");
  document.body.classList.remove("player-actived");
  document.querySelector(".tp-hero-talk-text").classList.remove("active");
  var sideMenus = document.querySelectorAll(
    ".side-menu-card .icon-close-side:not(#asl-translate-menu .icon-close-side)"
  );
  sideMenus.forEach(function (menu) {
    menu.click();
  });
  var sideMenuCards = document.querySelectorAll(".side-menu-card");
  sideMenuCards.forEach(function (card) {
    card.classList.remove("active");
  });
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
        var loader = document.querySelector("#loader-get-translation");
        loader.style.display = "block";
        setTimeout(function () {
          loader.style.display = "none";
          changePlayIcon(true);
        }, 3000);

        if (el.matches("a, button") || el.closest("a, button")) {
          var elPosition = el;
          el = el.closest("a, button") || el;
          e.stopPropagation();
          e.preventDefault();
          showActionTooltip(el, elPosition);
        }
      }
    } else {
      handleNonTextClick(e);
    }
  }
}

function showActionTooltip(el, elPosition) {
  var existingTooltip = document.querySelector(".action-tooltip");
  if (existingTooltip) existingTooltip.remove();
  var actionTooltip = document.createElement("div");
  actionTooltip.className = "action-tooltip";
  actionTooltip.textContent = " " + window.tmk_trans_access_link + " ";
  actionTooltip.insertAdjacentHTML(
    "afterbegin",
    '<svg width="24" height="24" ...></svg>'
  );
  document.body.appendChild(actionTooltip);
  var rect = elPosition.getBoundingClientRect();
  actionTooltip.style.top = rect.top + elPosition.offsetHeight + 11 + "px";
  actionTooltip.style.left =
    rect.left + (elPosition.offsetWidth - actionTooltip.offsetWidth) / 2 + "px";
  actionTooltip.style.cursor = "pointer";
  actionTooltip.style.display = "block";
  actionTooltip.addEventListener("click", function (e) {
    e.stopPropagation();
    if (el.click) el.click();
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

function removeHoverClasses() {
  var elems = document.querySelectorAll(
    ".translatable-tamkin, .non-translatable-tamkin"
  );
  elems.forEach(function (elem) {
    elem.classList.remove("translatable-tamkin", "non-translatable-tamkin");
  });
}

function attachPlayerListeners() {
  window.attachedPlayerListeners = true;
  var textElemSelector =
    "a,button,p,h1,h2,h3,h4,h5,h6,span,mark,li,td,th,label,legend,strong,em,b,pre,code,abbr,figcaption,address,cite,blockquote,q,dl,dt,dd,div,header,aside,main,footer,nav,section,article";
  var textClassSelector = ".transWrap";
  var textSelector = textElemSelector + "," + textClassSelector;

  var textElements = document.querySelectorAll(textSelector);
  textElements.forEach(function (elem) {
    elem.addEventListener("mouseenter", function (e) {
      var el = e.target;
      if (outsidePlayer(el) && playerCardActive()) {
        e.stopPropagation();
        removeHoverClasses();
        if (el.textContent.trim() !== "") {
          el.classList.add("translatable-tamkin");
        } else {
          el.classList.add("non-translatable-tamkin");
        }
      }
    });

    elem.addEventListener("click", handleTextClick);

    elem.addEventListener("mouseleave", function (e) {
      var el = e.target;
      if (outsidePlayer(el) && playerCardActive()) {
        e.stopPropagation();
        if (el.classList.contains("translatable-tamkin")) {
          el.classList.remove("translatable-tamkin");
        }
      }
    });
  });

  document.body.addEventListener("click", handleNonTextClick);

  document.addEventListener("click", function (e) {
    if (
      !e.target.closest(".action-tooltip") &&
      !e.target.matches(".action-tooltip")
    ) {
      var tooltips = document.querySelectorAll(".action-tooltip");
      tooltips.forEach(function (tooltip) {
        tooltip.remove();
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (localStorage.getItem("tamkinPlayerOpen")) {
    document.querySelector(".tp-hero-talk").click();
  }

  var rateButtons = document.querySelectorAll(".btn-rate-translate");
  rateButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      closeOpenCards();
    });
  });

  var rateIcons = document.querySelectorAll(
    ".btn-rate-translate #icon-rate-after"
  );
  rateIcons.forEach(function (icon) {
    icon.addEventListener("click", function () {
      document.querySelector("#rate-translate-content").style.display = "block";
    });
  });

  document
    .querySelector("#warning-menu.side-menu-card #yes")
    .addEventListener("click", function () {
      document
        .querySelector("#warning-menu.side-menu-card")
        .classList.remove("active");
    });

  document
    .querySelector("#warning-menu.side-menu-card #no")
    .addEventListener("click", function () {
      document
        .querySelector("#warning-menu.side-menu-card")
        .classList.remove("active");
    });
});
