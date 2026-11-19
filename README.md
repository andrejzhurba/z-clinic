# Клініки «Z» — сайт сети клиник эстетической стоматологии

Многостраничный сайт для конверсии трафика из Facebook/Instagram в заявки на отбеливание зубов.
**Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · React Hook Form + Zod · Meta Pixel.**

> **Локаль:** контент, UI-строки и метаданные — на украинском (`lang="uk"`), филиалы — в Киеве,
> валюта — ₴, телефон — `+380 (XX) XXX-XX-XX`. Карты филиалов — стилизованные SVG-заглушки
> (улицы, Днепр, метро, пин клиники) без внешних iframe; кнопки маршрута ведут в Яндекс/Google Maps.

## Запуск

```bash
npm install
cp .env.example .env.local   # заполните переменные (можно оставить пустыми для разработки)
npm run dev                  # http://localhost:3000
```

Продакшен-сборка:

```bash
npm run build && npm start
```

## Переменные окружения (`.env.local`)

| Переменная | Назначение |
|---|---|
| `NEXT_PUBLIC_META_PIXEL_ID` | ID пикселя Meta из Events Manager. Пусто — пиксель не грузится. |
| `TELEGRAM_BOT_TOKEN` | Токен бота для уведомлений о заявках (`/api/leads`). |
| `TELEGRAM_CHAT_ID` | Chat id получателя уведомлений. |
| `CRM_WEBHOOK_URL` | Опционально: JSON заявки дублируется в этот вебхук (CRM). |
| `NEXT_PUBLIC_SITE_URL` | Канонический домен для `sitemap.xml` / `robots.txt`. |

## Подключение Meta Pixel

1. Создайте пиксель в Events Manager → скопируйте ID.
2. Положите ID в `NEXT_PUBLIC_META_PIXEL_ID` и пересоберите проект.
3. События (код в `src/lib/meta-pixel.ts`):

| Событие | Когда отправляется | Параметры |
|---|---|---|
| `PageView` | загрузка страницы + каждый SPA-переход | `url` |
| `ViewContent` | открытие `/services`, клик/просмотр видео-кейсов | `content_name` |
| `Lead` | **строго после успешной отправки формы** (до редиректа на `/thank-you`) | `content_name`, `value`, `currency=RUB` |
| `Contact` | клик по телефону, WhatsApp или Telegram | `content_name`, `content_category` |

4. Для точной атрибуции UTM-метки (`utm_*`, `fbclid`) сохраняются в `localStorage` (`src/lib/utm.ts`) и уходят вместе с заявкой на `/api/leads`.

## Заявки (`/api/leads`)

`POST` с телом `{ name, phone, service, branch, attribution, pageUrl }`:
1. Серверная валидация Zod.
2. Логирование на сервере (заявки не теряются при недоступности внешних сервисов).
3. Уведомление в Telegram Bot API (если заданы `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`).
4. Дублирование JSON в `CRM_WEBHOOK_URL` (если задан).

## Структура

```
src/
  app/
    page.tsx            # главная
    services/           # услуги и цены + сравнение + FAQ
    technologies/       # оборудование, этапы, сертификаты
    results/            # кейсы до/после, видео, отзывы
    contacts/           # филиалы, карты, маршруты
    thank-you/          # страница благодарности (noindex)
    api/leads/          # приём заявок → Telegram + CRM
  components/
    booking/            # модалка записи + форма (RHF+Zod, маска телефона)
    analytics/          # Meta Pixel, UTM-захват, ViewContent
    media/              # вертикальный видео-плеер 9:16, слайдер До/После
    home|services|reviews|branches|layout|ui/
  lib/                  # data.ts (весь контент), meta-pixel, utm, phone
```

## Медиа-плейсхолдеры

Фото и видео — сгенерированные заглушки (`public/media/`, скрипт `scripts/gen-media.mjs` + ffmpeg).
Замените на реальные материалы клиники, сохранив имена файлов:

- `hero-smile.svg` — визуал hero;
- `before-N.svg` / `after-N.svg` — кейсы «до/после» (4:3);
- `poster-N.svg` — постеры вертикальных видео;
- `reel-N.mp4` — вертикальные видео 9:16 (замените на реальные Reels, ≤ 1 МБ каждый).

## Дизайн-система

- Палитра (светлая тема «Clean Aesthetic & Medical Luxury»): фоны `#F8FAFC`/`#FFFFFF` (чередование секций), карточки белые + рамка `#E2E8F0` + тень `0 10px 30px -10px rgba(15,23,42,.06)`, заголовки `#0F172A`, вторичный текст `#475569`, акцент — янтарь-шампань `#B4861C` (белый текст в кнопках), медицинский голубой `#0284C7`. Футер — графит `#0F172A` как визуальный якорь; стилизованные карты филиалов остаются тёмными (акцент внутри белых карточек).
- Типографика: Manrope (заголовки) + Inter (текст), кириллица включена.
- Mobile-first: липкая нижняя панель «Записаться + мессенджеры», bottom-sheet модалка, формы ≤ 10 секунд до отправки.

> Имеются противопоказания. Необходима консультация специалиста. (Все цены, адреса и отзывы — демонстрационные плейсхолдеры.)
