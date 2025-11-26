const express = require('express');
const router = express.Router();
const User = require('../models/Model-User'); // Sesuaikan path

// --- ROUTE 1: REGISTRASI PENGGUNA BARU (POST) ---
router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Dalam aplikasi nyata: password = await bcrypt.hash(password, 10);
        
        const newUser = await User.create({ email, password });

        res.status(201).json({ 
            message: 'Registrasi Berhasil. Silakan Login.', 
            user: { id: newUser._id, email: newUser.email }
        });
    } catch (err) {
        console.error("Error during registration:", err.message);
        // Error 11000 = Duplikasi key (email sudah terdaftar)
        if (err.code === 11000) {
            return res.status(409).json({ message: 'Email sudah terdaftar.' });
        }
        res.status(500).json({ message: 'Server Error' });
    }
});


// --- ROUTE 2: LOGIN PENGGUNA (POST) ---
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Cari pengguna berdasarkan email
        const user = await User.findOne({ email });

        // 2. Cek apakah pengguna ada
        if (!user) {
            return res.status(401).json({ message: 'Email atau Password salah.' });
        }

        // 3. Cek Password
        // Dalam aplikasi nyata: const isMatch = await bcrypt.compare(password, user.password);
        const isMatch = (password === user.password); // <-- VERIFIKASI SEMENTARA

        if (!isMatch) {
            return res.status(401).json({ message: 'Email atau Password salah.' });
        }

        // 4. Jika sukses, kirim respons
        // Dalam aplikasi nyata: Di sini Anda akan membuat dan mengirim token JWT
        res.status(200).json({ 
            message: 'Login Berhasil',
            user: { 
                id: user._id, 
                email: user.email 
                // token: 'YOUR_JWT_TOKEN_HERE' 
            }
        });

    } catch (err) {
        console.error("Error during login:", err.message);
        res.status(500).json({ message: 'Server Error' });
    }
});


module.exports = router;