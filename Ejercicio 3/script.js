const estanteria = {
    libros: [{
        nombre: 'El caballero oscuro',
        autor: 'Frank Miller',
        leido: false
    },
    {
        nombre: 'El mundo amarillo',
        autor: 'Albert Espinosa',
        leido: false,
    },
    {
        nombre: 'Harry Potter y el caliz de fuego',
        autor: 'J.K. Rowling',
        leido: true,
    },
    {
        nombre: 'El ingenioso hidalgo Don Quijote de la Mancha',
        autor: 'Miguel de Cervantes',
        leido: false
    },
    {
        nombre: 'Berserk',
        autor: 'Kentaro Miura',
        leido: true
    },
    {
        nombre: 'Iliada',
        autor: 'Homero',
        leido: false
    }],

    log() {
        const { libros } = this;
        let resultado = "";
        for (const libro of libros) {
            const prefijo = libro.leido ? 'Ya has' : 'Aun no has';
            
            resultado += `${prefijo} leído ${libro.nombre} de ${libro.autor}\n`;
        }
        console.log(resultado);
    },
    
    sugerencia() {
        const librosNoLeidos = this.libros.filter(libro => libro.leido === false);
        
        if (librosNoLeidos.length > 0) {
            const indiceRandom = Math.floor(Math.random() * librosNoLeidos.length);
            
            const elementoRandom = librosNoLeidos[indiceRandom];
            
            console.log(`Te sugiero ${elementoRandom.nombre} de ${elementoRandom.autor}`);
        } else {
            console.log("¡Has leído todos los libros! 🎉 No hay sugerencias disponibles.");
        }
    }
}

estanteria.log(); 
estanteria.sugerencia();