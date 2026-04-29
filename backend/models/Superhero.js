const mongoose = require('mongoose');

const superheroSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  nombre_real: { type: String },
  aparicion: { type: Number, required: true },
  casa: { type: String, enum: ['Marvel', 'DC'], required: true },
  biografia: { type: String, required: true },
  equipamiento: { type: String },
  imagenes: { 
    type: [String], 
    required: true, 
    validate: [arrayLimit, 'Debe tener al menos una imagen'] 
  }
}, {
  timestamps: true
});

function arrayLimit(val) {
  return val && val.length > 0;
}

module.exports = mongoose.model('Superhero', superheroSchema);
