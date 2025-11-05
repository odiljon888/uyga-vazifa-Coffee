constr=menuOpenButton = document.querySelector("#menu-open-button");
constr=menuCloseButton = document.querySelector("#menu-clase-button")

menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu")
});

menuCloseButton.addEventListener("click", () => menuOpenButton.click());