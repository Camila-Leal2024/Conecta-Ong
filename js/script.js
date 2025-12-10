document.addEventListener("DOMContentLoaded", () => {

    const tabs = document.querySelectorAll(".tab");
    const forms = document.querySelectorAll(".cadastro-form");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {

            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            const target = tab.dataset.target;

            forms.forEach(form => form.classList.remove("active"));

            document.querySelector(`#${target}`).classList.add("active");
        });
    });

    const formVoluntario = document.querySelector("#voluntario");
    const formOng = document.querySelector("#ong");

    formVoluntario?.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "confirmacao-voluntario.html";
    });

    formOng?.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "confirmacao-ong.html";
    });
});

const menuBtn = document.getElementById("menu-btn");
const menuList = document.getElementById("menu-list");

menuBtn.addEventListener("click", () => {
    menuList.classList.toggle("active");
});
