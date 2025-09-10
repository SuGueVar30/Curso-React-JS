const Persona = {
    nombre: "Juan Pérez",
    edad: 30,
    profesion: "Desarrollador Web",
    ciudad: "Madrid",
    intereses: ["Programación", "Música", "Deportes"],

    saludar: function () {
        console.log(`Hola, me llamo ${this.nombre}, tengo ${this.edad} años y soy ${this.profesion}.`);
    }
} 

Persona.saludar();
console.log(`Vivo en ${Persona.ciudad} y me gustan: ${Persona.intereses.join(", ")}.`);
