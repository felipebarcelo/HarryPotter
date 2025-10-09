// Array de objetos con información de cada casa de Hogwarts
const casas = [
    {
        tipo: "gryffindor",
        nombre: "Gryffindor",
        escudo: "01.webp",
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
        escudo: "02.webp",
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
        escudo: "03.webp",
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
        escudo: "04.webp",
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

// Variables globales para elementos del DOM
let houseNameElement, houseCrestElement, houseTraitsElement, houseDescriptionElement;
let houseContent, houseButtons;
let inicioPage, mainPage, btnDescubrir, btnExplorar, btnVolver, btnMusic, hedwigTheme;

// Estado de la música
let musicaReproduciendo = false;

// Inicialización cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado - inicializando...');
    
    // Inicializar elementos del DOM
    inicializarElementosDOM();
    
    // Configurar event listeners
    configurarEventListeners();
    
    // Mostrar página de inicio por defecto
    mostrarPagina('inicio');
    
    // Intentar reproducir música automáticamente después de un breve delay
    setTimeout(() => {
        reproducirMusicaAutomaticamente();
    }, 500);
});

// Función para inicializar todos los elementos del DOM
function inicializarElementosDOM() {
    console.log('Inicializando elementos DOM...');
    
    // Elementos de la página principal
    houseNameElement = document.getElementById('house-name');
    houseCrestElement = document.getElementById('house-crest');
    houseTraitsElement = document.getElementById('house-traits');
    houseDescriptionElement = document.getElementById('house-description');
    houseContent = document.querySelector('.house-content');
    houseButtons = document.querySelectorAll('.house-btn');
    
    // Elementos de la página de inicio
    inicioPage = document.getElementById('inicio-page');
    mainPage = document.getElementById('main-page');
    btnDescubrir = document.getElementById('btn-descubrir');
    btnExplorar = document.getElementById('btn-explorar');
    btnVolver = document.getElementById('btn-volver');
    btnMusic = document.getElementById('btn-music');
    hedwigTheme = document.getElementById('hedwig-theme');
    
    console.log('=== VERIFICACIÓN DE ELEMENTOS ===');
    console.log('btnDescubrir:', btnDescubrir);
    console.log('btnExplorar:', btnExplorar);
    console.log('btnVolver:', btnVolver);
    console.log('houseButtons:', houseButtons);
    console.log('==============================');
}

