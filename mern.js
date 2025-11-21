const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // للمساعدة في الاتصال من http://localhost:3000

// ⚠️ استدعاء نموذج الطبيب (Doctor Model)
const Doctor = require('./models/Doctor'); // تأكد من أن المسار صحيح

const app = express();
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// ******************************
// 1. الاتصال بقاعدة البيانات (MongoDB)
// ******************************
mongoose.connect('mongodb://localhost:27017/mern', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected Successfully'))
.catch(err => console.error(err));

// ******************************
// 2. Middleware
// ******************************
app.use(cors({
    origin: 'http://localhost:3000', // السماح لـ React بالاتصال
}));
app.use(express.json()); // لتمكين استقبال بيانات JSON

// ******************************
// 3. مسار البحث (The Search Route) - الحل
// ******************************
app.get('/api/doctors/search', async (req, res) => {
    try {
        const { term } = req.query; 

        const searchQuery = term ? {
            $or: [
                { name: { $regex: term, $options: 'i' } }, 
                { specialty: { $regex: term, $options: 'i' } },
                { city: { $regex: term, $options: 'i' } },
                
                // 💡 إضافة الحقول الجديدة للبحث 
                { clinicName: { $regex: term, $options: 'i' } }, // البحث بالاسم المصحة/العيادة
                { address: { $regex: term, $options: 'i' } }      // البحث بالعنوان
            ]
        } : {}; 

        const doctors = await Doctor.find(searchQuery); 
        res.status(200).json(doctors);

    } catch (error) {
        // ... بقية الكود ...
    }
});