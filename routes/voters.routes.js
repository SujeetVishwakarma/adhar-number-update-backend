const express = require('express');
const router = express.Router();

const {
  getVoters,
  addVoter
} = require('../controllers/voters.controller');

router.get('/', getVoters);
router.post('/add', addVoter);

module.exports = router;
