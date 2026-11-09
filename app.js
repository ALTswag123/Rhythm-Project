function levelBClick(id) {
    const button = document.getElementById(id);
    if (button) {
        button.classList.toggle("active");
    }
}