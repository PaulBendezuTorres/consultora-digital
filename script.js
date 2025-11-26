document.addEventListener('DOMContentLoaded', function() {

  M.AutoInit();

  function mostrarToast() {
    M.toast({
      html: '<span>¡Idea guardada con éxito!</span><button class="btn-flat toast-action">OK</button>', 
      classes: 'rounded',
      displayLength: 4000
    });
  }

  const form = document.getElementById('ideaForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault(); 
      mostrarToast();
      this.reset(); 
    });
  }
  
  const fabBtn = document.getElementById('fabBtn');
  if (fabBtn) {
    fabBtn.addEventListener('click', function() {
      mostrarToast();
    });
  }
});