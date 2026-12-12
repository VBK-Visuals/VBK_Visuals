console.log("Contact JavaScript loaded");

const copyEmailButton = document.getElementById("copy-email");

const emailAddress = document.getElementById("contact-email-address");

const contactForm = document.getElementById("contact-form");

const contactSubmit = document.getElementById("contact-submit");

const contactStatus = document.getElementById("contact-status");

const contactMessage = document.getElementById("contact-message");

const contactCounter = document.getElementById("contact-counter");

let isContactSubmitting = false;


function updateContactCounter() {

    const currentLength = contactMessage.value.length;

    const maxLength = contactMessage.maxLength;

    contactCounter.textContent =
        `${currentLength} / ${maxLength} characters`;

    contactCounter.classList.remove("warning", "limit");

    if (currentLength >= maxLength) {

        contactCounter.classList.add("limit");

    } else if (currentLength >= maxLength * 0.9) {

        contactCounter.classList.add("warning");

    }

}

contactMessage.addEventListener(
    "input",
    updateContactCounter
);

updateContactCounter();


function showContactStatus(message, type) {

    contactStatus.classList.remove(
        "success",
        "error",
        "info"
    );

    contactStatus.classList.add(type);

    contactStatus.textContent = message;

}

function validateContact(data) {

    if (data.fullName.trim().length < 2) {

        return "Please enter your full name.";

    }

    if (data.message.trim().length < 10) {

        return "Please provide a more detailed message.";

    }

    return null;

}


contactForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (isContactSubmitting) {
        return;
    }

    const formData = new FormData(contactForm);

    const contactData = Object.fromEntries(formData);

    const validationError = validateContact(contactData);

    if (validationError) {

        showContactStatus(validationError, "error");

        return;

    }

    isContactSubmitting = true;

    contactSubmit.disabled = true;

    contactSubmit.classList.add("loading");

    contactSubmit.textContent = "Sending message...";

    showContactStatus(
        "Sending your message...",
        "info"
    );

    try {

        const response = await fetch(contactForm.action, {

            method: "POST",

            body: formData,

            headers: {
                "Accept": "application/json"
            }

        });

        if (response.ok) {

            contactForm.reset();

            updateContactCounter();

            showContactStatus(
                "Thank you! Your message has been sent successfully. I'll get back to you as soon as possible.",
                "success"
            );

        } else if (response.status === 429) {

            showContactStatus(
                "Too many requests. Please try again later.",
                "error"
            );

        } else {

            showContactStatus(
                "Your message could not be sent. Please try again.",
                "error"
            );

        }

    } catch (error) {

        console.error("Contact request failed:", error);

        showContactStatus(
            "A connection error occurred. Please try again.",
            "error"
        );

    } finally {

        isContactSubmitting = false;

        contactSubmit.disabled = false;

        contactSubmit.classList.remove("loading");

        contactSubmit.textContent = "Send Message";

    }

});

contactForm.addEventListener("input", () => {

    if (isContactSubmitting) {
        return;
    }

    contactStatus.textContent = "";

    contactStatus.classList.remove(
        "success",
        "error",
        "info"
    );

});

contactSubmit.disabled = false;


let copyTimeout;

async function copyEmailAddress() {

    const email = emailAddress.textContent.trim();

    clearTimeout(copyTimeout);

    copyEmailButton.classList.remove("copied", "error");

    try {

        await navigator.clipboard.writeText(email);

        copyEmailButton.textContent = "Email Copied!";

        copyEmailButton.classList.add("copied");

    } catch (error) {

        console.error("Could not copy email:", error);

        copyEmailButton.textContent = "Could not copy";

        copyEmailButton.classList.add("error");

    }

    copyTimeout = setTimeout(() => {

        copyEmailButton.textContent = "Copy Email Address";

        copyEmailButton.classList.remove("copied", "error");

    }, 2000);

}

copyEmailButton.addEventListener("click", copyEmailAddress);
