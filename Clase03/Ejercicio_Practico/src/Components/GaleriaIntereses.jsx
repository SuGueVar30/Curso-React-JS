import { useState } from "react";

import '../Styles/GaleriaIntereses.css';

const GaleriaIntereses = ({ intereses }) => {
    const [colors, setColors] = useState(
        intereses.map((_, i) => Object.values(colorsButtons)[i])
    );

    const handleClick = (index) => {
        const nuevos = [...colors];
        nuevos[index] = Object.values(handleColors)[index]; // cambia solo ese botón
        setColors(nuevos);
    };

    return (
        <div className='contenedorGaleria'>
            <p className='tituloGaleria'>Intereses del Equipo</p>
            <div className='contenedorBotones'>
                {intereses.map((interes, index) => (
                    <button
                        key={index}
                        className='botonGaleria'
                        onClick={() => handleClick(index)}
                        style={{
                            backgroundColor: colors[index]
                        }}>
                        {interes}
                    </button>
                ))}
            </div>
        </div>
    );
}

const colorsButtons = {
    azul: '#0c73daff',
    verde: '#259c25ff',
    naranja: '#d88f08ff',
    morado: '#5f045fff',
    rojo: '#ff0062c0',
    gris: '#505050da',

}

const handleColors = {
    azul: '#00264dff',
    verde: '#0e580eff',
    naranja: '#8a5c06ff',
    morado: '#2c032cff',
    rojo: '#830b39c0',
    gris: '#201f1fda',

}

export default GaleriaIntereses;
