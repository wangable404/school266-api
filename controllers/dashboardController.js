const uuid = require("uuid");
const { DashboardStat, DashboardHistory } = require("../models/model");
const ApiError = require("../error/ApiError");

class DashboardController {
  async create(req, res, next) {
    try {
      const { type, count } = req.body;

      if (!type || count === undefined) {
        return next(ApiError.badRequest("Укажите тип и количество"));
      }

      const [dashboard, created] = await DashboardStat.findOrCreate({
        where: { type },
        defaults: {
          id: uuid.v4().replace(/-/g, ""),
          count,
        },
      });

      if (!created) {
        dashboard.count = count;
        await dashboard.save();
      }

      return res.status(201).json(dashboard);
    } catch (err) {
      return next(ApiError.internal("Ошибка при создании карточки"));
    }
  }

  async getAll(req, res, next) {
    try {
      const stats = await DashboardStat.findAll();
      return res.json(stats);
    } catch (err) {
      return next(ApiError.internal("Ошибка при получении статистики"));
    }
  }

  async saveMonthEndStats(req, res, next) {
    try {
      const stats = await DashboardStat.findAll();

      const date = new Date();
      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      for (const stat of stats) {
        await DashboardHistory.create({
          id: uuid.v4().replace(/-/g, ""),
          type: stat.type,
          count: stat.count,
          year,
          month,
        });
      }

      return res.json({
        message: "Данные успешно зафиксированы на конец месяца",
      });
    } catch (err) {
      return next(ApiError.internal("Ошибка при сохранении истории"));
    }
  }

  async updateCount(req, res, next) {
    try {
      const { id } = req.params;
      const { count } = req.body;

      const stat = await DashboardStat.findByPk(id);
      if (!stat) {
        return next(ApiError.notFound("Карточка не найдена"));
      }

      const now = new Date();
      const lastMonth = now.getMonth() === 0 ? 12 : now.getMonth();
      const lastYear =
        now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();

      const lastMonthStat = await DashboardHistory.findOne({
        where: {
          type: stat.type,
          year: lastYear,
          month: lastMonth,
        },
      });

      let percentage = 0;
      if (lastMonthStat && lastMonthStat.count > 0) {
        percentage =
          ((count - lastMonthStat.count) / lastMonthStat.count) * 100;
      }

      await stat.update({
        count,
        percentage_change: percentage,
        updated_at: new Date(),
      });

      return res.json(stat);
    } catch (err) {
      return next(ApiError.internal("Ошибка при обновлении количества"));
    }
  }
}

module.exports = new DashboardController();
