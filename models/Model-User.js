const mongoose = require('mongoose');

// 1. Definisikan Skema Pengguna
const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email wajib diisi.'],
    unique: true, // Email harus unik
    lowercase: true // Simpan dalam huruf kecil
  },
  password: {
    type: String,
    required: [true, 'Password wajib diisi.']
  },
  // Anda bisa menambahkan field lain seperti role, name, dll.
  // role: { type: String, default: 'cashier' }
}, { 
  collection: 'Users' // Nama koleksi di MongoDB
});

// 2. Cegah Overwrite Model dan Ekspor
const modelName = 'User';
let User;

if (mongoose.models[modelName]) {
    User = mongoose.model(modelName); 
} else {
    User = mongoose.model(modelName, UserSchema);
}

module.exports = User;