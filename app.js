
// ==========================================
// EJERCICIO 1: FETCH (Async/Await)
// ==========================================
async function buscarPokemonAsync() {
    const entrada = document.getElementById('pokemon-input');
    const busqueda = entrada.value.trim().toLowerCase();

    if (!busqueda) {
        alert('Escribe un nombre del Pokémon');
        return;
    }

    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${busqueda}`);

        if (!respuesta.ok) {
            throw new Error('Pokémon no encontrado');
        }

        const datos = await respuesta.json();
        console.log('Pokémon encontrado:', datos.name);
        
    } catch (error) {
        console.error(error);
        alert('Error: ' + error.message);
    }
}

// ==========================================
// EJERCICIO 2: FETCH con PROMESAS (.then/.catch)
// ==========================================
function buscarPokemon() {
    const entrada = document.getElementById('pokemon-input');
    const contenedor = document.getElementById('pokemon-data');
    const resultado = document.getElementById('result-section');

    
    contenedor.innerHTML = '';
    resultado.classList.add('hidden');

    const nombre = entrada.value.trim().toLowerCase();

    if (!nombre) {
        alert('Por favor, escribe un nombre.');
        return;
    }

    
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
        .then(function (respuesta) {
            if (!respuesta.ok) {
                
                throw new Error('Pokémon no encontrado');
            }
            return respuesta.json(); 
        })
        .then(function (datos) {
           
            const html = `
                <h3>${datos.name.toUpperCase()}</h3>
                <img src="${datos.sprites.front_default}" alt="${datos.name}" style="width: 120px; display: block; margin: 0 auto;">
                <p><strong>ID:</strong> #${datos.id}</p>
            `;
            contenedor.innerHTML = html;
            resultado.classList.remove('hidden');
        })
        .catch(function (error) {
            alert(error.message);
        });
}

// ==========================================
// EJERCICIO 3: JQUERY AJAX (Función Principal)
// ==========================================

let coleccion = [];

function buscarPokemonJQueryAJAX() {
    const entrada = $('#pokemon-input');
    const contenedor = $('#pokemon-data');
    const resultado = $('#result-section');

    contenedor.empty(); 
    resultado.addClass('hidden'); 

    const nombre = entrada.val().trim().toLowerCase();

    if (!nombre) {
        alert('Escribe un nombre.');
        return;
    }

    
    $.ajax({
        url: `https://pokeapi.co/api/v2/pokemon/${nombre}`,
        method: 'GET',
        success: function (datos) {
            
            const html = `
                <h3>${datos.name.toUpperCase()}</h3>
                <img src="${datos.sprites.front_default}" alt="${datos.name}" style="width: 120px; display: block; margin: 0 auto;">
                <p><strong>ID:</strong> #${datos.id}</p>
                <div style="text-align: center; margin-top: 10px;">
                    <button id="btn-agregar" class="btn-style">Agregar a Colección</button>
                </div>
            `;

            contenedor.html(html);
            resultado.removeClass('hidden');

            
            $('#btn-agregar').off('click').on('click', function () {
                agregarAColeccion(datos.name, datos.sprites.front_default);
            });
        },
        error: function () {
            alert('No se pudo encontrar el Pokémon.');
        }
    });
}

// ==========================================
// EJERCICIO 4: COLECCIÓN DE POKÉMON
// ==========================================
function agregarAColeccion(nombre, imagen) {
    
    const yaExiste = coleccion.some(p => p.nombre === nombre);

    if (yaExiste) {
        alert('¡Ya tienes este Pokémon!');
        return;
    }

    
    coleccion.push({ nombre: nombre, imagen: imagen });
    alert('¡Guardado en tu colección!');
}

function mostrarColeccion() {
    const lista = $('#collection-list');
    const seccion = $('#collection-section');

    lista.empty();

    if (coleccion.length === 0) {
        lista.html('<p>Tu colección está vacía.</p>');
    } else {
        
        coleccion.forEach(p => {
            lista.append(`
                <div class="collection-item">
                    <img src="${p.imagen}" alt="${p.nombre}">
                    <p>${p.nombre}</p>
                </div>
            `);
        });
    }

    seccion.toggleClass('hidden');
}

// ==========================================
// EJERCICIO 5: FILTRAR POR TIPO (Promise.all)
// ==========================================
function filtrarPorTipo() {
    const entrada = $('#tipo-input');
    const contenedor = $('#pokemon-data');
    const resultado = $('#result-section');

    contenedor.empty();
    resultado.addClass('hidden');

    const tipo = entrada.val().trim().toLowerCase();

    if (!tipo) {
        alert('Escribe un tipo (ej. electric)');
        return;
    }

    
    $.ajax({
        url: `https://pokeapi.co/api/v2/type/${tipo}`,
        method: 'GET',
        success: function (datos) {
            
            const primeros5 = datos.pokemon.slice(0, 5);

            
            const promesas = primeros5.map(item => {
                
                return fetch(item.pokemon.url).then(res => res.json());
            });

            
            Promise.all(promesas)
                .then(listaDetalles => {
                    let html = `<h3>Tipo: ${tipo}</h3> <div class="collection-list">`;

                    listaDetalles.forEach(p => {
                        html += `
                            <div class="collection-item">
                                <img src="${p.sprites.front_default}" alt="${p.name}">
                                <p>${p.name}</p>
                                <button class="btn-mini" data-nombre="${p.name}" data-img="${p.sprites.front_default}" style="display:block; margin: 5px auto; padding: 5px;">
                                    Agregar
                                </button>
                            </div>
                        `;
                    });

                    html += '</div>';
                    contenedor.html(html);
                    resultado.removeClass('hidden');

                    
                    $('.btn-mini').on('click', function () {
                        const n = $(this).data('nombre');
                        const i = $(this).data('img');
                        agregarAColeccion(n, i);
                    });
                })
                .catch(err => {
                    console.error(err);
                    alert('Error cargando detalles.');
                });
        },
        error: function () {
            alert('Tipo no válido.');
        }
    });
}

// ==========================================
// INICIALIZACION
// ==========================================
$(document).ready(function () {
    $('#search-btn').on('click', buscarPokemonJQueryAJAX);
    $('#view-collection-btn').on('click', mostrarColeccion);
    $('#filter-btn').on('click', filtrarPorTipo);
});
