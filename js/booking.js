
console.log("Booking JavaScript loaded");

const messageInput = document.getElementById("message");
const characterCounter = document.getElementById("character-counter");
const bookingForm = document.getElementById("booking-form");
const serviceSelect = document.getElementById("service");
const dateInput = document.getElementById("date");
const submitButton = document.getElementById("booking-submit");
const formStatus = document.getElementById("form-status");


function selectServiceFromURL() {

    const params = new URLSearchParams(
        window.location.search
    );

    const selectedService = params.get("service");

    const availableServices = Array.from(
        serviceSelect.options
    ).map(option => option.value);

    if (
        selectedService &&
        availableServices.includes(selectedService)
    ) {

        serviceSelect.value = selectedService;

    }

}

selectServiceFromURL();


function setMinimumDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    const minimumDate = `${year}-${month}-${day}`;

    dateInput.min = minimumDate;

}

setMinimumDate();


function showStatus(message, type) {

    formStatus.classList.remove(
        "success",
        "error",
        "info"
    );

    formStatus.classList.add(type);

    formStatus.textContent = message;

}


function validateBooking(data) {

    if (data.fullName.trim().length < 2) {

        return "Please enter your full name.";

    }

    if (data.location.trim().length < 2) {

        return "Please enter a valid location.";

    }

    if (data.date < dateInput.min) {

        return "Please select a valid future date.";

    }

    if (data.message.trim().length < 10) {

        return "Please provide more details about your project.";

    }

    if (data.bookingAgreement !== "accepted") {

        return "Please accept the booking agreement.";

    }

    return null;

}


bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    formStatus.textContent = "";

    setMinimumDate();

    const formData = new FormData(bookingForm);

    const bookingData = Object.fromEntries(formData);

    const validationError = validateBooking(bookingData);

    if (validationError) {

        showStatus(validationError, "error");

        return;

    }

    showStatus(
        "Form validation successful. This is a test. No booking request has been sent.",
        "success"
    );

});

submitButton.disabled = false;

bookingForm.addEventListener("input", () => {

    formStatus.textContent = "";

    formStatus.classList.remove(
        "success",
        "error",
        "info"
    );

});

function updateCharacterCounter() {

    const currentLength = messageInput.value.length;
    const maxLength = messageInput.maxLength;

    console.log("Aantal tekens:", currentLength);

    characterCounter.textContent =
        `${currentLength} / ${maxLength} characters`;

    characterCounter.classList.remove("warning", "limit");

    if (currentLength >= maxLength) {
        characterCounter.classList.add("limit");
    } else if (currentLength >= maxLength * 0.9) {
        characterCounter.classList.add("warning");
    }

}

messageInput.addEventListener("input", updateCharacterCounter);

updateCharacterCounter();