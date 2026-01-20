
# 🛡️ NPM Package Vulnerability Checker

## 📌 Overview

The **NPM Package Vulnerability Checker** is a full-stack security tool that allows developers to:

* 🔍 Scan **individual NPM packages**
* 🧠 Detect known vulnerabilities using **official `npm audit`**
* 📊 View structured vulnerability results in a clean UI

### How it works (High Level)

1. User submits:

   * A package name & version **OR**
   * A full `package.json`
2. Frontend sends data to the Flask backend
3. Backend:

   * Creates a temporary project
   * Installs dependencies
   * Runs `npm audit --json`
4. Results are returned and displayed in the UI

✅ **No external APIs**
✅ **Runs completely locally**
✅ **Uses official NPM audit engine**

---

## ⚙️ Installation & Run Setup (Local)

### 🧩 Prerequisites

Ensure these are installed:

| Tool    | Version         |
| ------- | --------------- |
| Node.js | 18+             |
| npm     | Comes with Node |
| Python  | 3.9+            |
| pip     | Latest          |

Verify:

```bash
node -v
npm -v
python --version
```

---

## 🚀 Step-by-Step Setup

### 🔹 1. Clone the Repository

```bash
git clone https://github.com/robinhaxks/npm_package_checker.git
cd npm_package_checker
```

---

### 🔹 2. Install Frontend Dependencies

```bash
npm install
```

This installs:

* React
* TypeScript
* Vite
* UI dependencies

---

### 🔹 3. Backend Setup (Python)

Move to backend directory:

```bash
cd python_backend
```

#### Create Virtual Environment (Recommended)

```bash
python -m venv venv
```

Activate it:

**Windows**

```bash
venv\Scripts\activate
```

**Linux / macOS**

```bash
source venv/bin/activate
```

---

#### Install Python Dependencies

```bash
pip install flask flask-cors
```

---

### 🔹 4. Configure NPM Path (Important)

#### Windows Users

Ensure this exists in `python_backend/app.py`:

```python
NPM_PATH = r"C:\Program Files\nodejs\npm.cmd"
```

If Node.js is installed elsewhere, update the path.

#### Linux / macOS Users

Replace with:

```python
NPM_PATH = "npm"
```

---

### 🔹 5. Run Backend Server

From `python_backend/`:

```bash
python app.py
```

Backend will run on:

```
http://localhost:7894
```

✅ Leave this terminal running

---

### 🔹 6. Run Frontend Server

Open a **new terminal**, go to project root:

```bash
cd ..
npm run dev
```

Frontend will run on:

```
http://localhost:3000
```

---

## ✅ Application is Now Running

| Service     | URL                                                                |
| ----------- | ------------------------------------------------------------------ |
| Frontend    | [http://localhost:5173](http://localhost:3000)                     |
| Backend API | [http://localhost:7894/api/audit](http://localhost:7894/api/audit) |

---

## 🧪 Usage Guide

### ▶ Single Package Scan

1. Enter package name (e.g. `react`)
2. Optional version (e.g. `18.2.0`)
3. Click **Check Vulnerabilities**

---


## 🔌 API Overview

### Endpoint

```
POST /api/audit
```

### Single Package Payload

```json
{
  "packageName": "lodash",
  "version": "4.17.21"
}
```


---

## 🛠️ Troubleshooting

### ❌ npm audit fails

✔ Node.js must be installed
✔ npm must be accessible by backend

---

### ❌ CORS error

✔ Backend uses `flask-cors`
✔ Ensure frontend hits correct API URL

---

## 🔐 Security Notes

* Runs everything **locally**
* Temporary directories are auto-cleaned
* No data is uploaded to external services

---

## 🧱 Future Improvements

* Severity filtering (Critical / High)
* CVE references
* PDF / JSON report export
* Docker support
* Multi-package comparison

---
