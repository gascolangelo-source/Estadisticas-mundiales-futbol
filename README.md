Historia de los Mundiales es una aplicación web desarrollada con HTML, CSS y JavaScript que permite consultar información histórica de los partidos de la Copa Mundial de Fútbol y visualizar estadísticas generales.

La aplicación obtiene los datos de forma dinámica mediante fetch() desde el repositorio público openfootball/worldcup.json. Por este motivo, es necesario contar con conexión a Internet para utilizar las consultas.

El sitio está organizado en dos secciones principales:
1. Partidos
Desde index.html se puede:
- Seleccionar el año de un Mundial desde una lista desplegable.
- Buscar una selección escribiendo al menos tres caracteres de su nombre.
- Consultar los partidos disputados por ese país en el torneo seleccionado.
- Ver la fecha, la fase o ronda y el resultado de cada encuentro.
- Consultar, cuando están disponibles en los datos de origen, los resultados de prórroga y penales.
La lista de países se completa dinámicamente a partir de los partidos correspondientes al Mundial seleccionado.
2. Estadísticas
Desde Estadisticas.html se pueden consultar distintas estadísticas calculadas a partir de los datos descargados:
- Partidos con goleadas: muestra los encuentros en los que se marcaron cinco o más goles en total.
- Equipo con más partidos jugados: calcula qué selección registra la mayor cantidad de participaciones en partidos dentro de los datos procesados.
- Partido con más goles por Mundial: permite elegir un año y muestra el encuentro con mayor cantidad total de goles de ese torneo.
- Equipo con más goles marcados: calcula qué selección acumula más goles en los partidos procesados.
La página también incluye imágenes de los trofeos de la Copa Mundial. Para la estadística del partido con más goles, muestra el trofeo correspondiente según el período seleccionado.
Nota sobre la implementación actual: el selector de estadísticas incluye también la opción “Equipo más campeón”. Sin embargo, en la versión actual del código esa opción no consulta los títulos obtenidos por cada selección: utiliza el mismo cálculo de cantidad de partidos que la opción correspondiente. Por lo tanto, no debe interpretarse como un ranking real de campeonatos ganados hasta que se implemente ese cálculo.

Tecnologías utilizadas
- HTML5: estructura y contenido de las páginas.
- CSS3: estilos, distribución de los elementos y adaptación a pantallas más pequeñas.
- JavaScript: interacción con el usuario, procesamiento de los datos y actualización dinámica del contenido.
- Fetch API: solicitud de los archivos JSON alojados en el repositorio externo.
- JSON: formato de los datos de los partidos y resultados.
- Repositorio openfootball/worldcup.json: fuente externa de información histórica.
Estructura de archivos
Todos los archivos deben permanecer en la misma carpeta para que las páginas y sus recursos puedan encontrarse correctamente.
Carpeta_origen/
│
├── index.html                  # Página principal: búsqueda de partidos
├── Estadisticas.html           # Página de consulta de estadísticas
├── Java.js                     # Lógica JavaScript de la sección Partidos
├── javaestadisticas.js         # Lógica JavaScript de la sección Estadísticas
├── style.css                   # Estilos compartidos por ambas páginas
├── 2ab34a31-bced-4b06-aebe-ce3c840072eb.png  # Imagen del trofeo actual
└── 6d2a0914-4dbf-4f78-aca1-453eb4d4789f.png  # Imagen del trofeo histórico
Requisitos para ejecutar el proyecto
- Un navegador web actualizado (Chrome, Edge, Firefox u otro compatible).
- Conexión a Internet para descargar los archivos JSON.
- Un servidor web local para servir los archivos del proyecto. Se recomienda utilizar Live Server en Visual Studio Code.
No es necesario instalar dependencias ni configurar una base de datos.
Cómo ejecutar el proyecto
1. Descargar o descomprimir la carpeta del proyecto.
2. Verificar que todos los archivos indicados en la estructura se encuentren juntos en la misma carpeta.
3. Abrir esa carpeta con Visual Studio Code.
4. Si todavía no está instalada, instalar la extensión Live Server.
5. Abrir el archivo index.html.
6. Hacer clic derecho sobre el archivo y seleccionar Open with Live Server.
7. Se abrirá la aplicación en el navegador. Desde el menú superior se puede ingresar a Partidos o Estadísticas.
También se puede ejecutar con cualquier otro servidor web local.
Cómo utilizar la aplicación
Consultar partidos de una selección
1. Ingresar en la sección Partidos.
2. Seleccionar el año del Mundial.
3. Esperar a que se carguen los datos.
4. Escribir al menos tres caracteres del nombre de la selección en el campo Buscar país.
5. Revisar los encuentros que aparecen debajo, junto con sus fechas, rondas y marcadores.
Para realizar otra búsqueda, basta con cambiar el año o modificar el nombre del país.
Consultar estadísticas
1. Ingresar en la sección Estadísticas.
2. Seleccionar una estadística del menú desplegable.
3. Si se seleccionó Partido con más goles por Mundial, elegir también el año.
4. Esperar a que se descarguen y procesen los datos.
5. Consultar el resultado que aparece en pantalla.

Fuente de datos y consideraciones
Los datos se consultan desde la siguiente dirección base:

https://raw.githubusercontent.com/openfootball/worldcup.json/master/

La disponibilidad y el contenido de los resultados dependen del repositorio externo. Si un año no tiene un archivo publicado, si la fuente no responde o si no hay conexión a Internet, la aplicación puede mostrar un mensaje indicando que no fue posible obtener los datos.

Los años incluidos en los selectores representan los torneos contemplados por el proyecto; no garantizan que todos tengan información disponible en la fuente remota. Las estadísticas generales procesan los archivos que pueden descargarse correctamente.

Autoría
Gastón Ezequiel Fiego Colangelo
Juan Ignacio Plastina
Marcelo Abraham Francés.
