const express = require('express');
const router = express.Router();
const Menu = require('../models/Model-Menu');
const Order = require('../models/Model-Order');
const MejaKursi = require('../models/Model-MejaKursi'); 


router.get('/menu', async (req, res) => {
    try {
        const pillar = await Menu.find({});

        console.log('All Pillar in the collection:');
        res.status(200).json(pillar);
        console.log(pillar);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

router.post('/menu', async (req, res) => {
    try {
        // 1. Destrukturisasi data dari body request
        const {
            id,
            gambarItem,
            namaItem,
            hargaItem,
            jumlahItem,
            notesItem,
            status
        } = req.body;

        // 2. Buat dan Simpan Item Menu Baru menggunakan .create()
        const newMenuItem = await Menu.create({
            id,
            gambarItem,
            namaItem,
            hargaItem,
            jumlahItem,
            notesItem,
            status
        });

        // 3. Kirim respons sukses
        res.status(201).json({
            message: 'Item Menu berhasil ditambahkan',
            menuItem: newMenuItem
        });
    }
    catch (err) {
        // 4. Tangani error
        console.error(err.message);
        
        // Error validasi Mongoose biasanya memberikan status 400
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: 'Data item menu tidak valid', details: err.message });
        }
        
        // Error server internal
        res.status(500).send('Server Error');
    }
});

router.patch('/menu', async (req, res) => {
    try {
        // 1. Destrukturisasi id (untuk pencarian) dan status (untuk pembaruan) dari body
        const { id, status } = req.body; 

        // 2. Validasi input penting
        if (!id || typeof id !== 'number') {
            return res.status(400).json({ message: 'ID Item Menu wajib diisi dan harus berupa angka.' });
        }
        
        // 🚨 VALIDASI BARU: Pastikan status adalah boolean
        if (typeof status !== 'boolean') {
            return res.status(400).json({ message: 'Status baru wajib diisi dan harus berupa nilai Boolean (true atau false).' });
        }

        // 3. Cari dan update dokumen
        const updatedMenu = await Menu.findOneAndUpdate(
            { id: id },              // Kriteria pencarian: menggunakan field 'id'
            { status: status },       // Data yang diupdate: status (berupa boolean)
            { new: true, runValidators: true } // Opsi: kembalikan dokumen yang baru, jalankan validasi
        );

        // 4. Cek apakah item menu ditemukan
        if (!updatedMenu) {
            return res.status(404).json({ message: `Item Menu dengan ID ${id} tidak ditemukan.` });
        }
        
        // 5. Kirim respons sukses
        const statusText = updatedMenu.status ? "Aktif (true)" : "Tidak Aktif (false)";
        
        res.status(200).json({
            message: `Status Item Menu ID ${id} berhasil diubah menjadi ${statusText}`,
            menuItem: updatedMenu
        });
    } catch (err) {
        console.error("Error updating menu status:", err.message);
        
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: 'Data update tidak valid', details: err.message });
        }
        res.status(500).json({ message: 'Internal Server Error', error: err.message });
    }
});

router.get('/order', async (req, res) => {
    try {
        // Gunakan Order.find() dengan kriteria filter { status: "Active" }
        const activeOrders = await Order.find({ status: "Active" });

        // Periksa apakah ada pesanan yang ditemukan
        if (activeOrders.length === 0) {
            return res.status(404).json({ message: 'Tidak ditemukan pesanan dengan status "Active".' });
        }

        console.log('Active Orders retrieved:');
        console.log(activeOrders);
        
        res.status(200).json(activeOrders);
    }
    catch (err) {
        console.error("Error fetching active orders:", err.message);
        res.status(500).json({ message: 'Internal Server Error', error: err.message });
    }
});

router.post('/order', async (req, res) => {
    try {
        // 1. Destrukturisasi data dari body request
        const {
            orderDate,
            idPesanan,
            jenisOrder,
            nomorMeja,
            menu, // array of MenuSchema objects
            subtotal,
            ppn,
            total,
            paymentMethod,
            status
        } = req.body;

        // 2. Buat dan Simpan Order Baru menggunakan .create()
        const savedOrder = await Order.create({
            orderDate,
            idPesanan,
            jenisOrder,
            nomorMeja,
            menu,
            subtotal,
            ppn,
            total,
            paymentMethod,
            status
        });

        // 3. Kirim respons sukses
        res.status(201).json({
            message: 'Pesanan berhasil ditambahkan',
            order: savedOrder
        });
    }
    catch (err) {
        // 4. Tangani error
        console.error(err.message);
        // Error validasi Mongoose biasanya memberikan status 400
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: 'Data pesanan tidak valid', details: err.message });
        }
        // Error server internal
        res.status(500).send('Server Error');
    }
});

