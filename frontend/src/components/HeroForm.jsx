import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useNotification } from './NotificationProvider';

const API_URL = 'http://localhost:5000/api/superheroes';

export default function HeroForm({ heroToEdit, onClose, onSuccess }) {
  const isEditing = !!heroToEdit;
  const { addNotification } = useNotification();

  const [formData, setFormData] = useState({
    nombre: '',
    nombre_real: '',
    aparicion: '',
    casa: 'Marvel',
    biografia: '',
    equipamiento: '',
    imagenes: ''
  });

  useEffect(() => {
    if (isEditing) {
      setFormData({
        ...heroToEdit,
        imagenes: heroToEdit.imagenes ? heroToEdit.imagenes.join(', ') : ''
      });
    }
  }, [heroToEdit, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.aparicion || !formData.biografia || !formData.imagenes) {
      addNotification('Please fill out all required fields (*)', 'error');
      return;
    }

    // Process images string into array
    const imgs = formData.imagenes.split(',').map(url => url.trim()).filter(url => url !== '');
    if (imgs.length === 0) {
      addNotification('At least one image URL is required', 'error');
      return;
    }

    const payload = {
      ...formData,
      aparicion: parseInt(formData.aparicion, 10),
      imagenes: imgs
    };

    try {
      const url = isEditing ? `${API_URL}/${heroToEdit._id}` : API_URL;
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Operation failed');
      }

      addNotification(`Superhero ${isEditing ? 'updated' : 'created'} successfully!`, 'success');
      onSuccess();
    } catch (err) {
      addNotification(err.message, 'error');
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: 'rgba(0,0,0,0.7)', zIndex: 100, display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '2rem'
    }}>
      <div className="glass-panel fade-in" style={{
        width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>{isEditing ? 'Edit Superhero' : 'Add Superhero'}</h2>
          <button style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input name="nombre" value={formData.nombre} onChange={handleChange} className="form-control" />
          </div>

          <div className="form-group">
            <label className="form-label">Real Name</label>
            <input name="nombre_real" value={formData.nombre_real || ''} onChange={handleChange} className="form-control" />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Year of Appearance *</label>
              <input type="number" name="aparicion" value={formData.aparicion} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">House *</label>
              <select name="casa" value={formData.casa} onChange={handleChange} required className="form-control">
                <option value="Marvel">Marvel</option>
                <option value="DC">DC</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Biography *</label>
            <textarea name="biografia" value={formData.biografia} onChange={handleChange} className="form-control" rows="4"></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Equipment</label>
            <input name="equipamiento" value={formData.equipamiento || ''} onChange={handleChange} className="form-control" />
          </div>

          <div className="form-group">
            <label className="form-label">Images URLs (comma separated) *</label>
            <input name="imagenes" value={formData.imagenes} onChange={handleChange} className="form-control" placeholder="https://..., https://..." />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEditing ? 'Save Changes' : 'Create Hero'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
