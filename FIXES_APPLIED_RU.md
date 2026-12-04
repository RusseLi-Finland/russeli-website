# Исправления RusseLi Stage 24

В исправленной копии:

- исправлен путь к фону `.banner` в CSS;
- 404-страница больше не зависит от отсутствующего `/css/site.css`;
- исправлена структура страницы Sport без вложенного `<main>`;
- исправлен режим English: блочные элементы сохраняют правильный `display`;
- добавлены английские тексты для страниц Sport, Active Together, Projects, Support и Contact;
- устранено дублирование подписей на странице сотрудничества;
- добавлены локализуемые заголовки страниц, canonical URL и Open Graph/Twitter metadata;
- добавлены индивидуальные meta descriptions и изображения для социальных превью;
- вынесена загрузка Google Fonts из CSS `@import` в `<head>` с preconnect;
- добавлены защитные HTTP-заголовки в `public/_headers`;
- версия Node.js указана в `package.json`, версия Astro закреплена точно;
- локальный QA-скрипт оставляет установку зависимостей через `npm install`.

Полную Astro-сборку нужно выполнить на машине с доступом к npm registry:

```powershell
npm install
npm run build
```

В текущем окружении npm registry недоступен, поэтому lock-файл автоматически создать не удалось.
