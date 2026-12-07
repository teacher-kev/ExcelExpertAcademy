const modules = [
  [
    "01",
    "Fundamentos y formato avanzado",
    "Preparar datos para presentar y reconocer instrucciones MOS",
    [
      [
        "Number Formats",
        "Formatos numéricos",
        "Home → Number → More Number Formats",
        "Distingue entre el valor real de la celda y cómo se muestra. Currency, Accounting, Date y Time cambian la presentación, no el contenido.",
        "En la hoja Museum, aplica Accounting con 2 decimales a los importes de entrada en D5:D13.",
        "Selecciona D5:D13; abre Ctrl+1; Number → Accounting; elige 2 decimales; confirma.",
        "¿El formato Accounting cambia el valor almacenado?",
        "No, solo su presentación.",
      ],
      [
        "Custom Formats",
        "Formatos personalizados",
        "Ctrl+1 → Number → Custom",
        "Los códigos 0, #, mmm y símbolos entre comillas permiten definir cómo se visualizan números y fechas.",
        "En la hoja Moseum, muestra los códigos numéricos de B5:B13 como LIB-0000; por ejemplo 38 → LIB-0038.",
        'Selecciona B5:B13; Ctrl+1; Custom; escribe "LIB-"0000; acepta.',
        "¿Qué símbolo del formato obliga a mostrar ceros?",
        "0",
      ],
      [
        "International Formats",
        "Formatos internacionales",
        "Ctrl+1 → Number → Date / Currency",
        "La configuración regional afecta la interpretación y presentación de fechas, horas y símbolos monetarios.",
        "En la hoja Museum, muestra E5:E13 como abreviación de mes. Por ejemplo: March -> Mar.",
        "Selecciona el rango; Ctrl+1; Custom; escribe mmm.",
        "¿Dónde se elige el idioma regional de una fecha?",
        "En Locale (location) de Format Cells.",
      ],
      [
        "Conditional Formatting",
        "Formato condicional",
        "Home → Conditional Formatting",
        "Una regla cambia la apariencia de las celdas cuando se cumplen condiciones; no cambia los datos.",
        "En la hoja Reading, resalta con relleno verde las páginas leídas mayores que 250 en C4:C14.",
        "Selecciona C4:C14; Conditional Formatting → Highlight Cells Rules → Greater Than; introduce 250 y elige relleno verde.",
        "¿Una regla de formato condicional reemplaza los números?",
        "No.",
      ],
      [
        "Formula Rules",
        "Reglas con fórmulas",
        "Home → Conditional Formatting → New Rule",
        "Una fórmula que devuelve TRUE o FALSE puede aplicar formato a una columna usando valores de otras columnas.",
        "En la hoja Attendance, muestra en azul el nombre de B4:B19 si las horas trabajadas son mayores o iguales a 40.",
        "Selecciona B4:B19; New Rule → Use a formula; introduce =$D$4>=40; Format → Font azul; confirma.",
        "¿Por qué se fija la columna D con $?",
        "Para que la regla siempre evalúe D mientras cambia la fila.",
      ],
      [
        "Manage Rules",
        "Administrar reglas",
        "Conditional Formatting → Manage Rules",
        "Manage Rules permite editar, cambiar prioridad, alcance y eliminar reglas.",
        "En la hoja Satisfaction, modifica una regla existente para que los valores menores que 75 se muestren con fuente Black, Text 1.",
        "Selecciona el rango; Manage Rules; selecciona la regla; Edit Rule; Click Format -> Color -> Selecciona Black, Text 1.; confirma.",
        "¿Qué opción modifica una regla sin crear otra?",
        "Edit Rule.",
      ],
    ],
  ],
  [
    "02",
    "Funciones, búsqueda y validación",
    "Aprender fórmulas antes de combinarlas",
    [
      [
        "Function Syntax",
        "Sintaxis de funciones",
        "Formulas → Insert Function (fx)",
        "Las funciones comienzan con =, seguidas del nombre y argumentos entre paréntesis. Los separadores dependen de la configuración regional.",
        "En Volunteers, calcula en G4 el promedio de B4:F4 y copia la fórmula hasta G18.",
        "Selecciona G4; escribe =AVERAGE(B4:F4); Enter; rellena hacia abajo.",
        "¿Qué carácter inicia una fórmula?",
        "=",
      ],
      [
        "XLOOKUP",
        "Búsqueda exacta",
        "Formulas → Lookup & Reference → XLOOKUP",
        "XLOOKUP busca un valor en un rango y devuelve el dato relacionado desde otro rango.",
        "En la hoja Events, completa la columna Contacto buscando el Venue Code en la hoja llamada Venues Info.",
        'En la primera fila de resultados, usa =XLOOKUP(codigo, Hoja_Venues_Info!rango_codigos, Hoja_Venues_Info!Contacto,""); copia hacia abajo.',
        "¿Qué argumento contiene el valor que se quiere encontrar?",
        "lookup_value.",
      ],
      [
        "Date and Time",
        "Fecha y hora",
        "Formulas → Date & Time",
        "TODAY devuelve la fecha actual y NOW agrega la hora. Las fechas son valores que pueden compararse y calcularse.",
        "En la hoja Memberships, calcula los días restantes hasta la fecha de vencimiento de E5, tomando hoy como referencia.",
        "En F5 escribe =E5-TODAY(); aplica formato General al rango para ver números en lugar de fecha; rellena el rango.",
        "¿Qué función devuelve la fecha de hoy?",
        "TODAY().",
      ],
      [
        "Data Validation",
        "Validación de datos",
        "Data → Data Validation",
        "La validación restringe las entradas, por ejemplo a una lista o un rango de números.",
        "En la hoja Memberships, en la columna de tipo de Membresía permite únicamente los valores Básica, Platinum y VIP ubicados en I5:I7.",
        "Selecciona D5:D19; Data Validation; Allow → List; Selecciona I5:I7; confirma.",
        "¿Qué tipo de validación crea un menú desplegable?",
        "List.",
      ],
      [
        "Conditional Logic",
        "Lógica condicional",
        "Formulas → Logical → IF",
        "IF devuelve resultados diferentes según se cumpla o no una condición. Las funciones pueden anidarse.",
        'En la hoja Memberships, en la columna Seguimiento muestra "Sí" si los días restantes son menores a 30; en caso contrario mostrar "No".',
        'En F5 escribe =IF(F5<30,"Sí","No"); rellena hacia abajo.',
        "¿Cuáles son los tres argumentos básicos de IF?",
        "logical_test, value_if_true, value_if_false.",
      ],
      [
        "Conditional Summaries",
        "Resúmenes condicionales",
        "Formulas → Math & Statistical",
        "SUMIFS, COUNTIFS y MAXIFS calculan sobre filas que cumplen uno o más criterios.",
        "En la hoja Events, en la celda K3, calcula la cantidad total de horas de eventos cuyo tipo sean Cumpleaños.",
        'Usa =SUMIFS(rango_horas,rango_tipo_Evento,"Cumpleaños") con los rangos de tu tabla.',
        "¿Qué función suma valores con varios criterios?",
        "SUMIFS.",
      ],
      [
        "Dynamic Arrays",
        "Matrices dinámicas",
        "Formulas → SORT / RANDARRAY",
        "Las funciones dinámicas derraman resultados sobre varias celdas. SORT ordena y RANDARRAY genera números aleatorios.",
        "En Games, genera una cuadrícula de 6 filas por 5 columnas con números aleatorios enteros del 1 al 6.",
        "En C4 escribe =RANDARRAY(6,5,1,6,TRUE);",
        "¿Qué error aparece si la matriz no tiene espacio?",
        "#SPILL!.",
      ],
    ],
  ],
  [
    "03",
    "Análisis con PivotTables",
    "De resumir datos a explorar resultados",
    [
      [
        "PivotTable Basics",
        "Crear tablas dinámicas",
        "Insert → PivotTable",
        "Una PivotTable resume datos sin modificar la tabla de origen. Los campos se colocan en Rows, Columns, Values y Filters.",
        "En la hoja Exhibitions Summary, en la celda A3, crea una PivotTable usando  tabla RegistroVisitas de la hoja Exhibitions. Muestra el recuento de visitantes por tipo de exposición (ExhibitionType)",
        "Selecciona la tabla; Insert → PivotTable; elige nueva hoja o hoja existente (celda donde se crea)); Type en Rows y Visits ID en Values; cambia Values a Count.",
        "¿Qué área define las categorías verticales?",
        "Rows.",
      ],
      [
        "Value Settings",
        "Cálculos y formato",
        "PivotTable Analyze → Field Settings",
        "En Values puedes elegir Sum, Count, Average, Max y formatos numéricos.",
        "En una nueva hoja, usando la data de la tabla en la hoja Tutors, crea una PivotTable que muestre el promedio de horas (Hours) por asignatura (Subject). Dar formato a los resultados para mostrar dos decimales.",
        "Arrastra Subject a Rows y Hours a Values; Value Field Settings → Average; Number Format → 2 decimales.",
        "¿Qué opción cambia Sum por Average?",
        "Value Field Settings.",
      ],
      
      [
        "Pivot Grouping",
        "Agrupación de datos",
        "PivotTable Analyze → Group Field",
        "Agrupar permite resumir fechas en meses, días o intervalos y números en bandas.",
        "En la hoja Tickets Summary, agrupa las fechas de la PivotTable por quarters.",
        "Selecciona una fecha dentro de la PivotTable; clic derecho → Group; quarters; confirma.",
        "¿Se deben agrupar fechas en la tabla original?",
        "No, dentro de la PivotTable.",
      ],
      [
        "PivotTable Layout",
        "Diseño y personalización",
        "PivotTable Design → Report Layout",
        "Report Layout, Subtotals, Grand Totals y Blank Rows cambian la estructura visual de una tabla dinámica.",
        "En la hoja Tickets Summary, modifica la PivotTable y muestras los subtotales al final de cada categoría. Agrega una blank row después de cada categoría",
        "Selecciona la PivotTable; Design → Report Layout → Show in Tabular Form; Subtotals → Do Not Show Subtotals / Show subtutals.",
        "¿Dónde está Show in Tabular Form?",
        "PivotTable Design → Report Layout.",
      ],
      [
        "Pivot Slicers",
        "Segmentadores",
        "PivotTable Analyze → Insert Slicer",
        "Los slicers ofrecen botones visuales para filtrar una o más PivotTables conectadas.",
        "En la hoja Sales Summary, modifica la PivotTable y agrega un segmentador de datos (Slicer) para el campo Author para mostrar únicamente las ventas correspondientes al author M. Wilson.",
        "Selecciona PivotTable; Insert Slicer; Author; confirma y selecciona M.Wilson.",
        "¿Qué herramienta muestra botones de filtro?",
        "Slicer.",
      ],
      [
        "Calculated Fields",
        "Campos calculados",
        "PivotTable Analyze → Fields, Items & Sets",
        "Los campos calculados crean expresiones con campos de origen en una PivotTable clásica.",
        "En la hoja Sales Summary, modifica la PivotTable y crea un campo calculado llamado Total Cost, el cual multiplica Quantity por UnitCost ",
        "Selecciona PivotTable; Fields, Items & Sets → Calculated Field; Name Total Cost; Formula =Quantity * UnitCost; agrega.",
        "¿Qué se usa para calcular con campos personalizados calculados?",
        "Calculated Field.",
      ],
      // [
      //   "Drill Down",
      //   "Explorar detalles",
      //   "Doble clic en valor de PivotTable",
      //   "El desglose permite inspeccionar registros que forman parte de un total resumido.",
      //   "En una PivotTable de donaciones, abre el detalle del total correspondiente a una categoría.",
      //   "Haz doble clic sobre el valor de resumen; revisa la nueva hoja de detalles generada por Excel.",
      //   "¿Cómo se abre el detalle de un valor?",
      //   "Doble clic sobre la celda de valor.",
      // ],
    ],
  ],
  [
    "04",
    "Gráficos y análisis de escenarios",
    "Visualizar y explorar resultados hipotéticos",
      [
      [
        "PivotCharts",
        "Gráficos dinámicos",
        "PivotTable Analyze → PivotChart",
        "Un PivotChart visualiza la PivotTable y permite filtrar los datos representados.",
        "En la hoja Exhibitions Summary, crea un PivotChart de tipo Clustered Column y oculta los botones de campo.",
        "Selecciona PivotTable; PivotChart; Clustered Column; PivotChart Analyze → Field Buttons → Hide All.",
        "¿Un PivotChart se vincula a qué objeto?",
        "A una PivotTable.",
      ],

      // [
      //   "Chart Elements",
      //   "Elementos de gráficos",
      //   "Chart Design → Add Chart Element",
      //   "Los títulos, ejes, leyendas y etiquetas hacen que un gráfico sea interpretable.",
      //   "En VisitorTrends, agrega un título de eje vertical llamado Attendees a un gráfico existente.",
      //   "Selecciona el gráfico; Chart Design → Add Chart Element → Axis Titles → Primary Vertical; escribe Attendees.",
      //   "¿Dónde se agregan títulos de ejes?",
      //   "Add Chart Element.",
      // ],
      [
        "Combo Charts",
        "Gráficos combinados",
        "Chart Design → Change Chart Type → Combo",
        "Los gráficos combinados representan series con tipos distintos, por ejemplo columnas y línea.",
        "En la hoja Books, crea una chart que muestre Unit Cost y Unit Revenue como Line with Markers y Quantity como Clustered Column en un eje secundario. Usa SaleID como etiquetas del eje horizontal",
        "Selecciona datos; Insert → Combo o Change Chart Type → Combo; asigna el tipo a cada serie.",
        "¿Qué gráfico mezcla columnas y líneas?",
        "Combo Chart.",
      ],

      [
        "Advanced Charts",
        "Gráficos avanzados",
        "Insert → Statistic Chart / Waterfall",
        "Histogram, Waterfall y otros gráficos representan distribuciones o variaciones.",
        "En la hoja Tickets, crea un histograma usando los valores de la columna Packages y configura el ancho de intervalo en 3.",
        "Selecciona Packages; Insert → Statistic Chart → Histogram; Format Axis → Bin width 5.",
        "¿Qué gráfico muestra frecuencias (cantidad que se repite un dato) por intervalos?",
        "Histogram.",
      ],
  
      // [
      //   "Nested Functions",
      //   "Funciones anidadas",
      //   "Formulas → Insert Function",
      //   "Una función puede ser argumento de otra; por ejemplo IF con AVERAGE.",
      //   "En Courses, muestra Pass si el promedio de C5:E5 es al menos 75; si no, Retry.",
      //   'Escribe =IF(AVERAGE(C5:E5)>=75,"Pass","Retry") y rellena.',
      //   "¿Qué función está anidada dentro de IF?",
      //   "AVERAGE.",
      // ],
      [
        "Goal Seek",
        "Buscar objetivo",
        "Data → What-If Analysis → Goal Seek",
        "Goal Seek modifica una celda de entrada hasta lograr un resultado específico en una fórmula.",
        "En la hoja Tutors, usa una herramienta de Analysis What-if para determinar el número de días requeridos para alcanzar un total de horas de 30 para el tutor Noah Williams.",
        "Data → What-If Analysis → Goal Seek; Set cell: celda de Hours Total; To value: 30; By changing cell: days.",
        "¿Qué celda debe contener una fórmula?",
        "Set cell.",
      ],
      [
        "Scenario Manager",
        "Administrador de escenarios",
        "Data → What-If Analysis → Scenario Manager",
        "Scenario Manager guarda distintos conjuntos de valores de entrada para comparar resultados.",
        "On the “Tutors” worksheet, create a scenario named “Maximum Hours” that changes the value in cell G10 to “7.5”. Allow changes to be made to the scenario. Then close the Scenario Manager. Note: Showing the scenario results is optional.",
        "Data → What-If Analysis → Scenario Manager → Add; define changing cells; Nombra 'Maximum Hours'.",
        "¿Qué herramienta guarda varios conjuntos de supuestos?",
        "Scenario Manager.",
      ],
      // [
      //   "Watch Window",
      //   "Ventana de inspección",
      //   "Formulas → Watch Window",
      //   "Watch Window permite seguir valores y fórmulas mientras navegas entre hojas.",
      //   "En Planning, agrega la celda de Total Expenses a Watch Window y navega a otra hoja.",
      //   "Selecciona la celda; Formulas → Watch Window → Add Watch; cambia de hoja y observa el valor.",
      //   "¿Qué herramienta monitorea una celda desde otras hojas?",
      //   "Watch Window.",
      // ],
    ],
  
  ],
  [
    "05",
    "Configuración y protección",
    "Administrar opciones antes de compartir archivos",

      [
      [
        "Cell Locking",
        "Bloqueo de celdas",
        "Ctrl+1 → Protection",
        "Las celdas suelen tener Locked activado, pero la restricción solo entra en vigor al proteger la hoja.",
        "Todas las celdas en la hoja Volunteers están desbloqueadas, permite editar únicamente C5:C16 y protege el resto de la hoja con la contraseña 124. Permite seleccionar celdas y aplicar formato.",
        "Selecciona C5:C16; Ctrl+1 → Protection → desmarca Locked; Review → Protect Sheet; confirma permisos.",
        "¿Basta marcar Locked para impedir cambios?",
        "No, también hay que proteger la hoja.",
      ],
      // [
      //   "Allow Edit Ranges",
      //   "Permitir rangos editables",
      //   "Review → Allow Edit Ranges",
      //   "Permite autorizar modificaciones a rangos concretos incluso en hojas protegidas.",
      //   "En Inventory, configura E5:E16 como rango editable con el título WeeklyUpdate.",
      //   "Review → Allow Edit Ranges; New; Title WeeklyUpdate; referencia E5:E14; configura permisos y protege hoja.",
      //   "¿Qué opción administra rangos editables?",
      //   "Allow Edit Ranges.",
      // ],
      [
        "Workbook Structure",
        "Proteger estructura",
        "Review → Protect Workbook",
        "Protect Workbook restringe insertar, eliminar, mover u ocultar hojas; no sustituye Protect Sheet.",
        "Protege la estructura del libro usando la contraseña '481' para que no se pueda insertar, eliminar, mover hojas.",
        "Review → Protect Workbook; activa Structure si se muestra; escribe 481 y confirma.",
        "¿Qué se protege para impedir mover hojas?",
        "Workbook Structure.",
      ],
      [
        "Global Options",
        "Opciones de Excel",
        "File → Options",
        "Las opciones globales incluyen AutoRecover, idioma y configuración de fórmulas; algunas afectan a todos los libros.",
        "Configura AutoRecover para guardar información cada 7 minutos.",
        "File → Options → Save; Save AutoRecover information every 7 minutes; confirma.",
        "¿Dónde se cambia AutoRecover?",
        "File → Options → Save.",
      ],
    ],
  
  ],
  [
    "06",
    "Manipulación de datos y macros",
    "Automatizar tareas repetitivas de Excel",
    [
      [
        "Fill Series",
        "Rellenar series",
        "Home → Fill → Series",
        "Series permite generar secuencias Linear, Growth y Date con incrementos controlados.",
        "En la hoja Garden, crea una serie de crecimiento y proyecta un crecimiento del 8 % para la región de África en B4:F4.",
        "Selecciona B4:F4; Home → Fill → Series; Rows; Growth; Step value 1.08; confirma.",
        "¿Qué tipo de serie multiplica por un factor?",
        "Growth.",
      ],
      // [
      //   "Flash Fill",
      //   "Relleno rápido",
      //   "Data → Flash Fill",
      //   "Flash Fill reconoce patrones de texto a partir de ejemplos, sin necesidad de fórmulas.",
      //   "En Guests, combina First Name y Last Name en una columna Full Name usando Flash Fill.",
      //   "Escribe el resultado esperado para el primer registro; selecciona la siguiente celda; Data → Flash Fill o Ctrl+E.",
      //   "¿Flash Fill necesita una fórmula?",
      //   "No.",
      // ],
      [
        "Remove Duplicates",
        "Quitar duplicados",
        "Data → Remove Duplicates",
        "Elimina filas repetidas según una o varias columnas. Conviene revisar el orden antes de ejecutar.",
        "En la hoja de Registrations, elimina los records duplicados. Conserva el ultima registro por Email.",
        "Ordena la tabla por columna fecha -> Newest to Oldest -> Selecciona la tabla; Data → Remove Duplicates; desmarca todo excepto Email; confirma y revisa.",
        "¿Qué determina qué registros son duplicados?",
        "Las columnas marcadas.",
      ],
      [
        "Group and Outline",
        "Agrupar y esquema",
        "Data → Group / Ungroup",
        "Los grupos permiten contraer y expandir filas o columnas. Subtotal crea esquemas con resúmenes.",
        "En la hoja Projects, agrupa únicamente las filas de actividades correspondientes a Phase 1.",
        "Ordenda la columna Phase -> A-Z; Selecciona las filas contiguas de Phase 2; Data → Group → Rows; comprueba los controles +/−.",
        "¿Qué opción revierte Group?",
        "Ungroup.",
      ],
      // [
      //   "Subtotals",
      //   "Subtotales",
      //   "Data → Subtotal",
      //   "Subtotal crea resúmenes por categoría cuando los datos están ordenados por el campo de agrupación.",
      //   "En BookOrders, muestra subtotal de Units por Genre usando Sum.",
      //   "Ordena por Genre; Data → Subtotal; At each change in Genre; Use function Sum; Add subtotal to Units.",
      //   "¿Qué debe hacerse antes de Subtotal por categoría?",
      //   "Ordenar por esa categoría.",
      // ],
      [
        "Developer Tab",
        "Pestaña Developer",
        "File → Options → Customize Ribbon",
        "Developer contiene herramientas de macros, Visual Basic y controles; puede estar oculta.",
        "Activa Developer en la cinta de opciones de Excel.",
        "File → Options → Customize Ribbon; marca Developer; OK.",
        "¿Dónde se activa Developer?",
        "Customize Ribbon.",
      ],
      [
        "Record Macro",
        "Grabar macro",
        "Developer → Record Macro",
        "Una macro automatiza pasos repetidos; los archivos con macros se guardan como .xlsm.",
        "Graba una macro llamada FormatHeader que aplique los formatos siguientes.",
        "Developer → Record Macro; nombre FormatHeader; aplica formato; Stop Recording; guarda como .xlsm.",
        "¿Qué extensión admite macros VBA?",
        ".xlsm.",
      ],
      [
        "Edit and Copy Macros",
        "Editar y copiar macros",
        "Developer → Visual Basic",
        "Visual Basic Editor permite inspeccionar y modificar instrucciones VBA; las macros también pueden copiarse entre libros.",
        "En una macro de práctica, cambia el rango de formato de A1:D1 a A1:F1 y copia el módulo a otro libro de prueba.",
        "Abre Alt+F11; ubica el módulo; cambia la referencia; exporta/importa el módulo o cópialo al proyecto de destino; guarda .xlsm.",
        "¿Qué editor permite cambiar el código de una macro?",
        "Visual Basic Editor.",
      ],
    ],
  ],
];
const completed = new Set(
  JSON.parse(localStorage.getItem("mos-academy-learn-v1") || "[]"),
);
let currentModule = -1,
  currentTopic = -1,
  showAnswer = false,
  selectedWord = "";
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const key = (m, t) => `${m}-${t}`;
const total = modules.reduce((n, m) => n + m[3].length, 0);
function save() {
  localStorage.setItem("mos-academy-learn-v1", JSON.stringify([...completed]));
}
function count(m) {
  return modules[m][3].filter((_, i) => completed.has(key(m, i))).length;
}
function nav() {
  document.getElementById("sidebar").innerHTML =
    `<button class="nav ${currentModule < 0 ? "active" : ""}" onclick="home()"><span class="number">⌂</span><span><strong>Inicio</strong><small>Overview & progress</small></span></button>` +
    modules
      .map(
        (m, i) =>
          `<button class="nav ${currentModule === i ? "active" : ""}" onclick="lesson(${i})"><span class="number">${m[0]}</span><span><strong>${esc(m[1])}</strong><small>${count(i)} / ${m[3].length} temas</small></span></button>`,
      )
      .join("");
  document.getElementById("topProgress").textContent =
    `${completed.size} / ${total} temas completados`;
  document.getElementById("side").classList.remove("open");
}
function home() {
  currentModule = -1;
  currentTopic = -1;
  nav();
  document.getElementById("app").innerHTML =
    `<section class="hero"><div class="eyebrow">Excel Expert · Learning Experience</div><h1>Aprende las habilidades.<br>Domina las Tasks.</h1><p>Una ruta de estudio en español, con los comandos de Excel en inglés. Practica con ejercicios originales y avanza a tu propio ritmo.</p><div class="stats"><div class="stat"><strong>6</strong> Módulos</div><div class="stat"><strong>${total}</strong> Temas</div><div class="stat"><strong>${completed.size}</strong> Completados</div></div></section><div class="sectionhead"><div><h2>Tu ruta de aprendizaje</h2><p>Ordenada por dependencias: primero los fundamentos, luego las habilidades avanzadas.</p></div></div><div class="cards">${modules.map((m, i) => `<article class="card course" tabindex="0" role="button" onclick="lesson(${i})" onkeydown="if(event.key==='Enter')lesson(${i})"><div class="cardhead"><span class="tag">MÓDULO ${m[0]}</span><span style="font-size:12px;color:#718792">${m[3].length} temas</span></div><h3>${esc(m[1])}</h3><p>${esc(m[2])}</p><div class="progress"><div class="bar" style="width:${(count(i) / m[3].length) * 100}%"></div></div><div class="meta"><span>${count(i)} de ${m[3].length} completados</span><span>Explorar →</span></div></article>`).join("")}</div><div class="sectionhead"><div><h2>Cómo usar la plataforma</h2></div></div><div class="card"><p><strong>1.</strong> Abre Excel y selecciona un módulo. <strong>2.</strong> Lee el concepto y la ruta de comandos. <strong>3.</strong> Realiza la práctica original en un libro de prueba. <strong>4.</strong> Comprueba la respuesta y marca el tema como completado.</p><p class="footnote">Las prácticas son actividades didácticas nuevas, no reproducciones de los Sample Tests. Los rangos y nombres de hojas son sugeridos: crea esas hojas o adapta las referencias a tu propio libro. El progreso se guarda en este navegador.</p></div>`;
  window.scrollTo(0, 0);
}
function lesson(i) {
  currentModule = i;
  currentTopic = -1;
  nav();
  const m = modules[i];
  document.getElementById("app").innerHTML =
    `<button class="back" onclick="home()">← Todos los módulos</button><div class="lessonintro"><div><div class="eyebrow" style="color:#26796e">MÓDULO ${m[0]}</div><h1>${esc(m[1])}</h1><p>${esc(m[2])}</p></div><span class="tag">${count(i)} / ${m[3].length} completados</span></div><div class="topiclist">${m[3].map((t, j) => `<button class="topicrow" onclick="topic(${i},${j})"><span class="num">${String(j + 1).padStart(2, "0")}</span><span class="details"><strong>${esc(t[0])}</strong><small>${esc(t[1])}</small></span><span class="check">${completed.has(key(i, j)) ? "✓" : "→"}</span></button>`).join("")}</div>`;
  window.scrollTo(0, 0);
}
const dictionary = {
  Format: "Dar formato",
  Custom: "Personalizado",
  Conditional: "Condicional",
  Rule: "Regla",
  Formula: "Fórmula",
  Range: "Rango",
  Sheet: "Hoja",
  Workbook: "Libro",
  Protect: "Proteger",
  Lookup: "Búsqueda",
  Values: "Valores",
  Rows: "Filas",
  Columns: "Columnas",
  Field: "Campo",
  PivotTable: "Tabla dinámica",
  PivotChart: "Gráfico dinámico",
  Slicer: "Segmentador",
  Chart: "Gráfico",
  Axis: "Eje",
  "Goal Seek": "Buscar objetivo",
  Scenario: "Escenario",
  Macro: "Macro / automatización",
  Group: "Agrupar",
  Duplicate: "Duplicado",
  Series: "Serie",
  Fill: "Rellenar",
  Data: "Datos",
  Validation: "Validación",
  "Format Cells": "Formato de celdas",
  Average: "Promedio",
  Count: "Recuento",
  Sum: "Suma",
  Trace: "Rastrear",
  Error: "Error",
  Advanced: "Avanzado",
  Date: "Fecha",
  Time: "Hora",
  Font: "Fuente",
  Number: "Número",
  Cell: "Celda",
  Insert: "Insertar",
  Remove: "Quitar",
  Edit: "Editar",
  Save: "Guardar",
  Home: "Inicio",
  Review: "Revisar",
  Developer: "Programador",
  Subtotal: "Subtotal",
  Function: "Función",
  Table: "Tabla",
  Filter: "Filtro",
  Sort: "Ordenar",
  AutoRecover: "Autorrecuperación",
  Locked: "Bloqueado",
  "Watch Window": "Ventana de inspección",
  Print: "Imprimir",
};
function topic(i, j) {
  currentModule = i;
  currentTopic = j;
  showAnswer = false;
  selectedWord = "";
  nav();
  renderTopic();
  window.scrollTo(0, 0);
}
function renderTopic() {
  const m = modules[currentModule],
    t = m[3][currentTopic];
  const words = [
    ...new Set(
      (t[0] + " " + t[2]).split(/[^A-Za-z]+/).filter((w) => dictionary[w]),
    ),
  ].slice(0, 10);
  document.getElementById("app").innerHTML =
    `<div class="crumb"><button class="back" onclick="lesson(${currentModule})">← ${esc(m[1])}</button> / Tema ${currentTopic + 1} de ${m[3].length}</div><div class="lessonintro"><div><div class="eyebrow" style="color:#26796e">LEARN · MÓDULO ${m[0]}</div><h1>${esc(t[0])}</h1><p>${esc(t[1])}</p></div><span class="tag">${completed.has(key(currentModule, currentTopic)) ? "✓ Completado" : "En progreso"}</span></div><div class="lessonpanel"><section class="panel"><h2>🧠 Comprende el concepto</h2><p>${esc(t[3])}</p></section><section class="panel"><h2>🧭 Encuentra el comando en Excel</h2><div class="route">${esc(t[2])}</div><div class="vocab">${words.map((w) => `<button class="word" onclick="explain('${w}')">${esc(w)} ⓘ</button>`).join("")}</div><div id="worddetail"></div></section><section class="panel"><h2>✍️ Practica en Excel. Click <a style="font-weight: bold;" target="_blank" href="https://superate2014-my.sharepoint.com/:f:/g/personal/kevin_hernandez_adoc_superate_org/IgCaG7867bfrQYnGWqh_UUuKAW4rvkiPHfWS7_KSVUVjmic?e=rUuyay">Aquí </a></h2><div class="task"><small>ORIGINAL PRACTICE TASK · EJERCICIO NUEVO</small>${esc(t[4])}</div><p class="footnote" style="margin-top:12px">Trabaja en un libro de práctica propio. Si la hoja o el rango no existen, créalos con datos de ejemplo antes de resolver la Task.</p></section><section class="panel"><h2>🪜 Solución guiada</h2>${t[5]
      .split("; ")
      .map(
        (s, k) =>
          `<div class="step"><span class="stepnum">${k + 1}</span><span>${esc(s)}</span></div>`,
      )
      .join(
        "",
      )}</section><section class="panel"><h2>✅ Comprueba lo aprendido</h2><p class="question">${esc(t[6])}</p><button class="button outline" onclick="showAnswer=!showAnswer;renderTopic()">${showAnswer ? "Ocultar respuesta" : "Ver respuesta"}</button>${showAnswer ? `<div class="answer">${esc(t[7])}</div>` : ""}<div class="actions"><button class="button" onclick="toggleDone()">${completed.has(key(currentModule, currentTopic)) ? "✓ Marcar como pendiente" : "✓ Marcar como completado"}</button><button class="button secondary" onclick="nextTopic()">${currentTopic + 1 < m[3].length ? "Siguiente tema →" : "Volver al módulo →"}</button></div></section></div>`;
  if (selectedWord) explain(selectedWord);
}
function explain(w) {
  selectedWord = w;
  const el = document.getElementById("worddetail");
  if (el)
    el.innerHTML = `<div class="worddetail"><strong>${esc(w)}</strong> — ${esc(dictionary[w] || "Término técnico de Excel")}</div>`;
}
function toggleDone() {
  const k = key(currentModule, currentTopic);
  completed.has(k) ? completed.delete(k) : completed.add(k);
  save();
  nav();
  renderTopic();
}
function nextTopic() {
  if (currentTopic + 1 < modules[currentModule][3].length)
    topic(currentModule, currentTopic + 1);
  else lesson(currentModule);
}
home();
