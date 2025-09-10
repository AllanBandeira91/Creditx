const loginBtn = document.querySelector('.login-btn');
loginBtn.addEventListener('click', () => {
  document.querySelector('.not-logged').style.display = 'none';
  document.querySelector('.logged').style.display = 'block';
});