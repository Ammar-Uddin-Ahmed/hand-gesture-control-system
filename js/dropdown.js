document.addEventListener("DOMContentLoaded", function () {
   const selected = document.querySelector(".dropdown-selected");
   const optionsBox = document.querySelector('.dropdown-options');
   const options = document.querySelectorAll(".dropdown-option");

   selected.addEventListener('click', () => {
      optionsBox.style.display = optionsBox.style.display === "block" ? 'none' : 'block';
   });

   options.forEach(option => {
      option.addEventListener('click', () => {
         selected.textContent = option.textContent;
         optionsBox.style.display = "none";
      });
   });

   document.addEventListener('click', (e) => {
      if (!e.target.closest('.custom-dropdown')) {
         optionsBox.style.display = "none";
      }
   });
});