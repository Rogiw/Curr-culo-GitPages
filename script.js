const profileBtn = document.querySelector(".profile-btn");
const sideImg = document.querySelector(".side-img");
const langButtons = document.querySelectorAll(".lang-btn");

function focusProfile(event) {
    if (!window.matchMedia("(max-width: 720px)").matches) {
        return;
    }

    event.preventDefault();
    profileBtn.classList.toggle("hide-img");
    document.querySelector("#profile")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setLanguage(lang) {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-lang]").forEach((element) => {
        element.hidden = element.dataset.lang !== lang;
    });

    document.querySelectorAll(".resume-panel[data-lang]").forEach((panel) => {
        panel.hidden = panel.dataset.lang !== lang;
    });

    langButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.setLang === lang);
    });

    window.localStorage.setItem("resume-language", lang);
}

profileBtn?.addEventListener("click", focusProfile);
sideImg?.addEventListener("click", () => {
    document.querySelector("#profile")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

langButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.setLang));
});

const savedLanguage = window.localStorage.getItem("resume-language");
setLanguage(savedLanguage === "en" ? "en" : "pt");
