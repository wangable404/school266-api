# School #266 Backend API (Express + Sequelize + ImageKit)

REST API для сайта и административной панели школы №266: управление статистикой дашборда с помесячной историей, достижениями, галереей (через ImageKit), событиями, кружками и родительским комитетом.

## Стек

- Node.js, Express 5
- PostgreSQL, Sequelize
- ImageKit (хранение изображений)
- Express FileUpload
- Docker

## Установка и запуск

1. Установите зависимости:
   ```bash
   npm install
   ```

2. Создайте `.env` на основе `.env.example` и заполните переменные окружения:
   ```bash
   cp .env.example .env
   ```

3. Запустите сервер:
   ```bash
   # разработка
   npm run dev

   # продакшен
   npm start
   ```

### Запуск через Docker

```bash
docker build -t school-266-api .
docker run --env-file .env -p 8000:8000 school-266-api
```

## Основные эндпоинты

Базовый префикс: `/api/v1`

| Ресурс | Методы и пути | Описание |
| --- | --- | --- |
| Дашборд | `GET /dashboard`, `POST /dashboard/create`, `PATCH /dashboard/:id`, `POST /dashboard/save-month` | Карточки статистики и расчёт процента изменений к прошлому месяцу |
| Достижения | `GET /achivments`, `POST /achivments/create`, `PATCH /achivments/:id`, `DELETE /achivments/:id` | Управление достижениями и загрузкой фото в ImageKit |
| Галерея | `GET /gallery`, `POST /gallery/create`, `PUT /gallery/:id`, `DELETE /gallery/:id` | Управление галереей и изображениями в ImageKit |
| События | `GET /events`, `POST /events/create`, `PUT/PATCH /events/:id`, `DELETE /events/:id` | Расписание школьных мероприятий |
| Кружки | `GET /clubs`, `POST /clubs/create`, `PUT/PATCH /clubs/:id`, `DELETE /clubs/:id` | Список и расписание кружков |
| Родители | `GET /parents`, `POST /parents/create`, `PUT/PATCH /parents/:id`, `DELETE /parents/:id` | Контакты родительского комитета |
