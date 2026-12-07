import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function BotonFavorito({ recetaId, inicialEsFavorito = false, onToggle }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [esFavorito, setEsFavorito] = useState(inicialEsFavorito);
  const [cargando, setCargando] = useState(false);

  const handleToggle = async (e) => {
    e.stopPropagation(); // Evita que al hacer clic en una tarjeta se abra el detalle si está envuelta en un click

    if (!user) {
      navigate('/login');
      return;
    }

    if (cargando) return;
    setCargando(true);

    try {
      const token = localStorage.getItem('token');
      const { data } = await api.post(
        `/favoritos/${recetaId}`,
        {},
        {
          withCredentials: true,
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        }
      );

      setEsFavorito(data.favorito);
      if (onToggle) onToggle(recetaId, data.favorito);
    } catch (error) {
      console.error('Error al actualizar favorito:', error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={cargando}
      aria-label={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
        esFavorito
          ? 'bg-orange-100 text-orange-600 hover:bg-orange-200'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      <span>{esFavorito ? '♥' : '♡'}</span>
      <span>{esFavorito ? 'Favorito' : 'Guardar'}</span>
    </button>
  );
}