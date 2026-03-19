import { useEffect, useState } from "react";
import axios from "axios";
import '../css/list.css'

const ListEstudiante = () => {
    const [estudiantes, setEstudiantes] = useState([])
    const [loading, setLoading] = useState(true)

    const listEs = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Estudiante/listarEs`)
        setEstudiantes(response.data.estudiantes)
      } catch (error) {
        console.error("Error al cargar estudiantes:", error)
      } finally {
        setLoading(false)
      }
    }
    useEffect(() => {
      listEs()
    }, [])

    if (loading) return <p className="loading">Cargando...</p>

    if (estudiantes.length === 0) {
      return (
        <div className="alert">
          <strong>No existen registros de estudiantes</strong>
        </div>
      )
    }
    return (
        <table className="tabla">
            <thead>
            <tr>
                <th>N°</th>
                <th>Nombre</th>
                <th>Fecha</th>
                <th>Hora</th>
            </tr>
            </thead>
            <tbody>
                {estudiantes.map((estudiantes, index) => (
                    <tr key={estudiantes._id}>
                        <td>{index + 1}</td>
                        <td>{estudiantes.nombre} {estudiantes.apellido}</td>
                        <td>{new Date(estudiantes.hora).toLocaleDateString()}</td>
                        <td>{new Date(estudiantes.hora).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default ListEstudiante