/*const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config();

const app = express();
const PORT = 3000;

// ===== Multer Storage for Image Uploads =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// ===== Middleware =====
//app.use(cors());
app.use(cors({
  origin: 'http://127.0.0.1:5500'
}));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files like uploaded images

// ===== MongoDB Connection =====
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  tls: true,
  family: 4,
})
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Initial MongoDB connection error:", err));

// ===== Schemas and Models =====

// --- User Schema ---
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true }
}, {
  collection: 'Users'
});
const User = mongoose.model('User', userSchema);

// --- Journal Schema ---
const journalSchema = new mongoose.Schema({
  destination: { type: String, required: true },
  date: { type: Date, required: true },
  photos: { type: [String], required: true },
  blog: { type: String, required: true }
}, {
  collection: 'journals'
});
const Journal = mongoose.model('Journal', journalSchema);

// ===== Routes =====

// --- User Signup ---
app.post('/signup', async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).send("❌ Missing name or email.");
  }

  try {
    const newUser = new User({ name, email });
    await newUser.save();
    res.send("✅ User added successfully!");
  } catch (err) {
    console.error("❌ Signup error:", err);
    res.status(500).send("❌ Could not add user.");
  }
});

// --- Upload Journal Entry ---
app.post('/upload', upload.single('image'), async (req, res) => {
  const { location, date, blog } = req.body;

  if (!req.file) {
    return res.status(400).send("❌ No image uploaded.");
  }

  const imageUrl = `/uploads/${req.file.filename}`;

  if (!location || !date || !blog) {
    return res.status(400).send("❌ Missing required fields: location, date, or blog");
  }

  const journalDate = new Date(date);
  if (isNaN(journalDate)) {
    return res.status(400).send("❌ Invalid date format.");
  }

  try {
    const newJournal = new Journal({
      destination: location,
      date: journalDate,
      photos: [imageUrl],
      blog
    });
    await newJournal.save();
    res.send("✅ Journal entry inserted successfully");
  } catch (err) {
    console.error("❌ Insertion error:", err);
    res.status(500).send("❌ Insertion error: " + err.message);
  }
});

// --- Search Journals ---
app.get('/search-journals', async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).send("❌ Please provide a destination to search.");
  }

  try {
    const result = await Journal.find({
      destination: { $regex: name, $options: 'i' }
    });

    if (result.length === 0) {
      return res.status(404).send("⚠ No journals found matching the destination.");
    }

    res.json(result);
  } catch (err) {
    console.error("❌ Search error:", err);
    res.status(500).send("❌ Error: " + err.message);
  }
});

// ===== 404 Handler =====
app.use((req, res) => {
  res.status(404).send(`❌ Route not found: ${req.method} ${req.originalUrl}`);
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});*/



/*const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB Atlas
mongoose.connect('mongodb+srv://ssood1be22:Saumya6%21%40%23@cluster0.z2vqbaa.mongodb.net/travelApp?retryWrites=true&w=majority')
  .then(() => {
    console.log('Connected to MongoDB Atlas');

    // Start the server only after successful DB connection
    app.listen(3000, () => {
      console.log('Server running at http://localhost:3000');
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));

// User schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String
});
const User = mongoose.model('User', userSchema);

// Handle signup form submission
app.post('/signup', async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).send('Name and email are required.');
  }

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).send('User with this email already exists.');
    }

    const newUser = new User({ name, email });
    await newUser.save();

    res.send('Signup successful!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error during signup.');
  }
});
*/




const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config();

const app = express();
const PORT = 3000;

// ===== Multer Storage for Image Uploads =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// ===== Middleware =====
app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://222.6.8.1:5589'], // Added your IP address
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files like uploaded images

// ===== MongoDB Connection =====
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  tls: true,
  family: 4,
})
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Initial MongoDB connection error:", err));

// ===== Schemas and Models =====

// --- User Schema ---
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true }
}, {
  collection: 'Users'
});
const User = mongoose.model('User', userSchema);

// --- Journal Schema ---
const journalSchema = new mongoose.Schema({
  destination: { type: String, required: true },
  date: { type: Date, required: true },
  photos: { type: [String], required: true },
  blog: { type: String, required: true }
}, {
  collection: 'journals'
});
const Journal = mongoose.model('Journal', journalSchema);

// ===== Routes =====

// --- User Signup ---
app.post('/sigmp', async (req, res) => { // Changed endpoint to match your frontend
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Missing name or email." });
  }

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User with this email already exists." });
    }

    const newUser = new User({ name, email });
    await newUser.save();
    res.json({ message: "User added successfully!" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Could not add user." });
  }
});
// Add this to your server.js
app.post('/login', async (req, res) => {
  const { email } = req.body; // Login typically needs just email (or username) and password

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ 
        error: "User not found. Please sign up first." 
      });
    }

    // Successful login
    res.json({ 
      message: "Login successful!",
      user: {
        name: user.name,
        email: user.email
      }
    });
    
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

// --- Upload Journal Entry ---
app.post('/upload', upload.single('image'), async (req, res) => {
  const { location, date, blog } = req.body;

  if (!req.file) {
    return res.status(400).json({ error: "No image uploaded." });
  }

  const imageUrl = `/uploads/${req.file.filename}`;

  if (!location || !date || !blog) {
    return res.status(400).json({ error: "Missing required fields: location, date, or blog" });
  }

  const journalDate = new Date(date);
  if (isNaN(journalDate)) {
    return res.status(400).json({ error: "Invalid date format." });
  }

  try {
    const newJournal = new Journal({
      destination: location,
      date: journalDate,
      photos: [imageUrl],
      blog
    });
    await newJournal.save();
    res.json({ message: "Journal entry inserted successfully" });
  } catch (err) {
    console.error("Insertion error:", err);
    res.status(500).json({ error: "Insertion error: " + err.message });
  }
});

// --- Search Journals ---
app.get('/search-journals', async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: "Please provide a destination to search." });
  }

  try {
    const result = await Journal.find({
      destination: { $regex: name, $options: 'i' }
    });

    if (result.length === 0) {
      return res.status(404).json({ message: "No journals found matching the destination." });
    }

    res.json(result);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: "Error: " + err.message });
  }
});

// ===== 404 Handler =====
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});