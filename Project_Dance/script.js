const form = document.getElementById('contactForm');
const nombre = document.getElementById('nombre');
const email = document.getElementById('email');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', function(e) {
  let valid = true;

  if(nombre.value.trim().length < 3){
    nombre.nextElementSibling.style.display = "block";
    valid = false;
  } else {
    nombre.nextElementSibling.style.display = "none";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email.value)){
    email.nextElementSibling.style.display = "block";
    valid = false;
  } else {
    email.nextElementSibling.style.display = "none";
  }

  if(mensaje.value.trim().length < 10){
    mensaje.nextElementSibling.style.display = "block";
    valid = false;
  } else {
    mensaje.nextElementSibling.style.display = "none";
  }

  if(!valid){
    e.preventDefault(); 
  }
});