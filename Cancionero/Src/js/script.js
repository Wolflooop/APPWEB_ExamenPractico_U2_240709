// Lista de canciones disponibles
const canciones = [
    { 
        id: 1, 
        archivo: 'cancion1.html', 
        titulo: 'Runaway', 
        autor: 'AURORA', 
        interprete: 'Aurora Aksnes',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada1.jpg',
        audio: 'https://dn710105.ca.archive.org/0/items/defqwop-heart-afire-ft.-strix/AURORA%20-%20Runaway.mp3',
        video: 'https://ia801305.us.archive.org/30/items/hasta-el-final-carlos-feral/AURORA%20-%20Runaway.mp4'
    },
    { 
        id: 2, 
        archivo: 'cancion2.html', 
        titulo: 'Hate You', 
        autor: 'Poylow', 
        interprete: 'Poylow & BAUWZ',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada2.jpg',
        audio: 'https://ia600800.us.archive.org/9/items/defqwop-heart-afire-ft.-strix/Poylow%20%26%20BAUWZ%20-%20Hate%20You.mp3',
        video: 'https://download1326.mediafire.com/pbtxiaiogj1gCxQgoi5PNa6xm6XFi2xYYN3crqQw29SL7KF8y9CcYDPUElQvqQ0zCUSwy57SWZsSy_urfsolvj8_oOYJZs1WvWgFk_r_1Ef_lf8GwmaHoZVeqC63M1xr6cmIUWwVyE89OiJKip6aYOCchvTWWau5HLZwfgIhbLY5Zsg/z1j3358979289vq/Poylow+%26+BAUWZ+-+Hate+You.mp4'
    },
    { 
        id: 3, 
        archivo: 'cancion3.html', 
        titulo: 'Intoxicated', 
        autor: 'Lacuna Coil', 
        interprete: 'Lacuna Coil',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada3.jpg',
        audio: 'https://ia600800.us.archive.org/9/items/defqwop-heart-afire-ft.-strix/Intoxicated.mp3',
        video: 'https://ia801305.us.archive.org/30/items/hasta-el-final-carlos-feral/Intoxicated.mp4'
    },
    { 
        id: 4, 
        archivo: 'cancion4.html', 
        titulo: 'The Upside Down (feat. Sarah de Warren)', 
        autor: 'Biometrix', 
        interprete: 'Biometrix',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada4.jpg',
        audio: 'https://ia600800.us.archive.org/9/items/defqwop-heart-afire-ft.-strix/Biometrix%20x%20Sarah%20De%20Warren%20-%20The%20Upside%20Down.mp3',
        video: 'https://ia801305.us.archive.org/30/items/hasta-el-final-carlos-feral/Biometrix%20x%20Sarah%20De%20Warren%20-%20The%20Upside%20Down.mp4'
    },
    { 
        id: 5, 
        archivo: 'cancion5.html', 
        titulo: 'Heart Afire (ft. Strix)', 
        autor: 'Defqwop', 
        interprete: 'Defqwop - Strix',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada5.jpg',
        audio: 'https://ia600800.us.archive.org/9/items/defqwop-heart-afire-ft.-strix/Defqwop%20-%20Heart%20Afire%20%28ft.%20Strix%29.mp3',
        video: 'https://ia801305.us.archive.org/30/items/hasta-el-final-carlos-feral/Defqwop%20-%20Heart%20Afire%20%28ft.%20Strix%29.mp4'
    },
    { 
        id: 6, 
        archivo: 'cancion6.html', 
        titulo: 'Porque Te Vas || Russian Version', 
        autor: 'Jeanette Russian Version', 
        interprete: 'Jeanette',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada6.jpg',
        audio: 'https://ia600800.us.archive.org/9/items/defqwop-heart-afire-ft.-strix/Jeanette%20Porque%20te%20vas%20Russian%20version.mp3',
        video: 'https://ia601305.us.archive.org/30/items/hasta-el-final-carlos-feral/Jeanette%20%E2%80%9CPorque%20te%20vas%E2%80%9D%20Russian%20version.mp4'
    },
    { 
        id: 7, 
        archivo: 'cancion7.html', 
        titulo: 'Hasta El Final', 
        autor: 'Carlos Feral', 
        interprete: 'Carlos Feral',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada7.jpg',
        audio: 'https://ia800800.us.archive.org/9/items/defqwop-heart-afire-ft.-strix/Hasta%20El%20Final%20-%20Carlos%20Feral.mp3',
        video: 'https://ia601305.us.archive.org/30/items/hasta-el-final-carlos-feral/Hasta%20El%20Final%20-%20Carlos%20Feral.mp4'
    },
    { 
        id: 8, 
        archivo: 'cancion8.html', 
        titulo: 'I\'m Shipping Up To Boston', 
        autor: 'Dropkick Murphys', 
        interprete: 'Dropkick Murphys',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada8.jpg',
        audio: 'https://dn710105.ca.archive.org/0/items/defqwop-heart-afire-ft.-strix/I_m%20Shipping%20Up%20To%20Boston%20-%20Dropkick%20Murphys.mp3',
        video: 'https://ia601305.us.archive.org/30/items/hasta-el-final-carlos-feral/I_m%20Shipping%20Up%20To%20Boston%20-%20Dropkick%20Murphys.mp4'
    },
    { 
        id: 9, 
        archivo: 'cancion9.html', 
        titulo: 'Harpy Hare', 
        autor: 'Yaelokre', 
        interprete: 'Yaelokre',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada9.jpg',
        audio: 'https://dn710105.ca.archive.org/0/items/defqwop-heart-afire-ft.-strix/Yaelokre%20-%20Harpy%20Hare.mp3',
        video: 'https://ia801305.us.archive.org/30/items/hasta-el-final-carlos-feral/Yaelokre%20-%20Harpy%20Hare.mp4'
    },
    { 
        id: 10, 
        archivo: 'cancion10.html', 
        titulo: 'Take Me To The Beach (feat. Ado)', 
        autor: 'Imagine Dragons', 
        interprete: 'Imagine Dragons',
        portada: 'https://ia903106.us.archive.org/23/items/src_20251106/portada10.jpg',
        audio: 'https://dn710105.ca.archive.org/0/items/defqwop-heart-afire-ft.-strix/Imagine%20Dragons%20-%20Take%20Me%20To%20The%20Beach%20%28feat.%20Ado%29.mp3',
        video: 'https://ia601305.us.archive.org/30/items/hasta-el-final-carlos-feral/Imagine%20Dragons%20-%20Take%20Me%20To%20The%20Beach%20%28feat.%20Ado%29.mp4'
    }
];

