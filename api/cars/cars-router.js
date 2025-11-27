// HOKUS POKUS
const express = require('express');
const { getAll } = require('./cars-model');
const router =  express.Router();

router.get('/', async (req, res) => {
    const cars = await getAll();
    return res.json(cars);
})

module.exports = router;

