
const menuButton=document.querySelector('.menu');const nav=document.querySelector('.navlinks');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();alert('Это демонстрационная форма. Заявка не отправлена. Подключите сервис обработки форм перед публикацией.');form.reset();}));
