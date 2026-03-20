const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController.js');


//rota para obter musica por id
router.get('/', musicController.getMusic);
//rota para criar nova musica
router.post('/', musicController.createMusic);
//rota para atualizar musica
router.put('/:id', musicController.updateMusic);
// rota para deletar musica
router.delete('/:id', musicController.deleteMusic);

module.exports = router;