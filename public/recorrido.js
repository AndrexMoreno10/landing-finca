mountScrollWorld(document.getElementById('world'), {
  brand: { name: 'Chalet Giraldo', href: '/' },
  cta: { label: 'Ver disponibilidad', href: '/#availability' },
  hint: 'Desliza para recorrer',
  nav: true,
  atmosphere: false,
  diveScroll: 1.55,
  crossfade: .2,
  sections: [
    {
      id: 'llegada', label: 'Llegada', still: '/assets/spaces/parking.jpg?v=2',
      clip: '/assets/spaces/videos/parking.mp4?v=2', accent: '#f2a65a', scroll: 1.65,
      title: 'Así comienza tu llegada.', body: 'Entra al chalet y empieza a descubrir cada espacio de la finca.',
      tags: ['Pueblo Tapao', 'Quindío']
    },
    {
      id: 'piscina', label: 'Piscina', still: '/assets/spaces/covers/pool.webp',
      clip: '/assets/spaces/videos/pool.mp4?v=2', accent: '#f2a65a', scroll: 1.7, linger: .2,
      title: 'La piscina abre el recorrido.', body: 'Una terraza para disfrutar el paisaje y compartir la tarde.',
      tags: ['Piscina', 'Terraza']
    },
    {
      id: 'sala', label: 'Sala', still: '/assets/spaces/living.jpg',
      clip: '/assets/spaces/videos/living-v3.mp4', accent: '#f2a65a', scroll: 1.55,
      title: 'Entra a la sala.', body: 'El punto de encuentro para conversar y descansar dentro de la casa.',
      tags: ['Sala de estar']
    },
    {
      id: 'habitaciones', label: 'Habitaciones', still: '/assets/spaces/bedrooms.jpg?v=2',
      clip: '/assets/spaces/videos/bedrooms.mp4?v=3', accent: '#f2a65a', scroll: 1.7,
      title: 'Espacios para descansar.', body: 'Cinco habitaciones preparadas para alojar a todo el grupo.',
      tags: ['5 habitaciones', 'Hasta 26 personas']
    },
    {
      id: 'juegos', label: 'Juegos', still: '/assets/spaces/covers/games.webp',
      clip: '/assets/spaces/videos/games.mp4', accent: '#f2a65a', scroll: 1.65,
      title: 'La zona para compartir.', body: 'Ping pong, bolirana y tiempo para jugar entre amigos o en familia.',
      tags: ['Ping pong', 'Bolirana']
    },
    {
      id: 'asador', label: 'Asador', still: '/assets/spaces/barbecue.jpg',
      clip: '/assets/spaces/videos/barbecue.mp4?v=2', accent: '#f2a65a', scroll: 1.65, linger: .18,
      title: 'Termina el recorrido a tu ritmo.', body: 'Consulta tus fechas y planea una estadía para disfrutar todos estos espacios.',
      tags: ['Asador', 'Reserva directa'],
      cta: { primary: { label: 'Ver disponibilidad', href: '/#availability' } }
    }
  ],
  connectors: []
});
