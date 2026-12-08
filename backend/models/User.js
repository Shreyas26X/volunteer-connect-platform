const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String },
    role: { type: String, enum: ['volunteer', 'ngo', 'admin'], default: 'volunteer' },
    ngoName: { type: String, required: function() { return this.role === 'ngo'; } },
    volunteerPoints: { type: Number, default: 0 },
    badges: [{ type: String }],
    date: { type: Date, default: Date.now }
});

// Hash the password whenever it is set or changed
UserSchema.pre('save', async function () {
    if (!this.isModified('password') || !this.password) return;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.matchPassword = async function (enteredPassword) {
    if (!this.password) return false;
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);