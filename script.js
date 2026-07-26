// Mobile drawer
  const burgerBtn = document.getElementById('burgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  burgerBtn.addEventListener('click', () => drawer.classList.add('open'));
  drawerClose.addEventListener('click', () => drawer.classList.remove('open'));
  drawer.addEventListener('click', (e) => { if(e.target === drawer) drawer.classList.remove('open'); });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));

  // Search button scrolls to cars (demo behaviour — hook up to real inventory filtering later)
  document.getElementById('searchBtn').addEventListener('click', () => {
    document.getElementById('cars').scrollIntoView({behavior:'smooth'});
  });

  // Enquiry form (demo — replace action with real backend/email service)
  document.getElementById('enquiryForm').addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('formSuccess').classList.add('show');
    this.reset();
  });
