function showPage(pageId) {
    document.getElementById("home").style.display = "none";
    document.getElementById("about").style.display = "none";
    document.getElementById("contact").style.display = "none";

    document.getElementById("link-home").className = "";
    document.getElementById("link-about").className = "";
    document.getElementById("link-contact").className = "";

    document.getElementById(pageId).style.display = "block";
    document.getElementById("link-" + pageId).className = "active";
}

function changeTheme() {
    document.body.classList.toggle("dark");
}

function toggleInfo() {
    var info = document.getElementById("extra-info");
    if (info.style.display == "block") {
        info.style.display = "none";
    } else {
        info.style.display = "block";
    }
}

function countLetters() {
    var text = document.getElementById("msg").value;
    document.getElementById("counter").innerHTML = "Characters: " + text.length;
}

function scrollToTop() {
    window.scrollTo(0, 0);
}

function sendForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var msg = document.getElementById("msg").value;

    if (name == "" || email == "" || msg == "") {
        alert("Please fill all fields");
        return false;
    }

    alert("Message sent! Thank you " + name);
    return true;
}