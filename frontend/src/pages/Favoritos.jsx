import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import BotonFavorito from '../components/BotonFavorito';

export default function Favoritos() {
  const [recetas, setRecetas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFavoritos = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await api.get('/favoritos', {
          withCredentials: true,
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        setRecetas(data);
      } catch (err) {
        console.error(err);
        setError('No se pudieron cargar tus recetas favoritas.');
      } finally {
        setLoading(false);
      }
    };

    fetchFavoritos();
  }, []);

  const handleQuitarDeLista = (recetaId, ahoraEsFavorito) => {
    if (!ahoraEsFavorito) {
      setRecetas((prev) => prev.filter((r) => r.id !== recetaId));
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 text-center text-gray-600">
        Cargando favoritos...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Mis recetas favoritas</h1>
        <Link
          to="/"
          className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
        >
          Explorar recetas
        </Link>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {recetas.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <p className="text-base font-medium text-gray-800">
            Todavía no tenés recetas guardadas en favoritos.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Marcá las que más te gusten desde el inicio o el detalle de cada receta.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recetas.map((receta) => (
            <article
              key={receta.id}
              className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-700">
                    {receta.categoria?.nombre || 'General'}
                  </span>
                  <BotonFavorito
                    recetaId={receta.id}
                    inicialEsFavorito={true}
                    onToggle={handleQuitarDeLista}
                  />
                </div>

                <h2 className="text-lg font-semibold text-gray-900">
                  <Link to={`/receta/${receta.id}`} className="hover:text-orange-600">
                    {receta.titulo}
                  </Link>
                </h2>

                <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                  {receta.descripcion}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-500">
                <span>Por {receta.usuario?.nombre || 'Usuario'}</span>
                <Link
                  to={`/receta/${receta.id}`}
                  className="font-medium text-orange-600 hover:underline"
                >
                  Ver receta →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}