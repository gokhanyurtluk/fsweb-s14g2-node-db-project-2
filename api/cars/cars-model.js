const db = require("../../data/db-config");

const getAll = async () => {
  // HOKUS POKUS
  const carsTable = db('cars');
  return await carsTable;
}

const getById = async (id) => {
  // HOKUS POKUS
  const carsTable = db('cars');
  return await carsTable.where('id', id).first();
}

const getByVin = async (vin) => {
  // HOKUS POKUS
  const carsTable = db('cars');
  return await carsTable.where('vin', vin).first();
}

const create = async (car) => {
  // HOKUS POKUS
  const carsDb = db('cars');
  await carsDb.insert(car);
  const createdCar = await getByVin(car.vin);
  return createdCar;

}

const updateCarById = async (id, car) => {
  const carsDB = db('cars');
  await carsDB.where('id', id).update(car);
  const updatedCar = await getById(id);
  return updatedCar;
  }

module.exports = {
  getAll,
  getById,
  getByVin,
  updateCarById,
  create

}
