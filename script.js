document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("message");

    const errorName = document.getElementById("errorName");
    const errorEmail = document.getElementById("errorEmail");
    const errorMessage = document.getElementById("errorMessage");

    const successBox = document.getElementById("successMessage");

    errorName.textContent = "";
    errorEmail.textContent = "";
    errorMessage.textContent = "";
    successBox.textContent = "";
    nameField.classList.remove("input-error");
    emailField.classList.remove("input-error");
    messageField.classList.remove("input-error");

    let isValid = true;

    if (nameField.value.trim() === "") {
        errorName.textContent = "Nama tidak boleh kosong.";
        nameField.classList.add("input-error");
        isValid = false;
    }

    if (emailField.value.trim() === "") {
        errorEmail.textContent = "Email tidak boleh kosong.";
        emailField.classList.add("input-error");
        isValid = false;
    }

    if (messageField.value.trim() === "") {
        errorMessage.textContent = "Pesan tidak boleh kosong.";
        messageField.classList.add("input-error");
        isValid = false;
    }

    if (isValid) {
        successBox.textContent = "Pesan berhasil dikirim!";
        successBox.style.color = "green";

        nameField.value = "";
        emailField.value = "";
        messageField.value = "";
    }
});