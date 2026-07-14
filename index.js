document.addEventListener("DOMContentLoaded", () => {

    emailjs.init({
        publicKey: "DCbGYt9kkd9SVwWOc"
    });

    const form = document.getElementById("contact-form");

    if (!form) {
        console.error("Contact form not found");
        return;
    }

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (subject === "") {
            alert("Please enter a subject.");
            return;
        }

        if (message.length < 10) {
            alert("Message must be at least 10 characters.");
            return;
        }

        const btn = document.querySelector(".btn-primary");

        btn.disabled = true;
        btn.textContent = "Sending...";

        const params = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        };

        emailjs.send(
            "service_k8d3f2a",
            "1234",
            params
        )
        .then(function () {

            alert("Message sent successfully!");

            form.reset();

            btn.disabled = false;
            btn.textContent = "Send Message";

        })
        .catch(function (error) {

            console.error(error);

            alert("Email could not be sent.");

            btn.disabled = false;
            btn.textContent = "Send Message";

        });

    });

});
