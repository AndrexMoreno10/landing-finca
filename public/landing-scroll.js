mountScrollWorld(document.getElementById('recorrido'), {
  hint: 'Desliza para entrar',
  nav: false,
  atmosphere: false,
  diveScroll: 1.5,
  crossfade: .2,
  sections: [
    {
      id: 'llegada', label: 'Parqueadero', still: '/assets/spaces/parking.jpg?v=2',
      clip: '/assets/spaces/videos/parking.mp4?v=2', clipMobile: '/assets/spaces/videos/parking-mobile.mp4?v=1',
      accent: '#f2a65a', scroll: 1.6,
      eyebrow: 'Primero, la llegada', title: 'Parqueadero',
      body: 'Estacionas junto a la casa y entras directo al chalet.'
    },
    {
      id: 'sala', label: 'Sala', still: '/assets/spaces/living.jpg',
      clip: '/assets/spaces/videos/living-v3.mp4', clipMobile: '/assets/spaces/videos/living-mobile.mp4?v=1',
      accent: '#f2a65a', scroll: 1.55,
      eyebrow: 'Ya dentro', title: 'Sala de estar',
      body: 'Aquí se reúne el grupo antes de salir a la piscina.'
    },
    {
      id: 'habitaciones', label: 'Habitaciones', still: '/assets/spaces/bedrooms.jpg?v=2',
      clip: '/assets/spaces/videos/bedrooms.mp4?v=3', clipMobile: '/assets/spaces/videos/bedrooms-mobile.mp4?v=1',
      accent: '#f2a65a', scroll: 1.7,
      eyebrow: 'Para descansar', title: 'Cinco habitaciones',
      body: 'Camas para alojar al grupo completo, hasta 26 personas.'
    },
    {
      id: 'banos', label: 'Baños', still: '/assets/spaces/bathroom.jpg?v=2',
      clip: '/assets/spaces/videos/bathroom.mp4?v=2', clipMobile: '/assets/spaces/videos/bathroom-mobile.mp4?v=2',
      accent: '#f2a65a', scroll: 1.55,
      eyebrow: 'Al lado de las habitaciones', title: 'Baños amplios',
      body: 'Seis baños para que un grupo grande esté cómodo.'
    },
    {
      id: 'piscina', label: 'Piscina', still: '/assets/chalet-piscina.webp',
      clip: '/assets/spaces/videos/pool.mp4?v=2', clipMobile: '/assets/spaces/videos/pool-mobile.mp4?v=1',
      accent: '#f2a65a', scroll: 1.7, linger: .2,
      eyebrow: 'Afuera', title: 'Piscina y terraza',
      body: 'Agua, paisaje y una terraza abierta al Quindío.'
    },
    {
      id: 'asador', label: 'Asador', still: '/assets/spaces/barbecue.jpg',
      clip: '/assets/spaces/videos/barbecue.mp4?v=2', clipMobile: '/assets/spaces/videos/barbecue-mobile.mp4?v=1',
      accent: '#f2a65a', scroll: 1.6,
      eyebrow: 'Junto a la piscina', title: 'Barril y asador',
      body: 'El espacio para cocinar y compartir afuera.'
    },
    {
      id: 'juegos', label: 'Juegos', still: '/assets/spaces/covers/games.webp',
      clip: '/assets/spaces/videos/games.mp4', clipMobile: '/assets/spaces/videos/games-mobile.mp4?v=1',
      accent: '#f2a65a', scroll: 1.65, linger: .18,
      eyebrow: 'Para cerrar el recorrido', title: 'Ping pong y bolirana',
      body: 'La última parada queda para jugar en familia o con amigos.'
    }
  ],
  connectors: []
});

document.querySelector('.hero-tour-cta')?.addEventListener('click', event => {
  event.preventDefault();
  const journey = document.getElementById('recorrido');
  if (!journey) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: journey.offsetTop, behavior: reduce ? 'auto' : 'smooth' });
});
