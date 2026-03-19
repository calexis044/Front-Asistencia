import { useForm } from "react-hook-form";
import { useState } from "react";
import axios from "axios";
import '../css/form.css'

const RegistrarAsistencia = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()

    const [ahora] = useState(() => {
        const now = new Date()
        const fecha = now.toLocaleDateString('en-CA')
        const hora = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
        return { fecha, hora }
    })

    const onSubmit = async (data) => {
        try {
            const dataConHora = { 
                ...data, 
                hora: new Date().toLocaleString('sv-SE', { timeZone: 'America/Guayaquil' }) 
            }
            await axios.post(`${import.meta.env.VITE_API_URL}/api/Estudiante/Estudiantes`, dataConHora)
            alert("Estudiante creado correctamente")
        } catch (error) {
            console.error("Error al crear:", error)
        }
    }

    return (
        <div className="container-crear-flex">
            <form onSubmit={handleSubmit(onSubmit)} className="form-estudiante">
                <h2>Registro de Asistencia</h2>

                <div className="form-grid">

                    <div>
                        <label>Nombre</label>
                        <input
                            type="text"
                            placeholder="Ingresa el nombre"
                            {...register("nombre", { required: "El nombre es obligatorio" })}
                        />
                        {errors.nombre && <p className="error">{errors.nombre.message}</p>}
                    </div>

                    <div>
                        <label>Apellido</label>
                        <input
                            type="text"
                            placeholder="Ingresa el apellido"
                            {...register("apellido", { required: "El apellido es obligatorio" })}
                        />
                        {errors.apellido && <p className="error">{errors.apellido.message}</p>}
                    </div>

                    <div>
                        <label>Fecha</label>
                        <input
                            type="date"
                            readOnly
                            value={ahora.fecha}
                            onChange={() => {}}
                        />
                    </div>

                    <div>
                        <label>Hora</label>
                        <input
                            type="time"
                            readOnly
                            value={ahora.hora}
                            onChange={() => {}}
                        />
                    </div>

                </div>

                <button type="submit">Crear</button>
            </form>
        </div>
    )
}

export default RegistrarAsistencia