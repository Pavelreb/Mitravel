# Mitravel — лендинг о путешествиях

Адаптивный лендинг о путешествиях с полноэкранным hero-блоком, видеоплеерами, слайдерами и формой подписки. Полностью на русском языке.

**Демо:** [pavelreb.github.io/Mitravel](https://pavelreb.github.io/Mitravel/)

| Десктоп | Мобильная версия |
|---|---|
| ![Десктопная версия](screenshots/desktop.jpg) | ![Мобильная версия](screenshots/mobile.jpg) |

## Возможности

- Полноэкранный первый экран с каскадной анимацией при загрузке
- Видеоплееры с модальными окнами (Video.js): пауза при закрытии, крестик, Esc, клик по затемнению
- Слайдеры фотографий и видео со свайпом и стрелками на всех устройствах (Swiper)
- Плавный скролл к секциям из меню, плавающая кнопка меню и кнопка «наверх»
- Появление секций при прокрутке, параллакс фонов, ховер-эффекты карточек
- Адаптивная вёрстка: корректное отображение от 320 px до широких мониторов
- Оптимизированные медиа: изображения и видео сжаты (109 МБ → 25 МБ) без видимой потери качества
- Доступность: фокус-стили, поддержка `prefers-reduced-motion`, осмысленные alt-тексты
- Open Graph мета-теги для превью при шаринге

## Скриншоты секций

| | |
|---|---|
| ![Первый экран](screenshots_sections/01_intro.png) | ![Станьте профи](screenshots_sections/02_become.png) |
| ![Избранные истории](screenshots_sections/03_stories.png) | ![Избранные видео](screenshots_sections/04_videos.png) |
| ![Подписка](screenshots_sections/05_subscribe.png) | ![Вдохновение](screenshots_sections/06_inspirations.png) |
| ![Подвал](screenshots_sections/07_footer.png) | ![Мобильный первый экран](screenshots_sections/mobile_intro.png) |

## Стек

HTML5 · CSS3 (Flexbox, Grid, медиазапросы, clamp) · JavaScript · Swiper · Video.js

## Запуск локально

Проект не требует сборки — достаточно открыть `index.html` в браузере или запустить любой статический сервер:

```bash
# например, через VS Code + Live Server, или:
npx serve .
```

Список всех доработок с обоснованиями — в [CHANGES.md](CHANGES.md).

---

# Mitravel — Travel Landing Page

Responsive travel landing page with a fullscreen hero section, video players, sliders and a newsletter form.

**Live demo:** [pavelreb.github.io/Mitravel](https://pavelreb.github.io/Mitravel/)

## Features

- Fullscreen hero with staggered load animation
- Video players in modals (Video.js): pause on close, Esc and overlay click support
- Photo and video sliders with touch swipe and navigation arrows on all devices (Swiper)
- Smooth anchor scrolling, floating menu button and back-to-top button
- Scroll-reveal animations, background parallax, card hover effects
- Responsive layout from 320 px to widescreen monitors
- Optimized media: images and videos compressed (109 MB → 25 MB)
- Accessibility: focus-visible styles, `prefers-reduced-motion` support, meaningful alt texts
- Open Graph meta tags for share previews

## Tech stack

HTML5 · CSS3 (Flexbox, Grid, media queries, clamp) · JavaScript · Swiper · Video.js

## Run locally

No build step required — open `index.html` in a browser or use any static server:

```bash
npx serve .
```
