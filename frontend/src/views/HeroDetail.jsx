import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Edit } from 'lucide-react';
import Carousel from '../components/Carousel';
import HeroForm from '../components/HeroForm';
import { useNotification } from '../components/NotificationProvider';

const API_URL = 'http://localhost:5000/api/superheroes';

export default function HeroDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hero, setHero] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { addNotification } = useNotification();

  const fetchHero = async () => {
    try {
      const res = await fetch(`${API_URL}/${id}`);
      if (!res.ok) throw new Error('Not found');
      const data = await res.json();
      setHero(data);
    } catch (err) {
      addNotification('Error fetching superhero details', 'error');
      navigate('/');
    }
  };

  useEffect(() => {
    fetchHero();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this hero?')) {
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (res.ok) {
          addNotification('Superhero deleted successfully', 'success');
          navigate('/');
        } else {
          throw new Error('Failed to delete');
        }
      } catch (err) {
        addNotification(err.message, 'error');
      }
    }
  };

  if (!hero) return <div style={{textAlign: 'center', marginTop: '50px'}}>Loading...</div>;

  return (
    <div className="fade-in glass-panel" style={{ padding: '2rem' }}>
      <button className="btn btn-outline" style={{ marginBottom: '2rem' }} onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="detail-view">
        <div className="detail-media">
          <Carousel images={hero.imagenes} />
        </div>
        
        <div className="detail-info">
          <div className="detail-header">
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{hero.nombre}</h1>
              {hero.nombre_real && <h3 style={{ color: 'var(--text-muted)' }}>{hero.nombre_real}</h3>}
            </div>
            {hero.casa === 'Marvel' ? (
              <div className="house-logo" style={{ background: 'var(--marvel-red)' }}>MARVEL</div>
            ) : (
              <div className="house-logo" style={{ background: 'var(--dc-blue)' }}>DC</div>
            )}
          </div>

          <div style={{ margin: '2rem 0', display: 'flex', gap: '2rem' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Appearance</p>
              <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{hero.aparicion}</p>
            </div>
            {hero.equipamiento && (
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Equipment</p>
                <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{hero.equipamiento}</p>
              </div>
            )}
          </div>

          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>{hero.biografia}</p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
            <button className="btn btn-primary" onClick={() => setIsEditOpen(true)}>
              <Edit size={20} /> Edit
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              <Trash2 size={20} /> Delete
            </button>
          </div>
        </div>
      </div>

      {isEditOpen && (
        <HeroForm 
          heroToEdit={hero} 
          onClose={() => setIsEditOpen(false)} 
          onSuccess={() => {
            fetchHero();
            setIsEditOpen(false);
          }} 
        />
      )}
    </div>
  );
}
