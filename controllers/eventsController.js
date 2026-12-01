const uuid = require("uuid");
const { Events } = require("../models/model");
const ApiError = require("../error/ApiError");

class EventsController {
  async create(req, res, next) {
    try {
      const { title, desc, day, month, startTime, endTime } = req.body;

      const event = await Events.create({
        id: uuid.v4().replace(/-/g, ""),
        title,
        desc,
        day,
        month,
        startTime,
        endTime,
      });

      return res.status(201).json(event);
    } catch (err) {
      return next(ApiError.internal("Ошибка при создании события"));
    }
  }

  async getAll(req, res, next) {
    try {
      const events = await Events.findAll();
      return res.json(events);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении событий"));
    }
  }

  async getOne(req, res, next) {
    try {
      const { id } = req.params;
      const event = await Events.findOne({ where: { id } });

      if (!event) {
        return next(ApiError.notFound("Событие не найдено"));
      }

      return res.json(event);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении события"));
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { title, desc, day, month, startTime, endTime } = req.body;

      const event = await Events.findOne({ where: { id } });

      if (!event) {
        return next(ApiError.notFound("Событие не найдено"));
      }

      if (req.method === "PUT") {
        event.day = day;
        event.title = title;
        event.desc = desc;
        event.month = month;
        event.startTime = startTime;
        event.endTime = endTime;
      } else if (req.method === "PATCH") {
        if (title !== undefined) event.title = title;
        if (desc !== undefined) event.desc = desc;
        if (day !== undefined) event.day = day;
        if (month !== undefined) event.month = month;
        if (startTime !== undefined) event.startTime = startTime;
        if (endTime !== undefined) event.endTime = endTime;
      }

      await event.save();
      return res.json(event);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении события"));
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const event = await Events.findOne({ where: { id } });

      if (!event) {
        return next(ApiError.notFound("Событие не найдено"));
      }

      await event.destroy();
      return res.json({ message: "Событие успешно удалено" });
    } catch (err) {
      return next(ApiError.internal("Ошибка при удалении события"));
    }
  }
}

module.exports = new EventsController();
