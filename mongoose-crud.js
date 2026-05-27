const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mongoose_crud_example';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: Number,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

async function connectDatabase() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
}

async function insertDocument(data) {
  const document = new User(data);
  return document.save();
}

async function getDocuments(filter = {}) {
  return User.find(filter).lean();
}

async function getDocumentById(id) {
  return User.findById(id).lean();
}

async function updateDocument(id, updates) {
  return User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).lean();
}

async function deleteDocument(id) {
  return User.findByIdAndDelete(id).lean();
}

async function main() {
  try {
    await connectDatabase();

    console.log('\n-- INSERT DOCUMENT --');
    const newUser = await insertDocument({
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      age: 28
    });
    console.log('Inserted:', newUser);

    console.log('\n-- FETCH ALL DOCUMENTS --');
    let users = await getDocuments();
    console.log(users);

    console.log('\n-- FETCH DOCUMENT BY ID --');
    const fetchedUser = await getDocumentById(newUser._id);
    console.log(fetchedUser);

    console.log('\n-- UPDATE DOCUMENT --');
    const updatedUser = await updateDocument(newUser._id, { age: 29 });
    console.log(updatedUser);

    console.log('\n-- DELETE DOCUMENT --');
    const deletedUser = await deleteDocument(newUser._id);
    console.log('Deleted:', deletedUser);

    console.log('\n-- FETCH ALL DOCUMENTS AFTER DELETE --');
    users = await getDocuments();
    console.log(users);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

main();
