const express = require('express');
const salesRoute = require('./api/sales');
const routes = express.Router();

routes.use('/sales', salesRoute);

module.exports = routes;