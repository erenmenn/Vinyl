# 🎬 NETFLIX CLONE - Complete Implementation Guide

## 📦 File yang Sudah Dibuat
Backend: ✅ LENGKAP (21 files)
- Database schema & seed
- Models (User, Movie, Click, Rating)
- Controllers (Auth, Movie, Click, Recommendation)
- Routes & Middleware
- Python ML integration script

Frontend: 🔨 AKAN DIBUAT (component files)

## 🚀 LANGKAH INSTALASI & MENJALANKAN PROJECT

### Step 1: Persiapan Model ML dari Jupyter Notebook

**Tambahkan di AKHIR notebook Anda:**

\`\`\`python
# === SAVE MODEL & ENCODERS ===
import pickle

# Save Keras model
model.save('movie_recommendation_model.h5')

# Save encoders
with open('user_encoder.pkl', 'wb') as f:
    pickle.dump(user_enc, f)
    
with open('movie_encoder.pkl', 'wb') as f:
    pickle.dump(movie_enc, f)

# Save movie data
movies.to_csv('movies_data.csv', index=False)

print("✅ Model dan encoders berhasil disimpan!")
\`\`\`

**Download file hasil:**
- movie_recommendation_model.h5
- user_encoder.pkl
- movie_encoder.pkl
- movies_data.csv

**Copy ke:** \`backend/ml_models/\`

---

### Step 2: Setup Database MySQL

1. Install MySQL (jika belum ada)
2. Create database:

\`\`\`bash
mysql -u root -p
\`\`\`

\`\`\`sql
source database/schema.sql
source database/seed.sql
\`\`\`

---

### Step 3: Setup Backend

\`\`\`bash
cd backend

# Install dependencies
npm install

# Edit file .env (sesuaikan dengan MySQL Anda)
nano .env

# Jalankan server
npm run dev
\`\`\`

Server akan jalan di: **http://localhost:5000**

---

### Step 4: Setup Frontend

\`\`\`bash
cd frontend

# Install dependencies
npm install

# Jalankan development server
npm run dev
\`\`\`

Frontend akan jalan di: **http://localhost:3000**

---

## 📁 Struktur File Project (Lengkap)

\`\`\`
netflix-clone/
├── backend/
│   ├── config/
│   │   └── database.js                   ✅
│   ├── controllers/
│   │   ├── authController.js            ✅
│   │   ├── movieController.js           ✅
│   │   ├── clickController.js           ✅
│   │   └── recommendationController.js  ✅
│   ├── models/
│   │   ├── User.js                      ✅
│   │   ├── Movie.js                     ✅
│   │   ├── Click.js                     ✅
│   │   └── Rating.js                    ✅
│   ├── routes/
│   │   ├── auth.js                      ✅
│   │   ├── movies.js                    ✅
│   │   ├── clicks.js                    ✅
│   │   └── recommendations.js           ✅
│   ├── middleware/
│   │   └── authMiddleware.js            ✅
│   ├── ml_models/                       ⚠️ COPY MODEL ANDA DI SINI
│   │   ├── movie_recommendation_model.h5
│   │   ├── user_encoder.pkl
│   │   ├── movie_encoder.pkl
│   │   └── movies_data.csv
│   ├── python_scripts/
│   │   └── predict.py                   ✅
│   ├── .env                             ✅
│   ├── package.json                     ✅
│   └── server.js                        ✅
│
├── frontend/
│   ├── src/
│   │   ├── components/         🔨 AKAN DIBUAT
│   │   ├── pages/              🔨 AKAN DIBUAT
│   │   ├── services/           🔨 AKAN DIBUAT
│   │   ├── context/            🔨 AKAN DIBUAT
│   │   ├── styles/             🔨 AKAN DIBUAT
│   │   └── App.jsx             🔨 AKAN DIBUAT
│   ├── package.json            ✅
│   ├── vite.config.js          ✅
│   ├── .env                    ✅
│   └── index.html              ✅
│
└── database/
    ├── schema.sql               ✅
    └── seed.sql                 ✅
\`\`\`

---

## 🎨 Features yang Sudah Diimplementasi

### Backend API Endpoints:

**Authentication:**
- POST /api/auth/register - Register user baru
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user

**Movies:**
- GET /api/movies - Get all movies (dengan pagination)
- GET /api/movies/:id - Get detail movie
- GET /api/movies/category/:category - Get movies by category
- GET /api/movies/search/:query - Search movies

**Click Tracking:**
- POST /api/clicks - Track user click
- GET /api/clicks/history - Get click history
- GET /api/clicks/top - Get most clicked movies
- GET /api/clicks/recommendations - Click-based recommendations
- GET /api/clicks/analytics - Click analytics

**AI Recommendations:**
- GET /api/recommendations/ai - AI-powered recommendations
- GET /api/recommendations/hybrid - Hybrid (AI + Click-based)
- GET /api/recommendations/homepage - Personalized homepage

---

## 🤖 Algoritma yang Digunakan

1. **Neural Collaborative Filtering (NCF)** - Model dari notebook Anda
2. **Click-based Algorithm** - Rekomendasi berdasarkan klik user
3. **Hybrid Algorithm** - Kombinasi AI + Click tracking

---

## 🎯 Next Steps

1. ✅ Save model dari notebook
2. ✅ Setup database MySQL
3. ✅ Copy model files ke ml_models/
4. ✅ Install & run backend
5. 🔨 Saya akan buatkan frontend React lengkap
6. 🔨 Testing & deployment

---

## 📝 Notes

- Backend menggunakan **Node.js + Express + MySQL**
- Frontend akan menggunakan **React + Vite**
- Model ML di-load via **Python script** yang di-spawn dari Node.js
- Click tracking otomatis setiap user klik movie
- Recommendation di-cache untuk performa

