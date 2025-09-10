const Button01 = () => {
    const typeButton = ['Acepar', 'Cancelar', 'Enviar', 'Guardar', 'Eliminar'];

    const stylebutton = {
        margin: '5px',
        color: '#fff',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        border: 'none',
    }

    const colorsButtons = {
        blue: '#1262B5',
        orange: '#B54012',
        yellow: '#A7B512',
        green: '#12B546',
        red: '#B5121D',
    }

    return (
        <div>
            {typeButton.map((btn, index) => (
                <button
                    key={index}
                    style={{ ...stylebutton, backgroundColor: Object.values(colorsButtons)[index] }}
                    onClick={() => alert(`Has presionado ${btn} `)}
                >
                    {btn}
                </button>
            ))}
        </div>
    );
}

export default Button01;