// Canción actual
let cancionActual = 1;

// Función para cargar una canción específica
function cargarCancion(idCancion) {
    if (idCancion < 1 || idCancion > canciones.length) return;
    
    const cancion = canciones[idCancion - 1];
    cancionActual = idCancion;
    
    // Crear una nueva instancia de XMLHttpRequest
    const xhr = new XMLHttpRequest();
    
    // Configurar la solicitud
    xhr.open('GET', cancion.archivo, true);
    
    // Definir qué hacer cuando la solicitud se complete
    xhr.onload = function() {
        if (xhr.status === 200) {
            // Parsear el contenido HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(xhr.responseText, 'text/html');
            
            // Extraer la información de la canción
            const titulo = doc.querySelector('h2')?.textContent || cancion.titulo;
            const autor = doc.querySelectorAll('h4')[0]?.textContent || `Autor: ${cancion.autor}`;
            const interprete = doc.querySelectorAll('h4')[1]?.textContent || `Intérprete: ${cancion.interprete}`;
            let letra = '';
            
            // Buscar la letra en diferentes ubicaciones posibles
            const letraDiv = doc.querySelector('div[align="center"]');
            if (letraDiv) {
                const parrafos = letraDiv.querySelectorAll('p');
                if (parrafos.length > 0) {
                    letra = Array.from(parrafos).map(p => p.innerHTML).join('');
                } else {
                    // Para la canción 6 que tiene una estructura de tabla
                    const tabla = letraDiv.querySelector('table');
                    if (tabla) {
                        letra = tabla.outerHTML;
                    } else {
                        // Buscar directamente en el body
                        const bodyParrafos = doc.querySelectorAll('p');
                        if (bodyParrafos.length > 0) {
                            letra = Array.from(bodyParrafos).map(p => p.innerHTML).join('');
                        }
                    }
                }
            }
            
            // Actualizar la información en la página
            document.querySelector('.song-title').textContent = titulo;
            document.querySelector('.song-author').textContent = autor;
            document.querySelector('.song-interpreter').textContent = interprete;
            
            // Actualizar la imagen del álbum
            const albumArt = document.querySelector('.album-art');
            albumArt.src = cancion.portada;
            albumArt.onerror = function() {
                this.src = 'Src/Imagenes/portada' + cancion.id + '.jpg';
            };
            
            // Actualizar la letra
            const lyricsContent = document.getElementById('lyrics-content');
            if (letra.includes('<table')) {
                lyricsContent.innerHTML = letra;
            } else {
                lyricsContent.innerHTML = `<p>${letra}</p>`;
            }
            
            // Actualizar los elementos multimedia
            const audioElement = document.getElementById('audio-player');
            const videoElement = document.getElementById('video-player');
            
            audioElement.innerHTML = `<source src="${cancion.audio}" type="audio/mpeg">`;
            audioElement.load();
            
            videoElement.innerHTML = `<source src="${cancion.video}" type="video/mp4">`;
            videoElement.load();
            
            // Actualizar las estadísticas
            const tablaEstadisticas = doc.querySelector('table');
            if (tablaEstadisticas) {
                document.getElementById('stats-table').innerHTML = tablaEstadisticas.innerHTML;
            }
            
            // Actualizar la paginación
            actualizarPaginacion();
            
            // Actualizar la URL sin recargar la página
            history.pushState(null, null, `?cancion=${idCancion}`);
            
        } else {
            console.error('Error al cargar la canción');
        }
    };
    
    // Definir qué hacer en caso de error
    xhr.onerror = function() {
        console.error('Error de conexión al cargar la canción');
    };
    
    // Enviar la solicitud
    xhr.send();
}

