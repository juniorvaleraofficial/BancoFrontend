import axios from "axios";

const API_URL = "https://localhost:7221/api/estudiantes";

export const getEstudiantes = () => axios.get(API_URL);

export const crearEstudiante = (data) => axios.post(API_URL, data);

export const eliminarEstudiante = (id) => axios.delete(`${API_URL}/${id}`);
