<<<<<<< HEAD
﻿# 🎵 APPWEB_ExamenPractico_U2_240709

Proyecto académico desarrollado como parte de la **Unidad 2** de la asignatura *Aplicaciones Web (APPWEB)*.  
El objetivo del proyecto es construir un **Cancionero Musical Digital Interactivo**, implementando el uso de **HTML, CSS y JavaScript** con carga dinámica de contenido mediante XMLHttpRequest.

---

## 🧩 Descripción General

El sitio web permite navegar entre diferentes secciones de un cancionero, explorando canciones, artistas, géneros y décadas musicales.  
Incluye además una barra de búsqueda, menús laterales e inferiores, y una interfaz moderna con colores neón y tonos morados.

Cada canción presenta:
- Información del tema (título, autor, intérprete)
- Letra completa
- Audio y video integrados
- Estadísticas de plataformas musicales
- Navegación entre canciones (1–10)

---

## 🗂️ Estructura del Proyecto

\\\
APPWEB_ExamenPractico_U2_240709/
│
├── Index.html               # Página principal con el marco dinámico
├── Inicio.html              # Página de inicio alternativa (opcional)
├── Menu_lateral.html        # Componente del menú lateral
├── Style.css                # Estilos globales y variables de color
│
├── Cancionero/
│   ├── Src/
│   │   └── icon/            # Íconos y recursos visuales
│   ├── cancion1.html
│   ├── cancion2.html
│   ├── ...
│   └── cancion10.html       # Páginas individuales de canciones
│
├── contact/
│   ├── artistas.html
│   ├── contactanos.html
│   ├── exploreDecaed.html
│   ├── generosMusicales.html
│   ├── nosotros.html
│   └── solicitudes.html     # Otras secciones informativas
│
└── font/                    # Carpeta reservada para tipografías
\\\

---

## 🧠 Funcionalidad Principal

El archivo Index.html contiene un **sistema de carga dinámica** con JavaScript:

\\\js
function cargarContenido(pagina) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', pagina, true);
    xhr.onload = function() {
        if (xhr.status === 200) {
            var contenedor = document.getElementById('contenido-dinamico');
            contenedor.innerHTML = xhr.responseText;

            // Ejecutar los scripts internos del contenido cargado
            var scripts = contenedor.getElementsByTagName('script');
            for (var i = 0; i < scripts.length; i++) {
                var nuevoScript = document.createElement('script');
                nuevoScript.text = scripts[i].innerHTML;
                document.body.appendChild(nuevoScript);
            }
        }
    };
    xhr.send();
}
\\\

## 🎨 Diseño y Estilo

La hoja Style.css implementa un esquema de color **neón morado y azul eléctrico**, definido por variables CSS:

\\\css
:root {
    --morado-oscuro: #5b2a83;
    --morado-medio: #6d1967;
    --neon-azul: #2ad4e0;
    --neon-rosa: #ff0062;
    --fondo-oscuro: rgba(15, 10, 25, 0.85);
    --texto-claro: #ffffff;
}
\\\

El diseño busca una apariencia moderna, con:
- Sombras y brillos suaves (text-shadow, box-shadow)
- Botones interactivos con animación al hover
- Tablas y elementos multimedia (audio/video) con bordes luminosos

---

## 💻 Tecnologías Utilizadas

- **HTML5** — estructura del sitio y contenido semántico  
- **CSS3** — variables, efectos neón y diseño adaptable  
- **JavaScript (vanilla)** — manejo dinámico del contenido vía XMLHttpRequest  
- **Font Awesome** — íconos para botones y menús  
- **Archivos multimedia externos** (audio/video desde Archive.org)

---

## 🚀 Ejecución del Proyecto

1. Abrir el archivo principal:
   \\\
   Index.html
   \\\

2. Navegar por el menú lateral y explorar canciones, artistas y géneros.  
   Todo el contenido se cargará sin recargar la página.

---

## 👨‍💻 Autor

**Diego Garrido Castillo**  
Proyecto desarrollado como **Práctica Académica - APPWEB Práctica 05 (Unidad 2)**  
📅 Año: 2025  
📚 Instituto: [Agrega aquí el nombre de tu institución o docente]

---

## 🪪 Licencia

Proyecto académico sin fines de lucro.  
© 2025 Cancionero Digital — Todos los derechos reservados.



