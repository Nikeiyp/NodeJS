//const express = require('express');
import fetch from 'node-fetch';
import express from 'express';
import ejs from 'ejs';

import path from 'path';
import { fileURLToPath } from 'url';
//cost path = require('path')

const app = express();
const PORT = 3000;

//tentukan_filename dan _dirname secara manual
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set folder `public` untuk file statis (CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS untuk view
app.set('views', path.join(__dirname, 'views'));
app.engine('html', ejs.renderFile);
app.set('view engine', 'html');

// Route ke halaman utama
app.get('/', (req, res) => {
    // JANGAN CUMA 'index', TAPI TULIS 'index.html'
    res.render('index.html'); 
});

// Route user
app.get('/users', async (req, res) => {
    try {
        const response = await fetch('http://127.0.0.1:8000/api/users');
        const users = await response.json();
        // INI JUGA UBAH JADI 'user.html'
        res.render('user.html', { users: users }); 
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).send('Error fetching users');
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
});

