const express = require('express');
const controller = require('../controllers/equipamentosController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.get('/', controller.listar);
router.post('/', controller.criar);

module.exports = router;