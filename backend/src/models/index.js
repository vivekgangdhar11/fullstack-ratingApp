const User = require("./User");
const Store = require("./Store");
const Rating = require("./Rating");

// Store Owner relationship
Store.belongsTo(User, { as: "owner", foreignKey: "ownerId" });
User.hasMany(Store, { as: "ownedStores", foreignKey: "ownerId" });

// Ratings relationships
Rating.belongsTo(User, { foreignKey: "userId" });
Rating.belongsTo(Store, { foreignKey: "storeId" });
User.hasMany(Rating, { foreignKey: "userId" });
Store.hasMany(Rating, { foreignKey: "storeId" });

module.exports = {
  User,
  Store,
  Rating,
};
