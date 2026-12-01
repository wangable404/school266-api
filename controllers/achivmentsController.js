const uuid = require("uuid");
const { Achivments } = require("../models/model");
const ApiError = require("../error/ApiError");
const imagekit = require("../services/imagekit");

class AchivmentsController {
  async create(req, res, next) {
    try {
      const { title, desc, date } = req.body;

      if (!req.files || !req.files.img) {
        return next(ApiError.badRequest("Картинка не загружена"));
      }

      const image = req.files.img;

      const result = await imagekit.upload({
        file: image.data,
        fileName: `${uuid.v4()}-${image.name}`,
        folder: "/achivments",
      });

      const achivment = await Achivments.create({
        id: uuid.v4().replace(/-/g, ""),
        title,
        desc,
        date,
        img: result.url,
      });

      return res.status(201).json(achivment);
    } catch (err) {
      return next(ApiError.internal("Ошибка при создании достижения"));
    }
  }

  async getAll(req, res, next) {
    try {
      const achivments = await Achivments.findAll();
      return res.json(achivments);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении достижений"));
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { title, desc, date } = req.body;

      const achivment = await Achivments.findByPk(id);
      if (!achivment) {
        return next(ApiError.notFound("Достижение не найдено"));
      }

      const updatedData = { title, desc, date };

      if (req.files && req.files.img) {
        const image = req.files.img;
        const result = await imagekit.upload({
          file: image.data,
          fileName: `${uuid.v4()}-${image.name}`,
          folder: "/achivments",
        });
        updatedData.img = result.url;
      }

      await achivment.update(updatedData);

      return res.json(achivment);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении достижения"));
    }
  }

  async partialUpdate(req, res, next) {
    try {
      const { id } = req.params;
      const achivment = await Achivments.findByPk(id);

      if (!achivment) {
        return next(ApiError.notFound("Достижение не найдено"));
      }

      const updateData = { ...req.body };

      if (req.files && req.files.img) {
        const image = req.files.img;
        const result = await imagekit.upload({
          file: image.data,
          fileName: `${uuid.v4()}-${image.name}`,
          folder: "/achivments",
        });
        updateData.img = result.url;
      }

      await achivment.update(updateData);

      return res.json(achivment);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении достижения"));
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;

      const achivment = await Achivments.findByPk(id);
      if (!achivment) {
        return next(ApiError.notFound("Достижение не найдено"));
      }

      if (achivment.img && process.env.IMAGEKIT_URL_ENDPOINT) {
        const prefix = `${process.env.IMAGEKIT_URL_ENDPOINT.replace(/\/$/, "")}/`;
        const filePath = achivment.img.replace(prefix, "");
        await imagekit.deleteFile(filePath).catch((err) => {
          console.warn("ImageKit delete warning:", err.message);
        });
      }

      await achivment.destroy();

      return res.json({ message: "Достижение успешно удалено" });
    } catch (err) {
      return next(ApiError.internal("Ошибка при удалении достижения"));
    }
  }
}

module.exports = new AchivmentsController();
