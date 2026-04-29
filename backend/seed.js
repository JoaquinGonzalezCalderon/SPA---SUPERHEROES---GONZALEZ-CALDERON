const mongoose = require('mongoose');
const Superhero = require('./models/Superhero');
require('dotenv').config();

const dbURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27018/superheroes';

async function seed() {
  try {
    await mongoose.connect(dbURI);
    console.log('MongoDB successfully connected for seeding');
    
    // Fetch superheroes from reliable API
    const res = await fetch('https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json');
    const allHeroes = await res.json();
    
    // Filter Marvel and DC
    const marvelData = allHeroes.filter(h => h.biography.publisher === 'Marvel Comics').slice(0, 20);
    const dcData = allHeroes.filter(h => h.biography.publisher === 'DC Comics').slice(0, 20);
    
    const combined = [...marvelData, ...dcData];
    
    const dataToInsert = combined.map(h => ({
      nombre: h.name,
      nombre_real: h.biography.fullName || h.name,
      aparicion: h.biography.firstAppearance && h.biography.firstAppearance !== "-" 
        ? parseInt(h.biography.firstAppearance.match(/\d{4}/)?.[0] || '1960') 
        : 1960,
      casa: h.biography.publisher === 'Marvel Comics' ? 'Marvel' : 'DC',
      biografia: `Alignment: ${h.biography.alignment}. Alter egos: ${h.biography.alterEgos}. Place of birth: ${h.biography.placeOfBirth}.`,
      equipamiento: h.work.occupation || 'N/A',
      imagenes: [h.images.lg, h.images.sm] // Provides 2 valid images to trigger the Carousel requirement!
    }));

    await Superhero.deleteMany();
    console.log('Cleared existing heroes.');
    await Superhero.insertMany(dataToInsert);
    console.log(`Seeded ${dataToInsert.length} heroes successfully.`);
    process.exit(0);
  } catch (err) {
    console.error('Error seeding heroes:', err);
    process.exit(1);
  }
}

seed();
