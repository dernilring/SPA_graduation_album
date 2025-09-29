
import {
  HomePage,
  AboutPage,
  UsersPage,
  UserPage,
  AlbumPage,
  NotFoundPage,
  loadImagesFromAlb
} from './renderer.js'

const URL = "https://jsonplaceholder.typicode.com/photos";
const routes = [
  { check: (path) => path === '/', render: HomePage },
  { check: (path) => path === '/about', render: AboutPage },
  { check: (path) => path === '/users', render: UsersPage },
  {
    check: (path) => path.startsWith('/users/') && !isNaN(+path.split('/').at(-1)),
    render: UserPage,
  },
  {
    check: (path) => path.startsWith('/albums/') && !isNaN(+path.split('/').at(-1)),
    render: AlbumPage,
  },
  { check: () => true, render: NotFoundPage },
]

function loadPage(hash) {
  const path = hash.replace(/^#/, '') || '/'
  const route = routes.find(r => r.check(path))
  route.render()
}


loadPage(window.location.hash)
window.addEventListener('hashchange', () => loadPage(window.location.hash))

window.addEventListener('scroll', () => {
  if (!window.location.hash.startsWith('#/albums/')) return;

  const scrollPosition = window.scrollY + window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  const threshold = 100;

  if (scrollPosition >= pageHeight - threshold) {
    const container = document.getElementById('image-container');
    if (container && window.currentPhotos && window.currentPhotoIndex < window.currentPhotos.length) {
      loadImagesFromAlb(5);
    }
  }
});

