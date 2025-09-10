import '../styles/TarjetaProyecto.css';

const TarjetaProyecto = ({ titulo, descripcion, botonTexto }) => {
    return (
        <div className='tarjeta'>
            <p className='titulo'>{titulo}</p>
            <p className='descripcion'>{descripcion}</p>
            <button className='botonTarjeta'
                onClick={() => {
                    console.log(`Explorando: ${titulo}`),
                        alert(`Explorando: ${titulo}`)
                }}>
                {botonTexto}
            </button>
        </div>
    );
}

export default TarjetaProyecto;
