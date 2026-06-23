function toggleMode() {
    document.body.classList.toggle("dark-mode");
}

function validateForm() {

    let name =
        document.getElementById("name").value.trim();

    let email =
        document.getElementById("email").value.trim();

    let message =
        document.getElementById("message").value.trim();

    if(name === "") {
        alert("Please enter your name");
        return false;
    }

    let emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)) {
        alert("Please enter a valid email");
        return false;
    }

    if(message.length < 10) {
        alert("Message should be at least 10 characters");
        return false;
    }

    alert("Message Sent Successfully!");

    return false;
}