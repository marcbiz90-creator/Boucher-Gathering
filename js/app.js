document.addEventListener('DOMContentLoaded', () => {
  // Replace the former plated-meal photos with clear, casual fast-food imagery.
  const french = document.documentElement.lang.toLowerCase().startsWith('fr');
  const fastFoodPhotos = [
    {
      src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=85',
      alt: french ? 'Hamburger avec fromage et garnitures' : 'Cheeseburger with classic toppings'
    },
    {
      src: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
      alt: french ? 'Frites croustillantes' : 'Crispy French fries'
    },
    {
      src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
      alt: french ? 'Pizza garnie, style décontracté' : 'Loaded pizza, casual fast-food style'
    },
    {
      src: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
      alt: french ? 'Hamburger servi avec des frites' : 'Burger served with fries'
    }
  ];
  const foodImages = document.querySelectorAll('.food-visual img, .service-image img');
  foodImages.forEach((image, index) => {
    const photo = fastFoodPhotos[Math.min(index, fastFoodPhotos.length - 1)];
    image.src = photo.src;
    image.alt = photo.alt;
  });

  const revealItems = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((item) => observer.observe(item));
});
