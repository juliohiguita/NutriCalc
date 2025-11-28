// Base de datos de alimentos
const baseDatosAlimentos = [
    { nombre: "Manzana", calorias: 52, proteinas: 0.3, carbohidratos: 14, grasas: 0.2 },
    { nombre: "Plátano", calorias: 89, proteinas: 1.1, carbohidratos: 23, grasas: 0.3 },
    { nombre: "Pechuga de Pollo", calorias: 165, proteinas: 31, carbohidratos: 0, grasas: 3.6 },
    { nombre: "Salmón", calorias: 208, proteinas: 20, carbohidratos: 0, grasas: 13 },
    { nombre: "Arroz Blanco", calorias: 130, proteinas: 2.7, carbohidratos: 28, grasas: 0.3 },
    { nombre: "Pasta", calorias: 131, proteinas: 5, carbohidratos: 25, grasas: 1.1 },
    { nombre: "Huevo", calorias: 155, proteinas: 13, carbohidratos: 1.1, grasas: 11 },
    { nombre: "Leche Entera", calorias: 61, proteinas: 3.3, carbohidratos: 4.8, grasas: 3.3 },
    { nombre: "Pan Integral", calorias: 265, proteinas: 9, carbohidratos: 49, grasas: 3.5 },
    { nombre: "Aguacate", calorias: 160, proteinas: 2, carbohidratos: 9, grasas: 15 },
    { nombre: "Almendras", calorias: 579, proteinas: 21, carbohidratos: 22, grasas: 50 },
    { nombre: "Yogur Griego", calorias: 59, proteinas: 10, carbohidratos: 3.6, grasas: 0.4 },
    { nombre: "Queso Cheddar", calorias: 404, proteinas: 23, carbohidratos: 3.1, grasas: 33 },
    { nombre: "Pavo", calorias: 135, proteinas: 25, carbohidratos: 0, grasas: 3.2 },
    { nombre: "Atún en Lata", calorias: 116, proteinas: 25, carbohidratos: 0, grasas: 0.8 },
    { nombre: "Avena", calorias: 389, proteinas: 17, carbohidratos: 66, grasas: 7 },
    { nombre: "Brócoli", calorias: 34, proteinas: 2.8, carbohidratos: 7, grasas: 0.4 },
    { nombre: "Zanahoria", calorias: 41, proteinas: 0.9, carbohidratos: 10, grasas: 0.2 },
    { nombre: "Papa", calorias: 77, proteinas: 2, carbohidratos: 17, grasas: 0.1 },
    { nombre: "Tomate", calorias: 18, proteinas: 0.9, carbohidratos: 3.9, grasas: 0.2 }
];

let alimentos = [];
let graficoMacros = null;

// Configuración por defecto
const configPorDefecto = {
    metas: {
        calorias: 2000,
        proteinas: 50,
        carbohidratos: 250,
        grasas: 70
    },
    datosUsuario: {
        peso: null,
        altura: null,
        edad: null,
        genero: 'hombre',
        actividad: '1.375',
        objetivo: 'mantener'
    }
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    cargarDatos();
    inicializarBaseDatos();
    actualizarProgreso();
});

// Sistema de pestañas
function abrirTab(tabName) {
    // Ocultar todas las pestañas
    const tabContents = document.getElementsByClassName('tab-content');
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove('active');
    }

    // Desactivar todos los botones
    const tabButtons = document.getElementsByClassName('tab-button');
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove('active');
    }

    // Mostrar la pestaña seleccionada
    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Funciones de la calculadora nutricional
