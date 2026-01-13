document.addEventListener('DOMContentLoaded', function() {
    const modal = document.querySelector("#modal_window"),
        modal_close_button = document.querySelector("#close"),
        modal_open_button = document.querySelector("#popup")

    modal_open_button.addEventListener("click", function() {
        modal.style.display = "block";
    })

    modal_close_button.addEventListener("click", function() {
        modal.style.display = "none";
    })

})