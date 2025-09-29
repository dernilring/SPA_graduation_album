import { showError404 } from "./renderer.js";


const BASE = 'https://jsonplaceholder.typicode.com';

export async function fetchUsers() {
  return await fetchErrors('/users');
}

export async function fetchUser(userId) {
  return await fetchErrors(`/users/${userId}`);
}

export async function fetchAlbumsByUser(userId) {
  return await fetchErrors(`/albums?userId=${userId}`);
}

export async function fetchPhotosByAlbum(albumId) {
  return await fetchErrors(`/photos?albumId=${albumId}`);
}

export async function fetchDynamicAboutContent() {

  const users = await fetchUsers();
  if (!users) return "<p>Не удалось загрузить выпускников :(</p>";

  const messages = [
    "Спасибо за эти незабываемые 11 лет вместе!",
    "Буду скучать по каждому из вас. Это было лучшее время!",
    "Вы — моя вторая семья. Удачи нам всем!",
    "Как же грустно прощаться... Надеюсь, мы ещё увидимся!",
    "С этими людьми я вырос(ла). Спасибо за всё!",
    "Школа закончилась, но дружба — навсегда.",
    "Каждый из вас — часть моего сердца.",
    "До новых встреч, выпуск 2025 💫",
    "Никогда не забуду наши безумные уроки и перемены!"
  ];

  const renderedUsers = users.map(user => {
    const message = messages[Math.floor(Math.random() * messages.length)];
    return `
      <div class="user-message">
        <h3>${user.name}</h3>
        <p>«${message}»</p>
      </div>
    `;
  }).join("");

  return `
    <a href="#/">← На главную</a>
    <h2>О проекте</h2>
    <p>Этот сайт — наш виртуальный выпускной альбом. Здесь — фотографии, воспоминания и немного тепла от каждого выпускника.</p>
    <div class="messages">${renderedUsers}</div>
  `;
}



export async function fetchErrors(url) {
  try {
    const response = await fetch(`${BASE}${url}`);
    if (response.status === 404) {
      showError404();
      return null;
    }
    if (!response.ok) {
      throw new Error(`Ошибка загрузки:${response.status}`)
    }
    return await response.json();
  }
  catch (error) {
    console.log('Ошибка запроса: ', error);
    return null;
  }
}