function configurarEventListeners() {
    console.log('Configurando event listeners...');
    
    // Botón "¡Sí, quiero saberlo!" - Selección automática del sombrero
    if (btnDescubrir) {
        btnDescubrir.addEventListener('click', function() {
            console.log('✅ Botón "Descubrir" clickeado - sombrero seleccionando casa...');
            simularSeleccionSombrero();
        });
    } else {
        console.error('❌ btnDescubrir no encontrado');
    }
    
    // Botón "Primero quiero explorar las casas" - Va a la página principal para elegir
    if (btnExplorar) {
        btnExplorar.addEventListener('click', function() {
            console.log('✅ Botón "Explorar" clickeado - yendo a selección manual');
            mostrarPagina('main');
            // Hacer scroll suave a la sección de casas
            setTimeout(() => {
                const seccionCasas = document.querySelector('.house-content');
                if (seccionCasas) {
                    seccionCasas.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300); // Espera a que la página principal esté visible
        });
    } else {
        console.error('❌ btnExplorar no encontrado');
    }
    
    // Botón "Volver al inicio" - Regresa a la página de inicio
    if (btnVolver) {
        btnVolver.addEventListener('click', function() {
            console.log('✅ Botón "Volver" clickeado - regresando al inicio');
            mostrarPagina('inicio');
        });
    } else {
        console.error('❌ btnVolver no encontrado');
    }
    
    // Control de música manual
    if (btnMusic && hedwigTheme) {
        btnMusic.addEventListener('click', function() {
            console.log('🎵 Botón música clickeado');
            toggleMusica();
        });
    } else {
        console.error('❌ Elementos de música no encontrados');
    }
    
    // Event listeners para los botones de las casas
    if (houseButtons && houseButtons.length > 0) {
        houseButtons.forEach((button, index) => {
            button.addEventListener('click', function() {
                const casaSeleccionada = this.getAttribute('data-house');
                console.log(`🏠 Botón casa ${casaSeleccionada} clickeado (índice ${index})`);
                mostrarCasa(casaSeleccionada);
                localStorage.setItem('ultimaCasa', casaSeleccionada);
            });
        });
        console.log(`✅ Event listeners configurados para ${houseButtons.length} botones de casas`);
    } else {
        console.error('❌ No se encontraron botones de casas');
    }
}

// Función para simular la selección del sombrero
function simularSeleccionSombrero() {
    console.log('🎩 El sombrero seleccionador está pensando...');
    
    // Cambiar el diálogo del sombrero
    const hatDialogue = document.querySelector('.hat-dialogue p');
    if (hatDialogue) {
        hatDialogue.textContent = 'Déjame ver... Hmm... interesante... muy interesante...';
        hatDialogue.style.fontStyle = 'italic';
    }
    
    // Animación del sombrero pensando
    const sortingHat = document.querySelector('.sorting-hat');
    if (sortingHat) {
        sortingHat.style.animation = 'pensar 2s ease-in-out infinite';
    }
    
    // Crear estilo para la animación de pensar
    if (!document.querySelector('#animacion-pensar')) {
        const style = document.createElement('style');
        style.id = 'animacion-pensar';
        style.textContent = `
            @keyframes pensar {
                0%, 100% { transform: rotate(-5deg) scale(1); }
                25% { transform: rotate(5deg) scale(1.05); }
                50% { transform: rotate(-3deg) scale(1.02); }
                75% { transform: rotate(3deg) scale(1.05); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Esperar 3 segundos para simular que el sombrero está pensando
    setTimeout(() => {
        // Seleccionar una casa aleatoria
        const casaSeleccionada = seleccionAleatoriaSombrero();
        console.log('🎩 ¡El sombrero ha decidido! Casa:', casaSeleccionada);
        
        // Cambiar el diálogo final
        if (hatDialogue) {
            hatDialogue.textContent = `¡${casas.find(c => c.tipo === casaSeleccionada).nombre.toUpperCase()}!`;
            hatDialogue.style.fontStyle = 'normal';
            hatDialogue.style.fontWeight = 'bold';
            hatDialogue.style.fontSize = '2rem';
            hatDialogue.style.color = '#740001';
        }
        
        // Restaurar animación normal del sombrero
        if (sortingHat) {
            sortingHat.style.animation = 'float 6s ease-in-out infinite';
        }
        
        // Esperar 2 segundos más y luego ir a la casa seleccionada
        setTimeout(() => {
            mostrarPagina('main');
            mostrarCasa(casaSeleccionada);
            localStorage.setItem('ultimaCasa', casaSeleccionada);
            localStorage.setItem('seleccionSombrero', 'true');
        }, 2000);
        
    }, 3000);
}

// Función para selección aleatoria del sombrero
function seleccionAleatoriaSombrero() {
    const casaAleatoria = casas[Math.floor(Math.random() * casas.length)];
    console.log('🎩 El sombrero seleccionó:', casaAleatoria.nombre);
    return casaAleatoria.tipo;
}

// Función para reproducir música automáticamente
function reproducirMusicaAutomaticamente() {
    console.log('🎵 Intentando reproducir música automáticamente...');
    
    if (!hedwigTheme) {
        console.error('❌ Elemento de audio no encontrado');
        return;
    }
    
    // Primero intentamos reproducir
    const promise = hedwigTheme.play();
    
    if (promise !== undefined) {
        promise.then(() => {
            console.log('✅ Música reproducida automáticamente');
            musicaReproduciendo = true;
            if (btnMusic) {
                btnMusic.textContent = '⏸️ Pausar música';
            }
            
            // Configurar para que se repita automáticamente
            hedwigTheme.loop = true;
            
        }).catch(error => {
            console.log('❌ No se pudo reproducir automáticamente:', error);
            musicaReproduciendo = false;
            if (btnMusic) {
                btnMusic.textContent = '🎵 Reproducir Hedwig\'s Theme';
            }
        });
    }
}

// Función para alternar reproducción/pausa
function toggleMusica() {
    if (!hedwigTheme || !btnMusic) {
        console.error('❌ Elementos de música no disponibles');
        return;
    }
    
    if (musicaReproduciendo) {
        hedwigTheme.pause();
        musicaReproduciendo = false;
        btnMusic.textContent = '🎵 Reproducir Hedwig\'s Theme';
        console.log('⏸️ Música pausada');
    } else {
        hedwigTheme.play().then(() => {
            musicaReproduciendo = true;
            btnMusic.textContent = '⏸️ Pausar música';
            console.log('▶️ Música reproduciéndose');
        }).catch(error => {
            console.error('❌ Error al reproducir música:', error);
            btnMusic.textContent = '❌ Error al reproducir';
        });
    }
}

function mostrarPagina(pagina) {
    console.log('🔄 Cambiando a página:', pagina);
    
    // Ocultar todas las páginas
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    // Mostrar la página solicitada
    if (pagina === 'inicio') {
        if (inicioPage) {
            inicioPage.classList.add('active');
            console.log('✅ Página de inicio activada');
            
            // Restaurar el diálogo original del sombrero
            const hatDialogue = document.querySelector('.hat-dialogue p');
            if (hatDialogue) {
                hatDialogue.textContent = '¿Estás listo para descubrir a qué casa de Hogwarts perteneces?';
                hatDialogue.style.fontStyle = 'normal';
                hatDialogue.style.fontWeight = 'normal';
                hatDialogue.style.fontSize = '';
                hatDialogue.style.color = '';
            }
        } else {
            console.error('❌ Página de inicio no encontrada');
        }
    } else if (pagina === 'main') {
        if (mainPage) {
            mainPage.classList.add('active');
            console.log('✅ Página principal activada');
            
            // Mostrar información inicial para exploración manual
            mostrarInformacionInicial();
        } else {
            console.error('❌ Página principal no encontrada');
        }
    }
}

// Función para mostrar información inicial
function mostrarInformacionInicial() {
    console.log('🏰 Mostrando información inicial de Hogwarts');
    
    if (!houseNameElement || !houseDescriptionElement || !houseTraitsElement || !houseCrestElement) {
        console.error('❌ Elementos para información inicial no encontrados');
        return;
    }
    
    houseNameElement.textContent = "Hogwarts";
    houseDescriptionElement.textContent = "Cada casa de Hogwarts representa valores y características únicas que definen a sus miembros. Selecciona una casa para conocer más sobre ella.";
    
    // Limpiar características
    houseTraitsElement.innerHTML = '<li>Selecciona una casa para conocer sus características</li>';
    
    // Ocultar escudo
    houseCrestElement.style.display = 'none';
    
    // Asegurarse de que el contenido sea visible
    if (houseContent) {
        setTimeout(() => {
            houseContent.classList.add('show');
        }, 100);
    }
}

// Función para mostrar la casa seleccionada
function mostrarCasa(tipoCasa) {
    // Encontrar la casa correspondiente en el array
    const casa = casas.find(c => c.tipo === tipoCasa);
    
    if (!casa) {
        console.error('❌ Casa no encontrada:', tipoCasa);
        return;
    }
    
    console.log('🏠 Mostrando casa:', casa.nombre);
    
    // Verificar que los elementos necesarios existen
    if (!houseContent || !houseCrestElement || !houseNameElement || !houseDescriptionElement || !houseTraitsElement) {
        console.error('❌ Elementos necesarios para mostrar casa no encontrados');
        return;
    }
    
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
        
        // Manejar errores de imagen
        houseCrestElement.onerror = function() {
            console.error('❌ Error cargando imagen:', casa.escudo);
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YwZjBmMCIvPjx0ZXh0IHg9IjEwMCIgeT0iMTAwIiBmb250LWZhbWlseT0iQmVubmUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Fc2N1ZG8gZGUge2Nhc2Eubm9tYnJlfTwvdGV4dD48L3N2Zz4=';
        };
        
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
    
    console.log('🎨 Fondo cambiado a:', tipoCasa);
}

// Función para depuración - mostrar estado actual
function mostrarEstado() {
    console.log('=== 🧙‍♂️ ESTADO ACTUAL ===');
    console.log('Música reproduciendo:', musicaReproduciendo);
    console.log('Página activa:', document.querySelector('.page.active')?.id);
    console.log('Última casa:', localStorage.getItem('ultimaCasa'));
    console.log('Elementos cargados:', {
        btnDescubrir: !!btnDescubrir,
        btnExplorar: !!btnExplorar,
        btnVolver: !!btnVolver,
        btnMusic: !!btnMusic
    });
    console.log('==============================');
}

// Hacer la función de estado disponible globalmente para depuración
window.mostrarEstado = mostrarEstado;
window.configurarEventListeners = configurarEventListeners;
window.inicializarElementosDOM = inicializarElementosDOM;