// Función para actualizar la paginación
function actualizarPaginacion() {
    const paginacion = document.getElementById('pagination');
    let html = '';
    
    // Botones de números
    for (let i = 1; i <= canciones.length; i++) {
        html += `<a href="#" onclick="cargarCancion(${i})" ${i === cancionActual ? 'class="active"' : ''}>${i}</a>`;
        if (i < canciones.length) html += ' - ';
    }
    
    // Botón siguiente
    if (cancionActual < canciones.length) {
        html += ` - <a href="#" onclick="cargarCancion(${cancionActual + 1})">Siguiente</a>`;
    }
    
    paginacion.innerHTML = html;
}

// Cargar la canción inicial al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si hay una canción específica en la URL
    const urlParams = new URLSearchParams(window.location.search);
    const cancionParam = urlParams.get('cancion');
    
    if (cancionParam && cancionParam >= 1 && cancionParam <= canciones.length) {
        cargarCancion(parseInt(cancionParam));
    } else {
        cargarCancion(1);
    }
    
    // Manejar el botón de retroceso/avance del navegador
    window.addEventListener('popstate', function() {
        const urlParams = new URLSearchParams(window.location.search);
        const cancionParam = urlParams.get('cancion');
        
        if (cancionParam && cancionParam >= 1 && cancionParam <= canciones.length) {
            cargarCancion(parseInt(cancionParam));
        }
    });
});