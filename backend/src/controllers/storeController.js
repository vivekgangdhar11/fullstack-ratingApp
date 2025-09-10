const { Store, User, Rating } = require("../models");
const { Op } = require("sequelize");

const createStore = async (req, res) => {
  try {
    const store = await Store.create(req.body);
    res.status(201).json(store);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const listStores = async (req, res) => {
  try {
    const { name, address } = req.query;
    const where = {};

    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };

    const stores = await Store.findAll({
      where,
      include: [
        {
          model: Rating,
          attributes: ["rating"],
          where: req.user ? { userId: req.user.id } : undefined,
          required: false,
        },
      ],
    });

    res.json(stores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getStoreDetails = async (req, res) => {
  try {
    const store = await Store.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: "owner",
          attributes: ["name", "email"],
        },
        {
          model: Rating,
          include: [
            {
              model: User,
              attributes: ["name", "email"],
            },
          ],
        },
      ],
    });

    if (!store) {
      return res.status(404).json({ error: "Store not found" });
    }

    res.json(store);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getStoreStats = async (req, res) => {
  try {
    const store = await Store.findOne({
      where: {
        ownerId: req.user.id,
      },
      include: [
        {
          model: Rating,
          include: [
            {
              model: User,
              attributes: ["name", "email"],
            },
          ],
        },
      ],
    });

    if (!store) {
      return res.status(404).json({ error: "Store not found" });
    }

    res.json(store);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createStore,
  listStores,
  getStoreDetails,
  getStoreStats,
};
