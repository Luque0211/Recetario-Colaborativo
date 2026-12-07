import prisma from '../config/prisma.js';

export const toggleFavorito = async (req, res) => {
  try {
    const usuarioId = req.userId;
    const recetaId = Number(req.params.recetaId);

    if (Number.isNaN(recetaId)) {
      return res.status(400).json({ error: 'ID de receta inválido.' });
    }

    const receta = await prisma.receta.findUnique({ where: { id: recetaId } });
    if (!receta) {
      return res.status(404).json({ error: 'La receta no existe.' });
    }

    const existente = await prisma.favorito.findFirst({
      where: { usuarioId, recetaId }
    });

    if (existente) {
      await prisma.favorito.delete({
        where: { id: existente.id }
      });
      return res.json({ favorito: false, message: 'Eliminada de favoritos.' });
    }

    await prisma.favorito.create({
      data: { usuarioId, recetaId }
    });

    return res.status(201).json({ favorito: true, message: 'Agregada a favoritos.' });
  } catch (error) {
    console.error('Error en toggleFavorito:', error);
    res.status(500).json({ error: 'Error al actualizar favoritos.' });
  }
};

export const getMisFavoritos = async (req, res) => {
  try {
    const usuarioId = req.userId;

    const favoritos = await prisma.favorito.findMany({
      where: { usuarioId },
      include: {
        receta: {
          include: {
            usuario: { select: { id: true, nombre: true } },
            categoria: true,
            ingredientes: {
              include: { ingrediente: true }
            },
            _count: { select: { favoritos: true } }
          }
        }
      }
    });

    res.json(favoritos.map((fav) => fav.receta));
  } catch (error) {
    console.error('Error en getMisFavoritos:', error);
    res.status(500).json({ error: 'Error al obtener los favoritos.' });
  }
};