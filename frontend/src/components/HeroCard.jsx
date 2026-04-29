import { useNavigate } from 'react-router-dom';

export default function HeroCard({ hero }) {
  const navigate = useNavigate();

  return (
    <div className="card glass-panel" onClick={() => navigate(`/detail/${hero._id}`)}>
      <div className="card-img-wrapper">
        <img src={hero.imagenes && hero.imagenes.length > 0 ? hero.imagenes[0] : ''} alt={hero.nombre} className="card-img" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{hero.nombre}</h3>
        {hero.nombre_real && <p className="card-subtitle">{hero.nombre_real}</p>}
        <p className="card-desc">{hero.biografia}</p>
      </div>
    </div>
  );
}
