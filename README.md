# APPWEB_ExamenPractico_U2_240709

Proyecto academico de la Unidad 2 de Aplicaciones Web (APPWEB), desarrollado en la Universidad Tecnologica de Xicotepec de Juarez. Consiste en un cancionero musical digital interactivo construido con HTML5, CSS3 y JavaScript con carga dinamica mediante `XMLHttpRequest`.

Permite explorar canciones (1 a 10), artistas, generos musicales, decadas y secciones informativas dentro de un mismo marco sin recargar la pagina, combinando reproduccion multimedia desde Archive.org, estadisticas y un diseno visual basado en variables CSS en tonos morados y neon.

---

## Descripcion general

El sitio web permite navegar entre distintas secciones de un cancionero para explorar canciones, artistas, generos y decadas musicales.
Incluye barra de busqueda, menus laterales e inferiores y una interfaz con colores neon y tonos morados.

Cada cancion presenta:
- Informacion del tema (titulo, autor, interprete)
- Letra completa
- Audio y video integrados
- Estadisticas de plataformas musicales
- Navegacion entre canciones (1-10)

---

## Estructura del proyecto

```text
APPWEB_ExamenPractico_U2_240709/
│
├── Index.html               # Pagina principal con el marco dinamico
├── Inicio.html              # Pagina de inicio alternativa (opcional)
├── Menu_lateral.html        # Componente del menu lateral
├── Style.css                # Estilos globales y variables de color
│
├── Cancionero/
│   ├── Src/
│   │   └── icon/            # Iconos y recursos visuales
│   ├── cancion1.html
│   ├── cancion2.html
│   ├── ...
│   └── cancion10.html       # Paginas individuales de canciones
│
├── contact/
│   ├── artistas.html
│   ├── contactanos.html
│   ├── exploreDecaed.html
│   ├── generosMusicales.html
│   ├── nosotros.html
│   └── solicitudes.html     # Otras secciones informativas
│
└── font/                    # Carpeta reservada para tipografias
```

---

## Funcionalidad principal

El archivo `Index.html` contiene un sistema de carga dinamica con JavaScript:

```js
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
```

---

## Diseno y estilo

La hoja `Style.css` define variables CSS para un esquema de colores morados y tonos neon:

```css
:root {
    --morado-oscuro: #5b2a83;
    --morado-medio: #6d1967;
    --neon-azul: #2ad4e0;
    --neon-rosa: #ff0062;
    --fondo-oscuro: rgba(15, 10, 25, 0.85);
    --texto-claro: #ffffff;
}
```

El diseno incluye:
- Sombras y brillos (`text-shadow`, `box-shadow`)
- Botones interactivos con animacion al `hover`
- Tablas y elementos multimedia (`audio`/`video`) con bordes iluminados

---

## Tecnologias utilizadas

- **HTML5**: estructura del sitio y contenido semantico
- **CSS3**: variables, efectos neon y diseno adaptable
- **JavaScript (vanilla)**: carga dinamica de contenido mediante `XMLHttpRequest`
- **Font Awesome**: iconos para botones y menus
- **Archivos multimedia externos**: audio y video alojados en Archive.org

---

## Ejecucion del proyecto

1. Abrir `Index.html`.
2. Usar el menu lateral para explorar canciones, artistas y generos sin recargar la pagina.

---

## Autor

**Diego Garrido Castillo**
Practica Academica - APPWEB Practica 05 (Unidad 2)
Ano: 2025
Institucion: Universidad Tecnologica de Xicotepec de Juarez (UTXJ)

---

## Licencia

Proyecto academico sin fines de lucro.
(c) 2025 Cancionero Digital. Todos los derechos reservados.
