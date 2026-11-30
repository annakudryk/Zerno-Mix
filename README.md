# Zerno.Mix

Zerno.Mix — сайт для поціновувачів кави: тут можна обрати готовий мікс або налаштувати власний.

**Сайт:** [zerno-mix.vercel.app](https://zerno-mix.vercel.app)

## Сторінки

- `index.html` — головна сторінка з оглядом пропозиції та відгуками.
- `constructor.html` — конструктор власного кавового міксу.
- `catalog.html` — каталог готових міксів і галерея зі слайдером.
- `contacts.html` — форма зворотного зв’язку та карта.

## Основні функції

- Конструктор налаштовує пропорції арабіки й робусти та розраховує ціну з урахуванням вибраних параметрів.
- Замовлення переходить до форми зворотного зв’язку з автоматично підставленими даними міксу.
- Каталог готових міксів відображається у слайдері.
- Каталог і відгуки завантажуються через `fetch` та `async/await` з `data/mixes.json` і `data/reviews.json`.
- Форма перевіряє введення, зокрема email і телефон за допомогою регулярних виразів (RegExp).
- Темну або світлу тему можна перемикати; вибір зберігається в `localStorage`.

### Як працює замовлення

1. На `constructor.html` користувач обирає пропорції арабіки й робусти, вагу, кількість пачок (1–20), обсмаження, помел і додаткові опції; `updateSummary` розраховує ціну.
2. Кнопка «Замовити мікс» запускає `orderCurrentMix`, яка формує текст замовлення та передає його на `contacts.html` у URL-параметрі `order`.
3. На `contacts.html` скрипт `validation.js` підставляє текст у поле «Повідомлення»; користувач додає ім’я, email і телефон.
4. Форма демонстраційна: перевіряє поля, зокрема email і телефон за RegExp, та показує вікно успіху, але не надсилає дані на сервер — серверної частини немає.

## Технології та інтеграції

- HTML5, Tailwind CSS, JavaScript.
- Бібліотеки з CDN: Swiper 11, Fancybox 5, Typed.js 2.0.12.
- Google Fonts: Instrument Serif і Plus Jakarta Sans.
- Vercel Analytics; Open Graph і Twitter Card метадані для сторінок.

## Структура проєкту

```text
.
├── index.html
├── constructor.html
├── catalog.html
├── contacts.html
├── assets/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   └── js/
│       ├── data-render.js
│       ├── mix.js
│       ├── plugins.js
│       ├── ready-mixes.js
│       ├── theme.js
│       ├── validation.js
│       └── widget.js
├── css/
│   ├── style.css
│   ├── tailwind-input.css
│   └── tailwind.css
├── data/
│   ├── mixes.json
│   └── reviews.json
├── scripts/
│   └── check-links.js
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .htmlvalidate.json
├── package.json
├── tailwind.config.js
├── robots.txt
└── sitemap.xml
```

## Локальний запуск

Потрібен Node.js 22 або новіший. У корені проєкту виконайте:

```bash
npm ci
npm run build:css
npm test
```

Відкрийте сайт через локальний сервер, наприклад Live Server у VS Code. Для `fetch` потрібен сервер: відкриття сторінок через `file://` не працює.

## CI/CD

GitHub Actions запускає job `test`: встановлює залежності, збирає Tailwind CSS, перевіряє HTML через `html-validate` і запускає перевірку локальних посилань. Job `deploy` запускається лише після успішного `test` і деплоїть сайт на Vercel. `VERCEL_TOKEN` зберігається в GitHub Secrets.

## Тестування та якість

Перевірка проводилась через Chrome DevTools. Числові результати Lighthouse у цьому README не наводяться.

## Сервіси штучного інтелекту

GitHub Copilot і Claude.
