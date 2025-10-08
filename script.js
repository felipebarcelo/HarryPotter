// Array de objetos con información de cada casa de Hogwarts
const casas = [
    {
        tipo: "gryffindor",
        nombre: "Gryffindor",
        escudo: "gryffindor.webp",
        caracteristicas: [
            "Valentía y coraje en situaciones difíciles",
            "Audacia para enfrentar desafíos",
            "Fuerza de espíritu y determinación",
            "Caballerosidad y sentido del honor",
            "Impulsividad y tendencia a actuar sin pensar",
            "Lealtad inquebrantable hacia amigos y causas"
        ],
        descripcion: "Gryffindor valora el coraje por encima de todo, pero también la osadía, el temple y la caballerosidad. Sus miembros están dispuestos a arriesgarlo todo por lo que creen correcto."
    },
    {
        tipo: "slytherin",
        nombre: "Slytherin",
        escudo: "slytherin.webp",
        caracteristicas: [
            "Ambición y deseo de éxito",
            "Astucia e inteligencia estratégica",
            "Determinación para alcanzar metas",
            "Auto-preservación y sentido práctico",
            "Habilidades de liderazgo naturales",
            "Lealtad selectiva hacia quienes se lo merecen"
        ],
        descripcion: "Slytherin produce más magos tenebrosos que cualquier otra casa, pero también grandes líderes y magos excepcionales. Valoran la ambición, la astucia y el ingenio."
    },
    {
        tipo: "ravenclaw",
        nombre: "Ravenclaw",
        escudo: "ravenclaw.webp",
        caracteristicas: [
            "Sabiduría y amor por el aprendizaje",
            "Creatividad e ingenio para resolver problemas",
            "Curiosidad intelectual insaciable",
            "Originalidad en el pensamiento",
            "Individualismo y pensamiento independiente",
            "Aprecio por las artes y el conocimiento"
        ],
        descripcion: "Ravenclaw valora el aprendizaje, la sabiduría, el ingenio y el intelecto. Sus miembros suelen ser excéntricos y poseen habilidades intelectuales extraordinarias."
    },
    {
        tipo: "hufflepuff",
        nombre: "Hufflepuff",
        escudo: "hufflepuff.webp",
        caracteristicas: [
            "Lealtad inquebrantable y trabajo duro",
            "Paciencia y perseverancia ante dificultades",
            "Sentido de justicia y juego limpio",
            "Amabilidad y empatía hacia los demás",
            "Modestia y falta de pretensiones",
            "Capacidad para encontrar lo bueno en todos"
        ],
        descripcion: "Hufflepuff valora el trabajo duro, la paciencia, la justicia y la lealtad. Son los más inclusivos de todas las casas y juzgan a las personas por su carácter."
    }
];

// Elementos del DOM
const houseNameElement = document.getElementById('house-name');
const houseCrestElement = document.getElementById('house-crest');
const houseTraitsElement = document.getElementById('house-traits');
const houseDescriptionElement = document.getElementById('house-description');
const houseContent = document.querySelector('.house-content');
const houseButtons = document.querySelectorAll('.house-btn');

// Cargar la última selección del usuario al recargar la página
document.addEventListener('DOMContentLoaded', function() {
    const ultimaCasa = localStorage.getItem('ultimaCasa');
    
    if (ultimaCasa) {
        mostrarCasa(ultimaCasa);
    } else {
        // Mostrar información inicial
        mostrarInformacionInicial();
    }
});

// Añadir event listeners a los botones de casa
houseButtons.forEach(button => {
    button.addEventListener('click', function() {
        const casaSeleccionada = this.getAttribute('data-house');
        mostrarCasa(casaSeleccionada);
        
        // Guardar la selección en localStorage
        localStorage.setItem('ultimaCasa', casaSeleccionada);
    });
});

// Función para mostrar información inicial
function mostrarInformacionInicial() {
    houseNameElement.textContent = "Hogwarts";
    houseDescriptionElement.textContent = "Cada casa de Hogwarts representa valores y características únicas que definen a sus miembros. Selecciona una casa para conocer más sobre ella.";
    
    // Limpiar características
    houseTraitsElement.innerHTML = '<li>Selecciona una casa para conocer sus características</li>';
    
    // Ocultar escudo
    houseCrestElement.style.display = 'none';
}

// Función para mostrar la casa seleccionada
function mostrarCasa(tipoCasa) {
    // Encontrar la casa correspondiente en el array
    const casa = casas.find(c => c.tipo === tipoCasa);
    
    if (!casa) {
        console.error('Casa no encontrada:', tipoCasa);
        return;
    }
    
    console.log('Mostrando casa:', casa.nombre);
    
    // Aplicar animación de salida
    houseContent.classList.remove('show');
    houseCrestElement.classList.remove('loaded');
    
    // Esperar a que termine la animación de salida antes de cambiar el contenido
    setTimeout(() => {
        // Cambiar el contenido
        houseNameElement.textContent = casa.nombre;
        houseDescriptionElement.textContent = casa.descripcion;
        
        // Limpiar y agregar nuevas características
        houseTraitsElement.innerHTML = '';
        casa.caracteristicas.forEach(caracteristica => {
            const li = document.createElement('li');
            li.textContent = caracteristica;
            houseTraitsElement.appendChild(li);
        });
        
        // Mostrar y cargar el escudo
        houseCrestElement.style.display = 'block';
        
        // Cargar la imagen local
        houseCrestElement.src = casa.escudo;
        houseCrestElement.alt = `Escudo de ${casa.nombre}`;
        
        // Aplicar animación de entrada después de cargar la imagen
        setTimeout(() => {
            houseContent.classList.add('show');
            houseCrestElement.classList.add('loaded');
        }, 100);
        
        // Cambiar el color de fondo según la casa
        cambiarFondo(tipoCasa);
    }, 300);
}

// Función para cambiar el color de fondo según la casa
function cambiarFondo(tipoCasa) {
    const body = document.body;
    
    // Remover clases anteriores
    body.classList.remove('gryffindor-bg', 'slytherin-bg', 'ravenclaw-bg', 'hufflepuff-bg');
    
    // Añadir nueva clase según la casa
    body.classList.add(`${tipoCasa}-bg`);
}