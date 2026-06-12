import express from "express";
import cookieParser from "cookie-parser";

//Todos los imports de routes
import patientRoutes from "./src/routes/patients.js"
import specialtyRoutes from "./src/routes/specialties.js"
import quoteRoutes from "./src/routes/quotes.js"
import fileRoutes from "./src/routes/files.js"
import equipmentRoutes from "./src/routes/equipment.js"
import loginPatientsRoutes from "./src/routes/loginPatients.js"
import logoutRoutes from "./src/routes/logout.js"
import registerPatientRoutes from "./src/routes/registerPatients.js"
import recoveryPasswordRoutes from "./src/routes/recoveryPasswordRoutes.js"


import cors from "cors";

const app = express();

app.use(
    cors({
        origin:["http://localhost:5173", "http://localhost:5174"],
        credentials: true,
    })
);

app.use(cookieParser());

app.use(express.json());

//todas las rutas
app.use("/api/patients", patientRoutes)
app.use("/api/specialties", specialtyRoutes)
app.use("/api/quotes", quoteRoutes)
app.use("/api/files", fileRoutes)
app.use("/api/equipments", equipmentRoutes)
app.use("/api/loginPatients", loginPatientsRoutes)
app.use("/api/logout", logoutRoutes)
app.use("/api/registerPatients", registerPatientRoutes)
app.use("/api/recoveryPassword", recoveryPasswordRoutes)


export default app;