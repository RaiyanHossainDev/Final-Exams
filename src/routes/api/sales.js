const express = require('express');
const { sales } = require('../../controllers/salesController');
const salesRoute = express.Router();

salesRoute.post('/', sales);

module.exports = salesRoute;