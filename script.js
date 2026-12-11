(() => {
  const STORAGE_KEY = "queueless_remembered_email";

  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const rememberCheckbox = document.getElementById("remember-me");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const feedbackBanner = document.getElementById("form-feedback");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const iconEye = togglePasswordBtn.querySelector(".icon-eye");
  const iconEyeOff = togglePasswordBtn.querySelector(".icon-eye-off");
  const forgotPasswordBtn = document.getElementById("forgot-password-btn");
  const submitBtn = document.getElementById("submit-btn");
  const btnLabel = submitBtn.querySelector(".btn-label");
  const btnSpinner = submitBtn.querySelector(".btn-spinner");

  const savedEmail = localStorage.getItem(STORAGE_KEY);
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberCheckbox.checked = true;
  }

  function showFieldError(input, errorEl, message) {
    input.classList.add("has-error");
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearFieldError(input, errorEl) {
    input.classList.remove("has-error");
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function showBanner(type, message) {
    feedbackBanner.className = `feedback-banner is-${type}`;
    feedbackBanner.textContent = message;
    feedbackBanner.hidden = false;
  }

  function clearBanner() {
    feedbackBanner.className = "feedback-banner";
    feedbackBanner.textContent = "";
    feedbackBanner.hidden = true;
  }

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    btnSpinner.hidden = !isLoading;
    btnLabel.textContent = isLoading ? "Signing in..." : "Sign in";
  }

  function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Please enter your work email.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    return "";
  }

  function validatePassword(value) {
    if (!value) {
      return "Please enter your password.";
    }
    if (value.length < 6) {
      return "Password must be at least 6 characters.";
    }
    return "";
  }

  togglePasswordBtn.addEventListener("click", () => {
    const isVisible = passwordInput.type === "text";
    passwordInput.type = isVisible ? "password" : "text";
    togglePasswordBtn.setAttribute("aria-pressed", String(!isVisible));
    togglePasswordBtn.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
    iconEye.hidden = !isVisible;
    iconEyeOff.hidden = isVisible;
  });

  emailInput.addEventListener("input", () => {
    clearFieldError(emailInput, emailError);
    clearBanner();
  });

  passwordInput.addEventListener("input", () => {
    clearFieldError(passwordInput, passwordError);
    clearBanner();
  });

  forgotPasswordBtn.addEventListener("click", () => {
    const emailValue = emailInput.value.trim();
    const emailIssue = validateEmail(emailValue);
    if (emailValue && !emailIssue) {
      showBanner("info", `If an account exists for ${emailValue}, password reset instructions will be sent.`);
      return;
    }
    showBanner("info", "Enter your work email above, then contact your QueueLess administrator to reset your password.");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearBanner();

    const emailIssue = validateEmail(emailInput.value);
    const passwordIssue = validatePassword(passwordInput.value);

    if (emailIssue) {
      showFieldError(emailInput, emailError, emailIssue);
    } else {
      clearFieldError(emailInput, emailError);
    }

    if (passwordIssue) {
      showFieldError(passwordInput, passwordError, passwordIssue);
    } else {
      clearFieldError(passwordInput, passwordError);
    }

    if (emailIssue || passwordIssue) {
      if (emailIssue) {
        emailInput.focus();
      } else {
        passwordInput.focus();
      }
      return;
    }

    const email = emailInput.value.trim();
    if (rememberCheckbox.checked) {
      localStorage.setItem(STORAGE_KEY, email);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }

    setLoading(true);

    window.setTimeout(() => {
      setLoading(false);
      showBanner(
        "success",
        `Signed in as ${email}. Ready to connect to the QueueLess Admin Dashboard.`
      );
      passwordInput.value = "";
    }, 550);
  });
})();
