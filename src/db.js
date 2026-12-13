const mongoose = require('mongoose');

async function connectDB(uri, retries = 5) {
  if (!uri) throw new Error('Thiếu biến môi trường MONGODB_URI');
  if (mongoose.connection.readyState === 1) return;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log('Đã kết nối MongoDB Atlas');
      return;
    } catch (err) {
      if (attempt === retries) throw err;
      const jitter = Math.floor(Math.random() * 250);
      const wait = 500 * 2 ** attempt + jitter; // ~1s, 2s, 4s, 8s kèm jitter
      console.warn(`Kết nối lần ${attempt} thất bại (${err.message}); thử lại sau ${wait} ms`);
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
}

module.exports = { connectDB };
