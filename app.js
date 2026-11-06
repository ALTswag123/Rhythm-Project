function levelBClick(elm) {
    var prop = document.getElementById(elm);
    var actv = false;
    if (actv == false) {
        prop.style.backgroundColor = "blue"
        actv = true;
    }
    else {
        prop.style.backgroundColor = "transparent";
        actv = false;
    }
}