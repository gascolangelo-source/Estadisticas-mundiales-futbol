const URL_BASE = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/";

const mundiales = [
    2026, 2022, 2018, 2014, 2010, 2006, 2002, 1998, 1994, 1990,
    1986, 1982, 1978, 1974, 1970, 1966, 1962, 1958, 1954, 1950, 1938, 1934, 1930
];

let partidos = [];

    if (document.getElementById("estadistica")) {
    const selectEstadistica = document.getElementById("estadistica");
    const resultadoDiv = document.getElementById("resultado");
    const estadisticaConImagen = document.getElementById("estadistica-con-imagen");
    const contenedorAnio = document.getElementById("contenedor-anio-goleador");
    const selectAnio = document.getElementById("anioGoleador");

    // Llenar el selector de años dinámicamente con los mundiales
    if (selectAnio) {
        selectAnio.innerHTML = "";
        mundiales.forEach(anio => {
            const opt = document.createElement("option");
            opt.value = anio;
            opt.textContent = anio;
            selectAnio.appendChild(opt);
        });
    }

    function actualizarImagenMundial(anio) {
        if (!estadisticaConImagen) return;

        const esEstadisticaPorAnio = selectEstadistica.value === "partido_mas_goles_anio";
        estadisticaConImagen.classList.toggle("mostrar-copa", esEstadisticaPorAnio);
        estadisticaConImagen.classList.toggle(
            "mostrar-copa-historica",
            esEstadisticaPorAnio && Number(anio) <= 1970
        );
    }

    // Función auxiliar para extraer los goles de un objeto de partido
    function obtenerGolesPartido(partido) {
        let g1 = 0, g2 = 0;
        if (!partido || !partido.score) return { g1: 0, g2: 0, total: 0 };

        if (partido.score.ft && Array.isArray(partido.score.ft)) {
            g1 = partido.score.ft[0] || 0;
            g2 = partido.score.ft[1] || 0;
        } else if (typeof partido.score === "object" && partido.score.hasOwnProperty('ft1')) {
            g1 = partido.score.ft1 || 0;
            g2 = partido.score.ft2 || 0;
        } else if (Array.isArray(partido.score)) {
            g1 = partido.score[0] || 0;
            g2 = partido.score[1] || 0;
        }

        return { g1, g2, total: g1 + g2 };
    }

    async function ejecutarEstadistica() {
        const opcion = selectEstadistica.value;
        actualizarImagenMundial(selectAnio.value);

        if (opcion === "partido_mas_goles_anio") {
            if (contenedorAnio) contenedorAnio.style.display = "block";
            await buscarPartidoMasGolesPorAnio(selectAnio.value);
        } else if (opcion === "goleadas") {
            if (contenedorAnio) contenedorAnio.style.display = "none";
            await buscarGoleadasDataset();
        } else {
            if (contenedorAnio) contenedorAnio.style.display = "none";
            await calcularStatsGeneralesDataset(opcion);
        }
    }

    // 1. Partido con más goles en un Mundial específico
    async function buscarPartidoMasGolesPorAnio(anio) {
        resultadoDiv.innerHTML = `<p class='mensaje'>Cargando datos del Mundial ${anio}...</p>`;

        try {
            const res = await fetch(URL_BASE + anio + "/worldcup.json");
            if (!res.ok) throw new Error("No se pudo cargar el archivo");
            
            const datos = await res.json();
            if (!datos.matches || datos.matches.length === 0) {
                resultadoDiv.innerHTML = `<p class='mensaje'>No hay partidos registrados para el año ${anio}.</p>`;
                return;
            }

            let partidoMax = null;
            let maxGoles = -1;

            datos.matches.forEach(p => {
                const { g1, g2, total } = obtenerGolesPartido(p);
                if (total > maxGoles) {
                    maxGoles = total;
                    partidoMax = { ...p, g1, g2, total };
                }
            });

            if (partidoMax && maxGoles >= 0) {
                resultadoDiv.innerHTML = `
                    <h3>⚽ Partido con más goles del Mundial ${anio}</h3>
                    <p><strong>${partidoMax.team1} (${partidoMax.g1}) vs (${partidoMax.g2}) ${partidoMax.team2}</strong></p>
                    <p><strong>Total de goles:</strong> ${partidoMax.total}</p>
                    <p><small>Fase: ${partidoMax.round || "Mundial " + anio}</small></p>
                `;
            } else {
                resultadoDiv.innerHTML = `<p class='mensaje'>No se encontraron resultados de goles para este Mundial.</p>`;
            }

        } catch (err) {
            resultadoDiv.innerHTML = `<p class='mensaje'>⚠️ No se encontraron datos para el Mundial ${anio}.</p>`;
        }
    }

    // 2. Partidos con 5 o más goles en toda la historia
    async function buscarGoleadasDataset() {
        resultadoDiv.innerHTML = "<p class='mensaje'>Analizando todos los partidos del dataset...</p>";

        try {
            const anosValidos = mundiales.filter(a => a !== 2028);
            const promesas = anosValidos.map(anio => 
                fetch(URL_BASE + anio + "/worldcup.json")
                    .then(res => res.ok ? res.json() : null)
                    .catch(() => null)
            );

            const resultadosMundiales = await Promise.all(promesas);
            let listaGoleadas = [];

            resultadosMundiales.forEach((datos, index) => {
                if (!datos || !datos.matches) return;
                const anio = anosValidos[index];

                datos.matches.forEach(p => {
                    const { g1, g2, total } = obtenerGolesPartido(p);
                    if (total >= 5) {
                        listaGoleadas.push({
                            anio,
                            fase: p.round || "Partido",
                            t1: p.team1 || "Equipo 1",
                            t2: p.team2 || "Equipo 2",
                            g1, g2, total
                        });
                    }
                });
            });

            if (listaGoleadas.length === 0) {
                resultadoDiv.innerHTML = "<p class='mensaje'>No se encontraron partidos con 5 o más goles en los archivos.</p>";
                return;
            }

            let html = `<h3>🔥 Partidos con 5 o más goles</h3>`;
            html += `<p>Se encontraron <strong>${listaGoleadas.length} partidos</strong> en la base de datos.</p>`;
            html += `<div style="max-height: 400px; overflow-y: auto;"><ul style="list-style: none; padding: 0;">`;

            listaGoleadas.forEach(g => {
                html += `
                    <li style="border-bottom: 1px solid #eee; padding: 10px 0; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <small>Mundial ${g.anio} - ${g.fase}</small><br>
                            <strong>${g.t1} vs ${g.t2}</strong>
                        </div>
                        <span class="marcador">${g.g1} - ${g.g2}</span>
                    </li>
                `;
            });
            html += `</ul></div>`;

            resultadoDiv.innerHTML = html;

        } catch (err) {
            resultadoDiv.innerHTML = "<p class='mensaje'>⚠️ Error al procesar los archivos del dataset.</p>";
        }
    }

    // 3. Totales acumulados (Goles y Partidos por equipo desde el Dataset)
    async function calcularStatsGeneralesDataset(tipo) {
        resultadoDiv.innerHTML = "<p class='mensaje'>Descargando y procesando dataset global...</p>";

        try {
            const anosValidos = mundiales.filter(a => a !== 2026);
            const promesas = anosValidos.map(anio => 
                fetch(URL_BASE + anio + "/worldcup.json")
                    .then(res => res.ok ? res.json() : null)
                    .catch(() => null)
            );

            const resultadosMundiales = await Promise.all(promesas);
            const stats = {};

            resultadosMundiales.forEach(datos => {
                if (!datos || !datos.matches) return;

                datos.matches.forEach(p => {
                    const { g1, g2 } = obtenerGolesPartido(p);
                    const t1 = p.team1 || "Desconocido";
                    const t2 = p.team2 || "Desconocido";

                    if (!stats[t1]) stats[t1] = { goles: 0, partidos: 0 };
                    if (!stats[t2]) stats[t2] = { goles: 0, partidos: 0 };

                    stats[t1].partidos++;
                    stats[t2].partidos++;
                    stats[t1].goles += g1;
                    stats[t2].goles += g2;
                });
            });

            let mejorEquipo = "";
            let maxValor = -1;

            for (const [equipo, data] of Object.entries(stats)) {
                const valor = tipo === "goles" ? data.goles : data.partidos;
                if (valor > maxValor) {
                    maxValor = valor;
                    mejorEquipo = equipo;
                }
            }

            const etiqueta = tipo === "goles" ? "goles marcados" : "partidos jugados";

            resultadoDiv.innerHTML = `
                <h3>📊 Equipo con más goles en la historia de los mundiales</h3>
                <p>Equipo con más <strong>${etiqueta}</strong>:</p>
                <p><strong>${mejorEquipo}</strong> con un total de <strong>${maxValor}</strong> ${etiqueta}.</p>
            `;

        } catch (err) {
            resultadoDiv.innerHTML = "<p class='mensaje'>⚠️ Error al procesar el dataset.</p>";
        }
    }

    selectEstadistica.addEventListener("change", ejecutarEstadistica);
    if (selectAnio) {
        selectAnio.addEventListener("change", () => {
            actualizarImagenMundial(selectAnio.value);
            buscarPartidoMasGolesPorAnio(selectAnio.value);
        });
    }

    ejecutarEstadistica();
}