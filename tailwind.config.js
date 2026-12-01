// Gera o tailwind.css usado pelo site (antes vinha do CDN e era compilado no navegador).
// Depois de mudar classes no index.html ou no script.js, rode:
//   npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tailwind.css --minify
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './script.js'],
};
