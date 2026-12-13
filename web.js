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
    var text = document.getElementById("message").value;
    document.getElementById("counter").innerHTML = "Characters: " + text.length;
}

function scrollToTop() {
    window.scrollTo(0, 0);
}

function sendForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("message").value;

    if (name == "" || email == "" || subject == "" || message == "") {
        alert("Please fill in all fields.");
        return false;
    }

    alert("Thank you " + name + "! Your message has been sent.");
    return true;
}