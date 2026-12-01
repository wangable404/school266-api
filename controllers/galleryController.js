const uuid = require("uuid");
const { Gallery } = require("../models/model");
const ApiError = require("../error/ApiError");
const imagekit = require("../services/imagekit");

class GalleryController {
  async create(req, res, next) {
    try {
      const { title, desc } = req.body;

      if (!req.files || !req.files.img) {
        return next(ApiError.badRequest("Картинка не загружена"));
      }

      const image = req.files.img;

      const result = await imagekit.upload({
        file: image.data,
        fileName: `${uuid.v4()}-${image.name}`,
        folder: "/gallery",
      });

      const gallery = await Gallery.create({
        id: uuid.v4().replace(/-/g, ""),
        title,
        desc,
        img: result.url,
      });

      return res.status(201).json(gallery);
    } catch (err) {
      return next(ApiError.internal("Ошибка при добавлении в галерею"));
    }
  }

  async getAll(req, res, next) {
    try {
      const gallery = await Gallery.findAll();
      return res.json(gallery);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении галереи"));
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { title, desc } = req.body;

      const gallery = await Gallery.findByPk(id);
      if (!gallery) {
        return next(ApiError.notFound("Элемент галереи не найден"));
      }

      const updatedData = { title, desc };

      if (req.files && req.files.img) {
        const image = req.files.img;
        const result = await imagekit.upload({
          file: image.data,
          fileName: `${uuid.v4()}-${image.name}`,
          folder: "/gallery",
        });
        updatedData.img = result.url;
      }

      await gallery.update(updatedData);

      return res.json(gallery);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении элемента галереи"));
    }
  }

  async partialUpdate(req, res, next) {
    try {
      const { id } = req.params;
      const gallery = await Gallery.findByPk(id);

      if (!gallery) {
        return next(ApiError.notFound("Элемент галереи не найден"));
      }

      const updateData = { ...req.body };

      if (req.files && req.files.img) {
        const image = req.files.img;
        const result = await imagekit.upload({
          file: image.data,
          fileName: `${uuid.v4()}-${image.name}`,
          folder: "/gallery",
        });
        updateData.img = result.url;
      }

      await gallery.update(updateData);

      return res.json(gallery);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении элемента галереи"));
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;

      const gallery = await Gallery.findByPk(id);
      if (!gallery) {
        return next(ApiError.notFound("Элемент галереи не найден"));
      }

      if (gallery.img && process.env.IMAGEKIT_URL_ENDPOINT) {
        const prefix = `${process.env.IMAGEKIT_URL_ENDPOINT.replace(/\/$/, "")}/`;
        const filePath = gallery.img.replace(prefix, "");
        await imagekit.deleteFile(filePath).catch((err) => {
          console.warn("ImageKit delete warning:", err.message);
        });
      }

      await gallery.destroy();

      return res.json({ message: "Элемент галереи успешно удален" });
    } catch (err) {
      return next(ApiError.internal("Ошибка при удалении элемента галереи"));
    }
  }
}

module.exports = new GalleryController();
