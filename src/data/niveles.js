export const niveles = [
  {
    id: 1,
    mundo: 1,
    moduloCurso: 1,
    lenguaje: 'python',
    titulo: 'Mundo 1: Las Variables',
    escena: 'door',
    historia: 'Capitulo 1: Despertar en la cripta de datos',
    estadoInicial: 'Una puerta de piedra corta el paso. M.E.N.T.O.R detecta un nucleo de energia apagado.',
    estadoCompletado: 'La energia vuelve al circuito y la puerta se abre hacia el primer tunel.',
    instrucciones: 'Para abrir la puerta misteriosa, carga la variable "energia" con un valor exacto de 50.',
    leccion: {
      objetivo: 'Aprender que es una variable y como guardar un dato.',
      concepto: 'Una variable es un nombre que guarda un valor para usarlo despues. Sirve para que el programa recuerde informacion.',
      sintaxis: 'nombre = valor',
      ejemplo: 'energia = 50',
      pista: 'En Python no hace falta escribir const, let ni var. Solo pon el nombre, el signo igual y el valor.'
    },
    tutorial: [
      'Inicializando protocolo de ayuda... Antes de hackear, vamos a entender la herramienta.',
      'Una variable es como una caja con etiqueta. La etiqueta es el nombre; adentro guardas un valor.',
      'Si escribes energia = 50, estas creando una caja llamada energia y guardando el numero 50.',
      'El sistema lee esa variable. Si energia vale exactamente 50, la puerta recibe poder suficiente.',
      'Tu mision no es adivinar: es escribir una asignacion de variable en Python.'
    ],
    codigoInicial: '# Escribe tu codigo aqui\n',
    comandoGuiado: [
      { label: 'energia', insertar: 'energia' },
      { label: '=', insertar: ' = ' },
      { label: '50', insertar: '50' }
    ],
    tipo: 'variable',
    variable: 'energia',
    valorEsperado: 50,
    solucion: 'energia=50',
    exito: '>>> COMPILACION EXITOSA: Energia calibrada en 50 unidades. Acceso concedido.',
    errorValor: (valor) => `>>> Poder insuficiente: ${valor} unidades no rompen la puerta de piedra.`,
    errorGenerico: '>>> ERROR: Declara energia con el valor exacto de 50 para abrir la puerta.'
  },
  {
    id: 2,
    mundo: 1,
    moduloCurso: 2,
    lenguaje: 'python',
    titulo: 'Mundo 1: Bucles (Loops)',
    escena: 'bridge',
    historia: 'Capitulo 2: El corredor fragmentado',
    estadoInicial: 'El puente esta dividido en tres tramos. El robot explorador espera una orden repetible.',
    estadoCompletado: 'El robot cruza los tres tramos y marca una ruta segura para avanzar.',
    instrucciones: 'Usa un bucle "for" para hacer que el robot avance exactamente 3 veces usando range(3).',
    leccion: {
      objetivo: 'Aprender para que sirve un bucle for.',
      concepto: 'Un bucle repite instrucciones. Sirve cuando una accion debe ocurrir varias veces sin copiar el mismo codigo.',
      sintaxis: 'for i in range(cantidad):',
      ejemplo: 'for i in range(3):',
      pista: 'range(3) produce 3 repeticiones: 0, 1 y 2. Aunque empieza en cero, se ejecuta tres veces.'
    },
    tutorial: [
      'M.E.N.T.O.R > El robot necesita avanzar por tres tramos. Podrias ordenar avanzar, avanzar, avanzar... pero eso escala mal.',
      'Un bucle sirve para repetir una accion. En Python, for recorre una secuencia de valores.',
      'range(3) crea tres vueltas. La variable i toma valores internos, pero lo importante es que el bloque se repite tres veces.',
      'Los dos puntos : abren el bloque del bucle. Todo lo que iria debajo indentado se ejecutaria en cada vuelta.',
      'Para este sector, el sistema busca la estructura for i in range(3): como prueba de que entendiste la repeticion.'
    ],
    codigoInicial: '# Escribe un bucle for aqui...\n# ejemplo: for i in range(x):\n',
    comandoGuiado: [
      { label: 'for', insertar: 'for ' },
      { label: 'i', insertar: 'i ' },
      { label: 'in', insertar: 'in ' },
      { label: 'range', insertar: 'range' },
      { label: '(', insertar: '(' },
      { label: '3', insertar: '3' },
      { label: ')', insertar: ')' },
      { label: ':', insertar: ':' }
    ],
    tipo: 'python-for-range',
    repeticiones: 3,
    solucion: 'foriinrange(3):',
    exito: '>>> CODIGO ACEPTADO. El robot ha completado su ruta con exito. Nivel superado.',
    errorGenerico: '>>> ERROR: El bucle debe usar for y range(3) para llegar al final.'
  },
  {
    id: 3,
    mundo: 2,
    moduloCurso: 1,
    lenguaje: 'javascript',
    titulo: 'Mundo 2: Variables JavaScript',
    escena: 'key-console',
    historia: 'Capitulo 3: Cambio de frecuencia',
    estadoInicial: 'La red cambia a JavaScript. Una consola negra exige una llave dorada para sincronizarse.',
    estadoCompletado: 'La llave dorada queda registrada y la terminal JS acepta la conexion.',
    instrucciones: 'Inicializa una constante llamada "llave" con el texto "dorada" para activar la terminal JS.',
    leccion: {
      objetivo: 'Aprender como declarar variables en JavaScript.',
      concepto: 'JavaScript usa palabras clave para declarar variables. const guarda un valor que no deberia cambiar.',
      sintaxis: 'const nombre = "texto";',
      ejemplo: 'const llave = "dorada";',
      pista: 'Los textos en JavaScript van entre comillas y normalmente la linea termina con punto y coma.'
    },
    tutorial: [
      'M.E.N.T.O.R > Cambio de frecuencia detectado. Ahora estamos en JavaScript, otro lenguaje con reglas propias.',
      'En JavaScript las variables se declaran con const, let o var. Usamos const cuando el valor no deberia cambiar.',
      'Un texto se llama string y se escribe entre comillas, por ejemplo "dorada".',
      'La estructura completa es const llave = "dorada";. const declara, llave nombra, = asigna y "dorada" es el valor.',
      'Si la llave coincide, la terminal entiende que tienes permiso para entrar al siguiente nodo.'
    ],
    codigoInicial: '// Escribe tu codigo JavaScript aqui\n',
    comandoGuiado: [
      { label: 'const', insertar: 'const ' },
      { label: 'llave', insertar: 'llave' },
      { label: '=', insertar: ' = ' },
      { label: '"dorada"', insertar: '"dorada"' },
      { label: ';', insertar: ';' }
    ],
    tipo: 'js-variable-string',
    variable: 'llave',
    valorEsperado: 'dorada',
    solucion: 'constllave="dorada";',
    exito: '>>> JS CORE ACTIVO: Llave dorada detectada. Cerradura logica desbloqueada.',
    errorGenerico: '>>> ERROR JS: Crea const llave = "dorada" para desbloquear el sector.'
  },
  {
    id: 4,
    mundo: 2,
    moduloCurso: 2,
    lenguaje: 'javascript',
    titulo: 'Mundo 2: Control de Flujo',
    escena: 'core',
    historia: 'Capitulo 4: Decision en el nucleo',
    estadoInicial: 'El nucleo central esta protegido por una compuerta logica. Solo se abre si la energia alcanza el umbral.',
    estadoCompletado: 'La condicion se cumple, abrirPuerta() se ejecuta y el nucleo queda expuesto.',
    instrucciones: 'Usa un if para comprobar si "energia >= 80". Si se cumple, llama a abrirPuerta().',
    leccion: {
      objetivo: 'Aprender una estructura condicional if.',
      concepto: 'Un if permite que el programa tome decisiones. Ejecuta codigo solo cuando una condicion es verdadera.',
      sintaxis: 'if (condicion) { accion(); }',
      ejemplo: 'if (energia >= 80) { abrirPuerta(); }',
      pista: '>= significa mayor o igual. Las llaves { } encierran lo que pasa si la condicion se cumple.'
    },
    tutorial: [
      'M.E.N.T.O.R > Este bloqueo no solo necesita datos. Necesita una decision.',
      'Un if pregunta si algo es verdadero. Si lo es, ejecuta el codigo dentro de las llaves.',
      'energia >= 80 significa: la energia es mayor o igual a 80.',
      'abrirPuerta() es una llamada a funcion: una orden ya preparada por el sistema.',
      'La idea completa es: si hay energia suficiente, entonces ejecutamos abrirPuerta().'
    ],
    codigoInicial: '// Usa una estructura if\n// if (condicion) { accion(); }\n',
    comandoGuiado: [
      { label: 'if', insertar: 'if ' },
      { label: '(', insertar: '(' },
      { label: 'energia', insertar: 'energia' },
      { label: '>=', insertar: ' >= ' },
      { label: '80', insertar: '80' },
      { label: ')', insertar: ') ' },
      { label: '{', insertar: '{\n  ' },
      { label: 'abrirPuerta()', insertar: 'abrirPuerta();' },
      { label: '}', insertar: '\n}' }
    ],
    tipo: 'js-if-call',
    variable: 'energia',
    comparador: '>=',
    valorEsperado: 80,
    llamada: 'abrirPuerta',
    solucion: 'if(energia>=80){abrirPuerta();}',
    exito: '>>> CONTROL DE FLUJO VALIDADO: La puerta JS se abre con energia suficiente.',
    errorGenerico: '>>> ERROR JS: Necesitas if (energia >= 80) y ejecutar abrirPuerta() dentro del bloque.'
  }
];
