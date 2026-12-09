const form = document.getElementById("admin-contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const statusMessage = document.getElementById("form-status");
const charCount = document.getElementById("char-count");

const MAX_MESSAGE_LENGTH = 300;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  inputEl.classList.add("invalid");
}

function clearFieldError(inputEl, errorEl) {
  errorEl.textContent = "";
  inputEl.classList.remove("invalid");
}

function validateName() {
  const trimmedName = nameInput.value.trim();

  if (trimmedName === "") {
    setFieldError(nameInput, nameError, "Name cannot be blank.");
    return false;
  }

  if (!trimmedName.includes(" ")) {
    setFieldError(nameInput, nameError, "Please include first and last name.");
    return false;
  }

  clearFieldError(nameInput, nameError);
  return true;
}

function validateEmail() {
  const trimmedEmail = emailInput.value.trim();

  if (trimmedEmail === "") {
    setFieldError(emailInput, emailError, "Email cannot be blank.");
    return false;
  }

  if (!emailPattern.test(trimmedEmail)) {
    setFieldError(emailInput, emailError, "Please enter a valid email address.");
    return false;
  }

  clearFieldError(emailInput, emailError);
  return true;
}

function validateMessage() {
  const currentLength = messageInput.value.length;
  charCount.textContent = `(${currentLength}/${MAX_MESSAGE_LENGTH})`;

  if (messageInput.value.trim() === "") {
    setFieldError(messageInput, messageError, "Message cannot be blank.");
    return false;
  }

  if (currentLength > MAX_MESSAGE_LENGTH) {
    setFieldError(
      messageInput,
      messageError,
      `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`
    );
    return false;
  }

  clearFieldError(messageInput, messageError);
  return true;
}

// Clear or update errors as the user fixes their input
nameInput.addEventListener("input", () => {
  statusMessage.textContent = "";
  validateName();
});

emailInput.addEventListener("input", () => {
  statusMessage.textContent = "";
  validateEmail();
});

messageInput.addEventListener("input", () => {
  statusMessage.textContent = "";
  validateMessage();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "";

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    statusMessage.textContent = "Message validated and ready to send to the site admin.";
    form.reset();
    charCount.textContent = `(0/${MAX_MESSAGE_LENGTH})`;
    clearFieldError(nameInput, nameError);
    clearFieldError(emailInput, emailError);
    clearFieldError(messageInput, messageError);
  }
});