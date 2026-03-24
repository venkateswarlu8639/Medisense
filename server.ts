import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Mock Hospital Data
  app.get("/api/hospitals", (req, res) => {
    res.json([
      { id: 1, name: "City General Hospital", lat: 17.3850, lng: 78.4867, distance: "1.2 km", waitTime: "15 mins", contact: "+91 40 1234 5678", address: "123 Main St, Hyderabad" },
      { id: 2, name: "Apollo Health City", lat: 17.4250, lng: 78.4167, distance: "3.5 km", waitTime: "45 mins", contact: "+91 40 8765 4321", address: "Jubilee Hills, Hyderabad" },
      { id: 3, name: "Care Hospitals", lat: 17.4150, lng: 78.4467, distance: "2.8 km", waitTime: "30 mins", contact: "+91 40 5555 6666", address: "Banjara Hills, Hyderabad" },
      { id: 4, name: "Rainbow Children's Hospital", lat: 17.4350, lng: 78.4567, distance: "4.1 km", waitTime: "10 mins", contact: "+91 40 9999 8888", address: "Madhapur, Hyderabad" },
    ]);
  });

  // Mock Doctors API
  app.get("/api/doctors", (req, res) => {
    res.json([
      { id: 1, name: "Dr. Ramesh Kumar", specialty: "General Physician", experience: "15 years", rating: 4.8 },
      { id: 2, name: "Dr. Lakshmi Devi", specialty: "Pediatrician", experience: "10 years", rating: 4.9 },
      { id: 3, name: "Dr. Arjun Reddy", specialty: "Cardiologist", experience: "20 years", rating: 4.7 },
      { id: 4, name: "Dr. Sangeetha Rao", specialty: "Dermatologist", experience: "8 years", rating: 4.6 },
    ]);
  });

  // Mock Health Alerts
  app.get("/api/alerts", (req, res) => {
    res.json([
      { id: 1, type: "Warning", message: "Increase in seasonal flu cases in your area." },
      { id: 2, type: "Info", message: "Free vaccination drive at City General Hospital this Sunday." },
    ]);
  });

  // Mock Disease Trends
  app.get("/api/trends", (req, res) => {
    res.json([
      { month: "Jan", flu: 400, dengue: 240, covid: 100 },
      { month: "Feb", flu: 300, dengue: 139, covid: 80 },
      { month: "Mar", flu: 200, dengue: 980, covid: 120 },
      { month: "Apr", flu: 278, dengue: 390, covid: 150 },
      { month: "May", flu: 189, dengue: 480, covid: 110 },
      { month: "Jun", flu: 250, dengue: 300, covid: 90 },
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
