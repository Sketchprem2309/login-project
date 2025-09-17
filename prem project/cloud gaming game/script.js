const authmodal = document.querySelector('.auth-modal');
const loginlink = document.querySelector('.login-link');
const registerlink = document.querySelector('.register-link');
const loginBtnModal = document.querySelector('.login-btn-modal');
const closeBtnModal = document.querySelector('.close-btn-modal');

const loginForm = document.querySelector('.form-box.login');
const registerForm = document.querySelector('.form-box.register');

// Open modal (default = login form)
loginBtnModal.addEventListener('click', () => {
  authmodal.classList.add('show');
  loginForm.classList.add('active');
  registerForm.classList.remove('active');
});

// Close modal
closeBtnModal.addEventListener('click', () => {
  authmodal.classList.remove('show');
});

// Switch to Register
registerlink.addEventListener('click', () => {
  authmodal.classList.add('slide');
  loginForm.classList.remove('active');
  registerForm.classList.add('active');
});

// Switch to Login
loginlink.addEventListener('click', () => {
  authmodal.classList.remove('slide');
  registerForm.classList.remove('active');
  loginForm.classList.add('active');
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === authmodal) {
    authmodal.classList.remove('show');
  }
});
