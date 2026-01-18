const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// --- DATABASE ANGGOTA CLUSTER 2 ---
let dataNasabah = {
    "1001": { nama: "Devandra (PIC)", pin: "123456", saldo: 5000000 },
    "1002": { nama: "Hafid",    pin: "123456", saldo: 100000 },
    "1003": { nama: "Reza",     pin: "123456", saldo: 250000 },
    "1004": { nama: "Wahyudin", pin: "123456", saldo: 50000 },
    "1005": { nama: "Ilham",    pin: "123456", saldo: 0 },
    "1006": { nama: "Rangga",   pin: "123456", saldo: 75000 },
    "1007": { nama: "Galuh",    pin: "123456", saldo: 150000 },
    "1008": { nama: "Elis",     pin: "123456", saldo: 300000 },
    "9999": { nama: "Bank Lain", pin: "123456", saldo: 9999999 }
};

let historiTransaksi = [
    { tgl: "18 Jan 2026", ket: "Saldo Awal", nom: 5000000, type: "plus" }
];

// --- ENDPOINTS ---
app.post('/login', (req, res) => {
    const { rek, pin } = req.body;
    console.log(`Login: ${rek}`);
    if (dataNasabah[rek] && dataNasabah[rek].pin === pin) {
        res.json({ status: "sukses", nama: dataNasabah[rek].nama, saldo: dataNasabah[rek].saldo });
    } else {
        res.status(401).json({ status: "gagal", pesan: "Login Gagal" });
    }
});

app.get('/saldo/:rek', (req, res) => {
    const rek = req.params.rek;
    res.json({ saldo: dataNasabah[rek] ? dataNasabah[rek].saldo : 0 });
});

app.get('/histori', (req, res) => {
    res.json(historiTransaksi);
});

app.post('/transfer', (req, res) => {
    const { dariRek, keRek, nominal } = req.body;
    const jumlah = parseInt(nominal);

    if (!dataNasabah[dariRek] || !dataNasabah[keRek] || dataNasabah[dariRek].saldo < jumlah) {
        return res.json({ status: "gagal", pesan: "Transaksi Gagal" });
    }

    dataNasabah[dariRek].saldo -= jumlah;
    dataNasabah[keRek].saldo += jumlah;

    historiTransaksi.unshift({
        tgl: new Date().toLocaleDateString('id-ID'),
        ket: `Trf ke ${dataNasabah[keRek].nama}`,
        nom: jumlah,
        type: "minus"
    });

    res.json({ status: "sukses", sisaSaldo: dataNasabah[dariRek].saldo });
});

app.listen(PORT, () => {
    console.log(`Server Service berjalan di http://localhost:${PORT}`);
});