=======
﻿# 🎵 APPWEB_ExamenPractico_U2_240709

Proyecto académico desarrollado como parte de la **Unidad 2** de la asignatura *Aplicaciones Web (APPWEB)*.  
El objetivo del proyecto es construir un **Cancionero Musical Digital Interactivo**, implementando el uso de **HTML, CSS y JavaScript** con carga dinámica de contenido mediante XMLHttpRequest.

---

## 🧩 Descripción General

El sitio web permite navegar entre diferentes secciones de un cancionero, explorando canciones, artistas, géneros y décadas musicales.  
Incluye además una barra de búsqueda, menús laterales e inferiores, y una interfaz moderna con colores neón y tonos morados.

Cada canción presenta:
- Información del tema (título, autor, intérprete)
- Letra completa
- Audio y video integrados
- Estadísticas de plataformas musicales
- Navegación entre canciones (1–10)

---

## 🗂️ Estructura del Proyecto

\\\
APPWEB_ExamenPractico_U2_240709/
│
├── Index.html               # Página principal con el marco dinámico
├── Inicio.html              # Página de inicio alternativa (opcional)
├── Menu_lateral.html        # Componente del menú lateral
├── Style.css                # Estilos globales y variables de color
│
├── Cancionero/
│   ├── Src/
│   │   └── icon/            # Íconos y recursos visuales
│   ├── cancion1.html
│   ├── cancion2.html
│   ├── ...
│   └── cancion10.html       # Páginas individuales de canciones
│
├── contact/
│   ├── artistas.html
│   ├── contactanos.html
│   ├── exploreDecaed.html
│   ├── generosMusicales.html
│   ├── nosotros.html
│   └── solicitudes.html     # Otras secciones informativas
│
└── font/                    # Carpeta reservada para tipografías
\\\

---

## 🧠 Funcionalidad Principal

El archivo Index.html contiene un **sistema de carga dinámica** con JavaScript:

\\\js
function cargarContenido(pagina) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', pagina, true);
    xhr.onload = function() {
        if (xhr.status === 200) {
            var contenedor = document.getElementById('contenido-dinamico');
            contenedor.innerHTML = xhr.responseText;

            // Ejecutar los scripts internos del contenido cargado
            var scripts = contenedor.getElementsByTagName('script');
            for (var i = 0; i < scripts.length; i++) {
                var nuevoScript = document.createElement('script');
                nuevoScript.text = scripts[i].innerHTML;
                document.body.appendChild(nuevoScript);
            }
        }
    };
    xhr.send();
}
\\\

## 🎨 Diseño y Estilo

La hoja Style.css implementa un esquema de color **neón morado y azul eléctrico**, definido por variables CSS:

\\\css
:root {
    --morado-oscuro: #5b2a83;
    --morado-medio: #6d1967;
    --neon-azul: #2ad4e0;
    --neon-rosa: #ff0062;
    --fondo-oscuro: rgba(15, 10, 25, 0.85);
    --texto-claro: #ffffff;
}
\\\

El diseño busca una apariencia moderna, con:
- Sombras y brillos suaves (text-shadow, box-shadow)
- Botones interactivos con animación al hover
- Tablas y elementos multimedia (audio/video) con bordes luminosos

---

## 💻 Tecnologías Utilizadas

- **HTML5** — estructura del sitio y contenido semántico  
- **CSS3** — variables, efectos neón y diseño adaptable  
- **JavaScript (vanilla)** — manejo dinámico del contenido vía XMLHttpRequest  
- **Font Awesome** — íconos para botones y menús  
- **Archivos multimedia externos** (audio/video desde Archive.org)

---

## 🚀 Ejecución del Proyecto

1. Abrir el archivo principal:
   \\\
   Index.html
   \\\

2. Navegar por el menú lateral y explorar canciones, artistas y géneros.  
   Todo el contenido se cargará sin recargar la página.

---

## 👨‍💻 Autor

**Diego Garrido Castillo**  
Proyecto desarrollado como **Práctica Académica - APPWEB Práctica 05 (Unidad 2)**  
📅 Año: 2025  
📚 Instituto: [Universidad Tecnologica de Xicotepec de Juarez (UTXJ)]

---

## 🪪 Licencia

Proyecto académico sin fines de lucro.  
© 2025 Cancionero Digital — Todos los derechos reservados.


>>>>>>> c478a7f (Ëxamen)
