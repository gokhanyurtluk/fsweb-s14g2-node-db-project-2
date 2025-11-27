const db = require("../../data/db-config");

const getAll = async () => {
  // HOKUS POKUS
  const carsTable = db('cars');
  return await carsTable;
}

const getById = () => {
  // HOKUS POKUS
}

const create = () => {
  // HOKUS POKUS
}

module.exports = {
  getAll,
  getById,
  create

}
