import "./VoiceNavigation.scss";
import LocalStorageHelper from "../../helpers/LocalStorageHelper.js";
import settingsStore from "../../../stores/settings.js";
import { notSelectChildTamkin } from "../../helpers/Globals.js";

class VoiceNavigation {
  constructor() {
    this.tag_name = "tamkin-acc-voice-navigation";
    this.tag = document.querySelector(`body`);

    this.state = {
      text: "",
      commands: [],
      recognition: null,
      recognizing: false,
      paused: 0,
      lang: settingsStore.lang,
    };

    // LocalStorageHelper
    this.localStorageHelper = new LocalStorageHelper(this.tag_name);
    this.localStorageHelper.get({
      true: () => this.Enable(null, true),
    });
  }

  ChangeAttr(val) {
    this.tag.setAttribute(this.tag_name, val);
  }

  Disable() {
    this.HideNumbers();
    if (this.state.recognition) {
      this.state.recognition.stop();
    }
    this.state.recognition = null;
    if (this.tag.hasAttribute(this.tag_name)) {
      this.tag.removeAttribute(this.tag_name);
    }
    this.localStorageHelper.remove();
        // Is Spa
    if (this._routeChangeHandler) {
      window.removeEventListener(
        "tamkin-dom-stable",
        this._routeChangeHandler
      );
      this._routeChangeHandler = null;
    }
  }

 Enable(lang, local) {
    if (!this._routeChangeHandler) {
    this._routeChangeHandler = () => {
      this.Enable();
    };
    window.addEventListener("tamkin-dom-stable", this._routeChangeHandler);
  }
  return new Promise((resolve, reject) => {
    if (lang) {
      this.state.lang = lang;
    }

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then(() => {
        console.log("Microphone access granted");

        this.state.recognition = window.SpeechRecognition
          ? new SpeechRecognition()
          : new webkitSpeechRecognition();

        if (local) {
          setTimeout(() => {
            this.ShowNumbers();
          }, 3000);
        } else {
          this.ShowNumbers();
        }

        this.InitRec(local);

        const val = "true";
        this.ChangeAttr(val);
        this.localStorageHelper.add(val);

        resolve("Microphone enabled and initialized");
      })
      .catch((error) => {
        console.error("Microphone access denied:", error);
        if(this.state.lang.toLowerCase() === 'ar') {
          alert('يجب السماح للموقع بالوصول للميكروفون')
        } else {
          alert('You must allow the site to access the microphone.')
        }
        reject(error);
      });
  });
  
}


  CurrentValue() {
    return this.tag.getAttribute(this.tag_name);
  }

  InitRec(local) {
    if (this.state.recognition && !this.state.recognizing) {
      this.state.text = "Tamkin is listening";
      this.state.recognition.start();
      this.state.recognizing = true;
      const speech = new SpeechSynthesisUtterance("listening");
      speech.lang = this.state.lang;
      speech.rate = 1.0;
      if (!local) {
        window.speechSynthesis.speak(speech);
      }

      speech.onend = () => {
        window.speechSynthesis.cancel();
      };

      this.state.recognition.lang = this.state.lang;

      this.state.recognition.onresult = (event) => {
        if (this.state.recognition) {
          const transcript =
            event.results[event.results.length - 1][0].transcript;
          this.state.text = transcript;
          if (this.state.text) {
            if (this.state.paused === 0) {
              console.log("another");
              this.HandleCommand(this.state.text);
            } else {
              console.log("elsee");
              this.HandleStartCommand(this.state.text);
            }
          }
        }
      };

      this.state.recognition.onerror = (event) => {
        console.error("Speech Recognition Error:", event.error);

        if (event.error === "network") {
          console.error(
            "Network error occurred. Please check your internet connection."
          );
        } else if (event.error === "no-speech") {
          console.error("No speech detected. Please try again.");
        } else if (event.error === "not-allowed") {
          console.error(
            "Microphone access denied. Please allow microphone access."
          );
        } else {
          console.error("An unknown error occurred.");
        }

        this.state.text = "Tamkin is paused";
      };

      this.state.recognition.onstart = () => {
        this.state.recognizing = true;
      };

      this.state.recognition.onend = () => {
        this.state.recognizing = false;
        if (this.state.recognition && !this.state.recognizing) {
          this.state.recognition.start();
        }
      };
    }
  }

