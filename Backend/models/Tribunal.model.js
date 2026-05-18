const mongoose = require('mongoose');

const tribunalSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  adresse: { type: String, required: true },
  ville: { type: String },
  telephone: { type: String },
  email: { type: String },
  typeTribunal: {
    type: String,
    enum: ['Cour d\'Appel', 'Première Instance', 'Cassation'],
    required: true
  },
  etatTribunal: {
    type: Boolean,
    required: true,
    default: true,
  },
  imagetribunal: { type: String },
});

// 🔥 FIX IMPORTANT ANTI-CRASH
module.exports =
  mongoose.models.Tribunal ||
  mongoose.model('Tribunal', tribunalSchema);