router.patch('/order', async (req, res) => {
    try {
        // 1. Destrukturisasi idPesanan (untuk pencarian) dan status (untuk pembaruan) dari body
        const { idPesanan, status } = req.body; 

        // 2. Validasi input penting
        if (!idPesanan || typeof idPesanan !== 'number') {
            return res.status(400).json({ message: 'ID Pesanan wajib diisi dan harus berupa angka.' });
        }
        if (!status || typeof status !== 'string') {
            return res.status(400).json({ message: 'Status baru wajib diisi dan harus berupa string.' });
        }

        // 3. Cari dan update dokumen
        const updatedOrder = await Order.findOneAndUpdate(
            { idPesanan: idPesanan }, // Kriteria pencarian: menggunakan field 'idPesanan'
            { status: status },        // Data yang diupdate: hanya field 'status'
            { new: true, runValidators: true } // Opsi: kembalikan dokumen yang baru, jalankan validasi
        );

        // 4. Cek apakah pesanan ditemukan
        if (!updatedOrder) {
            return res.status(404).json({ message: `Pesanan dengan ID ${idPesanan} tidak ditemukan.` });
        }

        // 5. Kirim respons sukses
        res.status(200).json({
            message: `Status pesanan ID ${idPesanan} berhasil diubah menjadi "${updatedOrder.status}"`,
            order: updatedOrder
        });
    } catch (err) {
        console.error("Error updating order status:", err.message);
        
        // Tangani error validasi Mongoose (jika ada)
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: 'Data update tidak valid', details: err.message });
        }
        res.status(500).json({ message: 'Internal Server Error', error: err.message });
    }
});

router.get('/seat', async (req, res) => {
    try {
        const semuaMeja = await MejaKursi.find({});

        res.status(200).json({
            message: 'Data meja dan kursi berhasil diambil',
            data: semuaMeja
        });
    } catch (err) {
        console.error("Error fetching all MejaKursi:", err.message);
        res.status(500).json({ message: 'Internal Server Error', error: err.message });
    }
});

router.post('/seat', async (req, res) => {
    try {
        const { meja, kursi } = req.body;

        const newMeja = await MejaKursi.create({ meja, kursi });

        res.status(201).json({ message: 'Meja baru berhasil ditambahkan', data: newMeja });
    }
    catch (err) {
        // ... penanganan error
        res.status(500).send(err.message);
    }
});

router.patch('/seat', async (req, res) => { 
    try {
        const { current, meja, kursi } = req.body; 

        if (typeof current !== 'number' || current <= 0) {
            return res.status(400).json({ message: 'Nomor meja saat ini (current_meja) wajib diisi sebagai angka positif untuk identifikasi dokumen.' });
        }
        
        const updatePayload = {};

        if (meja !== undefined) {
             if (typeof meja !== 'number' || meja <= 0) {
                return res.status(400).json({ message: 'Nilai baru meja harus berupa angka positif.' });
            }
            updatePayload.meja = meja;
        }

        if (kursi !== undefined) {
             if (typeof kursi !== 'number' || kursi <= 0) {
                return res.status(400).json({ message: 'Kapasitas kursi harus berupa angka positif.' });
            }
            updatePayload.kursi = kursi;
        }
        
        if (Object.keys(updatePayload).length === 0) {
            return res.status(400).json({ message: 'Tidak ada data valid (meja atau kursi) untuk diperbarui.' });
        }

        const updatedMeja = await MejaKursi.findOneAndUpdate(
            { meja: current },
            updatePayload, 
            { new: true, runValidators: true }
        );

        if (!updatedMeja) {
            return res.status(404).json({ message: `Meja dengan nomor ${current} tidak ditemukan.` });
        }

        res.status(200).json({
            message: `Data meja ${current} berhasil diupdate`,
            data: updatedMeja
        });
    } catch (err) {
        console.error("Error updating MejaKursi:", err.message);
        
        if (err.code === 11000) { 
            return res.status(409).json({ error: 'Nomor meja baru sudah digunakan. Harap gunakan nomor meja lain.' });
        }
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: 'Data update tidak valid', details: err.message });
        }
        res.status(500).json({ message: 'Internal Server Error', error: err.message });
    }
});

module.exports = router;