function agregarAlimento() {
    const alimento = document.getElementById('alimento').value;
    const calorias = parseFloat(document.getElementById('calorias').value);
    const proteinas = parseFloat(document.getElementById('proteinas').value);
    const carbohidratos = parseFloat(document.getElementById('carbohidratos').value);
    const grasas = parseFloat(document.getElementById('grasas').value);
    const cantidad = parseFloat(document.getElementById('cantidad').value);

    if (!alimento || isNaN(calorias) || isNaN(proteinas) || isNaN(carbohidratos) || isNaN(grasas) || isNaN(cantidad)) {
        alert('Por favor, completa todos los campos correctamente.');
        return;
    }

    const factor = cantidad / 100;
    
    const alimentoObj = {
        nombre: alimento,
        calorias: calorias * factor,
        proteinas: proteinas * factor,
        carbohidratos: carbohidratos * factor,
        grasas: grasas * factor,
        cantidad: cantidad,
        fecha: new Date().toISOString().split('T')[0]
    };

    alimentos.push(alimentoObj);
    guardarDatos();
    actualizarLista();
    actualizarProgreso();
    limpiarFormulario();
}

function calcularTotal() {
    if (alimentos.length === 0) {
        document.getElementById('totales').innerHTML = '<p>No hay alimentos agregados.</p>';
        return;
    }

    const totales = {
        calorias: 0,
        proteinas: 0,
        carbohidratos: 0,
        grasas: 0,
        cantidadTotal: 0
    };

    alimentos.forEach(alimento => {
        totales.calorias += alimento.calorias;
        totales.proteinas += alimento.proteinas;
        totales.carbohidratos += alimento.carbohidratos;
        totales.grasas += alimento.grasas;
        totales.cantidadTotal += alimento.cantidad;
    });

    mostrarTotales(totales);
    actualizarGrafico(totales);
}

function mostrarTotales(totales) {
    const config = obtenerConfiguracion();
    const porcentajeCalorias = ((totales.calorias / config.metas.calorias) * 100).toFixed(1);
    
    const html = `
        <div class="totales-grid">
            <div class="total-item">
                <div>Calorías</div>
                <div class="total-valor">${totales.calorias.toFixed(1)} kcal</div>
                <div>${porcentajeCalorias}% de la meta</div>
            </div>
            <div class="total-item proteinas">
                <div>Proteínas</div>
                <div class="total-valor">${totales.proteinas.toFixed(1)} g</div>
                <div>${((totales.proteinas / config.metas.proteinas) * 100).toFixed(1)}% de la meta</div>
            </div>
            <div class="total-item carbohidratos">
                <div>Carbohidratos</div>
                <div class="total-valor">${totales.carbohidratos.toFixed(1)} g</div>
                <div>${((totales.carbohidratos / config.metas.carbohidratos) * 100).toFixed(1)}% de la meta</div>
            </div>
            <div class="total-item grasas">
                <div>Grasas</div>
                <div class="total-valor">${totales.grasas.toFixed(1)} g</div>
                <div>${((totales.grasas / config.metas.grasas) * 100).toFixed(1)}% de la meta</div>
            </div>
        </div>
    `;

    document.getElementById('totales').innerHTML = html;
}

