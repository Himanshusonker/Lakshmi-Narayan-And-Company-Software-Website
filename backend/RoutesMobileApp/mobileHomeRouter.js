const express = require('express');
const router = express.Router();

const {
  getMobileHome,
} = require('../controllersMobileApp/mobileHomeController');

router.get('/', getMobileHome);

module.exports = router;