const URL_BASE = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/";

const mundiales = [
    2026, 2022, 2018, 2014, 2010, 2006, 2002, 1998, 1994, 1990,
    1986, 1982, 1978, 1974, 1970, 1966, 1962, 1958, 1954, 1950, 1938, 1934, 1930
];

let partidos = [];

// ==========================================
// 1. LÓGICA DE LA PANTALLA: index.html (Partidos)
// ==========================================
if (document.getElementById("mundial") && document.getElementById("pais")) {
    const selectMundial = document.getElementById("mundial");
    const inputPais = document.getElementById("pais");
    const resultados = document.getElementById("resultados");
    const tituloResultados = document.getElementById("tituloResultados");

    const opcionDefault = document.createElement("option");
    opcionDefault.value = "";
    opcionDefault.textContent = "-- Selecciona un Mundial --";
    opcionDefault.disabled = true;
    opcionDefault.selected = true;
    selectMundial.appendChild(opcionDefault);

    mundiales.forEach(anio => {
        const opcion = document.createElement("option");
        opcion.value = anio;
        opcion.textContent = anio;
        selectMundial.appendChild(opcion);
    });

    async function cargarDatosMundial(anio) {
        resultados.innerHTML = `<p class='mensaje'>Cargando datos del Mundial ${anio}...</p>`;
        
        try {
            const respuesta = await fetch(URL_BASE + anio + "/worldcup.json");
            if (!respuesta.ok) throw new Error("No se pudieron obtener los datos");
            
            const datos = await respuesta.json();
            partidos = datos.matches;

            const paises = new Set();
            partidos.forEach(p => {
                if(p.team1) paises.add(p.team1);
                if(p.team2) paises.add(p.team2);
            });
            
            const listaPaises = Array.from(paises).sort((a, b) => a.localeCompare(b, "es"));
            
            const datalist = document.getElementById("lista-paises");
            if (datalist) {
                datalist.innerHTML = "";
                listaPaises.forEach(pais => {
                    const opcion = document.createElement("option");
                    opcion.value = pais;
                    datalist.appendChild(opcion);
                });
            }

            inputPais.value = "";
            resultados.innerHTML = "<p class='mensaje'>Selecciona un país escribiendo al menos 2 caracteres.</p>";

        } catch (error) {
            resultados.innerHTML = "<p class='mensaje'>⚠️ No hay datos disponibles para este año en la fuente remota.</p>";
            console.error(error);
        }
    }

    function buscarPartidos() {
        const texto = inputPais.value.trim().toLowerCase();
        
        if (texto.length < 3) {
            resultados.innerHTML = "<p class='mensaje'>Escribe al menos 3 caracteres para buscar (ej: 'Arg' para Argentina).</p>";
            return;
        }

        tituloResultados.textContent = `Partidos de: "${inputPais.value}"`;
        resultados.innerHTML = "";

        const partidosFiltrados = partidos.filter(partido => 
            (partido.team1 && partido.team1.toLowerCase().includes(texto)) ||
            (partido.team2 && partido.team2.toLowerCase().includes(texto))
        );

        if (partidosFiltrados.length === 0) {
            resultados.innerHTML = "<p class='mensaje'>No se encontraron partidos para ese país en este Mundial.</p>";
            return;
        }

        const lista = document.createElement("ul");
        partidosFiltrados.forEach(partido => {
            const li = document.createElement("li");
            let resultadoTexto = "Sin resultado";
            
            if (partido.score) {
                if (partido.score.ft && Array.isArray(partido.score.ft)) {
                    let goles1 = partido.score.ft[0];
                    let goles2 = partido.score.ft[1];
                    resultadoTexto = `<span class="marcador">${goles1} - ${goles2}</span>`;

                    if (partido.score.et && Array.isArray(partido.score.et)) {
                        resultadoTexto += ` <small>(Prórroga: ${partido.score.et[0]}-${partido.score.et[1]})</small>`;
                    }
                    if (partido.score.p && Array.isArray(partido.score.p)) {
                        resultadoTexto += ` <small>(Penales: ${partido.score.p[0]}-${partido.score.p[1]})</small>`;
                    }
                } 
                else if (typeof partido.score === "object" && partido.score.hasOwnProperty('ft1') && partido.score.hasOwnProperty('ft2')) {
                    resultadoTexto = `<span class="marcador">${partido.score.ft1} - ${partido.score.ft2}</span>`;
                }
                else if (Array.isArray(partido.score)) {
                    resultadoTexto = `<span class="marcador">${partido.score[0]} - ${partido.score[1]}</span>`;
                }
            }

            const regex = new RegExp(`(${texto})`, 'gi');
            const t1 = partido.team1 ? partido.team1.replace(regex, '<mark>$1</mark>') : "Equipo 1";
            const t2 = partido.team2 ? partido.team2.replace(regex, '<mark>$1</mark>') : "Equipo 2";

            li.innerHTML = `
                <div>
                    <strong>${partido.date || "Fecha desconocida"}</strong><br>
                    <small>${partido.round || ""}</small>
                </div>
                <div style="text-align: right; min-width: 150px;">
                    ${t1} <br> ${t2}
                </div>
                <div>${resultadoTexto}</div>
            `;
            lista.appendChild(li);
        });
        resultados.appendChild(lista);
    }

    selectMundial.addEventListener("change", () => cargarDatosMundial(selectMundial.value));
    inputPais.addEventListener("input", buscarPartidos);
}

