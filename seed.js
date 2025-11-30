require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true });
  await User.deleteMany({});
  const salt = await bcrypt.genSalt(10);
  const manPass = await bcrypt.hash('Pass1234', salt);
  const empPass = await bcrypt.hash('Pass1234', salt);

  const manager = new User({
    name: 'Demo Manager',
    email: 'manager@demo.com',
    password: manPass,
    role: 'manager',
    employeeId: 'MGR001',
    department: 'Admin'
  });

  const emp1 = new User({
    name: 'Demo Employee',
    email: 'emp1@demo.com',
    password: empPass,
    role: 'employee',
    employeeId: 'EMP001',
    department: 'Development'
  });

  await manager.save();
  await emp1.save();
  console.log('Seeded users: manager@demo.com / emp1@demo.com (password: Pass1234)');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