  StopVoiceNavigation() {
    this.state.paused = 1;
    this.state.text = "Tamkin is paused";
    document.dispatchEvent(
      new CustomEvent("tamkin-acc-stop-voice", {
        detail: { val: true },
      })
    );
  }

  StartVoiceNavigation() {
    this.state.paused = 0;
    this.state.text = "Tamkin is listening";
    document.dispatchEvent(
      new CustomEvent("tamkin-acc-stop-voice", {
        detail: { val: false },
      })
    );
  }

  HandleStartCommand(str) {
    const command = str.replace(/[.!?,]/g, "").toLowerCase();
    console.log(command);
    if (
      command.toLowerCase() === "start" ||
      command.toLowerCase() === "ابدا" ||
      command.toLowerCase() === "أبدأ" ||
      command.toLowerCase() === "ابدأ" ||
      command.toLowerCase() === "يبدأ" ||
      command.toLowerCase() === "يبدا"
    ) {
      this.StartVoiceNavigation();
    }
  }

  HandleCommand(str) {
    const command = str.replace(/[.!?,]/g, "").toLowerCase();
    console.log(command);
    if (
      command === "help me" ||
      command === "show commands" ||
      command === "please help" ||
      command === "available commands" ||
      command === "list commands" ||
      command === "help" ||
      command === "ساعدني" ||
      command === "ساعدني من فضلك" ||
      command === "اظهر الاوامر" ||
      command === "الاوامر المتاحة" ||
      command === "قائمة الاوامر" ||
      command === "مساعدة" ||
      command === "الاوامر المتاحه" ||
      command === "قائمه الاوامر" ||
      command === "مساعده" ||
      command === "أظهر الاوامر"
    ) {
      document.dispatchEvent(new CustomEvent("tamkin-acc-help"));
    } else if (
      command === "hide help" ||
      command === "hide commands" ||
      command === "اخفاء المساعدة" ||
      command === "اخفاء المساعده" ||
      command === "اخفاء الاوامر" ||
      command === "إخفاء الاوامر" ||
      command === "إخفاء المساعده"
    ) {
      document.dispatchEvent(new CustomEvent("tamkin-acc-hide-help"));
    } else if (
      command === "clear input" ||
      command === "erase" ||
      command === "delete" ||
      command === "remove" ||
      command === "حذف" ||
      command === "مسح المدخلات" ||
      command === "مسح" ||
      command === "أزل" ||
      command === "ازل" ||
      command === "إزل"
    ) {
      notSelectChildTamkin(document.querySelectorAll("input")).forEach((el) => {
        el.value = "";
      });
    } else if (
      command === "refresh page" ||
      command === "reload page" ||
      command === "اعد تحميل الصفحة" ||
      command === "اعد تحميل الصفحه" ||
      command === "أعد تحميل الصفحه" ||
      command === "أعد تحميل الصفحة" ||
      command === "تحديث الصفحة" ||
      command === "تحديث الصفحه"
    ) {
      window.location.reload();
    } else if (
      command === "scroll to top" ||
      command === "go to top" ||
      command === "اذهب الى الاعلى" ||
      command === "إذهب الى الاعلى" ||
      command === "اذهب الى الأعلي" ||
      command === "أذهب الى الأعلي" ||
      command === "أذهب الى الاعلى" ||
      command === "انتقل إلى الأعلى" ||
      command === "أنتقل إلى الأعلى" ||
      command === "إنتقل إلى الأعلى" ||
      command === "انتقل إلى الاعلي"
    ) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else if (
      command === "scroll to bottom" ||
      command === "go to bottom" ||
      command === "اذهب الى الأسفل" ||
      command === "إذهب الى الاسفل" ||
      command === "اذهب الى الاسفل" ||
      command === "أذهب الى الأسفل" ||
      command === "أذهب الى الاسفل" ||
      command === "انتقل إلى الأسفل" ||
      command === "أنتقل إلى الأسفل" ||
      command === "إنتقل إلى الأسفل" ||
      command === "انتقل إلى الاسفل"
    ) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } else if (
      command === "scroll down" ||
      command === "down" ||
      command === "page down" ||
      command === "go down" ||
      command === "اسفل" ||
      command === "أسفل" ||
      command === "إسفل" ||
      command === "انتقل إلى الأسفل" ||
      command === "إنتقل إلى الأسفل" ||
      command === "أنتقل إلى الأسفل" ||
      command === "انتقل ال الاسفل" ||
      command === "الصفحة لأسفل" ||
      command === "الصفحه لأسفل" ||
      command === "الصفحة لاسفل" ||
      command === "انزل" ||
      command === "أنزل" ||
      command === "إنزل"
    ) {
      window.scrollBy({
        top: 150,
        behavior: "smooth",
      });
    } else if (
      command === "scroll up" ||
      command === "up" ||
      command === "page up" ||
      command === "go up" ||
      command === "اعلى" ||
      command === "اعلي" ||
      command === "أعلي" ||
      command === "انتقل إلى الأعلى" ||
      command === "أنتقل إلى الأعلى" ||
      command === "إنتقل إلى الأعلى" ||
      command === "انتقل إلى الاعلي" ||
      command === "الصفحة لأعلى" ||
      command === "الصفحه لاعلي" ||
      command === "الصفحه لأعلى" ||
      command === "إصعد" ||
      command === "اصعد" ||
      command === "أصعد"
    ) {
      window.scrollBy({
        top: -150,
        behavior: "smooth",
      });
    } else if (
      command === "stop voice navigation" ||
      command === "stop" ||
      command === "إيقاف التوجية الصوتي" ||
      command === "ايقاف التوجية الصوتي" ||
      command === "أيقاف التوجية الصوتي" ||
      command === "إيقاف التوجية الصوتى" ||
      command === "إيقاف التوجيه الصوتي" ||
      command === "ايقاف التوجيه الصوتي" ||
      command === "ايقاف التوجيه الصوتى" ||
      command === "ايقاف" ||
      command === "إيقاف" ||
      command === "أيقاف"
    ) {
      this.StopVoiceNavigation();
    } else if (
      command === "hide widget" ||
      command === "close widget" ||
      command === "اغلاق الاداة" ||
      command === "إغلاق الاداة" ||
      command === "اغلاق الاداه" ||
      command === "إغلاق الاداه" ||
      command === "اخفاء الاداة" ||
      command === "إخفاء الاداة" ||
      command === "اخفاء الاداه" ||
      command === "إخفاء الاداه"
    ) {
      document.dispatchEvent(new CustomEvent("tamkin-acc-hide-widget"));
    } else if (
      command === "move up" ||
      command === "up" ||
      command === "تحريك الي الاعلي" ||
      command === "تحريك إلى الاعلي" ||
      command === "تحريك الي الأعلى" ||
      command === "تحريك ألي الاعلي" ||
      command === "تحريك إلى الاعلي" ||
      command === "اعلى" ||
      command === "اعلي" ||
      command === "أعلى" ||
      command === "أعلي"
    ) {
      window.scrollBy({
        top: -150,
        behavior: "smooth",
      });
    } else if (
      command === "move down" ||
      command === "down" ||
      command === "تحريك الي الاسفل" ||
      command === "تحريك إلى الاسفل" ||
      command === "تحريك الي الأسفل" ||
      command === "تحريك ألي الاسفل" ||
      command === "تحريك إلي الاسفل" ||
      command === "اسفل" ||
      command === "أسفل"
    ) {
      window.scrollBy({
        top: 150,
        behavior: "smooth",
      });
    } else if (
      command === "move left" ||
      command === "left" ||
      command === "يسار" ||
      command === "تحريك الي اليسار" ||
      command === "تحريك إلى اليسار" ||
      command === "تحريك إلي اليسار" ||
      command === "تحريك الى اليسار"
    ) {
      window.scrollBy({
        left: -150,
        behavior: "smooth",
      });
    } else if (
      command === "move right" ||
      command === "right" ||
      command === "يمين" ||
      command === "تحريك الي اليمين" ||
      command === "تحريك إلى اليمين" ||
      command === "تحريك إلي اليمين" ||
      command === "تحريك الى اليمين"
    ) {
      window.scrollBy({
        left: 150,
        behavior: "smooth",
      });
    } else if (command === "exit" || command === "خروج") {
      document.dispatchEvent(new CustomEvent("tamkin-acc-exit-voice"));
    } else if (
      command === "show numbers" ||
      command === "display numbers" ||
      command === "إظهار الأرقام" ||
      command === "اظهار الأرقام" ||
      command === "إظهار الارقام" ||
      command === "اظهار الارقام" ||
      command === "عرض الأرقام" ||
      command === "عرض الارقام"
    ) {
      this.ShowNumbers();
    } else if (
      command === "hide numbers" ||
      command === "إخفاء الأرقام" ||
      command === "اخفاء الأرقام" ||
      command === "اخفاء الارقام" ||
      command === "أخفاء الارقام" ||
      command === "إخفاء الارقام"
    ) {
      this.HideNumbers();
    } else if (
      command.toLowerCase().startsWith("click") ||
      command.toLowerCase().startsWith("go") ||
      command.toLowerCase().startsWith("press") ||
      (command.toLowerCase().startsWith("open") && /\d/.test(command)) ||
      (/[\d\u0660-\u0669]/.test(command) && command.startsWith("انقر")) ||
      command.startsWith("أنقر") ||
      command.startsWith("إنقر") ||
      command.startsWith("اذهب") ||
      command.startsWith("إذهب") ||
      command.startsWith("أذهب") ||
      command.startsWith("افتح") ||
      command.startsWith("إفتح") ||
      command.startsWith("أفتح") ||
      command.startsWith("اضغط") ||
      command.startsWith("إضغط") ||
      command.startsWith("أضغط")
    ) {
      const links = notSelectChildTamkin(
        document.querySelectorAll('a, button, input[type="submit"]')
      );
      links.forEach((link, index) => {
        link.setAttribute("data-index", index + 1);
      });

      const number = parseInt(command.split(" ")[1], 10);

      if (!isNaN(number)) {
        const element = notSelectChildTamkin(
          document.querySelector(`[data-index="${number}"]`)
        );

        if (element) {
          element.click();
        } else {
          console.log(`No element found with index ${number}`);
        }
      }
    } else if (
      command.toLowerCase().startsWith("select") ||
      command.toLowerCase().startsWith("focus") ||
      (command.toLowerCase().startsWith("show") && /\d/.test(command)) ||
      (/[\d\u0660-\u0669]/.test(command) && command.startsWith("حدد")) ||
      command.startsWith("تركيز") ||
      command.startsWith("إظهر") ||
      command.startsWith("أظهر") ||
      command.startsWith("اظهر")
    ) {
      const links = notSelectChildTamkin(
        document.querySelectorAll('a, button, input[type="submit"]')
      );
      links.forEach((link, index) => {
        link.setAttribute("data-index", index + 1);
      });

      const number = parseInt(command.split(" ")[1], 10);

      if (!isNaN(number)) {
        const element = notSelectChildTamkin(
          document.querySelector(`[data-index="${number}"]`)
        );

        if (element) {
          element.focus();
        } else {
          console.log(`No element found with index ${number}`);
        }
      }
    } else if (/\d /.test(command) || /[\d\u0660-\u0669]/.test(command)) {
      const links = notSelectChildTamkin(
        document.querySelectorAll('a, button, input[type="submit"]')
      );
      links.forEach((link, index) => {
        link.setAttribute("data-index", index + 1);
      });

      const number = parseInt(command, 10);

      if (!isNaN(number)) {
        const element = notSelectChildTamkin(
          document.querySelector(`[data-index="${number}"]`)
        );

        if (element) {
          element.click();
          element.focus();
        } else {
          console.log(`No element found with index ${number}`);
        }
      }
    } else if (
      command === "tab" ||
      command === "next" ||
      command === "انتقل" ||
      command === "إنتقل" ||
      command === "أنتقل" ||
      command === "التالى" ||
      command === "التالي"
    ) {
      const focusableElements =
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
      const elements = notSelectChildTamkin(
        document.querySelectorAll(focusableElements)
      );
      const currentIndex = elements.indexOf(document.activeElement);

      let nextIndex = currentIndex + 1;
      if (nextIndex >= elements.length) {
        nextIndex = 0;
      }

      elements[nextIndex].focus();
    } else if (
      command === "tab back" ||
      command === "back" ||
      command === "previous" ||
      command === "رجوع" ||
      command === "السابق" ||
      command === "اضغط للخلف" ||
      command === "إضغط للخلف" ||
      command === "أضغط للخلف"
    ) {
      const focusableElements =
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
      const elements = notSelectChildTamkin(
        document.querySelectorAll(focusableElements)
      );
      const currentIndex = elements.indexOf(document.activeElement);

      let previousIndex = currentIndex - 1;
      if (previousIndex < 0) {
        previousIndex = elements.length - 1;
      }
      elements[previousIndex].focus();
    } else if (
      command === "enter" ||
      command === "أدخل" ||
      command === "ادخل" ||
      command === "إدخل"
    ) {
      const activeElement = document.activeElement;
      if (activeElement) {
        const enterEvent = new KeyboardEvent("keydown", {
          key: "Enter",
          keyCode: 13,
          code: "Enter",
          which: 13,
          bubbles: true,
        });
        activeElement.dispatchEvent(enterEvent);
        const clickEvent = new MouseEvent("click", {
          bubbles: true,
          cancelable: true,
          view: window,
        });

        activeElement.dispatchEvent(clickEvent);
      }
    } else {
      return;
    }
  }

  ShowNumbers() {
    notSelectChildTamkin(
      document.querySelectorAll('a, button, input[type="submit"]')
    ).forEach((element, index) => {
      
      if (
        element.style.position === "fixed" ||
        element.style.position === "static" ||
        element.style.position === "absolute"
      ) {
        element.querySelector(".tamkin-acc-wrapper")?.remove();
        element.insertAdjacentHTML(
          "beforeend",
          `<span class='tamkin-acc-wrapper' style='position:relative'>
              <span class="tamkin-acc-num-tooltip">${index + 1}</span>
          </span>`
        );
      } else {
        element.style.position = "relative";
        element.querySelector(".tamkin-acc-num-tooltip")?.remove();
        element.insertAdjacentHTML(
          "beforeend",
          `<span class="tamkin-acc-num-tooltip">${index + 1}</span>`
        );
      }
    });
  }

  HideNumbers() {
    notSelectChildTamkin(
      document.querySelectorAll('a, button, input[type="submit"]')
    ).forEach((element) => {
      element.querySelector(".tamkin-acc-num-tooltip")?.remove();
      element.querySelector(".tamkin-acc-wrapper")?.remove();
    });
  }
}
export default VoiceNavigation;
