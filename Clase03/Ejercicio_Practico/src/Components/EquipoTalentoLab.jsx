import '../Styles/EquipoTalentoLab.css';

function EquipoTalentoLab({ equipo }) {
    return (
        <section className='section'>
            <p className='tittle'>Equipo Talento Lab</p>
            <div className='container'>
                {equipo.map((miembro, index) => (
                    <div key={index} className='card'>
                        <img src={miembro.imagen} alt={miembro.nombre} className='image' />
                        <div className='nameContent'>
                            <p className='name'>{miembro.nombre}</p>
                            <p className='name'>{miembro.apellido}</p>
                        </div>
                        <p className='role'>{miembro.rol}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default EquipoTalentoLab;
