const uuid = require("uuid");
const { Parental } = require("../models/model");
const ApiError = require("../error/ApiError");

class ParentalController {
  async create(req, res, next) {
    try {
      const { icon, name, phone, childClass, childName } = req.body;

      const parental = await Parental.create({
        id: uuid.v4().replace(/-/g, ""),
        icon,
        name,
        phone,
        childClass,
        childName,
      });

      return res.status(201).json(parental);
    } catch (err) {
      return next(ApiError.internal("Ошибка при добавлении родителя"));
    }
  }

  async getAll(req, res, next) {
    try {
      const parental = await Parental.findAll();
      return res.json(parental);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении родителей"));
    }
  }

  async getOne(req, res, next) {
    try {
      const { id } = req.params;
      const parental = await Parental.findOne({ where: { id } });

      if (!parental) {
        return next(ApiError.notFound("Родитель не найден"));
      }

      return res.json(parental);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении родителя"));
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { icon, name, phone, childClass, childName } = req.body;

      const parental = await Parental.findOne({ where: { id } });

      if (!parental) {
        return next(ApiError.notFound("Родитель не найден"));
      }

      if (req.method === "PUT") {
        parental.icon = icon;
        parental.name = name;
        parental.phone = phone;
        parental.childClass = childClass;
        parental.childName = childName;
      } else if (req.method === "PATCH") {
        if (icon !== undefined) parental.icon = icon;
        if (name !== undefined) parental.name = name;
        if (phone !== undefined) parental.phone = phone;
        if (childClass !== undefined) parental.childClass = childClass;
        if (childName !== undefined) parental.childName = childName;
      }

      await parental.save();
      return res.json(parental);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении данных родителя"));
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const parental = await Parental.findOne({ where: { id } });

      if (!parental) {
        return next(ApiError.notFound("Родитель не найден"));
      }

      await parental.destroy();
      return res.json({ message: "Запись успешно удалена" });
    } catch (err) {
      return next(ApiError.internal("Ошибка при удалении записи"));
    }
  }
}

module.exports = new ParentalController();
