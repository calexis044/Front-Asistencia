import RegistrarAsistencia from "./form"
import ListEstudiante from "./list"
import '../css/home.css'

const Home = () => {
    return (
       <>
        <div className="titulo">
            <br />
            <h1>Bienvenido al Sistema de Asistencia</h1>
        </div>

        <div className="paginas">
            <div className="PF">
                <RegistrarAsistencia/>
            </div>
            <div className="PL">
                <ListEstudiante/>
            </div>
        </div>
       </>
    )
}

export default Home