
console.log("Booking JavaScript loaded");

const resetButton = document.getElementById("reset-form");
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


let isSubmitting = false;

bookingForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (isSubmitting) {
        return;
    }

    formStatus.textContent = "";

    setMinimumDate();

    const formData = new FormData(bookingForm);

    const bookingData = Object.fromEntries(formData);

    const validationError = validateBooking(bookingData);

    if (validationError) {

        showStatus(validationError, "error");

        return;

    }

    isSubmitting = true;

    submitButton.disabled = true;

    resetButton.disabled = true;

    submitButton.classList.add("loading");

    submitButton.textContent = "Sending request...";

    showStatus(
        "Processing your booking request...",
        "info"
    );

    try {

        const response = await fetch(bookingForm.action, {

            method: "POST",

            body: formData,

            headers: {
                "Accept": "application/json"
            }

        });

        if (response.ok) {

            bookingForm.reset();

            selectServiceFromURL();

            setMinimumDate();

            updateCharacterCounter();

            showStatus(
                "Thank you! Your booking request has been sent successfully. I will contact you as soon as possible.",
                "success"
            );

        } else if (response.status === 429) {

            showStatus(
                "Too many requests. Please wait and try again later.",
                "error"
            );

        } else {

            showStatus(
                "Your booking request could not be sent. Please try again.",
                "error"
            );

        }

    } catch (error) {

        console.error("Booking request failed:", error);

        showStatus(
            "A connection error occurred. Please check your internet connection and try again.",
            "error"
        );

    } finally {

        isSubmitting = false;

        submitButton.disabled = false;

        resetButton.disabled = false;

        submitButton.textContent = "Send Booking Request";

        submitButton.classList.remove("loading");
    }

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


function resetBookingForm() {

    if (isSubmitting) {
        return;
    }

    bookingForm.reset();

    selectServiceFromURL();

    setMinimumDate();

    updateCharacterCounter();

    formStatus.textContent = "";

    formStatus.classList.remove(
        "success",
        "error",
        "info"
    );

}

resetButton.addEventListener("click", resetBookingForm);

resetButton.disabled = false;
