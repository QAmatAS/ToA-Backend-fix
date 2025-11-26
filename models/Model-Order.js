const mongoose = require('mongoose');

// Define the schema for the nested 'rincianKegiatan' subdocuments.
const MenuSchema = new mongoose.Schema({
  id: Number,
  gambarItem: String,
  namaItem: String,
  hargaItem: Number,
  jumlahItem: Number,
  notesItem: String,
}, { _id: false });

// Define the schema for the main 'SOP' collection.
const OrderSchema = new mongoose.Schema({
  orderDate: String,
  idPesanan: Number,
  jenisOrder: Boolean,
  nomorMeja: String,
  menu: [MenuSchema],
  subtotal: String,
  ppn: String,
  total: String,
  paymentMethod: Boolean,
  status: String
}, { collection: 'Order' });

// Create and export the SOP model based on the main schema.
const Order = mongoose.model('Order', OrderSchema);

module.exports = Order;