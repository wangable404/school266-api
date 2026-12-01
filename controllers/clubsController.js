const uuid = require("uuid");
const { Clubs } = require("../models/model");
const ApiError = require("../error/ApiError");

class ClubsController {
  async create(req, res, next) {
    try {
      const { icon, title, week, time } = req.body;

      const club = await Clubs.create({
        id: uuid.v4().replace(/-/g, ""),
        title,
        week,
        time,
        icon,
      });

      return res.status(201).json(club);
    } catch (err) {
      return next(ApiError.internal("Ошибка при создании кружка"));
    }
  }

  async getAll(req, res, next) {
    try {
      const clubs = await Clubs.findAll();
      return res.json(clubs);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении кружков"));
    }
  }

  async getOne(req, res, next) {
    try {
      const { id } = req.params;
      const club = await Clubs.findOne({ where: { id } });

      if (!club) {
        return next(ApiError.notFound("Кружок не найден"));
      }

      return res.json(club);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении кружка"));
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { icon, title, week, time } = req.body;

      const club = await Clubs.findOne({ where: { id } });

      if (!club) {
        return next(ApiError.notFound("Кружок не найден"));
      }

      if (req.method === "PUT") {
        club.icon = icon;
        club.title = title;
        club.week = week;
        club.time = time;
      } else if (req.method === "PATCH") {
        if (icon !== undefined) club.icon = icon;
        if (title !== undefined) club.title = title;
        if (time !== undefined) club.time = time;
        if (week !== undefined) club.week = week;
      }

      await club.save();
      return res.json(club);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении кружка"));
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const club = await Clubs.findOne({ where: { id } });

      if (!club) {
        return next(ApiError.notFound("Кружок не найден"));
      }

      await club.destroy();
      return res.json({ message: "Кружок успешно удален" });
    } catch (err) {
      return next(ApiError.internal("Ошибка при удалении кружка"));
    }
  }
}

module.exports = new ClubsController();
