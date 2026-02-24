document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    if(name === "" || email === "") {
        document.getElementById("message").innerText = "Please fill all fields!";
    } else {
        document.getElementById("message").innerText = "Form submitted successfully!";
    }
});