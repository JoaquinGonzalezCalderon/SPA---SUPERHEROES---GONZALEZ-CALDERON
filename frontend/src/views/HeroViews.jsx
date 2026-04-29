import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import HeroCard from '../components/HeroCard';
import HeroForm from '../components/HeroForm';
import { useNotification } from '../components/NotificationProvider';

const API_URL = 'http://localhost:5000/api/superheroes';

export default function HeroViews({ filter }) {
  const [heroes, setHeroes] = useState([]);
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { addNotification } = useNotification();

  const fetchHeroes = async () => {
    try {
      const url = filter === 'all' ? API_URL : `${API_URL}?casa=${filter}`;
      const res = await fetch(url);
      const data = await res.json();
      
      if (!res.ok || !Array.isArray(data)) {
        throw new Error('Invalid response from server');
      }
      
      setHeroes(data);
    } catch (err) {
      setHeroes([]);
      addNotification('Error fetching superheroes (Is the database running?)', 'error');
    }
  };

  useEffect(() => {
    fetchHeroes();
  }, [filter]);

  const filteredHeroes = heroes.filter(h => 
    h.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="controls-header">
        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search superheroes..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
          <Plus size={20} /> Add Hero
        </button>
      </div>

      <div className="hero-grid">
        {filteredHeroes.map(hero => (
          <HeroCard key={hero._id} hero={hero} />
        ))}
      </div>

      {isFormOpen && (
        <HeroForm 
          onClose={() => setIsFormOpen(false)} 
          onSuccess={() => {
            fetchHeroes();
            setIsFormOpen(false);
          }} 
        />
      )}
    </div>
  );
}
