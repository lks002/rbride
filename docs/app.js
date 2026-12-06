const btnMenu = document.getElementById("btnMenu");
const explorer = document.getElementById("explorer");

btnMenu.addEventListener("click", () => {
    explorer.classList.toagle("aberto");
});