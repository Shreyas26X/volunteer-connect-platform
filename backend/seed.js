// Creates demo accounts and sample events so visitors can try the app.
// Usage: npm run seed   (safe to run more than once)
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Event = require('./models/Event');

const DEMO_PASSWORD = 'demo1234';

const daysFromNow = (n) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);

async function upsertUser(data) {
    let user = await User.findOne({ email: data.email });
    if (!user) {
        user = new User({ ...data, password: DEMO_PASSWORD });
        await user.save();
        console.log(`Created ${data.role}: ${data.email}`);
    } else {
        console.log(`Exists  ${data.role}: ${data.email}`);
    }
    return user;
}

async function seed() {
    await mongoose.connect(process.env.MONGO_URI);

    const ngo = await upsertUser({
        name: 'Demo NGO Admin',
        email: 'ngo@demo.com',
        role: 'ngo',
        ngoName: 'Green Earth Foundation',
    });
    await upsertUser({
        name: 'Demo Volunteer',
        email: 'volunteer@demo.com',
        role: 'volunteer',
    });

    const events = [
        { title: 'Beach Clean-Up Drive', category: 'Environment', location: 'Juhu Beach, Mumbai', days: 7, capacity: 50,
          description: 'Join us to clean up the shoreline and raise awareness about plastic waste. Gloves and bags provided.' },
        { title: 'Weekend Tutoring for Kids', category: 'Education', location: 'Community Centre, Andheri', days: 10, capacity: 15,
          description: 'Help school children with maths and English homework in small groups.' },
        { title: 'Blood Donation Camp', category: 'Health', location: 'City Hospital, Dadar', days: 14, capacity: 30,
          description: 'Assist with registrations, refreshments and donor care at our blood donation camp.' },
        { title: 'Food Distribution Drive', category: 'Community', location: 'Dharavi, Mumbai', days: 5, capacity: 25,
          description: 'Pack and distribute meal kits to families in need.' },
    ];

    for (const e of events) {
        const exists = await Event.findOne({ title: e.title, ngo: ngo._id });
        if (exists) continue;
        await Event.create({
            ngo: ngo._id,
            title: e.title,
            description: e.description,
            location: e.location,
            category: e.category,
            capacity: e.capacity,
            date: daysFromNow(e.days),
        });
        console.log(`Created event: ${e.title}`);
    }

    console.log(`\nDemo logins (password: ${DEMO_PASSWORD}):\n  ngo@demo.com\n  volunteer@demo.com`);
    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error('Seed failed:', err.message);
    process.exit(1);
});
