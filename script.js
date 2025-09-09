// Show current year

document.getElementById("year").textContent = new Date().getFullYear();

// Simple form handler

document.querySelector("form").addEventListener("submit", e => {

  e.preventDefault();

  const name = document.getElementById("name").value;

  const email = document.getElementById("email").value;

  alert(`Thanks, ${name}! I will contact you at ${email}.`);

  e.target.reset();

});