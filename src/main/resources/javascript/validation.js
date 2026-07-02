
function validateStudentForm() {
    let isValid = true;

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");

    const firstNameError = document.getElementById("firstNameError");
    const lastNameError = document.getElementById("lastNameError");
    const emailError = document.getElementById("emailError");
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    clearValidationErrors();


    //first name
    if (firstName.value.trim() === "") {
        firstNameError.textContent = "First name is required.";
        firstName.classList.add("invalid");
        isValid = false;
    } else if (!/^[A-Za-z]+$/.test(firstName.value.trim())) {
        firstNameError.textContent = "First name must contain only letters.";
        firstName.classList.add("invalid");
        isValid = false;
    } else if (firstName.value.trim().length < 2 || firstName.value.trim().length > 50) {
        firstNameError.textContent = "First name must be between 2 and 50 characters.";
        firstName.classList.add("invalid");
        isValid = false;
    }

    //last name
    if (lastName.value.trim() === "") {
        lastNameError.textContent = "Last name is required.";
        lastName.classList.add("invalid");
        isValid = false;
    } else if (!/^[A-Za-z]+$/.test(lastName.value.trim())) {
        lastNameError.textContent = "Last name must contain only letters.";
        lastName.classList.add("invalid");
        isValid = false;
    } else if (lastName.value.trim().length < 2 || lastName.value.trim().length > 50) {
        lastNameError.textContent = "Last name must be between 2 and 50 characters.";
        lastName.classList.add("invalid");
        isValid = false;
    }

    //email

    const emailValue = email.value.trim();

    if (emailValue === "") {
        emailError.textContent = "Email is required.";
        email.classList.add("invalid");
        isValid = false;
    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = "Please enter a valid email address.";
        email.classList.add("invalid");
        isValid = false;
    }

    return isValid;
}

function clearValidationErrors() {
    const fields = ["firstName", "lastName", "email"];
    fields.forEach(field => {
        const element = document.getElementById(field);
        const errorSpan = document.getElementById(field + "Error");
        if (element) element.classList.remove("invalid");
        if (errorSpan) errorSpan.textContent = "";
    })
}