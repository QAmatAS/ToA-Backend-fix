const mongoose = require('mongoose');

// 1. Definisikan Skema
const MejaKursiSchema = new mongoose.Schema({
  meja: Number,
  kursi: Number
}, { collection: 'MejaKursi' });

// 2. Cegah Overwrite Model dan Ekspor
const modelName = 'MejaKursi';
let MejaKursi;

// Cek apakah model sudah terdaftar (untuk mencegah OverwriteModelError)
if (mongoose.models[modelName]) {
    MejaKursi = mongoose.model(modelName); 
} else {
    // Kompilasi model jika belum ada
    MejaKursi = mongoose.model(modelName, MejaKursiSchema);
}

module.exports = MejaKursi;