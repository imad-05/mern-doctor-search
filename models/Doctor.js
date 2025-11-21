const mongoose = require('mongoose');

// تعريف نموذج ساعات العمل الفرعي
const WorkingHoursSchema = new mongoose.Schema({
    day: { type: String, required: true },
    time: { type: String, required: true }, // مثال: "09:00 - 17:00"
});

const DoctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    city: { type: String, required: true },
    phone: { type: String, required: true },
    // 💡 الحقول الجديدة
    clinicName: { type: String }, 
    address: { type: String },    
    workingHours: [WorkingHoursSchema], 
});

module.exports = mongoose.model('Doctor', DoctorSchema);