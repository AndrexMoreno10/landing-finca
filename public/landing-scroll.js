mountScrollWorld(document.getElementById('recorrido'), {
  hint: 'Desliza para recorrer',
  nav: false,
  atmosphere: false,
  diveScroll: 1.5,
  crossfade: .2,
  sections: [
    {
      id: 'bienvenida', label: 'Chalet', still: '/assets/chalet-atardecer.webp',
      accent: '#f2a65a', scroll: 1.35,
      title: 'Chalet para compartir en el Quindío.',
      body: 'Desliza para entrar a la finca y recorrer cada espacio con los videos reales.',
      tags: ['Pueblo Tapao', 'Hasta 26 personas']
    },
    {
      id: 'piscina', label: 'Piscina', still: '/assets/chalet-piscina.webp',
      clip: '/assets/spaces/videos/pool.mp4?v=2', accent: '#f2a65a', scroll: 1.7, linger: .2,
      title: 'La piscina abre el recorrido.',
      body: 'Una terraza para disfrutar el paisaje y compartir la tarde.',
      tags: ['Piscina', 'Terraza']
    },
    {
      id: 'sala', label: 'Sala', still: '/assets/spaces/living.jpg',
      clip: '/assets/spaces/videos/living-v3.mp4', accent: '#f2a65a', scroll: 1.55,
      title: 'Entra a la sala.',
      body: 'El punto de encuentro para conversar y descansar dentro de la casa.',
      tags: ['Sala de estar']
    },
    {
      id: 'habitaciones', label: 'Habitaciones', still: '/assets/spaces/bedrooms.jpg?v=2',
      clip: '/assets/spaces/videos/bedrooms.mp4?v=3', accent: '#f2a65a', scroll: 1.7,
      title: 'Espacios para descansar.',
      body: 'Cinco habitaciones preparadas para alojar a todo el grupo.',
      tags: ['5 habitaciones', 'Hasta 26 personas']
    },
    {
      id: 'juegos', label: 'Juegos', still: '/assets/spaces/covers/games.webp',
      clip: '/assets/spaces/videos/games.mp4', accent: '#f2a65a', scroll: 1.65,
      title: 'La zona para compartir.',
      body: 'Ping pong, bolirana y tiempo para jugar entre amigos o en familia.',
      tags: ['Ping pong', 'Bolirana']
    },
    {
      id: 'llegada', label: 'Llegada', still: '/assets/spaces/parking.jpg?v=2',
      clip: '/assets/spaces/videos/parking.mp4?v=2', accent: '#f2a65a', scroll: 1.6,
      title: 'Una llegada directa al chalet.',
      body: 'El recorrido también te muestra el acceso y la zona de parqueadero.',
      tags: ['Llegada', 'Parqueadero']
    },
    {
      id: 'asador', label: 'Asador', still: '/assets/spaces/barbecue.jpg',
      clip: '/assets/spaces/videos/barbecue.mp4?v=2', accent: '#f2a65a', scroll: 1.6, linger: .18,
      title: 'Ahora sí, conoce el resto.',
      body: 'Al terminar el recorrido continúas hacia las fechas, la ubicación y la información de tu estadía.',
      tags: ['Asador', 'Chalet Giraldo']
    }
  ],
  connectors: []
});
