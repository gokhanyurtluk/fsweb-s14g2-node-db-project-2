const express = require("express")

const server = express()

// SİHRİNİZİ GÖSTERİN
server.use(express.json());

const apiCars = require('./cars/cars-router');
 
server.use('/api/cars', apiCars);

module.exports = server


