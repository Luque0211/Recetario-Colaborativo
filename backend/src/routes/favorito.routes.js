import { Router } from 'express';
import { toggleFavorito, getMisFavoritos } from '../controllers/favorito.controller.js';
import { verificarToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', verificarToken, getMisFavoritos);
router.post('/:recetaId', verificarToken, toggleFavorito);

export default router;