const mongoose = require('mongoose');

// Define the schema for the nested 'rincianKegiatan' subdocuments.
const MenuSchema = new mongoose.Schema({
  id: Number,
  gambarItem: String,
  namaItem: String,
  hargaItem: Number,
  jumlahItem: Number,
  notesItem: String,
  status: Boolean,
}, { collection: 'Menu' });

// Create and export the SOP model based on the main schema.
const Order = mongoose.model('Menu', MenuSchema);

module.exports = Order;