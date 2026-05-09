const express = require('express'); // استدعاء المكتبة
const app = express();
const path = require('path');

// السيرفر هيقرأ الملفات اللي جوه فولدر اسمه public
app.use(express.static('public'));

// لما حد يفتح الموقع (الرئيسية)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// تشغيل السيرفر على بورت 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Your Backend is ALIVE at http://localhost:${PORT}`);
})