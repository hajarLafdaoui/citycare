# CityCare 📍

CityCare is a modern, responsive civic reporting platform designed for urban improvement in Morocco. It empowers citizens to report local issues like trash, broken lighting, or road damage directly to a central platform for tracking and resolution.

## 🚀 Getting Started

Follow these steps to get the project running locally on your machine.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher is recommended).

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project directory:**
   ```bash
   cd citycare
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Project

To start the development server:
```bash
npm run dev
```
Once the command finishes, open your browser and go to the local URL provided (usually `http://localhost:5173`).

---

## 🛠️ Built With

- **React** (v19) - Frontend framework
- **Vite** - Build tool and development server
- **Leaflet & React-Leaflet** - Interactive maps
- **Lucide React** - Icon library
- **Vanilla CSS** - Custom professional design system

## 📂 Project Structure

- `/src/pages` - Main application views (Home, Map, Reports, etc.)
- `/src/components` - Reusable UI components (Navbar, Footer, Modal)
- `/src/data` - Mock data and initial state
- `/src/index.css` - Global styles and design system tokens

## 📝 Features

- **Interactive Map**: View and filter urban issues centered on Casablanca, Morocco.
- **Reporting System**: Custom modal for submitting new reports with category and location.
- **Tracking**: Check the real-time status of reports using a reference number.
- **Knowledge Hub**: Educational articles on community safety and environment.
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices.

---

## 🧼 Clearing Test Data

If you have added test reports and want to clear them, you can use the **"Clear Test Reports"** link found in the website footer.
