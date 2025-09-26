

// src/pages/Dashboard.tsx
import React from "react";
import { useAuth } from "./AuthContext";



const Dashboard: React.FC = () => {
const { user } = useAuth();


return (
<div className="p-4">
<p>Rol: {user?.rol}</p>
<p>Estrato: {user?.estrato}</p>
</div>
);
};


export default Dashboard;