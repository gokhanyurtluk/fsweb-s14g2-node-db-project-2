const { getById, getByVin } = require("./cars-model")

const checkCarId = async (req, res, next) => {
  // HOKUS POKUS
  const car = await getById(req.params.id);
  if(!req.params.id || !car){
    return res.status(404).json({message:`<car id> kimliğine sahip araba bulunamadı`})
  }
  next();
}

const checkCarPayload = (req, res, next) => {
  // HOKUS POKUS
  const requiredFields = ['vin', 'make', 'model', 'mileage', 'title', 'transmission'];
  const missingFields = requiredFields
  .filter(field => !req.body[field]);

  if(missingFields.length > 0) {
    return res.status(400).json({message:`${missingFields[0]} is missing`})
  }
  next();
}

const checkVinNumberValid = (req, res, next) => {
  // HOKUS POKUS
  const vinValidator = require('vin-validator');
  if(vinValidator.validate(req.body.vin) === false) {
   return res.status(400).json({message: `vin ${req.body.vin} is invalid`})
  }
  next();
}

const checkVinNumberUnique = async (req, res, next) => {
  // HOKUS POKUS
  const car = await getByVin(req.body.vin);
  if(car) {
   if(car.id.toString() === req.params.id) {
   next();
   return
  } else {
    return res.status(400).json({message: `vin ${req.body.vin} already exists`})
  }
 }
 next();
};

module.exports = {
  checkCarId,
  checkCarPayload,
  checkVinNumberValid,
  checkVinNumberUnique
}
