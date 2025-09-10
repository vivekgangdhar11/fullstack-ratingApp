const { Rating, Store } = require("../models");
const { Op } = require("sequelize");

const submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    // Check if user has already rated this store
    let existingRating = await Rating.findOne({
      where: {
        userId,
        storeId,
      },
    });

    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();
    } else {
      existingRating = await Rating.create({
        userId,
        storeId,
        rating,
      });
    }

    // Update store average rating
    const ratings = await Rating.findAll({
      where: { storeId },
      attributes: ["rating"],
    });

    const average =
      ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;

    await Store.update({ averageRating: average }, { where: { id: storeId } });

    res.json(existingRating);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getUserRatings = async (req, res) => {
  try {
    const ratings = await Rating.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Store,
          attributes: ["name", "address"],
        },
      ],
    });

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  submitRating,
  getUserRatings,
};
