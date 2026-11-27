document.addEventListener("DOMContentLoaded", () => {
    // Datos: única fuente para textos y cuadrículas
    const datos = {
        universidades: { total: 1504, origen: 185, destino: 133 },
        escuelas: { total: 303, origen: 151, destino: 96 },
    };

    document.querySelectorAll("[data-dato]").forEach((el) => {
        const [grupo, campo] = el.dataset.dato.split(".");
        el.textContent = datos[grupo][campo];
    });

    // Cuadrículas de ranking
    const ranking = (id, { total, origen, destino }) => {
        const min = Math.min(origen, destino);
        const max = Math.max(origen, destino);
        const celdas = Array.from({ length: total }, (_, i) => {
            const n = i + 1;
            const clase = n === destino ? "destino" : n === origen ? "origen" : n > min && n < max ? "entre" : "";
            return `<span class="${clase}">${n}</span>`;
        });
        document.getElementById(id).innerHTML = celdas.join("");
    };

    ranking("universidades", datos.universidades);
    ranking("escuelas", datos.escuelas);

    // Gráficos de radar
    const radar = (id, { titulo, labels, origen, destino }) =>
        new Chart(document.getElementById(id), {
            type: "radar",
            data: {
                labels,
                datasets: [
                    {
                        label: origen.nombre,
                        data: origen.valores,
                        borderColor: "rgb(54, 162, 235)",
                        backgroundColor: "rgba(54, 162, 235, 0.2)",
                        borderWidth: 2,
                    },
                    {
                        label: destino.nombre,
                        data: destino.valores,
                        borderColor: "rgb(255, 99, 132)",
                        backgroundColor: "rgba(255, 99, 132, 0.2)",
                        borderWidth: 2,
                    },
                ],
            },
            options: {
                scales: { r: { min: 0, max: 100 } },
                plugins: { title: { display: true, text: titulo } },
            },
        });

    // Universidades: QS World University Rankings 2027 (puntaje 0-100)
    radar("comparaUniversidades", {
        titulo: "QS World University Rankings 2027",
        labels: [
            "Reputación académica",
            "Citaciones por facultad",
            "Empleabilidad",
            "Red de investigación internacional",
            "Académicos internacionales",
            "Reputación empleadores",
            "Estudiantes internacionales",
        ],
        origen: { nombre: "Universidad de Chile", valores: [92, 16, 95.7, 76.8, 10.6, 85.1, 8.2] },
        destino: { nombre: "Universidad de São Paulo", valores: [97.4, 34.4, 96.8, 96.5, 6.4, 71.3, 3.7] },
    });

    // Escuelas:
    // - Reputación académica y empleadores: QS by Subject 2026, Art & Design
    // - Estudiantes y académicos internacionales: puntajes de la universidad completa (QS 2027)
    radar("comparaEscuelas", {
        titulo: "Escuelas Art & Design: reputación e internacionalización",
        labels: [
            "Reputación académica",
            "Empleadores",
            "Porcentaje de estudiantes internacionales",
            "Académicos internacionales",
        ],
        origen: { nombre: "Universidad de Chile", valores: [52.5, 78.5, 8.2, 10.6] },
        destino: { nombre: "Universidad de São Paulo", valores: [58.8, 73.2, 3.7, 6.4] },
    });

    // Mapa
    const map = L.map("map").setView([-23.56012, -46.72985], 3);

    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 16, attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ" }
    ).addTo(map);

    L.marker([-23.56012, -46.72985])
        .addTo(map)
        .bindPopup("<b>Universidad de São Paulo</b><br />Facultad de Arquitectura y Urbanismo.")
        .openPopup();
});