import { fetchUsers, fetchUser, fetchAlbumsByUser, fetchPhotosByAlbum, fetchDynamicAboutContent } from './api.js';

export function HomePage() {
  document.body.innerHTML = `
    <nav>
      <a href='#/about'>О нас</a>
      <a href='#/users'>Выпускники</a>
    </nav>
    <main class="home-heading">
      <h1>🎓 Выпускной альбом 2025</h1>
      <p>Сохраним воспоминания навсегда — листай альбом и вспоминай лучшие моменты!</p>
    </main>
  `;
}


export async function AboutPage() {
  const content = await fetchDynamicAboutContent();
  document.body.innerHTML = '<a href="#/">Главная</a>' + content;
}

export async function UsersPage() {
  const users = await fetchUsers();
  if (!users) {
    document.body.innerHTML = '<p>Не удалось загрузить пользователей</p>';
    return;
  }

  document.body.innerHTML = `
    <a href="#/">На главную</a>
    <h1>Выпускники</h1>
    <ul>
      ${users.map(u => `<li><a href="#/users/${u.id}">${u.name}</a></li>`).join("")}
    </ul>`;
}

export async function UserPage() {
  const userId = +window.location.hash.split("/").at(-1);
  const user = await fetchUser(userId);
  const albums = await fetchAlbumsByUser(userId);

  if (!user) return;

  document.body.innerHTML = `
    <a href="#/users">К выпускникам</a>
    <h2>Альбом ${user.name}</h2>
    <ul>
      ${albums.map(al => `<li><a href="#/albums/${al.id}">${al.title}</a></li>`).join("")}
    </ul>
  `;
}

export async function AlbumPage() {
  const albumId = +window.location.hash.split("/").at(-1);
  const photos = await fetchPhotosByAlbum(albumId);

  document.body.innerHTML = `
    <a href="#/users">← К выпускникам</a>
    <h2>Альбом #${albumId}</h2>
    <div id="image-container" style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; max-width: 70vw; margin: 0 auto;">
    </div>
  `;

  window.currentPhotos = photos;
  window.currentPhotoIndex = 0;

  loadImagesFromAlb(20);
}

export function loadImagesFromAlb(size = 20) {
  const container = document.getElementById('image-container');
  if (!container || !window.currentPhotos) return;

  const start = window.currentPhotoIndex || 0;
  const end = Math.min(start + size, window.currentPhotos.length);

  if (start >= end) return;

  const photosToLoad = window.currentPhotos.slice(start, end);

  photosToLoad.forEach(photo => {
    const img = document.createElement('img');
    img.src = photo.thumbnailUrl;
    img.alt = photo.title;
    img.style.width = '250px';
    img.style.height = '250px';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '10px';
    container.appendChild(img);
  });

  window.currentPhotoIndex = end;
  return end < window.currentPhotos.length;
}

export function NotFoundPage() {
  document.body.innerHTML = "<h1>not found</h1>" + '<a href="#/">Главная</a>';
}

export function showError404() {
  document.body.innerHTML = `
    <div style="text-align: center; padding: 50px;">
      <h1>404 — Страница не найдена</h1>
      <p>Извините, запрашиваемый ресурс отсутствует.</p>
      <a href="/" style="color: blue; text-decoration: none;">Вернуться на главную</a>
    </div>
  `;
}