function actualizarGrafico(totales) {
    const ctx = document.getElementById('grafico-macros').getContext('2d');
    
    if (graficoMacros) {
        graficoMacros.destroy();
    }

    graficoMacros = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Proteínas', 'Carbohidratos', 'Grasas'],
            datasets: [{
                data: [totales.proteinas * 4, totales.carbohidratos * 4, totales.grasas * 9],
                backgroundColor: ['#2ecc71', '#f39c12', '#e74c3c'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.raw || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ${percentage}%`;
                        }
                    }
                }
            }
        }
    });
}

function actualizarLista() {
    const lista = document.getElementById('lista-alimentos');
    lista.innerHTML = '';

    if (alimentos.length === 0) {
        lista.innerHTML = '<p>No hay alimentos agregados hoy.</p>';
        return;
    }

    alimentos.forEach((alimento, index) => {
        const div = document.createElement('div');
        div.className = 'alimento-item';
        div.innerHTML = `
            <div class="alimento-info">
                <strong>${alimento.nombre}</strong> (${alimento.cantidad}g)
                <div class="alimento-macros">
                    <span>${alimento.calorias.toFixed(1)} kcal</span>
                    <span>${alimento.proteinas.toFixed(1)}g prot</span>
                    <span>${alimento.carbohidratos.toFixed(1)}g carb</span>
                    <span>${alimento.grasas.toFixed(1)}g gras</span>
                </div>
            </div>
            <button class="btn-danger" onclick="eliminarAlimento(${index})"></button>
        `;
        lista.appendChild(div);
    });
}

function eliminarAlimento(index) {
    alimentos.splice(index, 1);
    guardarDatos();
    actualizarLista();
    actualizarProgreso();
}

function limpiarLista() {
    if (confirm('¿Estás seguro de que quieres eliminar todos los alimentos?')) {
        alimentos = [];
        guardarDatos();
        actualizarLista();
        actualizarProgreso();
        document.getElementById('totales').innerHTML = '';
        if (graficoMacros) {
            graficoMacros.destroy();
        }
    }
}

function limpiarFormulario() {
    document.getElementById('alimento').value = '';
    document.getElementById('calorias').value = '';
    document.getElementById('proteinas').value = '';
    document.getElementById('carbohidratos').value = '';
    document.getElementById('grasas').value = '';
    document.getElementById('cantidad').value = '100';
}

// Sistema de metas
function guardarMetas() {
    const config = obtenerConfiguracion();
    
    config.metas.calorias = parseInt(document.getElementById('meta-calorias-input').value);
    config.metas.proteinas = parseInt(document.getElementById('meta-proteinas-input').value);
    config.metas.carbohidratos = parseInt(document.getElementById('meta-carbohidratos-input').value);
    config.metas.grasas = parseInt(document.getElementById('meta-grasas-input').value);

    guardarConfiguracion(config);
    actualizarProgreso();
    alert('Metas guardadas correctamente');
}

function actualizarProgreso() {
    const config = obtenerConfiguracion();
    const totales = calcularTotalesDia();

    // Actualizar textos
    document.getElementById('progreso-calorias').textContent = totales.calorias.toFixed(0);
    document.getElementById('meta-calorias').textContent = config.metas.calorias;
    document.getElementById('progreso-proteinas').textContent = totales.proteinas.toFixed(0);
    document.getElementById('meta-proteinas').textContent = config.metas.proteinas;

    // Actualizar barras de progreso
    const progresoCalorias = Math.min((totales.calorias / config.metas.calorias) * 100, 100);
    const progresoProteinas = Math.min((totales.proteinas / config.metas.proteinas) * 100, 100);

    document.getElementById('barra-calorias').style.width = `${progresoCalorias}%`;
    document.getElementById('barra-proteinas').style.width = `${progresoProteinas}%`;
}

function calcularTotalesDia() {
    const hoy = new Date().toISOString().split('T')[0];
    const alimentosHoy = alimentos.filter(a => a.fecha === hoy);
    
    return alimentosHoy.reduce((totales, alimento) => {
        totales.calorias += alimento.calorias;
        totales.proteinas += alimento.proteinas;
        totales.carbohidratos += alimento.carbohidratos;
        totales.grasas += alimento.grasas;
        return totales;
    }, { calorias: 0, proteinas: 0, carbohidratos: 0, grasas: 0 });
}

// Calculadora de IMC
function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value) / 100; // convertir cm a m

    if (!peso || !altura) {
        alert('Por favor, ingresa peso y altura.');
        return;
    }

    const imc = peso / (altura * altura);
    let categoria = '';
    let color = '';

    if (imc < 18.5) {
        categoria = 'Bajo peso';
        color = '#3498db';
    } else if (imc < 25) {
        categoria = 'Peso normal';
        color = '#2ecc71';
    } else if (imc < 30) {
        categoria = 'Sobrepeso';
        color = '#f39c12';
    } else {
        categoria = 'Obesidad';
        color = '#e74c3c';
    }

    const resultadoHTML = `
        <div style="color: ${color};">
            <div style="font-size: 2.5em;">${imc.toFixed(1)}</div>
            <div>${categoria}</div>
        </div>
    `;

    document.getElementById('resultado-imc').innerHTML = resultadoHTML;

    // Guardar datos del usuario
    const config = obtenerConfiguracion();
    config.datosUsuario.peso = peso;
    config.datosUsuario.altura = altura * 100;
    guardarConfiguracion(config);
}

function calcularNecesidades() {
    const config = obtenerConfiguracion();
    const { peso, altura, edad, genero, actividad, objetivo } = config.datosUsuario;

    if (!peso || !altura || !edad) {
        alert('Por favor, completa todos los datos primero.');
        return;
    }

    // Fórmula de Harris-Benedict
    let tmb;
    if (genero === 'hombre') {
        tmb = 88.362 + (13.397 * peso) + (4.799 * altura) - (5.677 * edad);
    } else {
        tmb = 447.593 + (9.247 * peso) + (3.098 * altura) - (4.330 * edad);
    }

    const necesidadesBase = tmb * parseFloat(actividad);
    let necesidadesFinales = necesidadesBase;

    // Ajustar según objetivo
    if (objetivo === 'perder') {
        necesidadesFinales = necesidadesBase * 0.85; // 15% de déficit
    } else if (objetivo === 'ganar') {
        necesidadesFinales = necesidadesBase * 1.15; // 15% de superávit
    }

    const proteinas = (peso * 1.8).toFixed(0);
    const grasas = ((necesidadesFinales * 0.25) / 9).toFixed(0);
    const carbohidratos = ((necesidadesFinales - (proteinas * 4) - (grasas * 9)) / 4).toFixed(0);

    const resultadoHTML = `
        <div class="totales-grid">
            <div class="total-item">
                <div>Calorías Diarias</div>
                <div class="total-valor">${necesidadesFinales.toFixed(0)} kcal</div>
            </div>
            <div class="total-item proteinas">
                <div>Proteínas</div>
                <div class="total-valor">${proteinas} g</div>
            </div>
            <div class="total-item carbohidratos">
                <div>Carbohidratos</div>
                <div class="total-valor">${carbohidratos} g</div>
            </div>
            <div class="total-item grasas">
                <div>Grasas</div>
                <div class="total-valor">${grasas} g</div>
            </div>
        </div>
        <button class="btn-primary" onclick="aplicarNecesidades(${necesidadesFinales.toFixed(0)}, ${proteinas}, ${carbohidratos}, ${grasas})">
            Aplicar estas metas
        </button>
    `;

    document.getElementById('resultado-necesidades').innerHTML = resultadoHTML;
}

function aplicarNecesidades(calorias, proteinas, carbohidratos, grasas) {
    document.getElementById('meta-calorias-input').value = calorias;
    document.getElementById('meta-proteinas-input').value = proteinas;
    document.getElementById('meta-carbohidratos-input').value = carbohidratos;
    document.getElementById('meta-grasas-input').value = grasas;
    
    guardarMetas();
    abrirTab('metas');
}

// Base de datos de alimentos
function inicializarBaseDatos() {
    const cuerpoTabla = document.getElementById('cuerpo-tabla-bd');
    cuerpoTabla.innerHTML = '';

    baseDatosAlimentos.forEach((alimento, index) => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${alimento.nombre}</td>
            <td>${alimento.calorias}</td>
            <td>${alimento.proteinas}</td>
            <td>${alimento.carbohidratos}</td>
            <td>${alimento.grasas}</td>
            <td>
                <button class="btn-primary" onclick="usarAlimentoBaseDatos(${index})">
                    Usar
                </button>
            </td>
        `;
        cuerpoTabla.appendChild(fila);
    });
}

function usarAlimentoBaseDatos(index) {
    const alimento = baseDatosAlimentos[index];
    
    document.getElementById('alimento').value = alimento.nombre;
    document.getElementById('calorias').value = alimento.calorias;
    document.getElementById('proteinas').value = alimento.proteinas;
    document.getElementById('carbohidratos').value = alimento.carbohidratos;
    document.getElementById('grasas').value = alimento.grasas;
    
    abrirTab('calculadora');
}

function buscarAlimento() {
    const busqueda = document.getElementById('buscar-alimento').value.toLowerCase();
    const sugerencias = document.getElementById('sugerencias-alimentos');
    
    if (busqueda.length < 2) {
        sugerencias.innerHTML = '';
        return;
    }

    const resultados = baseDatosAlimentos.filter(alimento => 
        alimento.nombre.toLowerCase().includes(busqueda)
    ).slice(0, 5);

    sugerencias.innerHTML = '';
    resultados.forEach((alimento, index) => {
        const div = document.createElement('div');
        div.className = 'sugerencia-item';
        div.textContent = alimento.nombre;
        div.onclick = () => {
            document.getElementById('alimento').value = alimento.nombre;
            document.getElementById('calorias').value = alimento.calorias;
            document.getElementById('proteinas').value = alimento.proteinas;
            document.getElementById('carbohidratos').value = alimento.carbohidratos;
            document.getElementById('grasas').value = alimento.grasas;
            sugerencias.innerHTML = '';
            document.getElementById('buscar-alimento').value = '';
        };
        sugerencias.appendChild(div);
    });
}

function filtrarBaseDatos() {
    const busqueda = document.getElementById('buscar-bd').value.toLowerCase();
    const filas = document.getElementById('cuerpo-tabla-bd').getElementsByTagName('tr');

    for (let fila of filas) {
        const textoFila = fila.textContent.toLowerCase();
        fila.style.display = textoFila.includes(busqueda) ? '' : 'none';
    }
}

// Sistema de almacenamiento
function guardarDatos() {
    localStorage.setItem('nutricalc-alimentos', JSON.stringify(alimentos));
}

function cargarDatos() {
    const datosAlimentos = localStorage.getItem('nutricalc-alimentos');
    const config = localStorage.getItem('nutricalc-config');

    if (datosAlimentos) {
        alimentos = JSON.parse(datosAlimentos);
        actualizarLista();
    }

    if (config) {
        // Cargar configuración existente
        const configObj = JSON.parse(config);
        document.getElementById('meta-calorias-input').value = configObj.metas.calorias;
        document.getElementById('meta-proteinas-input').value = configObj.metas.proteinas;
        document.getElementById('meta-carbohidratos-input').value = configObj.metas.carbohidratos;
        document.getElementById('meta-grasas-input').value = configObj.metas.grasas;

        // Cargar datos de usuario si existen
        if (configObj.datosUsuario.peso) {
            document.getElementById('peso').value = configObj.datosUsuario.peso;
        }
        if (configObj.datosUsuario.altura) {
            document.getElementById('altura').value = configObj.datosUsuario.altura;
        }
        if (configObj.datosUsuario.edad) {
            document.getElementById('edad').value = configObj.datosUsuario.edad;
        }
        document.getElementById('genero').value = configObj.datosUsuario.genero;
        document.getElementById('actividad').value = configObj.datosUsuario.actividad;
        document.getElementById('objetivo').value = configObj.datosUsuario.objetivo;
    }
}

function guardarConfiguracion(config) {
    localStorage.setItem('nutricalc-config', JSON.stringify(config));
}

function obtenerConfiguracion() {
    const config = localStorage.getItem('nutricalc-config');
    if (config) {
        return JSON.parse(config);
    }
    return JSON.parse(JSON.stringify(configPorDefecto));
}

// Actualizar datos del usuario en tiempo real
document.getElementById('edad').addEventListener('change', function() {
    const config = obtenerConfiguracion();
    config.datosUsuario.edad = parseInt(this.value);
    guardarConfiguracion(config);
});

document.getElementById('genero').addEventListener('change', function() {
    const config = obtenerConfiguracion();
    config.datosUsuario.genero = this.value;
    guardarConfiguracion(config);
});

document.getElementById('actividad').addEventListener('change', function() {
    const config = obtenerConfiguracion();
    config.datosUsuario.actividad = this.value;
    guardarConfiguracion(config);
});

document.getElementById('objetivo').addEventListener('change', function() {
    const config = obtenerConfiguracion();
    config.datosUsuario.objetivo = this.value;
    guardarConfiguracion(config);
});

function exportarAExcel(tipo = 'completo') {
    if (alimentos.length === 0) {
        alert('No hay datos para exportar.');
        return;
    }

    try {
        let datosExcel = [];
        const fecha = new Date().toISOString().split('T')[0];
        const config = obtenerConfiguracion();
        const totales = calcularTotalesDia();

        switch(tipo) {
            case 'completo':
                datosExcel = generarReporteCompleto(fecha, config, totales);
                break;
            case 'resumen':
                datosExcel = generarReporteResumen(fecha, config, totales);
                break;
            case 'diario':
                datosExcel = generarReporteDiario(fecha, totales);
                break;
        }

        // Crear y descargar Excel
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet(datosExcel);
        
        // Ajustar anchos de columnas
        const columnWidths = [
            { wch: 12 }, { wch: 20 }, { wch: 10 }, 
            { wch: 12 }, { wch: 12 }, { wch: 15 }, { wch: 10 }
        ];
        ws['!cols'] = columnWidths;

        XLSX.utils.book_append_sheet(wb, ws, "NutriCalc");
        XLSX.writeFile(wb, `NutriCalc_${fecha}_${tipo}.xlsx`);
        
        alert('Reporte exportado exitosamente');

    } catch (error) {
        console.error('Error al exportar:', error);
        alert('Error al exportar los datos.');
    }
}

function generarReporteCompleto(fecha, config, totales) {
    const datos = [];
    
    // Título
    datos.push(['REPORTE NUTRICIONAL COMPLETO']);
    datos.push([`Fecha: ${fecha}`]);
    datos.push([]);

    // Metas del usuario
    datos.push(['METAS DIARIAS']);
    datos.push(['Calorías:', `${config.metas.calorias} kcal`]);
    datos.push(['Proteínas:', `${config.metas.proteinas} g`]);
    datos.push(['Carbohidratos:', `${config.metas.carbohidratos} g`]);
    datos.push(['Grasas:', `${config.metas.grasas} g`]);
    datos.push([]);

    // Encabezados de alimentos
    datos.push(['ALIMENTOS CONSUMIDOS']);
    datos.push(['Fecha', 'Alimento', 'Cantidad (g)', 'Calorías', 'Proteínas', 'Carbohidratos', 'Grasas']);

    // Datos de alimentos
    alimentos.forEach(alimento => {
        datos.push([
            alimento.fecha,
            alimento.nombre,
            alimento.cantidad,
            alimento.calorias.toFixed(1),
            alimento.proteinas.toFixed(1),
            alimento.carbohidratos.toFixed(1),
            alimento.grasas.toFixed(1)
        ]);
    });

    // Totales
    datos.push([]);
    datos.push(['TOTALES DEL DÍA']);
    datos.push(['', '', '', 
        `${totales.calorias.toFixed(1)} kcal`, 
        `${totales.proteinas.toFixed(1)} g`, 
        `${totales.carbohidratos.toFixed(1)} g`, 
        `${totales.grasas.toFixed(1)} g`
    ]);

    // Porcentajes de cumplimiento
    datos.push([]);
    datos.push(['CUMPLIMIENTO DE METAS']);
    datos.push(['Calorías:', `${((totales.calorias / config.metas.calorias) * 100).toFixed(1)}%`]);
    datos.push(['Proteínas:', `${((totales.proteinas / config.metas.proteinas) * 100).toFixed(1)}%`]);
    datos.push(['Carbohidratos:', `${((totales.carbohidratos / config.metas.carbohidratos) * 100).toFixed(1)}%`]);
    datos.push(['Grasas:', `${((totales.grasas / config.metas.grasas) * 100).toFixed(1)}%`]);

    return datos;
}

// También puedes agregar un menú de exportación en el HTML
function mostrarMenuExportacion() {
    const opcion = prompt(
        'Selecciona el tipo de reporte:\n\n' +
        '1 - Reporte Completo\n' +
        '2 - Reporte Resumido\n' +
        '3 - Solo datos del día\n\n' +
        'Ingresa el número:'
    );

    switch(opcion) {
        case '1': exportarAExcel('completo'); break;
        case '2': exportarAExcel('resumen'); break;
        case '3': exportarAExcel('diario'); break;
        default: alert('Opción no válida');
    }
}