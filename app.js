const STORAGE_KEY = "nexamate-study-reviewed-topics";
const THEME_KEY = "nexamate-study-theme";
const ACTIVE_VIEW_KEY = "nexamate-study-active-view-v1";

const modules = [
  {
    id: "modulo-algebra",
    title: "Algebra y ecuaciones",
    summary: "Ecuaciones cuadraticas, logaritmos, ecuaciones exponenciales/logaritmicas y sistemas lineales.",
    topics: [
      {
        id: "cuadraticas",
        title: "Ecuaciones cuadraticas",
        keywords: "cuadratica formula general discriminante raices parabola",
        explanation:
          "Una ecuacion cuadratica tiene la forma \\(ax^2+bx+c=0\\), con \\(a\\ne0\\). Puede tener dos, una o ninguna solucion real segun el discriminante.",
        formulas: [
          "\\[x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\]",
          "\\[\\Delta=b^2-4ac\\]",
          "\\[\\Delta>0: 2\\text{ raices reales}\\]",
          "\\[\\Delta=0: 1\\text{ raiz doble}\\]",
          "\\[\\Delta<0: \\text{sin raices reales}\\]"
        ],
        example: {
          prompt: "Resolver \\(2x^2-5x-3=0\\) usando formula general.",
          steps: [
            "Identifica \\(a=2\\), \\(b=-5\\), \\(c=-3\\).",
            "Calcula \\(\\Delta=(-5)^2-4(2)(-3)=25+24=49\\).",
            "Sustituye: \\(x=\\frac{5\\pm\\sqrt{49}}{4}=\\frac{5\\pm7}{4}\\).",
            "Obtienes \\(x=3\\) y \\(x=-\\frac12\\)."
          ]
        },
        mistakes: [
          "Olvidar que si \\(b\\) es negativo, entonces \\(-b\\) cambia de signo.",
          "Calcular mal el discriminante cuando \\(c<0\\).",
          "Dividir solo una parte del numerador por \\(2a\\)."
        ],
        exercise: "Resuelve \\(x^2-6x+8=0\\) e indica el valor de \\(\\Delta\\).",
        solution: "\\(\\Delta=36-32=4\\). Entonces \\(x=\\frac{6\\pm2}{2}\\), por lo tanto \\(x=4\\) y \\(x=2\\).",
        flashcard: {
          question: "¿Qué indica el discriminante en una ecuación cuadrática?",
          answer: "Indica cuántas soluciones reales hay: \\(\\Delta>0\\) dos, \\(\\Delta=0\\) una doble y \\(\\Delta<0\\) ninguna real."
        }
      },
      {
        id: "logaritmos",
        title: "Definicion de logaritmo y propiedades",
        keywords: "logaritmo base propiedades producto cociente potencia cambio de base",
        explanation:
          "El logaritmo responde a la pregunta: a que exponente debo elevar la base para obtener un numero. La base debe ser positiva y distinta de 1.",
        formulas: [
          "\\[\\log_b(a)=c \\Longleftrightarrow b^c=a\\]",
          "\\[\\log_b(MN)=\\log_b M+\\log_b N\\]",
          "\\[\\log_b\\left(\\frac{M}{N}\\right)=\\log_b M-\\log_b N\\]",
          "\\[\\log_b(M^k)=k\\log_b M\\]"
        ],
        example: {
          prompt: "Simplificar \\(\\log_2(8)+\\log_2(4)\\).",
          steps: [
            "Usa definicion: \\(\\log_2(8)=3\\) porque \\(2^3=8\\).",
            "Tambien \\(\\log_2(4)=2\\) porque \\(2^2=4\\).",
            "Suma: \\(3+2=5\\).",
            "Equivale a \\(\\log_2(32)=5\\), usando propiedad del producto."
          ]
        },
        mistakes: [
          "Pensar que \\(\\log_b(M+N)=\\log_b M+\\log_b N\\), lo cual es falso.",
          "Usar bases negativas o iguales a 1.",
          "Olvidar que el argumento del logaritmo debe ser positivo."
        ],
        exercise: "Calcula \\(\\log_3(81)-\\log_3(9)\\).",
        solution: "\\(\\log_3(81)=4\\) y \\(\\log_3(9)=2\\). Resultado: \\(2\\).",
        flashcard: {
          question: "¿Qué significa \\(\\log_b(a)=c\\)?",
          answer: "Significa que \\(b^c=a\\). Es una forma equivalente de escribir una potencia."
        }
      },
      {
        id: "ecuaciones-exp-log",
        title: "Ecuaciones exponenciales y logaritmicas",
        keywords: "exponenciales logaritmicas resolver igualdad bases dominio",
        explanation:
          "En ecuaciones exponenciales se busca igualar bases o aplicar logaritmos. En ecuaciones logaritmicas, primero se cuida el dominio y luego se usa la definicion o propiedades.",
        formulas: [
          "\\[a^{f(x)}=a^{g(x)} \\Rightarrow f(x)=g(x),\\quad a>0,\\ a\\ne1\\]",
          "\\[\\log_b(f(x))=k \\Longleftrightarrow f(x)=b^k\\]",
          "\\[\\log_b(f(x))=\\log_b(g(x)) \\Rightarrow f(x)=g(x)\\]"
        ],
        example: {
          prompt: "Resolver \\(\\log_2(x-1)=3\\).",
          steps: [
            "Dominio: \\(x-1>0\\), entonces \\(x>1\\).",
            "Pasa a forma exponencial: \\(x-1=2^3\\).",
            "Resuelve: \\(x-1=8\\), luego \\(x=9\\).",
            "Verifica dominio: \\(9>1\\), sirve."
          ]
        },
        mistakes: [
          "Resolver sin revisar restricciones de dominio.",
          "Cancelar logaritmos con argumentos no positivos.",
          "Aplicar logaritmo a un solo lado de una igualdad exponencial."
        ],
        exercise: "Resuelve \\(3^{x+1}=27\\).",
        solution: "Como \\(27=3^3\\), se tiene \\(x+1=3\\). Por lo tanto, \\(x=2\\).",
        flashcard: {
          question: "¿Cuál es el primer paso al resolver una ecuación logarítmica?",
          answer: "Revisar el dominio: todos los argumentos de logaritmos deben ser positivos."
        }
      },
      {
        id: "sistemas-2x2-3x3",
        title: "Sistemas lineales 2x2 y 3x3",
        keywords: "sistemas ecuaciones lineales 2x2 3x3 sustitucion eliminacion",
        explanation:
          "Un sistema lineal busca valores que satisfagan varias ecuaciones a la vez. En 2x2 suele convenir sustitucion o eliminacion; en 3x3 se elimina una variable para reducir a 2x2.",
        formulas: [
          "\\[\\begin{cases} ax+by=e \\\\ cx+dy=f \\end{cases}\\]",
          "\\[\\text{Eliminacion: anular una variable}\\]",
          "\\[\\text{Luego sustituir en una ecuacion original}\\]"
        ],
        example: {
          prompt: "Resolver \\(\\begin{cases}2x+y=7\\\\x-y=2\\end{cases}\\).",
          steps: [
            "Suma ambas ecuaciones: \\((2x+y)+(x-y)=7+2\\).",
            "Obtienes \\(3x=9\\), entonces \\(x=3\\).",
            "Sustituye en \\(x-y=2\\): \\(3-y=2\\).",
            "Resulta \\(y=1\\). Solucion: \\((3,1)\\)."
          ]
        },
        mistakes: [
          "Cambiar el signo de toda una ecuacion solo en algunos terminos.",
          "No sustituir el valor encontrado en una ecuacion original.",
          "En 3x3, mezclar ecuaciones reducidas que no eliminaron la misma variable."
        ],
        exercise: "Resuelve \\(\\begin{cases}x+2y=8\\\\3x-2y=4\\end{cases}\\).",
        solution: "Al sumar: \\(4x=12\\), luego \\(x=3\\). Sustituyendo: \\(3+2y=8\\), \\(y=\\frac52\\).",
        flashcard: {
          question: "¿Cómo se reduce un sistema 3x3 a uno 2x2?",
          answer: "Se elimina la misma variable en dos pares de ecuaciones; las dos nuevas ecuaciones forman un sistema 2x2."
        }
      },
      {
        id: "problemas-sistemas",
        title: "Problemas de planteo y sistemas",
        keywords: "planteo modelacion problemas sistemas variables texto",
        explanation:
          "En problemas de planteo, lo mas importante es definir variables claras y traducir frases a ecuaciones. Luego se resuelve el sistema y se interpreta la respuesta.",
        formulas: [
          "\\[\\text{Definir variables} \\rightarrow \\text{traducir condiciones} \\rightarrow \\text{resolver} \\rightarrow \\text{verificar}\\]",
          "\\[\\text{total}=\\text{parte 1}+\\text{parte 2}\\]"
        ],
        example: {
          prompt:
            "Dos numeros suman 25 y el doble del primero mas el segundo es 40. Encontrar los numeros.",
          steps: [
            "Sea \\(x\\) el primer numero e \\(y\\) el segundo.",
            "Traduce: \\(x+y=25\\) y \\(2x+y=40\\).",
            "Resta la primera ecuacion a la segunda: \\(x=15\\).",
            "Sustituye: \\(15+y=25\\), entonces \\(y=10\\)."
          ]
        },
        mistakes: [
          "No declarar que representa cada variable.",
          "Responder solo con \\(x\\) e \\(y\\) sin interpretar el contexto.",
          "Confundir frases como 'el doble de la suma' con 'la suma del doble'."
        ],
        exercise: "La entrada de adulto cuesta 5000 y la de estudiante 3000. Se vendieron 20 entradas y se recaudo 76000. Cuantas de cada tipo fueron?",
        solution:
          "Sea \\(a\\) adulto y \\(e\\) estudiante. \\(a+e=20\\), \\(5000a+3000e=76000\\). Dividiendo por 1000: \\(5a+3e=76\\). Sustituyendo \\(e=20-a\\): \\(5a+60-3a=76\\), \\(2a=16\\), \\(a=8\\), \\(e=12\\).",
        flashcard: {
          question: "¿Qué debe hacerse antes de escribir ecuaciones en un problema de planteo?",
          answer: "Definir variables con unidades o significado claro, por ejemplo \\(a\\): entradas de adulto."
        }
      }
    ]
  },
  {
    id: "modulo-inecuaciones",
    title: "Inecuaciones y signos",
    summary: "Conjuntos, intervalos, inecuaciones lineales, valor absoluto, racionales y tablas de signos.",
    topics: [
      {
        id: "conjuntos-intervalos",
        title: "Conjuntos e intervalos",
        keywords: "conjuntos intervalos union interseccion abierto cerrado reales",
        explanation:
          "Los intervalos describen subconjuntos de numeros reales. Los extremos cerrados se incluyen y los abiertos no se incluyen.",
        formulas: [
          "\\[(a,b)=\\{x\\in\\mathbb R: a<x<b\\}\\]",
          "\\[[a,b]=\\{x\\in\\mathbb R: a\\le x\\le b\\}\\]",
          "\\[A\\cup B: \\text{elementos en A o B},\\quad A\\cap B: \\text{elementos comunes}\\]"
        ],
        example: {
          prompt: "Escribir \\(x\\ge -2\\) y \\(x<5\\) como intervalo.",
          steps: [
            "La condicion combina dos desigualdades: \\(-2\\le x<5\\).",
            "El \\(-2\\) se incluye porque aparece \\(\\ge\\).",
            "El \\(5\\) no se incluye porque aparece \\(<\\).",
            "Intervalo: \\([-2,5)\\)."
          ]
        },
        mistakes: [
          "Usar corchete con \\(\\infty\\), aunque el infinito nunca se incluye.",
          "Confundir union con interseccion.",
          "Olvidar cambiar el tipo de extremo al pasar de desigualdad a intervalo."
        ],
        exercise: "Representa \\(x<1\\) o \\(x\\ge4\\) en notacion de intervalos.",
        solution: "\\(( -\\infty,1)\\cup[4,\\infty)\\).",
        flashcard: {
          question: "¿Cuándo se usa paréntesis en un intervalo?",
          answer: "Cuando el extremo no se incluye, como en \\(x<a\\) o \\(x>a\\), y siempre con \\(\\pm\\infty\\)."
        }
      },
      {
        id: "inecuaciones-lineales",
        title: "Inecuaciones lineales",
        keywords: "inecuaciones lineales desigualdad intervalo multiplicar negativo",
        explanation:
          "Una inecuacion lineal se resuelve casi como una ecuacion, pero si multiplicas o divides por un numero negativo debes invertir el signo de desigualdad.",
        formulas: [
          "\\[ax+b<c\\]",
          "\\[\\text{Si } a<0,\\quad ax<c \\Rightarrow x>\\frac{c}{a}\\]",
          "\\[\\text{Multiplicar por } -1 \\text{ invierte } <,>,\\le,\\ge\\]"
        ],
        example: {
          prompt: "Resolver \\(-2x+5<11\\).",
          steps: [
            "Resta 5: \\(-2x<6\\).",
            "Divide por \\(-2\\), invirtiendo el signo.",
            "Queda \\(x>-3\\).",
            "Intervalo: \\((-3,\\infty)\\)."
          ]
        },
        mistakes: [
          "No invertir la desigualdad al dividir por negativo.",
          "Presentar la solucion como igualdad.",
          "Olvidar expresar el resultado en intervalo cuando se pide."
        ],
        exercise: "Resuelve \\(3x-4\\ge 8\\).",
        solution: "\\(3x\\ge12\\), entonces \\(x\\ge4\\). Intervalo: \\([4,\\infty)\\).",
        flashcard: {
          question: "¿Qué pasa con el signo de desigualdad al dividir por un número negativo?",
          answer: "Se invierte: \\(<\\) pasa a \\(>\\), y \\(\\le\\) pasa a \\(\\ge\\), por ejemplo."
        }
      },
      {
        id: "valor-absoluto",
        title: "Inecuaciones lineales con valor absoluto",
        keywords: "valor absoluto inecuacion distancia menor mayor casos",
        explanation:
          "El valor absoluto mide distancia a cero. Las desigualdades con \\(|A|\\) se resuelven separando casos segun si se pide estar dentro o fuera de una distancia.",
        formulas: [
          "\\[|A|<k \\Longleftrightarrow -k<A<k,\\quad k>0\\]",
          "\\[|A|>k \\Longleftrightarrow A<-k\\ \\text{ o }\\ A>k,\\quad k>0\\]",
          "\\[|A|\\le k \\Longleftrightarrow -k\\le A\\le k\\]",
          "\\[|A|\\ge k \\Longleftrightarrow A\\le-k\\ \\text{ o }\\ A\\ge k\\]"
        ],
        example: {
          prompt: "Resolver \\(|2x-1|\\le5\\).",
          steps: [
            "Como es \\(\\le\\), usa doble desigualdad: \\(-5\\le2x-1\\le5\\).",
            "Suma 1: \\(-4\\le2x\\le6\\).",
            "Divide por 2: \\(-2\\le x\\le3\\).",
            "Solucion: \\([-2,3]\\)."
          ]
        },
        mistakes: [
          "Resolver \\(|A|<k\\) como dos intervalos separados hacia afuera.",
          "Olvidar que si \\(k<0\\), \\(|A|<k\\) no tiene solucion.",
          "No incluir extremos cuando la desigualdad es \\(\\le\\) o \\(\\ge\\)."
        ],
        exercise: "Resuelve \\(|x+4|>2\\).",
        solution: "\\(x+4<-2\\) o \\(x+4>2\\). Entonces \\(x<-6\\) o \\(x>-2\\).",
        flashcard: {
          question: "¿Cómo se resuelve \\(|A|<k\\) con \\(k>0\\)?",
          answer: "Como una doble desigualdad: \\(-k<A<k\\)."
        }
      },
      {
        id: "inecuaciones-no-lineales",
        title: "Inecuaciones no lineales, cuadraticas y racionales",
        keywords: "cuadraticas racionales signos puntos criticos tabla intervalos",
        explanation:
          "Para inecuaciones no lineales, se factoriza y se analizan signos por intervalos. En racionales, los ceros del denominador son puntos criticos pero nunca pertenecen a la solucion.",
        formulas: [
          "\\[f(x)g(x)>0 \\Rightarrow \\text{mismo signo}\\]",
          "\\[\\frac{f(x)}{g(x)}\\ge0,\\quad g(x)\\ne0\\]",
          "\\[\\text{Puntos criticos: ceros del numerador y del denominador}\\]"
        ],
        example: {
          prompt: "Resolver \\(\\frac{x-2}{x+1}\\ge0\\).",
          steps: [
            "Puntos criticos: \\(x=2\\) anula numerador y \\(x=-1\\) anula denominador.",
            "Intervalos: \\(( -\\infty,-1)\\), \\((-1,2)\\), \\((2,\\infty)\\).",
            "Tabla de signos: en \\((-\\infty,-1)\\) da \\(+\\), en \\((-1,2)\\) da \\(-\\), en \\((2,\\infty)\\) da \\(+\\).",
            "Incluye \\(x=2\\) porque hace cero al numerador; excluye \\(x=-1\\). Solucion: \\(( -\\infty,-1)\\cup[2,\\infty)\\)."
          ]
        },
        mistakes: [
          "Multiplicar por una expresion con variable sin saber su signo.",
          "Incluir valores que anulan el denominador.",
          "Olvidar revisar todos los intervalos creados por los puntos criticos."
        ],
        exercise: "Resuelve \\((x-1)(x+3)<0\\).",
        solution: "Puntos criticos \\(-3\\) y \\(1\\). El producto es negativo entre las raices, por lo tanto \\((-3,1)\\).",
        flashcard: {
          question: "En una inecuacion racional, se incluye un valor que anula el denominador?",
          answer: "Nunca. Ese valor deja la expresion indefinida, aunque el signo de la desigualdad sea \\(\\le\\) o \\(\\ge\\)."
        }
      },
      {
        id: "tablas-signos",
        title: "Tablas resumen de signos",
        keywords: "tabla signos puntos criticos factores intervalos positivo negativo",
        explanation:
          "Una tabla de signos organiza los factores, los puntos criticos y el signo final por intervalo. Es una herramienta rapida para productos y cocientes.",
        formulas: [
          "\\[\\text{Signo final}=\\text{producto de signos}\\]",
          "\\[(-)(-)=+,\quad (+)(-)=-,\quad \\frac{-}{+}=-\\]",
          "\\[\\text{Cero del numerador: puede incluirse}\\]",
          "\\[\\text{Cero del denominador: se excluye}\\]"
        ],
        example: {
          prompt: "Analizar signos de \\(\\frac{(x-1)(x+2)}{x-3}\\).",
          steps: [
            "Puntos criticos: \\(-2\\), \\(1\\), \\(3\\).",
            "Intervalos: \\(( -\\infty,-2)\\), \\((-2,1)\\), \\((1,3)\\), \\((3,\\infty)\\).",
            "Signos finales: \\(-\\), \\(+\\), \\(-\\), \\(+\\).",
            "Si se pidiera \\(\\ge0\\), la solucion seria \\([-2,1]\\cup(3,\\infty)\\), excluyendo \\(3\\)."
          ]
        },
        mistakes: [
          "Ordenar mal los puntos criticos en la recta real.",
          "No separar entre cero permitido y valor prohibido.",
          "Cambiar signo en un factor de multiplicidad par cuando no corresponde."
        ],
        exercise: "Haz la tabla de signos de \\(\\frac{x+4}{x-2}\\) y resuelve \\(\\frac{x+4}{x-2}<0\\).",
        solution:
          "Puntos criticos: \\(-4\\) y \\(2\\). Signos: positivo en \\(( -\\infty,-4)\\), negativo en \\((-4,2)\\), positivo en \\((2,\\infty)\\). Solucion: \\((-4,2)\\).",
        flashcard: {
          question: "¿Qué diferencia hay entre un cero del numerador y uno del denominador?",
          answer: "El cero del numerador puede ser solucion si la desigualdad permite igualdad; el del denominador siempre se excluye."
        }
      }
    ]
  },
  {
    id: "modulo-trig-basica",
    title: "Trigonometria basica",
    summary: "Angulos, radianes, razones trigonometricas, triangulo rectangulo, signos y reduccion al primer cuadrante.",
    topics: [
      {
        id: "angulos-radianes",
        title: "Angulos, grados y radianes",
        keywords: "angulos grados radianes conversion pi circunferencia",
        explanation:
          "Los grados dividen una vuelta en 360 partes y los radianes relacionan arco con radio. Una vuelta completa mide \\(2\\pi\\) radianes.",
        formulas: [
          "\\[180^\\circ=\\pi\\text{ rad}\\]",
          "\\[\\text{grados a radianes}:\\quad \\theta^\\circ\\cdot\\frac{\\pi}{180}\\]",
          "\\[\\text{radianes a grados}:\\quad \\theta\\cdot\\frac{180}{\\pi}\\]"
        ],
        example: {
          prompt: "Convertir \\(60^\\circ\\) a radianes.",
          steps: [
            "Multiplica por \\(\\frac{\\pi}{180}\\).",
            "\\(60^\\circ\\cdot\\frac{\\pi}{180}=\\frac{60\\pi}{180}\\).",
            "Simplifica: \\(\\frac{\\pi}{3}\\).",
            "Por tanto, \\(60^\\circ=\\frac{\\pi}{3}\\)."
          ]
        },
        mistakes: [
          "Usar \\(360^\\circ=\\pi\\) en vez de \\(360^\\circ=2\\pi\\).",
          "Olvidar simplificar fracciones con \\(\\pi\\).",
          "Mezclar modo grados y radianes en calculadora."
        ],
        exercise: "Convierte \\(150^\\circ\\) a radianes.",
        solution: "\\(150\\cdot\\frac{\\pi}{180}=\\frac{5\\pi}{6}\\).",
        flashcard: {
          question: "¿Cuántos radianes equivalen a \\(180^\\circ\\)?",
          answer: "\\(\\pi\\) radianes."
        }
      },
      {
        id: "trig-rectangulo",
        title: "Trigonometria en triangulo rectangulo",
        keywords: "seno coseno tangente angulos notables 30 45 60 triangulo rectangulo",
        explanation:
          "En un triangulo rectangulo, seno, coseno y tangente relacionan lados respecto de un angulo agudo. Los angulos notables permiten resolver rapido sin calculadora.",
        formulas: [
          "\\[\\sin\\theta=\\frac{\\text{cateto opuesto}}{\\text{hipotenusa}}\\]",
          "\\[\\cos\\theta=\\frac{\\text{cateto adyacente}}{\\text{hipotenusa}}\\]",
          "\\[\\tan\\theta=\\frac{\\text{opuesto}}{\\text{adyacente}}\\]",
          "\\[\\begin{array}{c|ccc} \\theta & 30^\\circ & 45^\\circ & 60^\\circ \\\\ \\hline \\sin\\theta & \\frac12 & \\frac{\\sqrt2}{2} & \\frac{\\sqrt3}{2} \\\\ \\cos\\theta & \\frac{\\sqrt3}{2} & \\frac{\\sqrt2}{2} & \\frac12 \\\\ \\tan\\theta & \\frac{\\sqrt3}{3} & 1 & \\sqrt3 \\end{array}\\]"
        ],
        example: {
          prompt: "En un triangulo rectangulo, \\(\\theta=30^\\circ\\) y la hipotenusa mide 10. Hallar el cateto opuesto.",
          steps: [
            "Usa \\(\\sin30^\\circ=\\frac{\\text{opuesto}}{10}\\).",
            "Como \\(\\sin30^\\circ=\\frac12\\), queda \\(\\frac12=\\frac{\\text{opuesto}}{10}\\).",
            "Multiplica por 10: \\(\\text{opuesto}=5\\).",
            "El cateto opuesto mide 5."
          ]
        },
        mistakes: [
          "Confundir cateto opuesto con adyacente.",
          "Usar tangente cuando se tiene hipotenusa.",
          "Memorizar la tabla sin reconocer que seno y coseno de 30 y 60 se intercambian."
        ],
        exercise: "Si \\(\\theta=45^\\circ\\) y el cateto adyacente mide 7, encuentra el cateto opuesto.",
        solution: "\\(\\tan45^\\circ=\\frac{opuesto}{adyacente}=1\\). Entonces \\(opuesto=7\\).",
        flashcard: {
          question: "¿Cuánto vale \\(\\tan60^\\circ\\)?",
          answer: "\\(\\sqrt3\\)."
        }
      },
      {
        id: "elevacion-depresion",
        title: "Angulos de elevacion y depresion",
        keywords: "elevacion depresion triangulo rectangulo aplicaciones altura distancia",
        explanation:
          "El angulo de elevacion se mide hacia arriba desde la horizontal; el de depresion, hacia abajo. Ambos forman triangulos rectangulos en problemas de altura y distancia.",
        formulas: [
          "\\[\\tan\\theta=\\frac{\\text{altura}}{\\text{distancia horizontal}}\\]",
          "\\[\\text{altura}=\\text{distancia}\\cdot\\tan\\theta\\]",
          "\\[\\text{distancia}=\\frac{\\text{altura}}{\\tan\\theta}\\]"
        ],
        example: {
          prompt:
            "Desde un punto a 20 m de un edificio se observa la cima con angulo de elevacion de \\(30^\\circ\\). Calcular la altura aproximada.",
          steps: [
            "La distancia horizontal es 20 m y la altura es el cateto opuesto.",
            "\\(\\tan30^\\circ=\\frac{h}{20}\\).",
            "Como \\(\\tan30^\\circ=\\frac{\\sqrt3}{3}\\), entonces \\(h=20\\cdot\\frac{\\sqrt3}{3}\\).",
            "\\(h\\approx11.55\\) m."
          ]
        },
        mistakes: [
          "Usar seno sin hipotenusa.",
          "Confundir angulo de depresion con un angulo interno distinto; suele ser igual al de elevacion por paralelas.",
          "Olvidar sumar la altura del observador si el ojo no esta al nivel del suelo."
        ],
        exercise: "Una persona ve la cima de un poste con \\(45^\\circ\\) de elevacion desde 12 m. Que altura tiene el poste si sus ojos estan al suelo?",
        solution: "\\(\\tan45^\\circ=\\frac{h}{12}=1\\), por lo tanto \\(h=12\\) m.",
        flashcard: {
          question: "¿Qué razón trigonométrica se usa normalmente para relacionar altura y distancia horizontal?",
          answer: "La tangente: \\(\\tan\\theta=\\frac{altura}{distancia}\\)."
        }
      },
      {
        id: "signos-trig",
        title: "Signos de razones trigonometricas",
        keywords: "signos seno coseno tangente cuadrantes",
        explanation:
          "El signo de seno, coseno y tangente depende del cuadrante del angulo en el plano cartesiano.",
        formulas: [
          "\\[\\text{QI: } \\sin+,\ \\cos+,\ \\tan+\\]",
          "\\[\\text{QII: } \\sin+,\ \\cos-,\ \\tan-\\]",
          "\\[\\text{QIII: } \\sin-,\ \\cos-,\ \\tan+\\]",
          "\\[\\text{QIV: } \\sin-,\ \\cos+,\ \\tan-\\]"
        ],
        example: {
          prompt: "Determinar el signo de \\(\\sin120^\\circ\\), \\(\\cos120^\\circ\\) y \\(\\tan120^\\circ\\).",
          steps: [
            "\\(120^\\circ\\) esta en el segundo cuadrante.",
            "En QII, seno es positivo.",
            "Coseno es negativo.",
            "Tangente es negativa."
          ]
        },
        mistakes: [
          "Creer que todas las razones son positivas si el angulo es positivo.",
          "Ubicar mal los cuadrantes: QII va de \\(90^\\circ\\) a \\(180^\\circ\\).",
          "Olvidar que tangente tiene el signo de \\(\\frac{\\sin}{\\cos}\\)."
        ],
        exercise: "Indica los signos de \\(\\sin240^\\circ\\), \\(\\cos240^\\circ\\), \\(\\tan240^\\circ\\).",
        solution: "\\(240^\\circ\\) esta en QIII: seno negativo, coseno negativo y tangente positiva.",
        flashcard: {
          question: "¿En qué cuadrantes la tangente es positiva?",
          answer: "En QI y QIII, porque seno y coseno tienen el mismo signo."
        }
      },
      {
        id: "reduccion-primer-cuadrante",
        title: "Reduccion al primer cuadrante",
        keywords: "reduccion primer cuadrante angulo referencia seno coseno tangente",
        explanation:
          "Reducir al primer cuadrante consiste en usar el angulo de referencia y luego asignar el signo correcto segun el cuadrante original.",
        formulas: [
          "\\[\\sin(180^\\circ-\\alpha)=\\sin\\alpha\\]",
          "\\[\\cos(180^\\circ-\\alpha)=-\\cos\\alpha\\]",
          "\\[\\tan(180^\\circ-\\alpha)=-\\tan\\alpha\\]"
        ],
        example: {
          prompt: "Calcular \\(\\cos150^\\circ\\).",
          steps: [
            "\\(150^\\circ=180^\\circ-30^\\circ\\), esta en QII.",
            "El angulo de referencia es \\(30^\\circ\\).",
            "Coseno en QII es negativo.",
            "\\(\\cos150^\\circ=-\\cos30^\\circ=-\\frac{\\sqrt3}{2}\\)."
          ]
        },
        mistakes: [
          "Usar el valor notable correcto pero olvidar el signo.",
          "Confundir angulo de referencia con angulo original.",
          "Aplicar formulas de QII a angulos de QIII o QIV."
        ],
        exercise: "Calcula \\(\\sin210^\\circ\\).",
        solution: "\\(210^\\circ=180^\\circ+30^\\circ\\), esta en QIII. Seno es negativo: \\(-\\frac12\\).",
        flashcard: {
          question: "¿Cuál es el ángulo de referencia de \\(300^\\circ\\)?",
          answer: "\\(60^\\circ\\), porque \\(300^\\circ=360^\\circ-60^\\circ\\)."
        }
      },
      {
        id: "paridad-trig",
        title: "Paridad trigonometrica",
        keywords: "paridad seno coseno tangente funcion par impar",
        explanation:
          "La paridad indica como cambia una razon trigonometrica al usar un angulo negativo. Coseno es par; seno y tangente son impares.",
        formulas: [
          "\\[\\sin(-x)=-\\sin x\\]",
          "\\[\\cos(-x)=\\cos x\\]",
          "\\[\\tan(-x)=-\\tan x\\]"
        ],
        example: {
          prompt: "Simplificar \\(\\sin(-30^\\circ)+\\cos(-60^\\circ)\\).",
          steps: [
            "\\(\\sin(-30^\\circ)=-\\sin30^\\circ=-\\frac12\\).",
            "\\(\\cos(-60^\\circ)=\\cos60^\\circ=\\frac12\\).",
            "Suma: \\(-\\frac12+\\frac12=0\\).",
            "Resultado: 0."
          ]
        },
        mistakes: [
          "Tratar coseno como funcion impar.",
          "Cambiar el signo de todo aunque solo una funcion sea impar.",
          "Confundir paridad con periodicidad."
        ],
        exercise: "Simplifica \\(\\tan(-45^\\circ)+\\sin(-30^\\circ)\\).",
        solution: "\\(\\tan(-45^\\circ)=-1\\) y \\(\\sin(-30^\\circ)=-\\frac12\\). Resultado: \\(-\\frac32\\).",
        flashcard: {
          question: "¿Cuál razón trigonométrica básica es par?",
          answer: "El coseno: \\(\\cos(-x)=\\cos x\\)."
        }
      }
    ]
  },
  {
    id: "modulo-identidades",
    title: "Identidades y formulas trigonometricas",
    summary: "Suma, resta, identidades, angulo doble, medio, triple y prostafaresis.",
    topics: [
      {
        id: "suma-resta",
        title: "Formulas de suma y resta de angulos",
        keywords: "suma resta angulos seno coseno tangente formulas",
        explanation:
          "Estas formulas permiten calcular razones de angulos compuestos, como \\(75^\\circ=45^\\circ+30^\\circ\\), a partir de valores conocidos.",
        formulas: [
          "\\[\\sin(a\\pm b)=\\sin a\\cos b\\pm\\cos a\\sin b\\]",
          "\\[\\cos(a\\pm b)=\\cos a\\cos b\\mp\\sin a\\sin b\\]",
          "\\[\\tan(a\\pm b)=\\frac{\\tan a\\pm\\tan b}{1\\mp\\tan a\\tan b}\\]"
        ],
        example: {
          prompt: "Calcular \\(\\sin75^\\circ\\).",
          steps: [
            "Escribe \\(75^\\circ=45^\\circ+30^\\circ\\).",
            "\\(\\sin75^\\circ=\\sin45^\\circ\\cos30^\\circ+\\cos45^\\circ\\sin30^\\circ\\).",
            "Sustituye: \\(\\frac{\\sqrt2}{2}\\cdot\\frac{\\sqrt3}{2}+\\frac{\\sqrt2}{2}\\cdot\\frac12\\).",
            "Resultado: \\(\\frac{\\sqrt6+\\sqrt2}{4}\\)."
          ]
        },
        mistakes: [
          "Cambiar el signo de la formula de coseno: en \\(\\cos(a+b)\\) aparece resta.",
          "Usar \\(\\sin(a+b)=\\sin a+\\sin b\\), lo cual es falso.",
          "No poner parentesis al sustituir valores negativos."
        ],
        exercise: "Calcula \\(\\cos75^\\circ\\).",
        solution:
          "\\(\\cos(45^\\circ+30^\\circ)=\\cos45^\\circ\\cos30^\\circ-\\sin45^\\circ\\sin30^\\circ=\\frac{\\sqrt6-\\sqrt2}{4}\\).",
        flashcard: {
          question: "Por que \\(\\sin(a+b)\\) no es \\(\\sin a+\\sin b\\)?",
          answer: "Porque la formula correcta incluye productos cruzados: \\(\\sin a\\cos b+\\cos a\\sin b\\)."
        }
      },
      {
        id: "identidades",
        title: "Identidades trigonometricas",
        keywords: "identidades pitagorica sen2 cos2 uno demostrar aplicar",
        explanation:
          "Una identidad es una igualdad verdadera para todos los valores donde esta definida. La identidad pitagorica es la base de muchas transformaciones.",
        formulas: [
          "\\[\\sin^2x+\\cos^2x=1\\]",
          "\\[1+\\tan^2x=\\sec^2x\\]",
          "\\[1+\\cot^2x=\\csc^2x\\]",
          "\\[\\tan x=\\frac{\\sin x}{\\cos x}\\]"
        ],
        example: {
          prompt: "Si \\(\\sin x=\\frac35\\) y \\(x\\) esta en QI, hallar \\(\\cos x\\).",
          steps: [
            "Usa \\(\\sin^2x+\\cos^2x=1\\).",
            "\\((\\frac35)^2+\\cos^2x=1\\).",
            "\\(\\cos^2x=1-\\frac9{25}=\\frac{16}{25}\\).",
            "Como \\(x\\) esta en QI, \\(\\cos x=\\frac45\\)."
          ]
        },
        mistakes: [
          "Olvidar elegir el signo segun el cuadrante.",
          "Escribir \\(\\sin^2x\\) como \\(\\sin(x^2)\\).",
          "Intentar demostrar una identidad transformando ambos lados a la vez sin control."
        ],
        exercise: "Demuestra que \\(1-\\sin^2x=\\cos^2x\\).",
        solution: "Desde \\(\\sin^2x+\\cos^2x=1\\), resta \\(\\sin^2x\\) a ambos lados: \\(\\cos^2x=1-\\sin^2x\\).",
        flashcard: {
          question: "¿Cuál es la identidad pitagórica fundamental?",
          answer: "\\(\\sin^2x+\\cos^2x=1\\)."
        }
      },
      {
        id: "angulo-doble",
        title: "Formula del angulo doble",
        keywords: "angulo doble seno coseno tangente sen2x cos2x",
        explanation:
          "Las formulas de angulo doble expresan razones de \\(2x\\) en terminos de razones de \\(x\\). Se obtienen desde las formulas de suma usando \\(x+x\\).",
        formulas: [
          "\\[\\sin(2x)=2\\sin x\\cos x\\]",
          "\\[\\cos(2x)=\\cos^2x-\\sin^2x=1-2\\sin^2x=2\\cos^2x-1\\]",
          "\\[\\tan(2x)=\\frac{2\\tan x}{1-\\tan^2x}\\]"
        ],
        example: {
          prompt: "Si \\(\\sin x=\\frac35\\) y \\(\\cos x=\\frac45\\), calcular \\(\\sin(2x)\\).",
          steps: [
            "Usa \\(\\sin(2x)=2\\sin x\\cos x\\).",
            "Sustituye: \\(2\\cdot\\frac35\\cdot\\frac45\\).",
            "Multiplica: \\(\\frac{24}{25}\\).",
            "Entonces \\(\\sin(2x)=\\frac{24}{25}\\)."
          ]
        },
        mistakes: [
          "Creer que \\(\\sin(2x)=2\\sin x\\).",
          "Usar una version de \\(\\cos(2x)\\) incompatible con los datos disponibles.",
          "Olvidar que la formula de tangente exige \\(1-\\tan^2x\\ne0\\)."
        ],
        exercise: "Si \\(\\sin x=\\frac12\\) y \\(\\cos x=\\frac{\\sqrt3}{2}\\), calcula \\(\\sin(2x)\\).",
        solution: "\\(\\sin(2x)=2\\cdot\\frac12\\cdot\\frac{\\sqrt3}{2}=\\frac{\\sqrt3}{2}\\).",
        flashcard: {
          question: "¿Cuál es la fórmula de \\(\\sin(2x)\\)?",
          answer: "\\(\\sin(2x)=2\\sin x\\cos x\\)."
        }
      },
      {
        id: "angulo-medio",
        title: "Formula del angulo medio",
        keywords: "angulo medio mitad seno coseno tangente",
        explanation:
          "Las formulas de angulo medio permiten obtener razones de \\(\\frac{x}{2}\\). El signo depende del cuadrante donde cae el angulo medio.",
        formulas: [
          "\\[\\sin\\frac{x}{2}=\\pm\\sqrt{\\frac{1-\\cos x}{2}}\\]",
          "\\[\\cos\\frac{x}{2}=\\pm\\sqrt{\\frac{1+\\cos x}{2}}\\]",
          "\\[\\tan\\frac{x}{2}=\\frac{\\sin x}{1+\\cos x}=\\frac{1-\\cos x}{\\sin x}\\]"
        ],
        example: {
          prompt: "Calcular \\(\\sin15^\\circ\\) usando angulo medio.",
          steps: [
            "Observa que \\(15^\\circ=\\frac{30^\\circ}{2}\\).",
            "\\(\\sin15^\\circ=\\sqrt{\\frac{1-\cos30^\\circ}{2}}\\) porque esta en QI.",
            "Sustituye \\(\\cos30^\\circ=\\frac{\\sqrt3}{2}\\).",
            "\\(\\sin15^\\circ=\\sqrt{\\frac{2-\\sqrt3}{4}}=\\frac{\\sqrt{2-\\sqrt3}}{2}\\)."
          ]
        },
        mistakes: [
          "Olvidar el signo \\(\\pm\\) antes de decidir cuadrante.",
          "Usar \\(1+\\cos x\\) en la formula de seno medio.",
          "Aplicar angulo medio sin reconocer cual es el angulo doble original."
        ],
        exercise: "Usa angulo medio para expresar \\(\\cos15^\\circ\\).",
        solution: "\\(\\cos15^\\circ=\\sqrt{\\frac{1+\\cos30^\\circ}{2}}=\\sqrt{\\frac{2+\\sqrt3}{4}}=\\frac{\\sqrt{2+\\sqrt3}}{2}\\).",
        flashcard: {
          question: "¿De qué depende el signo en ángulo medio?",
          answer: "Del cuadrante donde esta \\(\\frac{x}{2}\\)."
        }
      },
      {
        id: "angulo-triple",
        title: "Deduccion del angulo triple",
        keywords: "angulo triple deduccion seno coseno formulas",
        explanation:
          "El angulo triple se deduce escribiendo \\(3x=2x+x\\) y usando formulas de suma junto con angulo doble.",
        formulas: [
          "\\[\\sin(3x)=3\\sin x-4\\sin^3x\\]",
          "\\[\\cos(3x)=4\\cos^3x-3\\cos x\\]",
          "\\[\\sin(3x)=\\sin(2x+x)=\\sin2x\\cos x+\\cos2x\\sin x\\]"
        ],
        example: {
          prompt: "Deducir \\(\\sin(3x)\\) desde \\(\\sin(2x+x)\\).",
          steps: [
            "\\(\\sin(3x)=\\sin2x\\cos x+\\cos2x\\sin x\\).",
            "Sustituye \\(\\sin2x=2\\sin x\\cos x\\) y \\(\\cos2x=1-2\\sin^2x\\).",
            "\\(\\sin(3x)=2\\sin x\\cos^2x+\\sin x-2\\sin^3x\\).",
            "Como \\(\\cos^2x=1-\\sin^2x\\), queda \\(3\\sin x-4\\sin^3x\\)."
          ]
        },
        mistakes: [
          "Pensar que \\(\\sin(3x)=3\\sin x\\).",
          "No reemplazar \\(\\cos^2x\\) para dejar todo en seno.",
          "Perder factores al distribuir \\(\\sin x\\)."
        ],
        exercise: "Usa \\(\\sin(3x)=3\\sin x-4\\sin^3x\\) para calcular \\(\\sin90^\\circ\\) con \\(x=30^\\circ\\).",
        solution: "\\(3\\cdot\\frac12-4\\cdot(\\frac12)^3=\\frac32-\\frac12=1\\).",
        flashcard: {
          question: "¿Cómo se inicia la deducción de ángulo triple?",
          answer: "Escribiendo \\(3x=2x+x\\) y aplicando formulas de suma."
        }
      },
      {
        id: "prostafaresis",
        title: "Prostafaresis",
        keywords: "prostafaresis producto suma seno coseno formulas ejemplo",
        explanation:
          "Las formulas de prostafaresis transforman sumas en productos o productos en sumas. Son utiles para simplificar expresiones trigonometricas.",
        formulas: [
          "\\[\\sin A+\\sin B=2\\sin\\left(\\frac{A+B}{2}\\right)\\cos\\left(\\frac{A-B}{2}\\right)\\]",
          "\\[\\cos A+\\cos B=2\\cos\\left(\\frac{A+B}{2}\\right)\\cos\\left(\\frac{A-B}{2}\\right)\\]",
          "\\[\\sin A\\cos B=\\frac12[\\sin(A+B)+\\sin(A-B)]\\]"
        ],
        example: {
          prompt: "Transformar \\(\\sin70^\\circ+\\sin50^\\circ\\).",
          steps: [
            "Usa \\(\\sin A+\\sin B=2\\sin\\left(\\frac{A+B}{2}\\right)\\cos\\left(\\frac{A-B}{2}\\right)\\).",
            "Con \\(A=70^\\circ\\), \\(B=50^\\circ\\): \\(\\frac{A+B}{2}=60^\\circ\\).",
            "\\(\\frac{A-B}{2}=10^\\circ\\).",
            "Resultado: \\(2\\sin60^\\circ\\cos10^\\circ=\\sqrt3\\cos10^\\circ\\)."
          ]
        },
        mistakes: [
          "Olvidar dividir por 2 los angulos \\(A+B\\) y \\(A-B\\).",
          "Confundir formulas de suma a producto con formulas de producto a suma.",
          "Perder el factor 2 o \\(\\frac12\\)."
        ],
        exercise: "Usa prostafaresis para transformar \\(\\cos80^\\circ+\\cos40^\\circ\\).",
        solution:
          "\\(2\\cos\\left(\\frac{120^\\circ}{2}\\right)\\cos\\left(\\frac{40^\\circ}{2}\\right)=2\\cos60^\\circ\\cos20^\\circ=\\cos20^\\circ\\).",
        flashcard: {
          question: "¿Para qué sirven las fórmulas de prostaféresis?",
          answer: "Para convertir sumas en productos o productos en sumas de funciones trigonometricas."
        }
      }
    ]
  },
  {
    id: "modulo-funciones",
    title: "Funciones y gráficos",
    summary: "Dominio, recorrido, composición, transformaciones, función inversa, racionales y asíntotas.",
    topics: [
      {
        id: "dominio-recorrido",
        title: "Dominio y recorrido",
        keywords: "funciones dominio recorrido restricciones raiz denominador grafico",
        explanation:
          "El dominio reúne los valores de entrada permitidos. El recorrido reúne los valores que puede tomar la salida. Las restricciones más frecuentes aparecen por denominadores, raíces pares y logaritmos.",
        formulas: [
          "\\[\\text{Denominador}\\ne0\\]",
          "\\[\\sqrt[n]{A(x)},\\ n\\ \\text{par}\\Rightarrow A(x)\\ge0\\]",
          "\\[\\log(A(x))\\Rightarrow A(x)>0\\]"
        ],
        example: {
          prompt: "Hallar el dominio de \\(f(x)=\\frac{\\sqrt{x-2}}{x-5}\\).",
          steps: [
            "Por la raíz: \\(x-2\\ge0\\Rightarrow x\\ge2\\).",
            "Por el denominador: \\(x-5\\ne0\\Rightarrow x\\ne5\\).",
            "Combinando ambas condiciones: \\([2,5)\\cup(5,\\infty)\\)."
          ]
        },
        mistakes: [
          "Revisar solo la raíz y olvidar el denominador.",
          "Excluir el extremo \\(x=2\\) aunque la raíz permite igualdad.",
          "Confundir dominio con recorrido sin mirar qué variable se restringe."
        ],
        exercise: "Encuentra el dominio de \\(g(x)=\\frac{1}{\\sqrt{x+3}}\\).",
        solution: "Se necesita \\(x+3>0\\) porque está bajo raíz y en denominador. Por tanto, \\(x>-3\\).",
        flashcard: {
          question: "¿Qué condición exige un logaritmo \\(\\log(A(x))\\)?",
          answer: "Que su argumento sea positivo: \\(A(x)>0\\)."
        }
      },
      {
        id: "evaluacion-composicion",
        title: "Evaluación y composición de funciones",
        keywords: "evaluar funcion composicion fog gof",
        explanation:
          "Evaluar una función es reemplazar la variable por un valor. Componer funciones significa usar la salida de una como entrada de la otra.",
        formulas: [
          "\\[(f\\circ g)(x)=f(g(x))\\]",
          "\\[(g\\circ f)(x)=g(f(x))\\]",
          "\\[f(a)\\ \\text{se obtiene reemplazando}\\ x=a\\]"
        ],
        example: {
          prompt: "Si \\(f(x)=2x+1\\) y \\(g(x)=x^2\\), calcular \\((f\\circ g)(3)\\).",
          steps: [
            "Primero aplica \\(g\\): \\(g(3)=9\\).",
            "Luego aplica \\(f\\) al resultado: \\(f(9)=2\\cdot9+1=19\\).",
            "Entonces \\((f\\circ g)(3)=19\\)."
          ]
        },
        mistakes: [
          "Cambiar el orden y calcular \\((g\\circ f)(3)\\).",
          "Reemplazar solo una parte de la expresión.",
          "Olvidar revisar restricciones del dominio en composiciones."
        ],
        exercise: "Con las mismas funciones, calcula \\((g\\circ f)(2)\\).",
        solution: "\\(f(2)=5\\) y \\(g(5)=25\\). Entonces \\((g\\circ f)(2)=25\\).",
        flashcard: {
          question: "¿\\(f\\circ g\\) y \\(g\\circ f\\) siempre son iguales?",
          answer: "No. En general la composición depende del orden."
        }
      },
      {
        id: "transformaciones-graficos",
        title: "Transformaciones de gráficos",
        keywords: "transformaciones traslacion escala reflexion grafico funciones",
        explanation:
          "Las transformaciones permiten construir nuevos gráficos desde uno conocido. Cambios fuera de la función afectan la salida; cambios dentro afectan la entrada.",
        formulas: [
          "\\[f(x)+k\\Rightarrow \\text{desplaza verticalmente}\\ k\\]",
          "\\[f(x-h)\\Rightarrow \\text{desplaza a la derecha}\\ h\\]",
          "\\[-f(x)\\Rightarrow \\text{reflexión respecto del eje}\\ x\\]"
        ],
        example: {
          prompt: "Describir \\(g(x)=(x-3)^2+2\\) desde \\(f(x)=x^2\\).",
          steps: [
            "\\((x-3)^2\\) desplaza la parábola 3 unidades a la derecha.",
            "\\(+2\\) desplaza 2 unidades hacia arriba.",
            "El vértice pasa de \\((0,0)\\) a \\((3,2)\\)."
          ]
        },
        mistakes: [
          "Pensar que \\(x-3\\) mueve a la izquierda.",
          "Confundir desplazamiento vertical con horizontal.",
          "Olvidar que el vértice también se transforma."
        ],
        exercise: "Describe la transformación de \\(h(x)=-(x+1)^2+4\\).",
        solution: "Se desplaza 1 a la izquierda, se refleja respecto del eje \\(x\\) y sube 4. Vértice: \\((-1,4)\\).",
        flashcard: {
          question: "¿Qué hace \\(f(x-h)\\)?",
          answer: "Desplaza el gráfico \\(h\\) unidades hacia la derecha."
        }
      },
      {
        id: "funcion-inversa",
        title: "Función inversa",
        keywords: "funcion inversa despejar intercambiar x y",
        explanation:
          "La inversa deshace la acción de una función. Para encontrarla, se escribe \\(y=f(x)\\), se intercambian \\(x\\) e \\(y\\), y se despeja \\(y\\).",
        formulas: [
          "\\[f(f^{-1}(x))=x\\]",
          "\\[f^{-1}(f(x))=x\\]",
          "\\[\\text{Una inversa requiere que la función sea uno a uno en el dominio usado.}\\]"
        ],
        example: {
          prompt: "Hallar la inversa de \\(f(x)=3x-2\\).",
          steps: [
            "Escribe \\(y=3x-2\\).",
            "Intercambia variables: \\(x=3y-2\\).",
            "Despeja: \\(x+2=3y\\Rightarrow y=\\frac{x+2}{3}\\).",
            "Entonces \\(f^{-1}(x)=\\frac{x+2}{3}\\)."
          ]
        },
        mistakes: [
          "No intercambiar \\(x\\) e \\(y\\).",
          "Llamar inversa a \\(\\frac1{f(x)}\\).",
          "Olvidar restringir dominio en funciones no uno a uno."
        ],
        exercise: "Encuentra la inversa de \\(g(x)=\\frac{x-1}{2}\\).",
        solution: "\\(y=\\frac{x-1}{2}\\). Intercambia: \\(x=\\frac{y-1}{2}\\). Entonces \\(2x=y-1\\), \\(y=2x+1\\).",
        flashcard: {
          question: "¿La inversa de \\(f(x)\\) es siempre \\(1/f(x)\\)?",
          answer: "No. Eso es el recíproco, no la función inversa."
        }
      },
      {
        id: "racionales-asintotas",
        title: "Funciones racionales y asíntotas",
        keywords: "funciones racionales asintotas vertical horizontal oblicua denominador grado",
        explanation:
          "Una función racional es un cociente de polinomios. Las asíntotas ayudan a describir el comportamiento del gráfico cerca de valores prohibidos y hacia infinito.",
        formulas: [
          "\\[f(x)=\\frac{P(x)}{Q(x)},\\quad Q(x)\\ne0\\]",
          "\\[Q(a)=0\\Rightarrow x=a\\ \\text{puede ser asíntota vertical}\\]",
          "\\[\\deg P<\\deg Q\\Rightarrow y=0\\ \\text{es asíntota horizontal}\\]"
        ],
        example: {
          prompt: "Analizar \\(f(x)=\\frac{2x+1}{x-3}\\).",
          steps: [
            "El denominador se anula en \\(x=3\\), por lo que el dominio excluye \\(3\\).",
            "Como numerador y denominador tienen igual grado, la asíntota horizontal es el cociente de coeficientes líderes.",
            "Entonces hay asíntota vertical \\(x=3\\) y horizontal \\(y=2\\)."
          ]
        },
        mistakes: [
          "Incluir en el dominio el cero del denominador.",
          "Usar raíces del numerador para asíntotas verticales.",
          "Olvidar comparar grados para la asíntota horizontal."
        ],
        exercise: "Indica las asíntotas de \\(h(x)=\\frac{5}{x+2}\\).",
        solution: "Asíntota vertical \\(x=-2\\). Como el grado del numerador es menor que el del denominador, asíntota horizontal \\(y=0\\).",
        flashcard: {
          question: "¿Qué condición genera restricciones en una función racional?",
          answer: "El denominador no puede ser cero."
        }
      }
    ]
  },
  {
    id: "modulo-limites",
    title: "Límites y continuidad",
    summary: "Idea intuitiva de límite, límites laterales, infinitos, al infinito, continuidad y asíntotas.",
    topics: [
      {
        id: "idea-limite",
        title: "Idea intuitiva de límite",
        keywords: "limite intuicion aproximacion tendencia",
        explanation:
          "Un límite describe a qué valor se acerca una función cuando la variable se acerca a cierto punto. No siempre importa el valor exacto en el punto, sino la tendencia alrededor.",
        formulas: [
          "\\[\\lim_{x\\to a}f(x)=L\\]",
          "\\[x\\to a\\Rightarrow f(x)\\to L\\]",
          "\\[\\text{El límite puede existir aunque } f(a) \\text{ no esté definido.}\\]"
        ],
        example: {
          prompt: "Calcular \\(\\lim_{x\\to2}\\frac{x^2-4}{x-2}\\).",
          steps: [
            "Factoriza: \\(x^2-4=(x-2)(x+2)\\).",
            "Para \\(x\\ne2\\), se simplifica \\(\\frac{(x-2)(x+2)}{x-2}=x+2\\).",
            "Ahora evalúa la tendencia: \\(2+2=4\\)."
          ]
        },
        mistakes: [
          "Reemplazar y detenerse al obtener \\(0/0\\).",
          "Cancelar factores que no son comunes.",
          "Confundir límite con valor de la función en el punto."
        ],
        exercise: "Calcula \\(\\lim_{x\\to3}\\frac{x^2-9}{x-3}\\).",
        solution: "Factoriza \\((x-3)(x+3)\\), simplifica y evalúa: \\(3+3=6\\).",
        flashcard: {
          question: "¿Qué indica una forma \\(0/0\\)?",
          answer: "Una indeterminación que suele requerir simplificar o transformar la expresión."
        }
      },
      {
        id: "limites-laterales",
        title: "Límites laterales",
        keywords: "limites laterales izquierda derecha existencia",
        explanation:
          "Los límites laterales observan la tendencia desde la izquierda y desde la derecha. El límite bilateral existe solo si ambos coinciden.",
        formulas: [
          "\\[\\lim_{x\\to a^-}f(x)\\]",
          "\\[\\lim_{x\\to a^+}f(x)\\]",
          "\\[\\lim_{x\\to a}f(x)=L\\Longleftrightarrow \\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=L\\]"
        ],
        example: {
          prompt: "Para \\(f(x)=\\begin{cases}x+1,&x<2\\\\5,&x\\ge2\\end{cases}\\), estudiar \\(\\lim_{x\\to2}f(x)\\).",
          steps: [
            "Desde la izquierda se usa \\(x+1\\): \\(2+1=3\\).",
            "Desde la derecha se usa \\(5\\).",
            "Como \\(3\\ne5\\), el límite bilateral no existe."
          ]
        },
        mistakes: [
          "Mirar solo el valor de \\(f(2)\\).",
          "Usar la misma rama para ambos lados.",
          "Decir que el límite existe aunque los laterales sean distintos."
        ],
        exercise: "Si los límites laterales son \\(4\\) y \\(4\\), ¿existe el límite bilateral?",
        solution: "Sí. Si ambos laterales coinciden, el límite bilateral existe y vale \\(4\\).",
        flashcard: {
          question: "¿Cuándo existe un límite bilateral?",
          answer: "Cuando los límites laterales izquierdo y derecho existen y son iguales."
        }
      },
      {
        id: "limites-infinitos",
        title: "Límites infinitos y al infinito",
        keywords: "limites infinitos al infinito comportamiento asintota horizontal vertical",
        explanation:
          "Un límite infinito describe crecimiento sin cota cerca de un punto. Un límite al infinito describe el comportamiento de la función cuando \\(x\\) crece o decrece mucho.",
        formulas: [
          "\\[\\lim_{x\\to a}f(x)=\\infty\\Rightarrow x=a\\ \\text{puede ser asíntota vertical}\\]",
          "\\[\\lim_{x\\to\\infty}f(x)=L\\Rightarrow y=L\\ \\text{es asíntota horizontal}\\]",
          "\\[\\lim_{x\\to\\infty}\\frac{1}{x}=0\\]"
        ],
        example: {
          prompt: "Calcular \\(\\lim_{x\\to\\infty}\\frac{3x+1}{x-2}\\).",
          steps: [
            "Divide numerador y denominador por \\(x\\).",
            "\\(\\frac{3+1/x}{1-2/x}\\).",
            "Como \\(1/x\\to0\\), el límite es \\(\\frac3{1}=3\\)."
          ]
        },
        mistakes: [
          "Sustituir infinito como si fuera un número.",
          "Ignorar los grados de los polinomios.",
          "Confundir asíntota vertical con horizontal."
        ],
        exercise: "Calcula \\(\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-4}\\).",
        solution: "Los grados son iguales; el límite es el cociente de coeficientes líderes: \\(2/1=2\\).",
        flashcard: {
          question: "Si \\(\\lim_{x\\to\\infty}f(x)=L\\), ¿qué representa \\(y=L\\)?",
          answer: "Una asíntota horizontal."
        }
      },
      {
        id: "continuidad",
        title: "Continuidad",
        keywords: "continuidad funcion limite valor",
        explanation:
          "Una función es continua en un punto si está definida, su límite existe y el límite coincide con el valor de la función.",
        formulas: [
          "\\[f(a)\\ \\text{existe}\\]",
          "\\[\\lim_{x\\to a}f(x)\\ \\text{existe}\\]",
          "\\[\\lim_{x\\to a}f(x)=f(a)\\]"
        ],
        example: {
          prompt: "Revisar continuidad de \\(f(x)=\\frac{x^2-1}{x-1}\\) en \\(x=1\\).",
          steps: [
            "La función original no está definida en \\(x=1\\).",
            "Aunque el límite existe y vale \\(2\\), falta \\(f(1)\\).",
            "Entonces no es continua en \\(x=1\\)."
          ]
        },
        mistakes: [
          "Creer que basta con que exista el límite.",
          "No revisar si la función está definida en el punto.",
          "Confundir una discontinuidad removible con continuidad."
        ],
        exercise: "¿\\(f(x)=x^2+1\\) es continua en \\(x=2\\)?",
        solution: "Sí. Los polinomios son continuos y \\(\\lim_{x\\to2}(x^2+1)=5=f(2)\\).",
        flashcard: {
          question: "¿Cuáles son las tres condiciones de continuidad en \\(a\\)?",
          answer: "\\(f(a)\\) existe, el límite existe y ambos coinciden."
        }
      },
      {
        id: "asintotas-limites",
        title: "Asíntotas desde límites",
        keywords: "asintotas limites vertical horizontal racionales",
        explanation:
          "Las asíntotas pueden estudiarse con límites. Una vertical aparece cuando la función crece sin cota cerca de un valor; una horizontal cuando la función se acerca a un valor al infinito.",
        formulas: [
          "\\[\\lim_{x\\to a^\\pm}f(x)=\\pm\\infty\\Rightarrow x=a\\]",
          "\\[\\lim_{x\\to\\infty}f(x)=L\\Rightarrow y=L\\]",
          "\\[\\lim_{x\\to-\\infty}f(x)=M\\Rightarrow y=M\\]"
        ],
        example: {
          prompt: "Encontrar asíntotas de \\(f(x)=\\frac{1}{x-4}+2\\).",
          steps: [
            "Cuando \\(x\\to4\\), el denominador tiende a cero: hay asíntota vertical \\(x=4\\).",
            "Cuando \\(x\\to\\infty\\), \\(\\frac1{x-4}\\to0\\).",
            "Entonces la asíntota horizontal es \\(y=2\\)."
          ]
        },
        mistakes: [
          "Decir que la asíntota horizontal es \\(y=0\\) sin considerar el \\(+2\\).",
          "Incluir \\(x=4\\) en el dominio.",
          "No diferenciar comportamiento local y al infinito."
        ],
        exercise: "Da las asíntotas de \\(g(x)=\\frac{3}{x+1}-5\\).",
        solution: "Asíntota vertical \\(x=-1\\). Asíntota horizontal \\(y=-5\\).",
        flashcard: {
          question: "¿Qué límite identifica una asíntota horizontal?",
          answer: "Un límite finito cuando \\(x\\to\\infty\\) o \\(x\\to-\\infty\\)."
        }
      }
    ]
  },
  {
    id: "modulo-derivadas",
    title: "Derivadas",
    summary: "Derivada como pendiente, reglas de derivación, cadena, implícita y aplicaciones básicas.",
    topics: [
      {
        id: "derivada-pendiente",
        title: "Derivada como pendiente",
        keywords: "derivada pendiente tasa cambio recta tangente",
        explanation:
          "La derivada mide la tasa de cambio instantánea de una función. Geométricamente, es la pendiente de la recta tangente al gráfico en un punto.",
        formulas: [
          "\\[f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}\\]",
          "\\[m_{\\text{tangente}}=f'(a)\\]",
          "\\[y-f(a)=f'(a)(x-a)\\]"
        ],
        example: {
          prompt: "Para \\(f(x)=x^2\\), hallar la pendiente en \\(x=3\\).",
          steps: [
            "La derivada es \\(f'(x)=2x\\).",
            "Evalúa en \\(3\\): \\(f'(3)=6\\).",
            "La pendiente de la tangente en \\(x=3\\) es \\(6\\)."
          ]
        },
        mistakes: [
          "Confundir pendiente secante con tangente.",
          "Evaluar la función en vez de la derivada.",
          "Olvidar que la derivada depende del punto."
        ],
        exercise: "Si \\(f(x)=x^2+1\\), encuentra la pendiente en \\(x=2\\).",
        solution: "\\(f'(x)=2x\\), entonces \\(f'(2)=4\\).",
        flashcard: {
          question: "¿Qué representa geométricamente \\(f'(a)\\)?",
          answer: "La pendiente de la recta tangente en \\(x=a\\)."
        }
      },
      {
        id: "reglas-derivacion",
        title: "Reglas de derivación",
        keywords: "reglas derivacion potencia producto cociente suma",
        explanation:
          "Las reglas de derivación permiten derivar funciones sin volver a la definición cada vez. Las más usadas son potencia, suma, producto y cociente.",
        formulas: [
          "\\[\\frac{d}{dx}x^n=nx^{n-1}\\]",
          "\\[(uv)'=u'v+uv'\\]",
          "\\[\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}\\]"
        ],
        example: {
          prompt: "Derivar \\(f(x)=3x^4-2x+7\\).",
          steps: [
            "Deriva término a término.",
            "\\((3x^4)'=12x^3\\), \\((-2x)'=-2\\), \\((7)'=0\\).",
            "Entonces \\(f'(x)=12x^3-2\\)."
          ]
        },
        mistakes: [
          "No bajar el exponente en la regla de la potencia.",
          "Derivar constantes como si fueran variables.",
          "Usar regla del producto cuando basta derivar término a término."
        ],
        exercise: "Deriva \\(g(x)=5x^3+x^2-9\\).",
        solution: "\\(g'(x)=15x^2+2x\\).",
        flashcard: {
          question: "¿Cuál es la derivada de una constante?",
          answer: "Cero."
        }
      },
      {
        id: "regla-cadena",
        title: "Regla de la cadena",
        keywords: "regla cadena composicion derivada funcion compuesta",
        explanation:
          "La regla de la cadena se usa cuando una función está compuesta dentro de otra. Se deriva la función externa y se multiplica por la derivada interna.",
        formulas: [
          "\\[(f\\circ g)'(x)=f'(g(x))g'(x)\\]",
          "\\[\\frac{d}{dx}(u(x))^n=n(u(x))^{n-1}u'(x)\\]",
          "\\[\\frac{d}{dx}\\sin(u)=\\cos(u)u'\\]"
        ],
        example: {
          prompt: "Derivar \\(h(x)=(3x+1)^5\\).",
          steps: [
            "La función externa es potencia quinta.",
            "Deriva: \\(5(3x+1)^4\\).",
            "Multiplica por la derivada interna \\((3x+1)'=3\\).",
            "Resultado: \\(h'(x)=15(3x+1)^4\\)."
          ]
        },
        mistakes: [
          "Olvidar multiplicar por la derivada interna.",
          "Expandir innecesariamente expresiones largas.",
          "Confundir función interna con externa."
        ],
        exercise: "Deriva \\(y=(x^2+4)^3\\).",
        solution: "\\(y'=3(x^2+4)^2\\cdot2x=6x(x^2+4)^2\\).",
        flashcard: {
          question: "¿Qué factor suele olvidarse en la regla de la cadena?",
          answer: "La derivada de la función interna."
        }
      },
      {
        id: "derivacion-implicita",
        title: "Derivación implícita básica",
        keywords: "derivacion implicita dy dx curva",
        explanation:
          "La derivación implícita se usa cuando \\(y\\) no está despejada. Se deriva respecto de \\(x\\) y cada vez que aparece \\(y\\), se multiplica por \\(y'\\).",
        formulas: [
          "\\[\\frac{d}{dx}(y)=y'\\]",
          "\\[\\frac{d}{dx}(y^n)=ny^{n-1}y'\\]",
          "\\[\\text{Luego se despeja } y'.\\]"
        ],
        example: {
          prompt: "Derivar implícitamente \\(x^2+y^2=25\\).",
          steps: [
            "Deriva ambos lados: \\(2x+2yy'=0\\).",
            "Despeja \\(2yy'=-2x\\).",
            "Divide por \\(2y\\): \\(y'=-\\frac{x}{y}\\)."
          ]
        },
        mistakes: [
          "Derivar \\(y^2\\) como \\(2y\\) y olvidar \\(y'\\).",
          "No derivar ambos lados de la ecuación.",
          "No despejar completamente \\(y'\\)."
        ],
        exercise: "Deriva implícitamente \\(xy=6\\).",
        solution: "Producto: \\(x y' + y=0\\). Entonces \\(y'=-\\frac{y}{x}\\).",
        flashcard: {
          question: "¿Por qué aparece \\(y'\\) al derivar \\(y^2\\)?",
          answer: "Porque \\(y\\) depende de \\(x\\), entonces se aplica regla de la cadena."
        }
      },
      {
        id: "aplicaciones-derivadas",
        title: "Aplicaciones: crecimiento, máximos y mínimos",
        keywords: "crecimiento maximos minimos puntos criticos derivada",
        explanation:
          "La derivada ayuda a estudiar dónde una función crece, decrece y alcanza máximos o mínimos locales. Los puntos críticos se buscan donde \\(f'(x)=0\\) o no existe.",
        formulas: [
          "\\[f'(x)>0\\Rightarrow f\\ \\text{crece}\\]",
          "\\[f'(x)<0\\Rightarrow f\\ \\text{decrece}\\]",
          "\\[f'(c)=0\\Rightarrow c\\ \\text{puede ser máximo o mínimo}\\]"
        ],
        example: {
          prompt: "Estudiar puntos críticos de \\(f(x)=x^2-4x+1\\).",
          steps: [
            "Deriva: \\(f'(x)=2x-4\\).",
            "Iguala a cero: \\(2x-4=0\\Rightarrow x=2\\).",
            "Como la parábola abre hacia arriba, en \\(x=2\\) hay mínimo."
          ]
        },
        mistakes: [
          "Creer que todo punto crítico es máximo.",
          "No analizar el signo de la derivada o la forma de la función.",
          "Confundir coordenada \\(x\\) con valor mínimo \\(f(x)\\)."
        ],
        exercise: "Para \\(g(x)=x^2-6x\\), encuentra el punto crítico.",
        solution: "\\(g'(x)=2x-6\\). Igualando a cero: \\(x=3\\).",
        flashcard: {
          question: "¿Qué condición básica se usa para buscar puntos críticos?",
          answer: "Resolver \\(f'(x)=0\\) y revisar donde la derivada no existe."
        }
      }
    ]
  },
  {
    id: "modulo-integrales",
    title: "Integrales",
    summary: "Antiderivadas, integral indefinida y definida, sustitución simple, áreas y sólidos introductorios.",
    topics: [
      {
        id: "antiderivadas",
        title: "Antiderivadas",
        keywords: "antiderivada primitiva integral",
        explanation:
          "Una antiderivada de \\(f\\) es una función \\(F\\) cuya derivada es \\(f\\). Integrar de forma indefinida consiste en encontrar una familia de antiderivadas.",
        formulas: [
          "\\[F'(x)=f(x)\\Rightarrow F\\ \\text{es antiderivada de}\\ f\\]",
          "\\[\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C,\\quad n\\ne-1\\]",
          "\\[\\int k\\,dx=kx+C\\]"
        ],
        example: {
          prompt: "Calcular \\(\\int 6x^2\\,dx\\).",
          steps: [
            "Usa la regla de potencia.",
            "\\(\\int 6x^2\\,dx=6\\cdot\\frac{x^3}{3}+C\\).",
            "Resultado: \\(2x^3+C\\)."
          ]
        },
        mistakes: [
          "Olvidar la constante \\(C\\).",
          "Restar uno al exponente como en derivadas.",
          "Aplicar la regla de potencia cuando \\(n=-1\\)."
        ],
        exercise: "Calcula \\(\\int 4x^3\\,dx\\).",
        solution: "\\(4\\cdot\\frac{x^4}{4}+C=x^4+C\\).",
        flashcard: {
          question: "¿Por qué se agrega \\(C\\) en una integral indefinida?",
          answer: "Porque todas las constantes derivan a cero."
        }
      },
      {
        id: "integral-indefinida",
        title: "Integral indefinida",
        keywords: "integral indefinida linealidad suma constante",
        explanation:
          "La integral indefinida representa una familia de funciones. La linealidad permite integrar sumas y constantes multiplicativas término a término.",
        formulas: [
          "\\[\\int (af(x)+bg(x))\\,dx=a\\int f(x)\\,dx+b\\int g(x)\\,dx\\]",
          "\\[\\int e^x\\,dx=e^x+C\\]",
          "\\[\\int \\frac1x\\,dx=\\ln|x|+C\\]"
        ],
        example: {
          prompt: "Calcular \\(\\int(3x^2-4x+1)\\,dx\\).",
          steps: [
            "Integra término a término.",
            "\\(\\int3x^2dx=x^3\\), \\(\\int-4xdx=-2x^2\\), \\(\\int1dx=x\\).",
            "Resultado: \\(x^3-2x^2+x+C\\)."
          ]
        },
        mistakes: [
          "No distribuir la integral sobre la suma.",
          "Olvidar \\(\\ln|x|\\) al integrar \\(1/x\\).",
          "Escribir varias constantes distintas sin simplificarlas en una sola \\(C\\)."
        ],
        exercise: "Integra \\(2x+5\\).",
        solution: "\\(\\int(2x+5)dx=x^2+5x+C\\).",
        flashcard: {
          question: "¿Cuál es la integral de \\(1/x\\)?",
          answer: "\\(\\ln|x|+C\\)."
        }
      },
      {
        id: "integral-definida",
        title: "Integral definida",
        keywords: "integral definida teorema fundamental area",
        explanation:
          "La integral definida acumula cambio en un intervalo. Con el teorema fundamental, se evalúa una antiderivada en los extremos y se resta.",
        formulas: [
          "\\[\\int_a^b f(x)\\,dx=F(b)-F(a)\\]",
          "\\[\\int_a^b f(x)\\,dx=-\\int_b^a f(x)\\,dx\\]",
          "\\[\\int_a^a f(x)\\,dx=0\\]"
        ],
        example: {
          prompt: "Calcular \\(\\int_0^2 x^2\\,dx\\).",
          steps: [
            "Una antiderivada es \\(F(x)=\\frac{x^3}{3}\\).",
            "Evalúa: \\(F(2)-F(0)=\\frac{8}{3}-0\\).",
            "Resultado: \\(\\frac83\\)."
          ]
        },
        mistakes: [
          "Agregar \\(C\\) en el resultado final de una integral definida.",
          "Restar los extremos en orden incorrecto.",
          "Interpretar siempre como área positiva aunque la función esté bajo el eje."
        ],
        exercise: "Calcula \\(\\int_1^3 2x\\,dx\\).",
        solution: "Antiderivada \\(x^2\\). Resultado: \\(3^2-1^2=8\\).",
        flashcard: {
          question: "¿Se deja \\(C\\) en una integral definida?",
          answer: "No. Al evaluar extremos, la constante se cancela."
        }
      },
      {
        id: "sustitucion-simple",
        title: "Sustitución simple",
        keywords: "sustitucion cambio variable integral cadena inversa",
        explanation:
          "La sustitución simple invierte la regla de la cadena. Se elige una expresión interna como \\(u\\) y se reemplaza su derivada con \\(du\\).",
        formulas: [
          "\\[u=g(x),\\quad du=g'(x)dx\\]",
          "\\[\\int f(g(x))g'(x)dx=\\int f(u)du\\]",
          "\\[\\int 2x(x^2+1)^4dx=\\int u^4du\\]"
        ],
        example: {
          prompt: "Calcular \\(\\int 2x(x^2+1)^3dx\\).",
          steps: [
            "Elige \\(u=x^2+1\\).",
            "Entonces \\(du=2x\\,dx\\).",
            "La integral queda \\(\\int u^3du=\\frac{u^4}{4}+C\\).",
            "Vuelve a \\(x\\): \\(\\frac{(x^2+1)^4}{4}+C\\)."
          ]
        },
        mistakes: [
          "Elegir \\(u\\) sin que aparezca su derivada.",
          "No volver a la variable original.",
          "Perder constantes al transformar \\(du\\)."
        ],
        exercise: "Calcula \\(\\int 3x^2(x^3+5)^2dx\\).",
        solution: "Con \\(u=x^3+5\\), \\(du=3x^2dx\\). Queda \\(\\int u^2du=\\frac{(x^3+5)^3}{3}+C\\).",
        flashcard: {
          question: "¿Qué regla se invierte al usar sustitución?",
          answer: "La regla de la cadena."
        }
      },
      {
        id: "area-bajo-curva",
        title: "Área bajo la curva",
        keywords: "area bajo curva integral positiva",
        explanation:
          "Cuando una función es no negativa en un intervalo, el área bajo la curva se obtiene con la integral definida. Si hay partes bajo el eje, se separan intervalos o se usa valor absoluto según el contexto.",
        formulas: [
          "\\[A=\\int_a^b f(x)\\,dx\\quad \\text{si } f(x)\\ge0\\]",
          "\\[A=\\int_a^b |f(x)|\\,dx\\quad \\text{para área geométrica}\\]",
          "\\[A=\\int_a^b (f(x)-g(x))\\,dx\\quad \\text{si } f\\ge g\\]"
        ],
        example: {
          prompt: "Área bajo \\(f(x)=x\\) entre \\(0\\) y \\(3\\).",
          steps: [
            "Como \\(x\\ge0\\) en \\([0,3]\\), el área es \\(\\int_0^3 xdx\\).",
            "Antiderivada: \\(\\frac{x^2}{2}\\).",
            "Evalúa: \\(\\frac{9}{2}-0=\\frac92\\)."
          ]
        },
        mistakes: [
          "No revisar si la función cambia de signo.",
          "Confundir integral neta con área geométrica.",
          "Restar curva inferior menos superior."
        ],
        exercise: "Área bajo \\(f(x)=2x\\) entre \\(0\\) y \\(2\\).",
        solution: "\\(\\int_0^2 2x dx=x^2\\big|_0^2=4\\).",
        flashcard: {
          question: "Si una función está bajo el eje, ¿la integral definida da área positiva?",
          answer: "No necesariamente; da área con signo. Para área geométrica se ajusta con valor absoluto o se separan intervalos."
        }
      },
      {
        id: "solidos-revolucion",
        title: "Sólidos de revolución introductorios",
        keywords: "solidos revolucion volumen discos arandelas",
        explanation:
          "Al girar una región alrededor de un eje se forma un sólido. En casos simples, el volumen se calcula sumando discos o arandelas.",
        formulas: [
          "\\[V=\\pi\\int_a^b [R(x)]^2dx\\quad \\text{método de discos}\\]",
          "\\[V=\\pi\\int_a^b ([R(x)]^2-[r(x)]^2)dx\\quad \\text{arandelas}\\]",
          "\\[R(x)\\ge r(x)\\]"
        ],
        example: {
          prompt: "Volumen al girar \\(y=x\\), \\(0\\le x\\le2\\), alrededor del eje \\(x\\).",
          steps: [
            "El radio del disco es \\(R(x)=x\\).",
            "Aplica \\(V=\\pi\\int_0^2 x^2dx\\).",
            "\\(V=\\pi\\cdot\\frac{8}{3}=\\frac{8\\pi}{3}\\)."
          ]
        },
        mistakes: [
          "Olvidar elevar el radio al cuadrado.",
          "No multiplicar por \\(\\pi\\).",
          "Usar arandelas cuando no hay radio interno."
        ],
        exercise: "Plantea el volumen al girar \\(y=\\sqrt{x}\\), \\(0\\le x\\le4\\), alrededor del eje \\(x\\).",
        solution: "\\(V=\\pi\\int_0^4(\\sqrt{x})^2dx=\\pi\\int_0^4 xdx\\).",
        flashcard: {
          question: "En el método de discos, ¿qué se integra?",
          answer: "\\(\\pi\\) por el radio al cuadrado."
        }
      }
    ]
  },
  {
    id: "modulo-lineal",
    title: "Álgebra lineal inicial",
    summary: "Matrices, determinantes, inversa, sistemas lineales, núcleo e imagen en ejercicios básicos.",
    topics: [
      {
        id: "matrices-operaciones",
        title: "Matrices y operaciones",
        keywords: "matrices suma producto escalar multiplicacion",
        explanation:
          "Una matriz organiza números en filas y columnas. Se pueden sumar matrices del mismo tamaño, multiplicar por escalares y multiplicar matrices cuando las dimensiones internas coinciden.",
        formulas: [
          "\\[A_{m\\times n}+B_{m\\times n}\\]",
          "\\[(AB)_{m\\times p}\\ \\text{si}\\ A_{m\\times n},\\ B_{n\\times p}\\]",
          "\\[(AB)_{ij}=\\sum_k a_{ik}b_{kj}\\]"
        ],
        example: {
          prompt: "Si \\(A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\), calcular \\(2A\\).",
          steps: [
            "Multiplica cada entrada por \\(2\\).",
            "\\(2A=\\begin{pmatrix}2&4\\\\6&8\\end{pmatrix}\\).",
            "El tamaño de la matriz no cambia."
          ]
        },
        mistakes: [
          "Sumar matrices de distinto tamaño.",
          "Multiplicar matrices entrada a entrada cuando corresponde producto matricial.",
          "Olvidar revisar dimensiones."
        ],
        exercise: "Si \\(A\\) es \\(2\\times3\\) y \\(B\\) es \\(3\\times4\\), ¿qué tamaño tiene \\(AB\\)?",
        solution: "El producto existe y tiene tamaño \\(2\\times4\\).",
        flashcard: {
          question: "¿Cuándo existe el producto \\(AB\\)?",
          answer: "Cuando las columnas de \\(A\\) coinciden con las filas de \\(B\\)."
        }
      },
      {
        id: "determinantes",
        title: "Determinantes",
        keywords: "determinante matriz 2x2 invertibilidad",
        explanation:
          "El determinante resume información importante de una matriz cuadrada. En \\(2\\times2\\), permite saber si la matriz es invertible.",
        formulas: [
          "\\[\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc\\]",
          "\\[\\det(A)\\ne0\\Rightarrow A\\ \\text{invertible}\\]",
          "\\[\\det(A)=0\\Rightarrow A\\ \\text{singular}\\]"
        ],
        example: {
          prompt: "Calcular \\(\\det\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}\\).",
          steps: [
            "Usa \\(ad-bc\\).",
            "\\(2\\cdot3-1\\cdot5=6-5=1\\).",
            "Como el determinante no es cero, la matriz es invertible."
          ]
        },
        mistakes: [
          "Calcular \\(ac-bd\\) en vez de \\(ad-bc\\).",
          "Aplicar determinante a matrices no cuadradas.",
          "Olvidar el signo negativo del producto cruzado."
        ],
        exercise: "Calcula \\(\\det\\begin{pmatrix}1&4\\\\2&8\\end{pmatrix}\\).",
        solution: "\\(1\\cdot8-4\\cdot2=8-8=0\\).",
        flashcard: {
          question: "¿Qué indica \\(\\det(A)=0\\)?",
          answer: "Que la matriz cuadrada no es invertible."
        }
      },
      {
        id: "matriz-inversa",
        title: "Matriz inversa",
        keywords: "matriz inversa 2x2 identidad",
        explanation:
          "La inversa de una matriz cuadrada \\(A\\) es una matriz \\(A^{-1}\\) que cumple \\(AA^{-1}=I\\). Para matrices \\(2\\times2\\), existe una fórmula directa si el determinante no es cero.",
        formulas: [
          "\\[AA^{-1}=A^{-1}A=I\\]",
          "\\[A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\\]",
          "\\[ad-bc\\ne0\\]"
        ],
        example: {
          prompt: "Invertir \\(A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\).",
          steps: [
            "Determinante: \\(1\\cdot4-2\\cdot3=-2\\).",
            "Aplica la fórmula: \\(A^{-1}=\\frac1{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}\\).",
            "Resultado: \\(\\begin{pmatrix}-2&1\\\\\\frac32&-\\frac12\\end{pmatrix}\\)."
          ]
        },
        mistakes: [
          "Intentar invertir una matriz con determinante cero.",
          "No cambiar signos en las posiciones correctas.",
          "Olvidar multiplicar toda la matriz por \\(1/\\det(A)\\)."
        ],
        exercise: "¿Tiene inversa \\(\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}\\)?",
        solution: "No, porque su determinante es \\(1\\cdot4-2\\cdot2=0\\).",
        flashcard: {
          question: "¿Qué condición debe cumplir una matriz \\(2\\times2\\) para tener inversa?",
          answer: "Su determinante debe ser distinto de cero."
        }
      },
      {
        id: "sistemas-matrices",
        title: "Sistemas lineales con matrices",
        keywords: "sistemas lineales matrices ax b eliminacion",
        explanation:
          "Un sistema lineal puede escribirse como \\(Ax=b\\). Esto permite usar matrices, eliminación o inversa para resolver.",
        formulas: [
          "\\[Ax=b\\]",
          "\\[x=A^{-1}b\\quad \\text{si } A^{-1}\\ \\text{existe}\\]",
          "\\[\\text{Matriz aumentada: }[A|b]\\]"
        ],
        example: {
          prompt: "Resolver \\(\\begin{cases}x+y=5\\\\x-y=1\\end{cases}\\).",
          steps: [
            "Suma ambas ecuaciones: \\(2x=6\\Rightarrow x=3\\).",
            "Sustituye en \\(x+y=5\\): \\(3+y=5\\Rightarrow y=2\\).",
            "Solución: \\((3,2)\\)."
          ]
        },
        mistakes: [
          "No mantener el orden de variables al construir \\(A\\).",
          "Usar inversa aunque el determinante sea cero.",
          "Confundir filas con columnas en la matriz aumentada."
        ],
        exercise: "Escribe en forma \\(Ax=b\\): \\(2x+y=7\\), \\(x-3y=0\\).",
        solution: "\\(A=\\begin{pmatrix}2&1\\\\1&-3\\end{pmatrix}\\), \\(x=\\begin{pmatrix}x\\\\y\\end{pmatrix}\\), \\(b=\\begin{pmatrix}7\\\\0\\end{pmatrix}\\).",
        flashcard: {
          question: "¿Qué representa \\(b\\) en \\(Ax=b\\)?",
          answer: "El vector de términos independientes."
        }
      },
      {
        id: "nucleo-imagen",
        title: "Núcleo e imagen de una transformación lineal básica",
        keywords: "nucleo imagen transformacion lineal matriz kernel rango",
        explanation:
          "El núcleo contiene los vectores que se envían al vector cero. La imagen contiene todos los vectores que se pueden obtener como salida.",
        formulas: [
          "\\[\\ker(A)=\\{x:Ax=0\\}\\]",
          "\\[\\operatorname{Im}(A)=\\{Ax:x\\in\\mathbb{R}^n\\}\\]",
          "\\[\\text{Columnas pivote ayudan a describir la imagen.}\\]"
        ],
        example: {
          prompt: "Para \\(A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}\\), describir núcleo e imagen.",
          steps: [
            "\\(A\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}x\\\\0\\end{pmatrix}\\).",
            "Para el núcleo, exige \\(x=0\\); \\(y\\) queda libre.",
            "\\(\\ker(A)=\\{(0,y):y\\in\\mathbb{R}\\}\\). La imagen es \\(\\{(x,0):x\\in\\mathbb{R}\\}\\)."
          ]
        },
        mistakes: [
          "Confundir núcleo con imagen.",
          "Olvidar que el núcleo se obtiene resolviendo \\(Ax=0\\).",
          "Describir la imagen usando filas cuando se piden columnas generadoras."
        ],
        exercise: "Para la misma matriz, ¿el vector \\((0,3)\\) está en el núcleo?",
        solution: "Sí, porque \\(A(0,3)=(0,0)\\).",
        flashcard: {
          question: "¿Cómo se encuentra el núcleo de una matriz?",
          answer: "Resolviendo el sistema homogéneo \\(Ax=0\\)."
        }
      }
    ]
  },
  {
    id: "modulo-diferenciales",
    title: "Ecuaciones diferenciales introductorias",
    summary: "Primer orden, variables separables, lineales, coeficientes constantes, variación de parámetros y Laplace básico.",
    topics: [
      {
        id: "primer-orden",
        title: "Ecuaciones de primer orden",
        keywords: "ecuaciones diferenciales primer orden solucion general",
        explanation:
          "Una ecuación diferencial relaciona una función desconocida con sus derivadas. En primer orden aparece la primera derivada \\(y'\\).",
        formulas: [
          "\\[y'=f(x,y)\\]",
          "\\[\\frac{dy}{dx}=f(x,y)\\]",
          "\\[\\text{Solución general suele incluir una constante }C.\\]"
        ],
        example: {
          prompt: "Resolver \\(y'=2x\\).",
          steps: [
            "Integra ambos lados respecto de \\(x\\).",
            "\\(y=\\int2x dx=x^2+C\\).",
            "La solución general es \\(y=x^2+C\\)."
          ]
        },
        mistakes: [
          "Olvidar la constante de integración.",
          "Tratar \\(y'\\) como variable aislada sin integrar.",
          "Confundir solución general con solución particular."
        ],
        exercise: "Resuelve \\(y'=3x^2\\).",
        solution: "\\(y=x^3+C\\).",
        flashcard: {
          question: "¿Qué aparece en la solución general de una ecuación diferencial simple?",
          answer: "Una constante arbitraria \\(C\\)."
        }
      },
      {
        id: "variables-separables",
        title: "Variables separables",
        keywords: "variables separables ecuaciones diferenciales integrar",
        explanation:
          "Una ecuación es separable si se puede escribir dejando los términos con \\(y\\) a un lado y los términos con \\(x\\) al otro.",
        formulas: [
          "\\[\\frac{dy}{dx}=g(x)h(y)\\]",
          "\\[\\frac{1}{h(y)}dy=g(x)dx\\]",
          "\\[\\int \\frac{1}{h(y)}dy=\\int g(x)dx\\]"
        ],
        example: {
          prompt: "Resolver \\(\\frac{dy}{dx}=xy\\).",
          steps: [
            "Separa: \\(\\frac1y dy=x dx\\).",
            "Integra: \\(\\ln|y|=\\frac{x^2}{2}+C\\).",
            "Despeja: \\(y=Ce^{x^2/2}\\)."
          ]
        },
        mistakes: [
          "No separar correctamente \\(x\\) e \\(y\\).",
          "Olvidar valor absoluto en \\(\\ln|y|\\).",
          "Usar la misma constante antes y después de exponenciar sin ajustar."
        ],
        exercise: "Separa \\(\\frac{dy}{dx}=3xy\\).",
        solution: "\\(\\frac1y dy=3x dx\\). Luego \\(\\ln|y|=\\frac32x^2+C\\).",
        flashcard: {
          question: "¿Qué significa que una ecuación sea separable?",
          answer: "Que se pueden reunir términos de \\(y\\) con \\(dy\\) y términos de \\(x\\) con \\(dx\\)."
        }
      },
      {
        id: "polinomio-caracteristico",
        title: "Polinomio característico",
        keywords: "ecuaciones diferenciales segundo orden coeficientes constantes polinomio caracteristico",
        explanation:
          "En ecuaciones lineales homogéneas con coeficientes constantes, se prueba una solución de la forma \\(e^{rx}\\). Eso genera el polinomio característico.",
        formulas: [
          "\\[ay''+by'+cy=0\\]",
          "\\[ar^2+br+c=0\\]",
          "\\[r_1,r_2\\ \\text{reales distintos}\\Rightarrow y=C_1e^{r_1x}+C_2e^{r_2x}\\]"
        ],
        example: {
          prompt: "Resolver \\(y''-3y'+2y=0\\).",
          steps: [
            "Polinomio característico: \\(r^2-3r+2=0\\).",
            "Factoriza: \\((r-1)(r-2)=0\\), entonces \\(r=1,2\\).",
            "Solución: \\(y=C_1e^x+C_2e^{2x}\\)."
          ]
        },
        mistakes: [
          "Escribir mal los coeficientes del polinomio.",
          "Olvidar dos constantes en ecuaciones de segundo orden.",
          "Usar fórmula de raíces sin revisar factorización simple."
        ],
        exercise: "Plantea el polinomio característico de \\(y''+5y'+6y=0\\).",
        solution: "\\(r^2+5r+6=0\\).",
        flashcard: {
          question: "¿Qué se prueba para obtener el polinomio característico?",
          answer: "Una solución de la forma \\(e^{rx}\\)."
        }
      },
      {
        id: "coeficientes-indeterminados",
        title: "Coeficientes indeterminados",
        keywords: "coeficientes indeterminados particular no homogenea",
        explanation:
          "El método de coeficientes indeterminados busca una solución particular proponiendo una forma parecida al término no homogéneo.",
        formulas: [
          "\\[y=y_h+y_p\\]",
          "\\[ay''+by'+cy=g(x)\\]",
          "\\[g(x)=P_n(x)\\Rightarrow y_p\\ \\text{suele ser un polinomio de grado }n\\]"
        ],
        example: {
          prompt: "Para \\(y''-y=3\\), proponer una forma para \\(y_p\\).",
          steps: [
            "El término derecho es constante.",
            "Propón \\(y_p=A\\).",
            "Sustituyendo: \\(0-A=3\\Rightarrow A=-3\\)."
          ]
        },
        mistakes: [
          "No sumar la solución homogénea al final.",
          "Proponer una forma que ya está en la solución homogénea sin ajustar.",
          "Olvidar sustituir para encontrar los coeficientes."
        ],
        exercise: "Para \\(y''+y=x\\), ¿qué forma inicial podrías proponer para \\(y_p\\)?",
        solution: "Como el lado derecho es lineal, una forma razonable es \\(y_p=Ax+B\\).",
        flashcard: {
          question: "¿Cómo se arma la solución total en una ecuación no homogénea?",
          answer: "Como \\(y=y_h+y_p\\)."
        }
      },
      {
        id: "variacion-parametros",
        title: "Variación de parámetros",
        keywords: "variacion parametros ecuaciones diferenciales solucion particular",
        explanation:
          "La variación de parámetros busca una solución particular usando las soluciones de la homogénea, pero permitiendo que sus coeficientes sean funciones.",
        formulas: [
          "\\[y_p=u_1(x)y_1(x)+u_2(x)y_2(x)\\]",
          "\\[W=y_1y_2'-y_1'y_2\\]",
          "\\[W\\ne0\\ \\text{permite aplicar el método en segundo orden.}\\]"
        ],
        example: {
          prompt: "Si \\(y_1=e^x\\), \\(y_2=e^{-x}\\), escribir la forma de \\(y_p\\).",
          steps: [
            "Usa las soluciones homogéneas como base.",
            "Permite coeficientes variables: \\(u_1(x)\\) y \\(u_2(x)\\).",
            "La forma es \\(y_p=u_1(x)e^x+u_2(x)e^{-x}\\)."
          ]
        },
        mistakes: [
          "Confundir variación de parámetros con coeficientes constantes.",
          "No verificar independencia de \\(y_1\\) y \\(y_2\\).",
          "Perder el Wronskiano en las fórmulas."
        ],
        exercise: "Con \\(y_1=\\cos x\\), \\(y_2=\\sin x\\), escribe una forma de \\(y_p\\).",
        solution: "\\(y_p=u_1(x)\\cos x+u_2(x)\\sin x\\).",
        flashcard: {
          question: "¿Qué se vuelve variable en la variación de parámetros?",
          answer: "Los coeficientes de la combinación lineal de soluciones homogéneas."
        }
      },
      {
        id: "laplace-basico",
        title: "Transformada de Laplace básica",
        keywords: "laplace transformada ecuaciones diferenciales iniciales",
        explanation:
          "La transformada de Laplace convierte funciones de \\(t\\) en funciones de \\(s\\). En ecuaciones diferenciales, ayuda a incorporar condiciones iniciales y transformar derivadas en expresiones algebraicas.",
        formulas: [
          "\\[\\mathcal{L}\\{1\\}=\\frac1s\\]",
          "\\[\\mathcal{L}\\{e^{at}\\}=\\frac1{s-a}\\]",
          "\\[\\mathcal{L}\\{y'\\}=sY(s)-y(0)\\]"
        ],
        example: {
          prompt: "Calcular \\(\\mathcal{L}\\{3\\}\\).",
          steps: [
            "Usa linealidad de la transformada.",
            "\\(\\mathcal{L}\\{3\\}=3\\mathcal{L}\\{1\\}\\).",
            "Resultado: \\(\\frac3s\\)."
          ]
        },
        mistakes: [
          "Olvidar condiciones iniciales al transformar derivadas.",
          "Confundir variable \\(t\\) con variable \\(s\\).",
          "No usar linealidad para constantes multiplicativas."
        ],
        exercise: "Calcula \\(\\mathcal{L}\\{2e^{5t}\\}\\).",
        solution: "\\(2\\mathcal{L}\\{e^{5t}\\}=\\frac{2}{s-5}\\).",
        flashcard: {
          question: "¿Cuál es \\(\\mathcal{L}\\{y'\\}\\)?",
          answer: "\\(sY(s)-y(0)\\)."
        }
      }
    ]
  }
];

const cheatsheet = [
  { title: "Cuadratica", body: "\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\), \\(\\Delta=b^2-4ac\\)." },
  { title: "Logaritmo", body: "\\(\\log_b(a)=c\\Longleftrightarrow b^c=a\\). Producto suma, cociente resta, potencia baja." },
  { title: "Sistemas", body: "Eliminacion: alinea terminos, anula una variable y sustituye en una ecuacion original." },
  { title: "Intervalos", body: "\\([a,b]\\) incluye extremos, \\((a,b)\\) no. El infinito siempre usa parentesis." },
  { title: "Valor absoluto", body: "\\(|A|<k\\Rightarrow-k<A<k\\). \\(|A|>k\\Rightarrow A<-k\\) o \\(A>k\\)." },
  { title: "Racionales", body: "Puntos criticos: ceros del numerador y denominador. El denominador nunca se incluye." },
  { title: "Grados a radianes", body: "\\(180^\\circ=\\pi\\). Multiplica grados por \\(\\frac{\\pi}{180}\\)." },
  { title: "Razones", body: "\\(\\sin=\\frac{opuesto}{hipotenusa}\\), \\(\\cos=\\frac{adyacente}{hipotenusa}\\), \\(\\tan=\\frac{opuesto}{adyacente}\\)." },
  { title: "Pitagorica", body: "\\(\\sin^2x+\\cos^2x=1\\). Tambien \\(1+\\tan^2x=\\sec^2x\\)." },
  { title: "Angulo doble", body: "\\(\\sin2x=2\\sin x\\cos x\\), \\(\\cos2x=\\cos^2x-\\sin^2x\\)." },
  { title: "Angulo medio", body: "\\(\\sin\\frac{x}{2}=\\pm\\sqrt{\\frac{1-\\cos x}{2}}\\), \\(\\cos\\frac{x}{2}=\\pm\\sqrt{\\frac{1+\\cos x}{2}}\\)." },
  { title: "Prostafaresis", body: "\\(\\sin A+\\sin B=2\\sin\\frac{A+B}{2}\\cos\\frac{A-B}{2}\\)." },
  { title: "Dominio", body: "Denominador distinto de cero, raíces pares con radicando \\(\\ge0\\), logaritmos con argumento \\(>0\\)." },
  { title: "Límites", body: "\\(\\lim_{x\\to a}f(x)=L\\) describe tendencia. Si los laterales no coinciden, el límite no existe." },
  { title: "Derivadas", body: "\\((x^n)'=nx^{n-1}\\), \\((uv)'=u'v+uv'\\), regla de cadena: \\((f\\circ g)'=f'(g)g'\\)." },
  { title: "Integrales", body: "\\(\\int x^n dx=\\frac{x^{n+1}}{n+1}+C\\). Definida: \\(\\int_a^b f=F(b)-F(a)\\)." },
  { title: "Matrices", body: "\\(\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc\\). Si \\(\\det(A)\\ne0\\), \\(A\\) tiene inversa." },
  { title: "Ecuaciones diferenciales", body: "Separable: \\(\\frac{dy}{dx}=g(x)h(y)\\Rightarrow \\frac{1}{h(y)}dy=g(x)dx\\)." }
];

const practice = [
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Cuadratica por factorizacion",
    difficulty: "Basico",
    question: "Resuelve \\(x^2-5x+6=0\\).",
    solution: "Factoriza: \\((x-2)(x-3)=0\\). Entonces \\(x=2\\) o \\(x=3\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Formula general",
    difficulty: "Medio",
    question: "Resuelve \\(2x^2+x-6=0\\) con formula general.",
    solution: "\\(a=2,b=1,c=-6\\). \\(\\Delta=1-4(2)(-6)=49\\). \\(x=\\frac{-1\\pm7}{4}\\), luego \\(x=\\frac32\\) o \\(x=-2\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Discriminante",
    difficulty: "Basico",
    question: "Determina cuantas raices reales tiene \\(x^2+4x+8=0\\).",
    solution: "\\(\\Delta=4^2-4(1)(8)=16-32=-16\\). Como \\(\\Delta<0\\), no tiene raices reales."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Logaritmo directo",
    difficulty: "Basico",
    question: "Calcula \\(\\log_4(64)\\).",
    solution: "Busca el exponente: \\(4^3=64\\). Por lo tanto, \\(\\log_4(64)=3\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Ecuacion logaritmica",
    difficulty: "Medio",
    question: "Resuelve \\(\\log_3(x+2)=2\\).",
    solution: "Pasa a forma exponencial: \\(x+2=3^2=9\\). Entonces \\(x=7\\). Verifica dominio: \\(x+2>0\\), sirve."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Sistema 2x2",
    difficulty: "Medio",
    question: "Resuelve \\(\\begin{cases}3x+y=11\\\\x-y=1\\end{cases}\\).",
    solution: "Suma: \\(4x=12\\), entonces \\(x=3\\). Sustituye en \\(x-y=1\\): \\(3-y=1\\), luego \\(y=2\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Planteo",
    difficulty: "Medio",
    question: "Dos numeros suman 18 y su diferencia es 4. Encuentra los numeros.",
    solution: "Sea \\(x+y=18\\) y \\(x-y=4\\). Sumando: \\(2x=22\\), \\(x=11\\). Luego \\(y=7\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Intervalos",
    difficulty: "Basico",
    question: "Escribe \\(-3<x\\le2\\) en notacion de intervalo.",
    solution: "El \\(-3\\) no se incluye y el \\(2\\) si se incluye. Intervalo: \\((-3,2]\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Lineal simple",
    difficulty: "Basico",
    question: "Resuelve \\(5x-7<18\\).",
    solution: "\\(5x<25\\), entonces \\(x<5\\). Intervalo: \\((-\\infty,5)\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Signo al dividir",
    difficulty: "Basico",
    question: "Resuelve \\(-4x+3\\ge11\\).",
    solution: "\\(-4x\\ge8\\). Al dividir por \\(-4\\), invierte el signo: \\(x\\le-2\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Valor absoluto interior",
    difficulty: "Medio",
    question: "Resuelve \\(|x-3|<4\\).",
    solution: "\\(-4<x-3<4\\). Suma 3: \\(-1<x<7\\). Solucion: \\((-1,7)\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Valor absoluto exterior",
    difficulty: "Medio",
    question: "Resuelve \\(|2x+1|\\ge5\\).",
    solution: "\\(2x+1\\le-5\\) o \\(2x+1\\ge5\\). Entonces \\(x\\le-3\\) o \\(x\\ge2\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Cuadratica con signos",
    difficulty: "Medio",
    question: "Resuelve \\((x-4)(x+1)>0\\).",
    solution: "Puntos criticos: \\(-1\\) y \\(4\\). El producto es positivo fuera de las raices: \\((-\\infty,-1)\\cup(4,\\infty)\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Racional",
    difficulty: "Avanzado",
    question: "Resuelve \\(\\frac{x+2}{x-3}\\le0\\).",
    solution: "Puntos criticos: \\(-2\\) y \\(3\\). La expresion es negativa en \\((-2,3)\\). Incluye \\(-2\\) porque anula numerador y excluye \\(3\\). Solucion: \\([-2,3)\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Conversion a radianes",
    difficulty: "Basico",
    question: "Convierte \\(120^\\circ\\) a radianes.",
    solution: "\\(120\\cdot\\frac{\\pi}{180}=\\frac{2\\pi}{3}\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Angulo notable",
    difficulty: "Basico",
    question: "Calcula \\(\\sin60^\\circ-\\cos60^\\circ\\).",
    solution: "\\(\\sin60^\\circ=\\frac{\\sqrt3}{2}\\) y \\(\\cos60^\\circ=\\frac12\\). Resultado: \\(\\frac{\\sqrt3-1}{2}\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Triangulo rectangulo",
    difficulty: "Medio",
    question: "En un triangulo rectangulo, \\(\\theta=30^\\circ\\) y la hipotenusa mide 14. Halla el cateto opuesto.",
    solution: "\\(\\sin30^\\circ=\\frac{opuesto}{14}=\\frac12\\). Entonces \\(opuesto=7\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Elevacion",
    difficulty: "Medio",
    question: "Desde 10 m de un poste se ve la cima con \\(45^\\circ\\). Calcula la altura.",
    solution: "\\(\\tan45^\\circ=\\frac{h}{10}=1\\). Entonces \\(h=10\\) m."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Signo por cuadrante",
    difficulty: "Basico",
    question: "Indica el signo de \\(\\cos210^\\circ\\).",
    solution: "\\(210^\\circ\\) esta en QIII. En QIII, coseno es negativo."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Reduccion",
    difficulty: "Medio",
    question: "Calcula \\(\\sin300^\\circ\\).",
    solution: "\\(300^\\circ=360^\\circ-60^\\circ\\). Esta en QIV, seno negativo. Resultado: \\(-\\frac{\\sqrt3}{2}\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Paridad",
    difficulty: "Basico",
    question: "Simplifica \\(\\cos(-45^\\circ)\\).",
    solution: "Coseno es par: \\(\\cos(-x)=\\cos x\\). Entonces \\(\\cos(-45^\\circ)=\\frac{\\sqrt2}{2}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Identidad pitagorica",
    difficulty: "Basico",
    question: "Si \\(\\sin x=\\frac{5}{13}\\) y \\(x\\) esta en QI, halla \\(\\cos x\\).",
    solution: "\\(\\cos^2x=1-\\frac{25}{169}=\\frac{144}{169}\\). En QI es positivo: \\(\\cos x=\\frac{12}{13}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Suma de angulos",
    difficulty: "Medio",
    question: "Expresa \\(\\sin75^\\circ\\) usando suma de angulos.",
    solution: "\\(75^\\circ=45^\\circ+30^\\circ\\). \\(\\sin75=\\sin45\\cos30+\\cos45\\sin30=\\frac{\\sqrt6+\\sqrt2}{4}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Angulo doble",
    difficulty: "Basico",
    question: "Si \\(\\sin x=\\frac12\\) y \\(\\cos x=\\frac{\\sqrt3}{2}\\), calcula \\(\\sin2x\\).",
    solution: "\\(\\sin2x=2\\sin x\\cos x=2\\cdot\\frac12\\cdot\\frac{\\sqrt3}{2}=\\frac{\\sqrt3}{2}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Coseno doble",
    difficulty: "Medio",
    question: "Calcula \\(\\cos(2x)\\) si \\(\\cos x=\\frac35\\) y \\(x\\) esta en QI.",
    solution: "Usa \\(\\cos2x=2\\cos^2x-1\\). Entonces \\(2\\cdot\\frac{9}{25}-1=\\frac{18}{25}-\\frac{25}{25}=-\\frac7{25}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Angulo medio",
    difficulty: "Avanzado",
    question: "Expresa \\(\\cos15^\\circ\\) con formula de angulo medio.",
    solution: "\\(15^\\circ=\\frac{30^\\circ}{2}\\). \\(\\cos15^\\circ=\\sqrt{\\frac{1+\\cos30^\\circ}{2}}=\\frac{\\sqrt{2+\\sqrt3}}{2}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Angulo triple",
    difficulty: "Avanzado",
    question: "Usa \\(\\sin3x=3\\sin x-4\\sin^3x\\) con \\(x=30^\\circ\\).",
    solution: "\\(\\sin90^\\circ=3\\cdot\\frac12-4\\left(\\frac12\\right)^3=\\frac32-\\frac12=1\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Prostafaresis",
    difficulty: "Medio",
    question: "Transforma \\(\\sin80^\\circ+\\sin40^\\circ\\).",
    solution: "\\(2\\sin\\left(\\frac{120^\\circ}{2}\\right)\\cos\\left(\\frac{40^\\circ}{2}\\right)=2\\sin60^\\circ\\cos20^\\circ=\\sqrt3\\cos20^\\circ\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Dominio con raíz y denominador",
    difficulty: "Medio",
    question: "Encuentra el dominio de \\(f(x)=\\frac{\\sqrt{x+1}}{x-4}\\).",
    solution: "La raíz exige \\(x+1\\ge0\\Rightarrow x\\ge-1\\). El denominador exige \\(x\\ne4\\). Dominio: \\([-1,4)\\cup(4,\\infty)\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Composición",
    difficulty: "Básico",
    question: "Si \\(f(x)=x+3\\) y \\(g(x)=2x\\), calcula \\((g\\circ f)(4)\\).",
    solution: "\\(f(4)=7\\). Luego \\(g(7)=14\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Indeterminación removible",
    difficulty: "Medio",
    question: "Calcula \\(\\lim_{x\\to1}\\frac{x^2-1}{x-1}\\).",
    solution: "Factoriza \\((x-1)(x+1)\\), simplifica y evalúa: \\(1+1=2\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Límite al infinito",
    difficulty: "Medio",
    question: "Calcula \\(\\lim_{x\\to\\infty}\\frac{4x^2-x}{2x^2+5}\\).",
    solution: "Los grados son iguales. El límite es el cociente de coeficientes líderes: \\(4/2=2\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Regla de potencia",
    difficulty: "Básico",
    question: "Deriva \\(f(x)=7x^4-3x^2+8\\).",
    solution: "\\(f'(x)=28x^3-6x\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Regla de la cadena",
    difficulty: "Medio",
    question: "Deriva \\(y=(5x-2)^4\\).",
    solution: "\\(y'=4(5x-2)^3\\cdot5=20(5x-2)^3\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Integral indefinida",
    difficulty: "Básico",
    question: "Calcula \\(\\int(6x^2+4)dx\\).",
    solution: "\\(2x^3+4x+C\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Integral definida",
    difficulty: "Medio",
    question: "Calcula \\(\\int_0^2 3x^2dx\\).",
    solution: "Antiderivada \\(x^3\\). Evalúa: \\(2^3-0=8\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Determinante 2x2",
    difficulty: "Básico",
    question: "Calcula \\(\\det\\begin{pmatrix}3&1\\\\2&5\\end{pmatrix}\\).",
    solution: "\\(3\\cdot5-1\\cdot2=15-2=13\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Tamaño de producto",
    difficulty: "Básico",
    question: "Si \\(A\\) es \\(3\\times2\\) y \\(B\\) es \\(2\\times5\\), ¿qué tamaño tiene \\(AB\\)?",
    solution: "El producto existe porque coinciden las dimensiones internas. El resultado es \\(3\\times5\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Primer orden directa",
    difficulty: "Básico",
    question: "Resuelve \\(y'=4x^3\\).",
    solution: "Integra: \\(y=x^4+C\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Variables separables",
    difficulty: "Medio",
    question: "Separa \\(\\frac{dy}{dx}=2xy\\).",
    solution: "\\(\\frac1y dy=2x dx\\). Al integrar: \\(\\ln|y|=x^2+C\\)."
  }
];

practice.push(
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Propiedades de logaritmos",
    difficulty: "Medio",
    question: "Expande \\(\\log_2\\left(\\frac{8x^3}{y}\\right)\\), con \\(x>0\\), \\(y>0\\).",
    solution: "\\(\\log_2(8)+\\log_2(x^3)-\\log_2(y)=3+3\\log_2x-\\log_2y\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Ecuacion exponencial",
    difficulty: "Medio",
    question: "Resuelve \\(2^{3x-1}=16\\).",
    solution: "Como \\(16=2^4\\), se igualan exponentes: \\(3x-1=4\\). Entonces \\(x=\\frac53\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    title: "Sistema 3x3",
    difficulty: "Avanzado",
    question: "Resuelve \\(\\begin{cases}x+y+z=6\\\\2x-y+z=3\\\\x+2y-z=2\\end{cases}\\).",
    solution: "La solucion es \\((x,y,z)=(1,2,3)\\). Verificacion: \\(1+2+3=6\\), \\(2-2+3=3\\), \\(1+4-3=2\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Union e interseccion",
    difficulty: "Basico",
    question: "Si \\(A=(-\\infty,3]\\) y \\(B=(1,6)\\), encuentra \\(A\\cap B\\).",
    solution: "La interseccion contiene los valores comunes: mayores que \\(1\\) y hasta \\(3\\) incluido. Resultado: \\((1,3]\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Valor absoluto con dos ramas",
    difficulty: "Medio",
    question: "Resuelve \\(|3x-2|>7\\).",
    solution: "\\(3x-2<-7\\) o \\(3x-2>7\\). Entonces \\(x<-\\frac53\\) o \\(x>3\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    title: "Racional con tabla de signos",
    difficulty: "Avanzado",
    question: "Resuelve \\(\\frac{(x-1)(x+4)}{x-2}\\ge0\\).",
    solution: "Puntos criticos: \\(-4\\), \\(1\\), \\(2\\). Signos por intervalos: negativo, positivo, negativo, positivo. Incluye \\(-4\\) y \\(1\\), excluye \\(2\\). Solucion: \\([-4,1]\\cup(2,\\infty)\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Conversion mixta",
    difficulty: "Basico",
    question: "Convierte \\(\\frac{7\\pi}{6}\\) a grados.",
    solution: "\\(\\frac{7\\pi}{6}\\cdot\\frac{180^\\circ}{\\pi}=210^\\circ\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Angulo de depresion",
    difficulty: "Medio",
    question: "Desde una torre de 30 m se observa un objeto con angulo de depresion de \\(60^\\circ\\). Calcula la distancia horizontal.",
    solution: "El angulo de depresion coincide con el de elevacion. \\(\\tan60^\\circ=\\frac{30}{d}\\). Entonces \\(d=\\frac{30}{\\sqrt3}=10\\sqrt3\\) m."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    title: "Reduccion y signo",
    difficulty: "Medio",
    question: "Calcula \\(\\cos240^\\circ\\).",
    solution: "\\(240^\\circ=180^\\circ+60^\\circ\\), esta en QIII y coseno es negativo. Resultado: \\(-\\frac12\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Coseno de suma",
    difficulty: "Medio",
    question: "Calcula \\(\\cos105^\\circ\\) usando \\(60^\\circ+45^\\circ\\).",
    solution: "\\(\\cos(60+45)=\\cos60\\cos45-\\sin60\\sin45=\\frac{\\sqrt2}{4}-\\frac{\\sqrt6}{4}=\\frac{\\sqrt2-\\sqrt6}{4}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Identidad derivada",
    difficulty: "Medio",
    question: "Simplifica \\(\\sec^2x-\\tan^2x\\).",
    solution: "Desde \\(1+\\tan^2x=\\sec^2x\\), se obtiene \\(\\sec^2x-\\tan^2x=1\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    title: "Producto a suma",
    difficulty: "Avanzado",
    question: "Transforma \\(\\sin40^\\circ\\cos20^\\circ\\) en suma.",
    solution: "\\(\\sin A\\cos B=\\frac12[\\sin(A+B)+\\sin(A-B)]\\). Resultado: \\(\\frac12(\\sin60^\\circ+\\sin20^\\circ)\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Dominio logaritmico",
    difficulty: "Medio",
    question: "Encuentra el dominio de \\(f(x)=\\log(x-5)\\).",
    solution: "El argumento debe ser positivo: \\(x-5>0\\Rightarrow x>5\\). Dominio: \\((5,\\infty)\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Inversa lineal",
    difficulty: "Basico",
    question: "Encuentra la inversa de \\(f(x)=4x+7\\).",
    solution: "Sea \\(y=4x+7\\). Intercambia: \\(x=4y+7\\). Entonces \\(y=\\frac{x-7}{4}\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Transformacion de parabola",
    difficulty: "Basico",
    question: "Describe \\(g(x)=2(x-1)^2-3\\) desde \\(f(x)=x^2\\).",
    solution: "Se desplaza 1 a la derecha, se estira verticalmente por factor 2 y baja 3. Vertice: \\((1,-3)\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Asintotas racionales",
    difficulty: "Medio",
    question: "Indica las asintotas de \\(h(x)=\\frac{3x-1}{x+4}\\).",
    solution: "Asintota vertical: \\(x=-4\\). Como los grados son iguales, asintota horizontal: \\(y=3\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Composicion algebraica",
    difficulty: "Medio",
    question: "Si \\(f(x)=x^2+1\\) y \\(g(x)=x-3\\), encuentra \\((f\\circ g)(x)\\).",
    solution: "\\((f\\circ g)(x)=f(x-3)=(x-3)^2+1\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Recorrido de cuadratica",
    difficulty: "Medio",
    question: "Encuentra el recorrido de \\(f(x)=(x-2)^2+5\\).",
    solution: "La parabola abre hacia arriba y su valor minimo es \\(5\\). Recorrido: \\([5,\\infty)\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Corte con eje y",
    difficulty: "Basico",
    question: "Encuentra el corte con el eje \\(y\\) de \\(f(x)=-2x+9\\).",
    solution: "El corte con el eje \\(y\\) ocurre en \\(x=0\\). Entonces \\(f(0)=9\\). Punto: \\((0,9)\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    title: "Evaluacion por tramos",
    difficulty: "Medio",
    question: "Si \\(f(x)=\\begin{cases}x+2,&x<1\\\\x^2,&x\\ge1\\end{cases}\\), calcula \\(f(0)\\) y \\(f(3)\\).",
    solution: "Como \\(0<1\\), \\(f(0)=0+2=2\\). Como \\(3\\ge1\\), \\(f(3)=3^2=9\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Factor comun",
    difficulty: "Medio",
    question: "Calcula \\(\\lim_{x\\to4}\\frac{x^2-16}{x-4}\\).",
    solution: "Factoriza \\((x-4)(x+4)\\), simplifica y evalua: \\(4+4=8\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Racional al infinito",
    difficulty: "Medio",
    question: "Calcula \\(\\lim_{x\\to\\infty}\\frac{5x^3-x}{2x^3+7}\\).",
    solution: "Los grados son iguales. El limite es el cociente de coeficientes lideres: \\(\\frac52\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Limites laterales",
    difficulty: "Medio",
    question: "Para \\(f(x)=\\begin{cases}2x,&x<1\\\\x+3,&x\\ge1\\end{cases}\\), estudia \\(\\lim_{x\\to1}f(x)\\).",
    solution: "Lateral izquierdo: \\(2\\). Lateral derecho: \\(4\\). Como no coinciden, el limite no existe."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Continuidad con parametro",
    difficulty: "Avanzado",
    question: "Si \\(f(x)=\\begin{cases}x+2,&x<3\\\\k,&x=3\\\\2x-1,&x>3\\end{cases}\\), ¿existe algun \\(k\\) que haga continua a \\(f\\) en \\(3\\)?",
    solution: "Lateral izquierdo: \\(5\\). Lateral derecho: \\(5\\). Para continuidad, \\(k=5\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Asintota vertical",
    difficulty: "Medio",
    question: "¿Que asintota vertical sugiere \\(f(x)=\\frac{1}{x-6}\\)?",
    solution: "El denominador se anula en \\(x=6\\), por lo que hay asintota vertical \\(x=6\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Racionalizacion",
    difficulty: "Avanzado",
    question: "Calcula \\(\\lim_{x\\to0}\\frac{\\sqrt{x+9}-3}{x}\\).",
    solution: "Multiplica por el conjugado: \\(\\frac{\\sqrt{x+9}-3}{x}\\cdot\\frac{\\sqrt{x+9}+3}{\\sqrt{x+9}+3}=\\frac{1}{\\sqrt{x+9}+3}\\). Al evaluar, da \\(\\frac16\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Continuidad polinomial",
    difficulty: "Basico",
    question: "Calcula \\(\\lim_{x\\to-2}(x^2+3x+1)\\).",
    solution: "Los polinomios son continuos. Sustituye: \\(4-6+1=-1\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    title: "Indeterminacion cubica",
    difficulty: "Medio",
    question: "Calcula \\(\\lim_{x\\to1}\\frac{x^3-1}{x-1}\\).",
    solution: "Factoriza \\(x^3-1=(x-1)(x^2+x+1)\\). Al simplificar y evaluar: \\(1+1+1=3\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Polinomio completo",
    difficulty: "Basico",
    question: "Deriva \\(f(x)=4x^5-3x^3+2x-8\\).",
    solution: "\\(f'(x)=20x^4-9x^2+2\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Regla del producto",
    difficulty: "Medio",
    question: "Deriva \\(y=(x^2+1)(3x-4)\\).",
    solution: "Usa \\((uv)'=u'v+uv'\\): \\(y'=2x(3x-4)+3(x^2+1)\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Regla del cociente",
    difficulty: "Medio",
    question: "Deriva \\(f(x)=\\frac{x^2+1}{x}\\).",
    solution: "Por cociente: \\(f'(x)=\\frac{2x\\cdot x-(x^2+1)}{x^2}=\\frac{x^2-1}{x^2}\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Cadena con raiz",
    difficulty: "Medio",
    question: "Deriva \\(y=\\sqrt{5x+1}\\).",
    solution: "Es \\((5x+1)^{1/2}\\). Entonces \\(y'=\\frac12(5x+1)^{-1/2}\\cdot5=\\frac{5}{2\\sqrt{5x+1}}\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Recta tangente",
    difficulty: "Medio",
    question: "Encuentra la recta tangente a \\(f(x)=x^2\\) en \\(x=2\\).",
    solution: "\\(f(2)=4\\), \\(f'(x)=2x\\), \\(f'(2)=4\\). Recta: \\(y-4=4(x-2)\\), es decir \\(y=4x-4\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Implicita",
    difficulty: "Avanzado",
    question: "Deriva implicitamente \\(x^2+xy+y^2=7\\).",
    solution: "\\(2x+(xy)' +2yy'=0\\). Como \\((xy)'=xy'+y\\), queda \\(2x+xy'+y+2yy'=0\\). Entonces \\(y'= -\\frac{2x+y}{x+2y}\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Punto critico",
    difficulty: "Medio",
    question: "Encuentra los puntos criticos de \\(f(x)=x^3-3x\\).",
    solution: "\\(f'(x)=3x^2-3=3(x^2-1)\\). Entonces \\(x=-1\\) y \\(x=1\\)."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    title: "Derivada trigonometrica",
    difficulty: "Medio",
    question: "Deriva \\(y=\\sin(4x)\\).",
    solution: "Por regla de la cadena: \\(y'=4\\cos(4x)\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Potencia general",
    difficulty: "Basico",
    question: "Calcula \\(\\int(5x^4-2x)dx\\).",
    solution: "\\(\\int5x^4dx=x^5\\) y \\(\\int-2xdx=-x^2\\). Resultado: \\(x^5-x^2+C\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Definida lineal",
    difficulty: "Basico",
    question: "Calcula \\(\\int_1^4 (2x+1)dx\\).",
    solution: "Antiderivada: \\(x^2+x\\). Evalua: \\((16+4)-(1+1)=18\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Sustitucion",
    difficulty: "Medio",
    question: "Calcula \\(\\int 6x(3x^2+1)^4dx\\).",
    solution: "Con \\(u=3x^2+1\\), \\(du=6x dx\\). Queda \\(\\int u^4du=\\frac{u^5}{5}+C=\\frac{(3x^2+1)^5}{5}+C\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Area entre curvas",
    difficulty: "Medio",
    question: "Plantea el area entre \\(y=4\\) y \\(y=x\\) en \\([0,2]\\).",
    solution: "La curva superior es \\(4\\). Area: \\(\\int_0^2(4-x)dx\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Integral exponencial",
    difficulty: "Basico",
    question: "Calcula \\(\\int 7e^x dx\\).",
    solution: "\\(7e^x+C\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Integral logaritmica",
    difficulty: "Medio",
    question: "Calcula \\(\\int \\frac{3}{x}dx\\).",
    solution: "\\(3\\ln|x|+C\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Volumen por discos",
    difficulty: "Medio",
    question: "Plantea el volumen al girar \\(y=2x\\), \\(0\\le x\\le1\\), alrededor del eje \\(x\\).",
    solution: "\\(V=\\pi\\int_0^1(2x)^2dx=4\\pi\\int_0^1x^2dx\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    title: "Integral neta",
    difficulty: "Medio",
    question: "Calcula \\(\\int_{-1}^{1}x^3dx\\).",
    solution: "La funcion es impar y el intervalo es simetrico, por lo que la integral vale \\(0\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Suma de matrices",
    difficulty: "Basico",
    question: "Suma \\(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}5&0\\\\-1&2\\end{pmatrix}\\).",
    solution: "Se suma entrada a entrada: \\(\\begin{pmatrix}6&2\\\\2&6\\end{pmatrix}\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Producto posible",
    difficulty: "Basico",
    question: "Si \\(A\\) es \\(4\\times3\\) y \\(B\\) es \\(3\\times2\\), ¿existe \\(AB\\) y de que tamano es?",
    solution: "Existe porque las dimensiones internas son \\(3\\) y \\(3\\). El resultado es \\(4\\times2\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Determinante singular",
    difficulty: "Basico",
    question: "Calcula \\(\\det\\begin{pmatrix}2&6\\\\1&3\\end{pmatrix}\\).",
    solution: "\\(2\\cdot3-6\\cdot1=0\\). La matriz no es invertible."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Inversa 2x2",
    difficulty: "Medio",
    question: "Encuentra \\(A^{-1}\\) para \\(A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\).",
    solution: "Determinante: \\(2\\cdot1-1\\cdot1=1\\). Entonces \\(A^{-1}=\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Sistema como matriz",
    difficulty: "Medio",
    question: "Escribe como \\(Ax=b\\): \\(x+2y=5\\), \\(3x-y=4\\).",
    solution: "\\(A=\\begin{pmatrix}1&2\\\\3&-1\\end{pmatrix}\\), \\(x=\\begin{pmatrix}x\\\\y\\end{pmatrix}\\), \\(b=\\begin{pmatrix}5\\\\4\\end{pmatrix}\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Nucleo simple",
    difficulty: "Medio",
    question: "Encuentra el nucleo de \\(A=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}\\).",
    solution: "\\(Ax=0\\) exige \\(x+y=0\\). Entonces \\(y=-x\\) y el nucleo es \\(\\{(t,-t):t\\in\\mathbb R\\}\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Independencia lineal",
    difficulty: "Medio",
    question: "¿Los vectores \\((1,0)\\) y \\((0,1)\\) son linealmente independientes?",
    solution: "Si \\(a(1,0)+b(0,1)=(0,0)\\), entonces \\((a,b)=(0,0)\\). Por eso son independientes."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    title: "Imagen por columnas",
    difficulty: "Avanzado",
    question: "Describe la imagen de \\(A=\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}\\).",
    solution: "Las columnas son multiplos de \\((1,0)\\). La imagen es \\(\\operatorname{span}\\{(1,0)\\}\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Integracion directa",
    difficulty: "Basico",
    question: "Resuelve \\(y'=5x^4\\).",
    solution: "Integra: \\(y=x^5+C\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Condicion inicial",
    difficulty: "Medio",
    question: "Resuelve \\(y'=2x\\), \\(y(0)=3\\).",
    solution: "Solucion general: \\(y=x^2+C\\). Como \\(y(0)=3\\), \\(C=3\\). Entonces \\(y=x^2+3\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Separable completa",
    difficulty: "Medio",
    question: "Resuelve \\(\\frac{dy}{dx}=4xy\\).",
    solution: "Separa: \\(\\frac1y dy=4x dx\\). Integra: \\(\\ln|y|=2x^2+C\\). Entonces \\(y=Ce^{2x^2}\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Caracteristico distinto",
    difficulty: "Medio",
    question: "Resuelve \\(y''-5y'+6y=0\\).",
    solution: "Caracteristico: \\(r^2-5r+6=(r-2)(r-3)=0\\). Solucion: \\(y=C_1e^{2x}+C_2e^{3x}\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Raiz repetida",
    difficulty: "Avanzado",
    question: "Da la forma general para \\(y''-4y'+4y=0\\).",
    solution: "Caracteristico: \\((r-2)^2=0\\). Con raiz repetida, \\(y=(C_1+C_2x)e^{2x}\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Coeficientes indeterminados",
    difficulty: "Medio",
    question: "Para \\(y''+y=5x^2\\), propone una forma de \\(y_p\\).",
    solution: "Como el lado derecho es polinomio de grado 2, una forma inicial es \\(y_p=Ax^2+Bx+C\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Laplace linealidad",
    difficulty: "Basico",
    question: "Calcula \\(\\mathcal L\\{4+2e^{3t}\\}\\).",
    solution: "Por linealidad: \\(\\mathcal L\\{4\\}+2\\mathcal L\\{e^{3t}\\}=\\frac4s+\\frac{2}{s-3}\\)."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    title: "Variacion de parametros",
    difficulty: "Avanzado",
    question: "Si \\(y_1=e^x\\) y \\(y_2=xe^x\\), escribe la forma de \\(y_p\\) para variacion de parametros.",
    solution: "La forma es \\(y_p=u_1(x)e^x+u_2(x)xe^x\\)."
  }
);

const quizQuestions = [
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    question: "En \\(ax^2+bx+c=0\\), ¿qué indica \\(\\Delta=b^2-4ac\\)?",
    options: [
      "La cantidad y tipo de raices reales",
      "La pendiente de la recta",
      "El valor minimo de cualquier funcion",
      "La base de un logaritmo"
    ],
    correct: 0,
    feedback: "Correcto: si \\(\\Delta>0\\) hay dos raices reales, si \\(\\Delta=0\\) una doble y si \\(\\Delta<0\\) no hay raices reales."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    question: "\\(\\log_b(a)=c\\) equivale a:",
    options: ["\\(b^c=a\\)", "\\(a^b=c\\)", "\\(c^a=b\\)", "\\(b+a=c\\)"],
    correct: 0,
    feedback: "El logaritmo pregunta a que exponente se eleva la base: \\(\\log_b(a)=c\\Longleftrightarrow b^c=a\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    question: "Si \\(\\begin{cases}2x+y=7\\\\x-y=2\\end{cases}\\), ¿cuál es la solución?",
    options: ["\\((3,1)\\)", "\\((1,3)\\)", "\\((2,3)\\)", "\\((4,-1)\\)"],
    correct: 0,
    feedback: "Al sumar las ecuaciones queda \\(3x=9\\), luego \\(x=3\\). Sustituyendo, \\(y=1\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    question: "Al dividir una desigualdad por un numero negativo, se debe:",
    options: [
      "Invertir el signo de desigualdad",
      "Mantener siempre el mismo signo",
      "Cambiar la desigualdad por una igualdad",
      "Eliminar la variable"
    ],
    correct: 0,
    feedback: "Al multiplicar o dividir por un numero negativo, \\(<\\) cambia a \\(>\\), y \\(\\le\\) cambia a \\(\\ge\\)."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    question: "En \\(\\frac{x-2}{x+1}\\ge0\\), ¿cuál valor nunca puede incluirse?",
    options: ["\\(x=-1\\)", "\\(x=2\\)", "\\(x=0\\)", "\\(x=3\\)"],
    correct: 0,
    feedback: "\\(x=-1\\) anula el denominador, por eso se excluye siempre."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    question: "La solucion de \\(|2x-1|\\le5\\) es:",
    options: ["\\([-2,3]\\)", "\\(( -\\infty,-2)\\cup(3,\\infty)\\)", "\\([2,5]\\)", "\\((-2,3)\\)"],
    correct: 0,
    feedback: "Se transforma en \\(-5\\le2x-1\\le5\\). Al resolver queda \\(-2\\le x\\le3\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    question: "¿Cuánto vale \\(\\sin30^\\circ\\)?",
    options: ["\\(\\frac12\\)", "\\(\\frac{\\sqrt2}{2}\\)", "\\(\\frac{\\sqrt3}{2}\\)", "\\(1\\)"],
    correct: 0,
    feedback: "En la tabla de angulos notables, \\(\\sin30^\\circ=\\frac12\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    question: "Para relacionar altura y distancia horizontal en elevacion se usa normalmente:",
    options: ["Tangente", "Coseno", "Secante", "Cotangente solamente"],
    correct: 0,
    feedback: "\\(\\tan\\theta=\\frac{altura}{distancia\\ horizontal}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    question: "¿Cuál es la identidad pitagórica fundamental?",
    options: [
      "\\(\\sin^2x+\\cos^2x=1\\)",
      "\\(\\sin x+\\cos x=1\\)",
      "\\(\\tan x=\\sin x\\cos x\\)",
      "\\(\\cos^2x-\\sin^2x=1\\)"
    ],
    correct: 0,
    feedback: "La identidad base es \\(\\sin^2x+\\cos^2x=1\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    question: "La formula correcta de angulo doble para seno es:",
    options: ["\\(\\sin(2x)=2\\sin x\\cos x\\)", "\\(\\sin(2x)=2\\sin x\\)", "\\(\\sin(2x)=\\sin^2x\\)", "\\(\\sin(2x)=\\cos^2x-\\sin^2x\\)"],
    correct: 0,
    feedback: "La formula correcta es \\(\\sin(2x)=2\\sin x\\cos x\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    question: "Una formula de prostafaresis transforma:",
    options: [
      "Sumas en productos o productos en sumas",
      "Ecuaciones lineales en cuadraticas",
      "Radianes en porcentajes",
      "Intervalos en matrices"
    ],
    correct: 0,
    feedback: "Prostafaresis sirve para convertir sumas en productos o productos en sumas trigonometricas."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    question: "Para el dominio de \\(\\frac{1}{x-2}\\), que valor debe excluirse?",
    options: ["\\(x=2\\)", "\\(x=0\\)", "\\(x=-2\\)", "Ninguno"],
    correct: 0,
    feedback: "El denominador no puede ser cero; \\(x-2=0\\Rightarrow x=2\\)."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    question: "Si los limites laterales en \\(a\\) son distintos, entonces:",
    options: ["El limite bilateral no existe", "El limite vale cero", "La funcion es continua", "Siempre hay asintota horizontal"],
    correct: 0,
    feedback: "Para que exista el limite bilateral, ambos laterales deben coincidir."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    question: "La derivada de \\((3x+1)^5\\) es:",
    options: ["\\(15(3x+1)^4\\)", "\\(5(3x+1)^4\\)", "\\((3x+1)^4\\)", "\\(15(3x+1)^5\\)"],
    correct: 0,
    feedback: "Por regla de la cadena: \\(5(3x+1)^4\\cdot3=15(3x+1)^4\\)."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    question: "La integral indefinida \\(\\int 2x\\,dx\\) es:",
    options: ["\\(x^2+C\\)", "\\(2+C\\)", "\\(2x^2+C\\)", "\\(x+C\\)"],
    correct: 0,
    feedback: "Se suma uno al exponente y se divide por el nuevo exponente: \\(2\\cdot\\frac{x^2}{2}=x^2\\)."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    question: "Para \\(A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\), el determinante es:",
    options: ["\\(ad-bc\\)", "\\(ab-cd\\)", "\\(ac-bd\\)", "\\(a+b+c+d\\)"],
    correct: 0,
    feedback: "En una matriz \\(2\\times2\\), el determinante es producto diagonal principal menos producto diagonal secundaria."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    question: "Una ecuacion separable permite escribir:",
    options: ["Terminos con \\(y\\) junto a \\(dy\\) y terminos con \\(x\\) junto a \\(dx\\)", "Toda funcion como matriz", "Cualquier limite como derivada", "Una integral sin constante"],
    correct: 0,
    feedback: "Separar variables permite integrar cada lado con su variable correspondiente."
  }
];

quizQuestions.push(
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    question: "Si \\(2^{x}=32\\), entonces \\(x\\) vale:",
    options: ["\\(5\\)", "\\(4\\)", "\\(16\\)", "\\(30\\)"],
    correct: 0,
    feedback: "\\(32=2^5\\), por lo tanto \\(x=5\\)."
  },
  {
    moduleId: "modulo-algebra",
    moduleTitle: "Algebra y ecuaciones",
    question: "En un problema de planteo, el primer paso recomendable es:",
    options: ["Definir variables con significado", "Aplicar formula general", "Hacer una tabla de signos", "Cambiar a radianes"],
    correct: 0,
    feedback: "Definir variables evita traducir mal las condiciones del enunciado."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    question: "\\(|x-2|<5\\) se transforma en:",
    options: ["\\(-5<x-2<5\\)", "\\(x-2<-5\\) o \\(x-2>5\\)", "\\(x-2=5\\)", "\\(-5>x-2>5\\)"],
    correct: 0,
    feedback: "Cuando el valor absoluto es menor que una constante positiva, se usa una doble desigualdad."
  },
  {
    moduleId: "modulo-inecuaciones",
    moduleTitle: "Inecuaciones y signos",
    question: "En una tabla de signos para una fraccion racional, los ceros del denominador:",
    options: ["Siempre se excluyen", "Siempre se incluyen", "Se incluyen si hay \\(\\le\\)", "No generan puntos criticos"],
    correct: 0,
    feedback: "Un cero del denominador deja la expresion indefinida; nunca pertenece a la solucion."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    question: "\\(225^\\circ\\) esta en el cuadrante:",
    options: ["III", "II", "I", "IV"],
    correct: 0,
    feedback: "El tercer cuadrante va de \\(180^\\circ\\) a \\(270^\\circ\\)."
  },
  {
    moduleId: "modulo-trig-basica",
    moduleTitle: "Trigonometria basica",
    question: "La conversion correcta de \\(45^\\circ\\) a radianes es:",
    options: ["\\(\\frac{\\pi}{4}\\)", "\\(\\frac{\\pi}{3}\\)", "\\(\\frac{\\pi}{2}\\)", "\\(\\frac{2\\pi}{3}\\)"],
    correct: 0,
    feedback: "\\(45\\cdot\\frac{\\pi}{180}=\\frac{\\pi}{4}\\)."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    question: "\\(\\cos(a+b)\\) es:",
    options: ["\\(\\cos a\\cos b-\\sin a\\sin b\\)", "\\(\\cos a+\\cos b\\)", "\\(\\sin a\\cos b+\\cos a\\sin b\\)", "\\(\\cos a\\cos b+\\sin a\\sin b\\)"],
    correct: 0,
    feedback: "En coseno de suma aparece resta entre productos."
  },
  {
    moduleId: "modulo-identidades",
    moduleTitle: "Identidades y formulas",
    question: "El signo en las formulas de angulo medio depende de:",
    options: ["El cuadrante de \\(x/2\\)", "El valor de \\(\\sin x\\) solamente", "La unidad grados/radianes", "La cantidad de terminos"],
    correct: 0,
    feedback: "Las formulas tienen \\(\\pm\\); el signo se decide por el cuadrante del angulo medio."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    question: "Para \\(f(x)=\\sqrt{x-4}\\), el dominio es:",
    options: ["\\([4,\\infty)\\)", "\\((4,\\infty)\\)", "\\(( -\\infty,4]\\)", "\\(\\mathbb R\\)"],
    correct: 0,
    feedback: "El radicando debe ser no negativo: \\(x-4\\ge0\\)."
  },
  {
    moduleId: "modulo-funciones",
    moduleTitle: "Funciones y gráficos",
    question: "\\(f(x-3)\\) desplaza el grafico de \\(f\\):",
    options: ["3 unidades a la derecha", "3 unidades a la izquierda", "3 unidades hacia arriba", "3 unidades hacia abajo"],
    correct: 0,
    feedback: "Los cambios dentro del argumento actuan al reves: \\(x-3\\) mueve a la derecha."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    question: "La forma \\(0/0\\) al evaluar un limite indica:",
    options: ["Una indeterminacion que debe trabajarse", "Que el limite siempre es cero", "Que el limite siempre no existe", "Que la funcion es continua"],
    correct: 0,
    feedback: "\\(0/0\\) suele requerir factorizar, racionalizar o transformar."
  },
  {
    moduleId: "modulo-limites",
    moduleTitle: "Límites y continuidad",
    question: "Para continuidad en \\(a\\), se necesita:",
    options: ["\\(f(a)\\) existe, el limite existe y ambos coinciden", "Solo que \\(f(a)\\) exista", "Solo que exista un limite lateral", "Que la funcion sea racional"],
    correct: 0,
    feedback: "Las tres condiciones deben cumplirse simultaneamente."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    question: "La derivada representa geometricamente:",
    options: ["La pendiente de la recta tangente", "El area bajo la curva", "El dominio de la funcion", "Una asintota horizontal"],
    correct: 0,
    feedback: "En \\(x=a\\), \\(f'(a)\\) es la pendiente de la tangente."
  },
  {
    moduleId: "modulo-derivadas",
    moduleTitle: "Derivadas",
    question: "Al derivar \\((u(x))^n\\), no se debe olvidar:",
    options: ["Multiplicar por \\(u'(x)\\)", "Sumar una constante \\(C\\)", "Cambiar a grados", "Invertir una desigualdad"],
    correct: 0,
    feedback: "La regla de la cadena exige multiplicar por la derivada interna."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    question: "En una integral indefinida se agrega \\(C\\) porque:",
    options: ["Las constantes derivan a cero", "El area siempre es positiva", "El limite no existe", "La matriz debe ser invertible"],
    correct: 0,
    feedback: "Todas las antiderivadas difieren por una constante."
  },
  {
    moduleId: "modulo-integrales",
    moduleTitle: "Integrales",
    question: "El metodo de discos para volumen usa:",
    options: ["\\(V=\\pi\\int_a^b[R(x)]^2dx\\)", "\\(V=\\int_a^b R(x)dx\\)", "\\(V=2\\pi r\\)", "\\(V=ab-bc\\)"],
    correct: 0,
    feedback: "Se integra el area de discos: \\(\\pi\\) por radio al cuadrado."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    question: "Si \\(\\det(A)\\ne0\\), entonces una matriz cuadrada \\(A\\):",
    options: ["Es invertible", "No tiene inversa", "No es cuadrada", "Tiene todas sus entradas cero"],
    correct: 0,
    feedback: "Determinante no nulo implica invertibilidad."
  },
  {
    moduleId: "modulo-lineal",
    moduleTitle: "Álgebra lineal inicial",
    question: "El nucleo de una matriz se encuentra resolviendo:",
    options: ["\\(Ax=0\\)", "\\(Ax=b\\) con cualquier \\(b\\)", "\\(A+B=0\\)", "\\(\\det(A)=1\\)"],
    correct: 0,
    feedback: "El nucleo contiene los vectores que se envian al vector cero."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    question: "Una ecuacion diferencial de primer orden contiene:",
    options: ["La primera derivada \\(y'\\)", "Solo integrales definidas", "Matrices cuadradas", "Angulos notables"],
    correct: 0,
    feedback: "Primer orden significa que la derivada de mayor orden es la primera."
  },
  {
    moduleId: "modulo-diferenciales",
    moduleTitle: "Ecuaciones diferenciales introductorias",
    question: "Para \\(ay''+by'+cy=0\\), el polinomio caracteristico es:",
    options: ["\\(ar^2+br+c=0\\)", "\\(ax^2+bx+c=0\\)", "\\(a+b+c=0\\)", "\\(e^{rx}=0\\)"],
    correct: 0,
    feedback: "Se prueba una solucion de la forma \\(e^{rx}\\), lo que produce \\(ar^2+br+c=0\\)."
  }
);

const quizTests = [
  {
    id: "algebra-precalculo",
    subject: "Álgebra y precálculo",
    moduleId: "modulo-algebra",
    suggestedLevel: "básico a medio",
    questions: [
      {
        id: "algebra-01",
        topic: "Productos notables",
        difficulty: "básico",
        question: "¿Cuál es el desarrollo de \\((x+3)^2\\)?",
        options: ["\\(x^2+6x+9\\)", "\\(x^2+3x+9\\)", "\\(x^2+9\\)", "\\(2x+6\\)"],
        correctIndex: 0,
        explanation: "Se usa \\((a+b)^2=a^2+2ab+b^2\\). Entonces \\((x+3)^2=x^2+6x+9\\)."
      },
      {
        id: "algebra-02",
        topic: "Factorización",
        difficulty: "básico",
        question: "La factorización de \\(x^2-9\\) es:",
        options: ["\\((x-9)(x+1)\\)", "\\((x-3)(x+3)\\)", "\\((x-3)^2\\)", "\\((x+9)(x-1)\\)"],
        correctIndex: 1,
        explanation: "Es diferencia de cuadrados: \\(x^2-3^2=(x-3)(x+3)\\)."
      },
      {
        id: "algebra-03",
        topic: "Ecuaciones cuadráticas",
        difficulty: "medio",
        question: "En \\(x^2-4x+4=0\\), el discriminante es:",
        options: ["\\(16\\)", "\\(4\\)", "\\(0\\)", "\\(-4\\)"],
        correctIndex: 2,
        explanation: "\\(\\Delta=(-4)^2-4(1)(4)=16-16=0\\), por eso hay una raíz doble."
      },
      {
        id: "algebra-04",
        topic: "Logaritmos",
        difficulty: "básico",
        question: "El valor de \\(\\log_2(32)\\) es:",
        options: ["\\(4\\)", "\\(5\\)", "\\(16\\)", "\\(30\\)"],
        correctIndex: 1,
        explanation: "\\(2^5=32\\), por lo tanto \\(\\log_2(32)=5\\)."
      },
      {
        id: "algebra-05",
        topic: "Valor absoluto",
        difficulty: "medio",
        question: "La solución de \\(|x-1|<3\\) es:",
        options: ["\\((-2,4)\\)", "\\((-\\infty,-2)\\cup(4,\\infty)\\)", "\\([ -2,4 ]\\)", "\\((1,3)\\)"],
        correctIndex: 0,
        explanation: "\\(|x-1|<3\\) equivale a \\(-3<x-1<3\\). Al sumar 1: \\(-2<x<4\\)."
      }
    ]
  },
  {
    id: "funciones-graficos",
    subject: "Funciones y gráficos",
    moduleId: "modulo-funciones",
    suggestedLevel: "básico a medio",
    questions: [
      {
        id: "funciones-01",
        topic: "Dominio",
        difficulty: "medio",
        question: "El dominio de \\(f(x)=\\frac{\\sqrt{x-2}}{x+1}\\) es:",
        options: ["\\([2,\\infty)\\)", "\\((-1,\\infty)\\)", "\\([2,\\infty)\\setminus\\{-1\\}\\)", "\\(\\mathbb R\\)"],
        correctIndex: 0,
        explanation: "La raíz exige \\(x-2\\ge0\\), es decir \\(x\\ge2\\). La restricción \\(x\\ne-1\\) ya queda fuera de ese intervalo."
      },
      {
        id: "funciones-02",
        topic: "Composición",
        difficulty: "básico",
        question: "Si \\(f(x)=x^2\\) y \\(g(x)=x+1\\), entonces \\((f\\circ g)(2)\\) vale:",
        options: ["\\(5\\)", "\\(6\\)", "\\(9\\)", "\\(3\\)"],
        correctIndex: 2,
        explanation: "Primero \\(g(2)=3\\). Luego \\(f(3)=3^2=9\\)."
      },
      {
        id: "funciones-03",
        topic: "Función inversa",
        difficulty: "medio",
        question: "La inversa de \\(f(x)=2x-5\\) es:",
        options: ["\\(\\frac{x-5}{2}\\)", "\\(\\frac{x+5}{2}\\)", "\\(2x+5\\)", "\\(\\frac{2}{x-5}\\)"],
        correctIndex: 1,
        explanation: "Sea \\(y=2x-5\\). Intercambiando y despejando: \\(x=2y-5\\Rightarrow y=\\frac{x+5}{2}\\)."
      },
      {
        id: "funciones-04",
        topic: "Asíntotas",
        difficulty: "medio",
        question: "Para \\(h(x)=\\frac{3x+1}{x-2}\\), las asíntotas son:",
        options: ["\\(x=2\\), \\(y=3\\)", "\\(x=3\\), \\(y=2\\)", "\\(x=-1\\), \\(y=3\\)", "\\(x=2\\), \\(y=0\\)"],
        correctIndex: 0,
        explanation: "El denominador se anula en \\(x=2\\). Como los grados son iguales, la asíntota horizontal es el cociente de coeficientes líderes: \\(y=3\\)."
      },
      {
        id: "funciones-05",
        topic: "Transformaciones",
        difficulty: "básico",
        question: "\\(g(x)=(x-4)^2+1\\) se obtiene desde \\(f(x)=x^2\\) desplazando:",
        options: ["4 a la izquierda y 1 abajo", "4 a la derecha y 1 arriba", "1 a la derecha y 4 arriba", "4 arriba solamente"],
        correctIndex: 1,
        explanation: "\\((x-4)^2\\) mueve 4 a la derecha y \\(+1\\) mueve 1 hacia arriba."
      }
    ]
  },
  {
    id: "trigonometria",
    subject: "Trigonometría",
    moduleId: "modulo-trig-basica",
    suggestedLevel: "básico a medio",
    questions: [
      {
        id: "trig-01",
        topic: "Radianes",
        difficulty: "básico",
        question: "\\(\\frac{\\pi}{3}\\) radianes equivalen a:",
        options: ["\\(30^\\circ\\)", "\\(45^\\circ\\)", "\\(60^\\circ\\)", "\\(90^\\circ\\)"],
        correctIndex: 2,
        explanation: "\\(\\frac{\\pi}{3}\\cdot\\frac{180^\\circ}{\\pi}=60^\\circ\\)."
      },
      {
        id: "trig-02",
        topic: "Razones trigonométricas",
        difficulty: "básico",
        question: "El valor de \\(\\sin30^\\circ\\) es:",
        options: ["\\(\\frac12\\)", "\\(\\frac{\\sqrt2}{2}\\)", "\\(\\frac{\\sqrt3}{2}\\)", "\\(1\\)"],
        correctIndex: 0,
        explanation: "En los ángulos notables, \\(\\sin30^\\circ=\\frac12\\)."
      },
      {
        id: "trig-03",
        topic: "Circunferencia unitaria",
        difficulty: "medio",
        question: "El valor de \\(\\cos240^\\circ\\) es:",
        options: ["\\(\\frac12\\)", "\\(-\\frac12\\)", "\\(\\frac{\\sqrt3}{2}\\)", "\\(-\\frac{\\sqrt3}{2}\\)"],
        correctIndex: 1,
        explanation: "\\(240^\\circ\\) está en el tercer cuadrante y su ángulo de referencia es \\(60^\\circ\\), por eso \\(\\cos240^\\circ=-\\frac12\\)."
      },
      {
        id: "trig-04",
        topic: "Identidades",
        difficulty: "básico",
        question: "La identidad pitagórica fundamental es:",
        options: ["\\(\\sin x+\\cos x=1\\)", "\\(\\sin^2x+\\cos^2x=1\\)", "\\(\\tan x=\\sin x\\cos x\\)", "\\(\\cos^2x-\\sin^2x=1\\)"],
        correctIndex: 1,
        explanation: "La identidad base es \\(\\sin^2x+\\cos^2x=1\\)."
      },
      {
        id: "trig-05",
        topic: "Ángulo doble",
        difficulty: "medio",
        question: "La fórmula de \\(\\sin(2x)\\) es:",
        options: ["\\(2\\sin x\\)", "\\(2\\sin x\\cos x\\)", "\\(\\sin^2x\\)", "\\(\\cos^2x-\\sin^2x\\)"],
        correctIndex: 1,
        explanation: "La fórmula correcta es \\(\\sin(2x)=2\\sin x\\cos x\\)."
      }
    ]
  },
  {
    id: "limites-continuidad",
    subject: "Límites y continuidad",
    moduleId: "modulo-limites",
    suggestedLevel: "medio",
    questions: [
      {
        id: "limites-01",
        topic: "Indeterminaciones básicas",
        difficulty: "medio",
        question: "\\(\\lim_{x\\to1}\\frac{x^2-1}{x-1}\\) vale:",
        options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "No existe"],
        correctIndex: 2,
        explanation: "Factorizando: \\(x^2-1=(x-1)(x+1)\\). Se simplifica y queda \\(1+1=2\\)."
      },
      {
        id: "limites-02",
        topic: "Límites laterales",
        difficulty: "medio",
        question: "Si los límites laterales en \\(a\\) son distintos, entonces:",
        options: ["El límite bilateral no existe", "El límite vale cero", "La función es continua", "Siempre hay asíntota horizontal"],
        correctIndex: 0,
        explanation: "Para que exista el límite bilateral, ambos laterales deben coincidir."
      },
      {
        id: "limites-03",
        topic: "Continuidad",
        difficulty: "básico",
        question: "Para que una función sea continua en \\(a\\), se necesita:",
        options: ["Solo que \\(f(a)\\) exista", "Que exista el límite y sea igual a \\(f(a)\\)", "Solo que exista un límite lateral", "Que sea una función racional"],
        correctIndex: 1,
        explanation: "Debe existir \\(f(a)\\), debe existir el límite y ambos deben coincidir."
      },
      {
        id: "limites-04",
        topic: "Límites al infinito",
        difficulty: "medio",
        question: "\\(\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}\\) vale:",
        options: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "\\(\\infty\\)"],
        correctIndex: 2,
        explanation: "Los grados son iguales, así que el límite es el cociente de coeficientes líderes: \\(2/1=2\\)."
      },
      {
        id: "limites-05",
        topic: "Asíntotas",
        difficulty: "básico",
        question: "La función \\(f(x)=\\frac{1}{x-5}\\) tiene asíntota vertical en:",
        options: ["\\(x=0\\)", "\\(x=1\\)", "\\(x=5\\)", "\\(y=5\\)"],
        correctIndex: 2,
        explanation: "La asíntota vertical aparece donde el denominador se anula: \\(x-5=0\\Rightarrow x=5\\)."
      }
    ]
  },
  {
    id: "derivadas",
    subject: "Derivadas",
    moduleId: "modulo-derivadas",
    suggestedLevel: "medio",
    questions: [
      {
        id: "derivadas-01",
        topic: "Regla de potencia",
        difficulty: "básico",
        question: "La derivada de \\(x^4\\) es:",
        options: ["\\(x^3\\)", "\\(4x^3\\)", "\\(4x^4\\)", "\\(x^5/5\\)"],
        correctIndex: 1,
        explanation: "Por regla de potencia, \\((x^n)'=nx^{n-1}\\). Entonces \\((x^4)'=4x^3\\)."
      },
      {
        id: "derivadas-02",
        topic: "Regla de la cadena",
        difficulty: "medio",
        question: "Si \\(f(x)=(3x^2-1)^5\\), ¿cuál es \\(f'(x)\\)?",
        options: ["\\(5(3x^2-1)^4\\)", "\\(30x(3x^2-1)^4\\)", "\\(6x(3x^2-1)^5\\)", "\\(15x(3x^2-1)^4\\)"],
        correctIndex: 1,
        explanation: "La derivada externa es \\(5(3x^2-1)^4\\) y la interna es \\(6x\\), por lo tanto \\(f'(x)=30x(3x^2-1)^4\\)."
      },
      {
        id: "derivadas-03",
        topic: "Regla del producto",
        difficulty: "medio",
        question: "La derivada de \\(y=x^2(x+1)\\) es:",
        options: ["\\(2x(x+1)+x^2\\)", "\\(2x+x+1\\)", "\\(x^2\\)", "\\(3x^2+1\\)"],
        correctIndex: 0,
        explanation: "Por producto: \\((x^2)'(x+1)+x^2(x+1)'=2x(x+1)+x^2\\)."
      },
      {
        id: "derivadas-04",
        topic: "Recta tangente",
        difficulty: "básico",
        question: "La pendiente de la tangente a \\(f(x)=x^2\\) en \\(x=3\\) es:",
        options: ["\\(3\\)", "\\(6\\)", "\\(9\\)", "\\(12\\)"],
        correctIndex: 1,
        explanation: "\\(f'(x)=2x\\), entonces \\(f'(3)=6\\)."
      },
      {
        id: "derivadas-05",
        topic: "Máximos y mínimos",
        difficulty: "medio",
        question: "El punto crítico de \\(f(x)=x^2-6x\\) ocurre en:",
        options: ["\\(x=0\\)", "\\(x=2\\)", "\\(x=3\\)", "\\(x=6\\)"],
        correctIndex: 2,
        explanation: "\\(f'(x)=2x-6\\). Al resolver \\(2x-6=0\\), se obtiene \\(x=3\\)."
      }
    ]
  },
  {
    id: "integrales",
    subject: "Integrales",
    moduleId: "modulo-integrales",
    suggestedLevel: "medio",
    questions: [
      {
        id: "integrales-01",
        topic: "Antiderivadas",
        difficulty: "básico",
        question: "\\(\\int 3x^2\\,dx\\) es:",
        options: ["\\(6x+C\\)", "\\(x^3+C\\)", "\\(3x^3+C\\)", "\\(x^2+C\\)"],
        correctIndex: 1,
        explanation: "\\(\\int 3x^2dx=3\\cdot\\frac{x^3}{3}=x^3+C\\)."
      },
      {
        id: "integrales-02",
        topic: "Integral definida",
        difficulty: "básico",
        question: "\\(\\int_0^2 2x\\,dx\\) vale:",
        options: ["\\(2\\)", "\\(4\\)", "\\(6\\)", "\\(8\\)"],
        correctIndex: 1,
        explanation: "Una antiderivada es \\(x^2\\). Entonces \\(2^2-0^2=4\\)."
      },
      {
        id: "integrales-03",
        topic: "Sustitución",
        difficulty: "medio",
        question: "\\(\\int 2x(x^2+1)^3dx\\) es:",
        options: ["\\((x^2+1)^4+C\\)", "\\(\\frac{(x^2+1)^4}{4}+C\\)", "\\(2(x^2+1)^4+C\\)", "\\(\\frac{x^4}{4}+C\\)"],
        correctIndex: 1,
        explanation: "Con \\(u=x^2+1\\), \\(du=2x dx\\). Queda \\(\\int u^3du=\\frac{u^4}{4}+C\\)."
      },
      {
        id: "integrales-04",
        topic: "Área bajo la curva",
        difficulty: "medio",
        question: "El área bajo \\(y=x\\) entre \\(0\\) y \\(3\\) es:",
        options: ["\\(3\\)", "\\(\\frac92\\)", "\\(9\\)", "\\(\\frac32\\)"],
        correctIndex: 1,
        explanation: "\\(\\int_0^3 xdx=\\frac{x^2}{2}\\big|_0^3=\\frac92\\)."
      },
      {
        id: "integrales-05",
        topic: "Integración por partes básica",
        difficulty: "avanzado",
        question: "\\(\\int xe^x dx\\) es:",
        options: ["\\(xe^x+C\\)", "\\(e^x+C\\)", "\\(xe^x-e^x+C\\)", "\\(x^2e^x+C\\)"],
        correctIndex: 2,
        explanation: "Por partes, con \\(u=x\\) y \\(dv=e^x dx\\): \\(\\int xe^x dx=xe^x-\\int e^x dx=xe^x-e^x+C\\)."
      }
    ]
  },
  {
    id: "algebra-lineal",
    subject: "Álgebra lineal inicial",
    moduleId: "modulo-lineal",
    suggestedLevel: "básico a medio",
    questions: [
      {
        id: "lineal-01",
        topic: "Determinantes",
        difficulty: "básico",
        question: "Para \\(A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\), \\(\\det(A)\\) es:",
        options: ["\\(ad-bc\\)", "\\(ab-cd\\)", "\\(ac-bd\\)", "\\(a+b+c+d\\)"],
        correctIndex: 0,
        explanation: "En una matriz \\(2\\times2\\), el determinante es diagonal principal menos diagonal secundaria: \\(ad-bc\\)."
      },
      {
        id: "lineal-02",
        topic: "Operaciones con matrices",
        difficulty: "básico",
        question: "Si \\(A\\) es \\(2\\times3\\) y \\(B\\) es \\(3\\times4\\), entonces \\(AB\\) tiene tamaño:",
        options: ["\\(3\\times3\\)", "\\(2\\times4\\)", "\\(4\\times2\\)", "No existe"],
        correctIndex: 1,
        explanation: "Las dimensiones internas coinciden, y el resultado toma las externas: \\(2\\times4\\)."
      },
      {
        id: "lineal-03",
        topic: "Matriz inversa",
        difficulty: "medio",
        question: "Una matriz cuadrada tiene inversa si:",
        options: ["Su determinante es cero", "Su determinante es distinto de cero", "Todas sus entradas son positivas", "Tiene dos columnas"],
        correctIndex: 1,
        explanation: "Para una matriz cuadrada, \\(\\det(A)\\ne0\\) implica que \\(A\\) es invertible."
      },
      {
        id: "lineal-04",
        topic: "Núcleo e imagen",
        difficulty: "medio",
        question: "El núcleo de una matriz \\(A\\) se encuentra resolviendo:",
        options: ["\\(Ax=0\\)", "\\(Ax=b\\)", "\\(A+B=0\\)", "\\(\\det(A)=1\\)"],
        correctIndex: 0,
        explanation: "El núcleo contiene los vectores que se envían al vector cero, por eso se resuelve \\(Ax=0\\)."
      },
      {
        id: "lineal-05",
        topic: "Independencia lineal",
        difficulty: "básico",
        question: "Los vectores \\((1,0)\\) y \\((0,1)\\) en \\(\\mathbb R^2\\):",
        options: ["Son dependientes", "Son independientes", "No forman conjunto", "Tienen determinante cero"],
        correctIndex: 1,
        explanation: "La única forma de obtener \\((0,0)\\) como combinación lineal de ellos es usando coeficientes cero."
      }
    ]
  },
  {
    id: "ecuaciones-diferenciales",
    subject: "Ecuaciones diferenciales introductorias",
    moduleId: "modulo-diferenciales",
    suggestedLevel: "medio",
    questions: [
      {
        id: "diferenciales-01",
        topic: "Variables separables",
        difficulty: "medio",
        question: "La ecuación \\(\\frac{dy}{dx}=xy\\) se separa como:",
        options: ["\\(y\\,dy=x\\,dx\\)", "\\(\\frac1y dy=x dx\\)", "\\(dy=xy\\)", "\\(xdy=ydx\\)"],
        correctIndex: 1,
        explanation: "Se divide por \\(y\\) y se multiplica por \\(dx\\): \\(\\frac1y dy=x dx\\)."
      },
      {
        id: "diferenciales-02",
        topic: "Ecuaciones lineales de primer orden",
        difficulty: "básico",
        question: "\\(y'+2y=0\\) es una ecuación:",
        options: ["Lineal de primer orden", "No lineal de segundo orden", "Integral definida", "Sistema matricial"],
        correctIndex: 0,
        explanation: "Aparece \\(y'\\) y \\(y\\) en forma lineal, por eso es lineal de primer orden."
      },
      {
        id: "diferenciales-03",
        topic: "Polinomio característico",
        difficulty: "medio",
        question: "El polinomio característico de \\(y''-3y'+2y=0\\) es:",
        options: ["\\(r^2-3r+2=0\\)", "\\(r^2+3r+2=0\\)", "\\(r-3=0\\)", "\\(2r^2-3=0\\)"],
        correctIndex: 0,
        explanation: "Se reemplaza \\(y\\) por \\(e^{rx}\\), lo que produce \\(r^2-3r+2=0\\)."
      },
      {
        id: "diferenciales-04",
        topic: "Coeficientes indeterminados",
        difficulty: "medio",
        question: "Para \\(y''+y=x\\), una forma razonable de \\(y_p\\) es:",
        options: ["\\(Ae^x\\)", "\\(A\\cos x+B\\sin x\\)", "\\(Ax+B\\)", "\\(A/x\\)"],
        correctIndex: 2,
        explanation: "El término derecho es un polinomio de grado 1, por eso se propone \\(y_p=Ax+B\\)."
      },
      {
        id: "diferenciales-05",
        topic: "Laplace básico",
        difficulty: "básico",
        question: "\\(\\mathcal L\\{1\\}\\) es:",
        options: ["\\(s\\)", "\\(\\frac1s\\)", "\\(e^s\\)", "\\(0\\)"],
        correctIndex: 1,
        explanation: "La transformada de Laplace de la función constante \\(1\\) es \\(\\frac1s\\)."
      }
    ]
  }
];

const modulesContainer = document.querySelector("#modulesContainer");
const searchInput = document.querySelector("#searchInput");
const activeViewKicker = document.querySelector("#activeViewKicker");
const activeViewTitle = document.querySelector("#herramientas-title");
const activeViewSummary = document.querySelector("#activeViewSummary");
const progressBar = document.querySelector("#progressBar");
const progressPercent = document.querySelector("#progressPercent");
const progressText = document.querySelector("#progressText");
const cheatsheetGrid = document.querySelector("#cheatsheetGrid");
const practiceFilters = document.querySelector("#practiceFilters");
const practiceGrid = document.querySelector("#practiceGrid");
const themeToggle = document.querySelector("#themeToggle");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
const siteHeader = document.querySelector(".site-header");
const quizCard = document.querySelector("#quizCard");
const testChooser = document.querySelector("#testChooser");
const testCards = document.querySelector("#testCards");
const quizRunner = document.querySelector("#quizRunner");
const quizResult = document.querySelector("#quizResult");
const quizModule = document.querySelector("#quizModule");
const quizQuestion = document.querySelector("#quizQuestion");
const quizOptions = document.querySelector("#quizOptions");
const quizFeedback = document.querySelector("#quizFeedback");
const quizScore = document.querySelector("#quizScore");
const quizProgressText = document.querySelector("#quizProgressText");
const quizProgressBar = document.querySelector("#quizProgressBar");
const quizTopic = document.querySelector("#quizTopic");
const quizDifficulty = document.querySelector("#quizDifficulty");
const checkQuiz = document.querySelector("#checkQuiz");
const nextQuiz = document.querySelector("#nextQuiz");
const resetQuiz = document.querySelector("#resetQuiz");
const backToTests = document.querySelector("#backToTests");
const viewControls = document.querySelectorAll("[data-view]");
const topicCategoryFilters = document.querySelector("#topicCategoryFilters");
const workTopicCards = document.querySelectorAll("#workTopicsGrid [data-topic-category]");
const materialPreviewToggle = document.querySelector("#materialPreviewToggle");
const materialPreview = document.querySelector("#materialPreview");
const canvasFile = document.querySelector("#canvasFile");
const loadCanvasDemo = document.querySelector("#loadCanvasDemo");
const canvasImportStatus = document.querySelector("#canvasImportStatus");
const importedCourses = document.querySelector("#importedCourses");
const resourcePanels = {
  inicio: document.querySelector("#resourceHome"),
  chuleta: document.querySelector("#chuleta"),
  repaso: document.querySelector("#repaso"),
  practica: document.querySelector("#practica")
};

const allTopics = modules.flatMap((module) =>
  module.topics.map((topic) => ({
    ...topic,
    moduleId: module.id,
    moduleTitle: module.title
  }))
);

const topicStudyNotes = {
  cuadraticas: [
    "Antes de aplicar fórmula general, intenta factorizar: si los factores aparecen rápido, ahorras tiempo y reduces errores de signo.",
    "El discriminante no solo sirve para calcular raíces: también anticipa si habrá dos cortes, un corte tangente o ningún corte real con el eje \\(x\\).",
    "En ejercicios tipo evaluación, termina sustituyendo las raíces en la ecuación original; esa verificación detecta casi todos los errores de cálculo."
  ],
  logaritmos: [
    "Piensa el logaritmo como una pregunta de exponente: \\(\\log_b(a)\\) pregunta a qué potencia se eleva \\(b\\) para llegar a \\(a\\).",
    "Las propiedades funcionan con productos, cocientes y potencias; no se distribuyen sobre sumas ni restas.",
    "Cada vez que aparezca \\(\\log(f(x))\\), anota primero \\(f(x)>0\\). Muchas respuestas falsas nacen de olvidar el dominio."
  ],
  "ecuaciones-exp-log": [
    "Si puedes igualar bases, iguala exponentes. Si no puedes, usa logaritmos cuidando que las expresiones estén definidas.",
    "En ecuaciones logarítmicas conviene resolver y luego verificar en la ecuación original, no solo en la ecuación transformada.",
    "Cuando se combinan varios logaritmos, primero revisa dominio, después usa propiedades y recién ahí despeja."
  ],
  "sistemas-2x2-3x3": [
    "Elige sustitución si una variable queda fácil de despejar; elige eliminación si los coeficientes permiten anular rápido.",
    "En sistemas \\(3\\times3\\), elimina la misma variable en dos pares de ecuaciones para reducir a un sistema \\(2\\times2\\) coherente.",
    "La solución siempre debe probarse en todas las ecuaciones originales, especialmente cuando hubo muchas operaciones por fila."
  ],
  "problemas-sistemas": [
    "Define variables con significado y unidad: no escribas solo \\(x\\) e \\(y\\), escribe qué representan.",
    "Traduce una frase por vez. Palabras como total, diferencia, doble, mitad y excede suelen indicar operaciones concretas.",
    "La respuesta final debe volver al contexto: entradas, metros, pesos, personas o cantidades, no solo un par ordenado."
  ],
  "conjuntos-intervalos": [
    "Dibuja una recta real rápida cuando haya uniones o intersecciones; evita decidir solo mirando símbolos.",
    "Los extremos con \\(<\\) o \\(>\\) usan paréntesis, y los extremos con \\(\\le\\) o \\(\\ge\\) usan corchetes.",
    "El infinito nunca se incluye, por eso siempre se escribe con paréntesis."
  ],
  "inecuaciones-lineales": [
    "Resuelve como ecuación hasta que multipliques o dividas por un número negativo: ahí se invierte la desigualdad.",
    "Una buena revisión es probar un valor simple del intervalo obtenido y comprobar si satisface la inecuación.",
    "Si la respuesta se pide como intervalo, cuida el tipo de extremo según desigualdad estricta o no estricta."
  ],
  "valor-absoluto": [
    "Interpreta \\(|A|\\) como distancia: menor que \\(k\\) significa estar dentro de una franja; mayor que \\(k\\), estar fuera.",
    "Si \\(k<0\\), analiza antes de abrir casos: una distancia nunca puede ser negativa.",
    "Para \\(|A|>k\\) aparecen dos ramas separadas; para \\(|A|<k\\) aparece una doble desigualdad."
  ],
  "inecuaciones-no-lineales": [
    "Pasa todo a un lado, factoriza y construye puntos críticos. No multipliques por una expresión variable sin conocer su signo.",
    "En racionales, los ceros del denominador separan intervalos pero siempre quedan excluidos.",
    "La tabla de signos debe responder a la desigualdad final: positivo, negativo, cero permitido o valor prohibido."
  ],
  "tablas-signos": [
    "Ordena los puntos críticos de menor a mayor antes de completar signos; el orden equivocado arruina toda la tabla.",
    "Un factor con multiplicidad par no cambia de signo al cruzar su raíz; con multiplicidad impar sí cambia.",
    "Marca distinto un cero del numerador y uno del denominador: uno puede incluirse, el otro no."
  ],
  "angulos-radianes": [
    "La conversión se sostiene en una equivalencia central: media vuelta es \\(180^\\circ=\\pi\\) radianes.",
    "Si usas calculadora, revisa si está en modo grados o radianes antes de evaluar razones trigonométricas.",
    "Simplifica fracciones con \\(\\pi\\) para reconocer ángulos notables con más facilidad."
  ],
  "trig-rectangulo": [
    "Primero identifica el ángulo de referencia; después nombra cateto opuesto, cateto adyacente e hipotenusa.",
    "Elige la razón según los lados disponibles: seno usa opuesto e hipotenusa, coseno adyacente e hipotenusa, tangente opuesto y adyacente.",
    "Memoriza la tabla de \\(30^\\circ\\), \\(45^\\circ\\) y \\(60^\\circ\\) como valores exactos, no como decimales."
  ],
  "elevacion-depresion": [
    "Haz un dibujo simple: horizontal, vertical y línea de visión. Ese esquema suele revelar qué razón usar.",
    "Para altura y distancia horizontal casi siempre aparece tangente.",
    "Si la observación se hace desde cierta altura, suma o resta la altura del observador al final."
  ],
  "signos-trig": [
    "En la circunferencia unitaria, seno corresponde a coordenada \\(y\\) y coseno a coordenada \\(x\\).",
    "Tangente tiene el signo de \\(\\sin x/\\cos x\\), por eso es positiva en cuadrantes I y III.",
    "Antes de calcular un valor exacto, ubica el cuadrante para anticipar el signo."
  ],
  "reduccion-primer-cuadrante": [
    "Separa el problema en dos pasos: ángulo de referencia y signo según cuadrante.",
    "No cambies el valor notable por el signo: primero calcula el valor de primer cuadrante, luego antepone el signo correcto.",
    "Para ángulos mayores que \\(360^\\circ\\), reduce primero usando periodicidad."
  ],
  "paridad-trig": [
    "Coseno conserva el signo con ángulos negativos; seno y tangente cambian de signo.",
    "La paridad ayuda a simplificar antes de usar valores notables o identidades.",
    "No confundas paridad con periodicidad: una habla de \\(-x\\), la otra de sumar vueltas."
  ],
  "suma-resta": [
    "Usa estas fórmulas para construir ángulos no notables como suma o resta de \\(30^\\circ\\), \\(45^\\circ\\) y \\(60^\\circ\\).",
    "El coseno de una suma lleva resta; ese detalle es uno de los errores más frecuentes.",
    "Sustituye con paréntesis si algún valor es negativo."
  ],
  identidades: [
    "Para demostrar identidades, transforma un lado hasta llegar al otro; evita mover ambos lados sin una dirección clara.",
    "Conviene convertir todo a seno y coseno cuando aparecen tangente, secante, cotangente o cosecante.",
    "Usa la identidad pitagórica para reemplazar \\(1-\\sin^2x\\), \\(1-\\cos^2x\\), \\(1+\\tan^2x\\) y expresiones similares."
  ],
  "angulo-doble": [
    "Elige la versión de \\(\\cos(2x)\\) según los datos disponibles: seno, coseno o ambos.",
    "Recuerda que \\(\\sin(2x)\\) no es \\(2\\sin x\\); necesita el producto con \\(\\cos x\\).",
    "Las fórmulas de ángulo doble se deducen de las fórmulas de suma usando \\(x+x\\)."
  ],
  "angulo-medio": [
    "El signo de la raíz depende del cuadrante donde está \\(x/2\\). No se decide mirando solo \\(x\\).",
    "Reconoce el ángulo doble original: para calcular \\(15^\\circ\\), normalmente partes desde \\(30^\\circ\\).",
    "Cuando la expresión queda con radicales anidados, revisa si el curso exige simplificación exacta o aproximación."
  ],
  "angulo-triple": [
    "La deducción parte escribiendo \\(3x=2x+x\\) y luego reemplazando seno y coseno de ángulo doble.",
    "Si quieres dejar \\(\\sin(3x)\\) solo en función de seno, reemplaza \\(\\cos^2x\\) por \\(1-\\sin^2x\\).",
    "Para coseno triple, el cierre natural es en potencias de \\(\\cos x\\)."
  ],
  prostafaresis: [
    "Identifica si necesitas pasar de suma a producto o de producto a suma; son familias de fórmulas parecidas pero no iguales.",
    "En suma a producto siempre aparecen el semi-suma \\((A+B)/2\\) y el semi-diferencia \\((A-B)/2\\).",
    "No pierdas los factores \\(2\\) o \\(1/2\\); son parte de la fórmula, no decoración."
  ]
};

const moduleStudyNotes = {
  "modulo-funciones": [
    "Empieza por dominio: denominadores, raíces pares y logaritmos suelen decidir qué valores están permitidos.",
    "Conecta fórmula y gráfico: desplazamientos, reflejos y asíntotas explican el comportamiento antes de calcular muchos puntos.",
    "Al componer o invertir funciones, revisa el orden y las restricciones para evitar respuestas que no pertenecen al dominio."
  ],
  "modulo-limites": [
    "Si aparece \\(0/0\\), no es respuesta final: factoriza, racionaliza o simplifica antes de evaluar la tendencia.",
    "Distingue límite bilateral, límite lateral, límite infinito y límite al infinito; cada uno responde una pregunta distinta.",
    "La continuidad se revisa con tres condiciones: valor definido, límite existente y coincidencia entre ambos."
  ],
  "modulo-derivadas": [
    "Lee la derivada como pendiente y tasa de cambio; eso ayuda a interpretar aplicaciones más allá de aplicar reglas.",
    "Antes de derivar, identifica la estructura: suma, producto, cociente, composición o expresión implícita.",
    "Para máximos, mínimos y crecimiento, la derivada necesita análisis de signo, no solo resolver \\(f'(x)=0\\)."
  ],
  "modulo-integrales": [
    "La integral indefinida busca familias de antiderivadas; por eso aparece la constante \\(C\\).",
    "En integrales definidas, el orden de los extremos importa y el resultado puede representar acumulación con signo.",
    "Para áreas y volúmenes, primero dibuja o identifica qué cantidad se está acumulando: altura, diferencia de curvas o radio."
  ],
  "modulo-lineal": [
    "Revisa dimensiones antes de operar matrices: muchas operaciones se descartan solo por tamaño.",
    "El determinante resume invertibilidad en matrices cuadradas pequeñas, pero no reemplaza entender el sistema asociado.",
    "Núcleo e imagen se interpretan resolviendo \\(Ax=0\\) y observando combinaciones de columnas."
  ],
  "modulo-diferenciales": [
    "Primero clasifica la ecuación: orden, separable, lineal, homogénea o con coeficientes constantes.",
    "Una solución general debe incluir constantes; una solución particular usa condiciones iniciales para fijarlas.",
    "En segundo orden, la forma de las raíces del polinomio característico cambia la forma de la solución."
  ]
};

let reviewedTopics = loadReviewedTopics();
let activeView = "inicio";
let activePracticeArea = "all";
let currentQuizIndex = 0;
let activeQuizTest = null;
let quizStats = { correct: 0, answered: 0, misses: [] };
let quizAnswered = false;

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Some editor previews sandbox storage. The app still works without persistence.
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function accentText(value) {
  return String(value)
    .replace(/\bAlgebra\b/g, "Álgebra")
    .replace(/\balgebra\b/g, "álgebra")
    .replace(/\bEcuacion\b/g, "Ecuación")
    .replace(/\becuacion\b/g, "ecuación")
    .replace(/\bEcuaciones\b/g, "Ecuaciones")
    .replace(/\becuaciones\b/g, "ecuaciones")
    .replace(/\bTrigonometria\b/g, "Trigonometría")
    .replace(/\btrigonometria\b/g, "trigonometría")
    .replace(/\bFormulas\b/g, "Fórmulas")
    .replace(/\bformulas\b/g, "fórmulas")
    .replace(/\bformula\b/g, "fórmula")
    .replace(/\bFormula\b/g, "Fórmula")
    .replace(/\bEjercitacion\b/g, "Ejercitación")
    .replace(/\bejercitacion\b/g, "ejercitación")
    .replace(/\bPractica\b/g, "Práctica")
    .replace(/\bpractica\b/g, "práctica")
    .replace(/\bRapida\b/g, "Rápida")
    .replace(/\brapida\b/g, "rápida")
    .replace(/\bRapido\b/g, "Rápido")
    .replace(/\brapido\b/g, "rápido")
    .replace(/\bBasica\b/g, "Básica")
    .replace(/\bbasica\b/g, "básica")
    .replace(/\bBasico\b/g, "Básico")
    .replace(/\bbasico\b/g, "básico")
    .replace(/\bLogaritmica\b/g, "Logarítmica")
    .replace(/\blogaritmica\b/g, "logarítmica")
    .replace(/\bLogaritmicas\b/g, "Logarítmicas")
    .replace(/\blogaritmicas\b/g, "logarítmicas")
    .replace(/\bMatematica\b/g, "Matemática")
    .replace(/\bmatematica\b/g, "matemática")
    .replace(/\bEvaluacion\b/g, "Evaluación")
    .replace(/\bevaluacion\b/g, "evaluación")
    .replace(/\bSolucion\b/g, "Solución")
    .replace(/\bsolucion\b/g, "solución")
    .replace(/\bAngulo\b/g, "Ángulo")
    .replace(/\bangulo\b/g, "ángulo")
    .replace(/\bCriticos\b/g, "Críticos")
    .replace(/\bcriticos\b/g, "críticos")
    .replace(/\bRaices\b/g, "Raíces")
    .replace(/\braices\b/g, "raíces")
    .replace(/\bNumero\b/g, "Número")
    .replace(/\bnumero\b/g, "número")
    .replace(/\bNumeros\b/g, "Números")
    .replace(/\bnumeros\b/g, "números")
    .replace(/\bGrafica\b/g, "Gráfica")
    .replace(/\bgrafica\b/g, "gráfica")
    .replace(/\bGrafico\b/g, "Gráfico")
    .replace(/\bgrafico\b/g, "gráfico")
    .replace(/\bTambien\b/g, "También")
    .replace(/\btambien\b/g, "también")
    .replace(/\bAproximada\b/g, "Aproximada")
    .replace(/\baproximada\b/g, "aproximada")
    .replace(/\bProstafaresis\b/g, "Prostaféresis")
    .replace(/\bprostafaresis\b/g, "prostaféresis")
    .replace(/\bArea\b/g, "Área")
    .replace(/\barea\b/g, "área")
    .replace(/\bTematica\b/g, "Temática")
    .replace(/\btematica\b/g, "temática")
    .replace(/\bAngulos\b/g, "Ángulos")
    .replace(/\bangulos\b/g, "ángulos")
    .replace(/\bTriangulo\b/g, "Triángulo")
    .replace(/\btriangulo\b/g, "triángulo")
    .replace(/\bRectangulo\b/g, "Rectángulo")
    .replace(/\brectangulo\b/g, "rectángulo")
    .replace(/\bTrigonometricas\b/g, "Trigonométricas")
    .replace(/\btrigonometricas\b/g, "trigonométricas")
    .replace(/\bTrigonometrica\b/g, "Trigonométrica")
    .replace(/\btrigonometrica\b/g, "trigonométrica")
    .replace(/\bElevacion\b/g, "Elevación")
    .replace(/\belevacion\b/g, "elevación")
    .replace(/\bDepresion\b/g, "Depresión")
    .replace(/\bdepresion\b/g, "depresión")
    .replace(/\bReduccion\b/g, "Reducción")
    .replace(/\breduccion\b/g, "reducción")
    .replace(/\bDeduccion\b/g, "Deducción")
    .replace(/\bdeduccion\b/g, "deducción")
    .replace(/\bSegun\b/g, "Según")
    .replace(/\bsegun\b/g, "según")
    .replace(/\bTerminos\b/g, "Términos")
    .replace(/\bterminos\b/g, "términos")
    .replace(/\bUtiles\b/g, "Útiles")
    .replace(/\butiles\b/g, "útiles")
    .replace(/\bFuncion\b/g, "Función")
    .replace(/\bfuncion\b/g, "función")
    .replace(/\bFunciones\b/g, "Funciones")
    .replace(/\bfunciones\b/g, "funciones")
    .replace(/\bGraficos\b/g, "Gráficos")
    .replace(/\bgraficos\b/g, "gráficos")
    .replace(/\bLimite\b/g, "Límite")
    .replace(/\blimite\b/g, "límite")
    .replace(/\bLimites\b/g, "Límites")
    .replace(/\blimites\b/g, "límites")
    .replace(/\bAsintota\b/g, "Asíntota")
    .replace(/\basintota\b/g, "asíntota")
    .replace(/\bAsintotas\b/g, "Asíntotas")
    .replace(/\basintotas\b/g, "asíntotas")
    .replace(/\bDerivacion\b/g, "Derivación")
    .replace(/\bderivacion\b/g, "derivación")
    .replace(/\bIntegracion\b/g, "Integración")
    .replace(/\bintegracion\b/g, "integración")
    .replace(/\bDiferenciales\b/g, "Diferenciales")
    .replace(/\bdiferenciales\b/g, "diferenciales")
    .replace(/\bCaracteristico\b/g, "Característico")
    .replace(/\bcaracteristico\b/g, "característico")
    .replace(/\bTamano\b/g, "Tamaño")
    .replace(/\btamano\b/g, "tamaño")
    .replace(/\bInterseccion\b/g, "Intersección")
    .replace(/\binterseccion\b/g, "intersección")
    .replace(/\bMinimo\b/g, "Mínimo")
    .replace(/\bminimo\b/g, "mínimo")
    .replace(/\bMaximos\b/g, "Máximos")
    .replace(/\bmaximos\b/g, "máximos")
    .replace(/\bMinimos\b/g, "Mínimos")
    .replace(/\bminimos\b/g, "mínimos");
}

function displayHtml(value) {
  return escapeHtml(accentText(value));
}

function getTopicStudyNotes(topic, moduleId) {
  return (
    topicStudyNotes[topic.id] ||
    moduleStudyNotes[moduleId] || [
      "Identifica primero qué se pide y qué datos entrega el ejercicio.",
      "Escribe el procedimiento con pasos visibles para poder corregir errores de signo, dominio o unidades.",
      "Verifica el resultado en el contexto original antes de darlo por terminado."
    ]
  );
}

function loadReviewedTopics() {
  try {
    const stored = JSON.parse(safeStorageGet(STORAGE_KEY) || "[]");
    return new Set(Array.isArray(stored) ? stored : []);
  } catch {
    return new Set();
  }
}

function saveReviewedTopics() {
  safeStorageSet(STORAGE_KEY, JSON.stringify([...reviewedTopics]));
}

function mathTypeset(root = document.body) {
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: "ignore"
      });
    } catch {
      // Formula rendering is progressive enhancement; study content stays readable.
    }
  } else if (window.MathJax?.typesetPromise) {
    window.MathJax.typesetPromise([root]).catch(() => {});
  }
}

function getModuleById(moduleId) {
  return modules.find((module) => module.id === moduleId);
}

function isModuleView(view) {
  return modules.some((module) => module.id === view);
}

function isValidView(view) {
  return isModuleView(view) || Boolean(resourcePanels[view]);
}

function getScrollTargetForView(view) {
  if (view === "practica") {
    return document.querySelector("#practica");
  }
  if (view === "repaso") {
    return document.querySelector("#repaso");
  }
  if (view === "chuleta") {
    return document.querySelector("#chuleta");
  }
  if (isModuleView(view)) {
    return modulesContainer;
  }
  return document.querySelector("#resourceHome") || document.querySelector("#recursos");
}

function getFocusTargetForView(view) {
  if (view === "practica") {
    return document.querySelector("#practica-title");
  }
  if (view === "repaso") {
    return document.querySelector("#repaso-title");
  }
  if (view === "chuleta") {
    return document.querySelector("#chuleta-title");
  }
  if (isModuleView(view)) {
    return modulesContainer.querySelector(".module-heading h2") || activeViewTitle;
  }
  return document.querySelector("#resource-home-title") || activeViewTitle;
}

function focusSectionTitle(target) {
  if (!target) {
    return;
  }
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}

function scrollToSection(target, shouldFocus = true) {
  const element = typeof target === "string" ? document.querySelector(target) : target;

  if (!element) {
    return;
  }

  const headerOffset = siteHeader ? siteHeader.offsetHeight + 16 : 16;
  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = Math.max(elementPosition - headerOffset, 0);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.scrollTo({
    top: offsetPosition,
    behavior: prefersReducedMotion ? "auto" : "smooth"
  });

  if (shouldFocus) {
    focusSectionTitle(element.matches("h1, h2, h3") ? element : element.querySelector("h1, h2, h3"));
  }
}

function scrollToActiveView() {
  const scrollTarget = getScrollTargetForView(activeView);
  const focusTarget = getFocusTargetForView(activeView);

  scrollToSection(scrollTarget, false);
  focusSectionTitle(focusTarget);
}

function scrollToActiveTest() {
  const testPanel =
    document.querySelector("#quizRunner") ||
    document.querySelector(".active-test-panel") ||
    document.querySelector("#quizCard");

  if (!testPanel || testPanel.hidden) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  testPanel.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "center"
  });
  focusSectionTitle(document.querySelector("#quizModule") || document.querySelector("#quizQuestion"));
}

function queueActiveTestScroll() {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(scrollToActiveTest);
  });
}

function getViewMeta(view) {
  if (view === "inicio") {
    return {
      kicker: "Recursos",
      title: "Explorar recursos",
      summary: "Elige una sección para estudiar contenidos, practicar, rendir pruebas o revisar fórmulas clave."
    };
  }

  const module = getModuleById(view);
  if (module) {
    return {
      kicker: "Contenido",
      title: module.title,
      summary: module.summary
    };
  }

  const resourceMeta = {
    practica: {
      kicker: "Ejercitación",
      title: "Ejercitación por área temática",
      summary: "Practica con ejercicios separados por unidad. Abre la solución solo cuando hayas intentado resolver."
    },
    repaso: {
      kicker: "Pruebas",
      title: "Pruebas de alternativas",
      summary: "Elige una materia, responde alternativas y recibe recomendaciones de repaso."
    },
    chuleta: {
      kicker: "Chuleta",
      title: "Chuleta de fórmulas",
      summary: "Fórmulas clave para repasar antes de ejercitar o rendir una evaluación."
    }
  };

  return resourceMeta[view] || resourceMeta.practica;
}

function renderModules(filter = "") {
  const normalizedFilter = filter.trim().toLowerCase();
  const fragment = document.createDocumentFragment();
  modulesContainer.innerHTML = "";

  if (!isModuleView(activeView)) {
    updateProgress();
    return;
  }

  let visibleTopicCount = 0;
  const module = getModuleById(activeView);
  const matchingTopics = module.topics.filter((topic) => {
    const haystack = `${topic.title} ${topic.keywords} ${topic.explanation}`.toLowerCase();
    return !normalizedFilter || haystack.includes(normalizedFilter);
  });

  if (matchingTopics.length > 0) {
    visibleTopicCount = matchingTopics.length;
    const section = document.createElement("section");
    section.className = "module-section";
    section.id = module.id;
    section.innerHTML = `
      <div class="module-heading">
        <p class="section-kicker">${displayHtml(module.title)}</p>
        <h2>${displayHtml(module.title)}</h2>
        <p>${displayHtml(module.summary)}</p>
      </div>
      <div class="topics-grid">
        ${matchingTopics.map((topic) => topicCardTemplate(topic, module.title, module.id)).join("")}
      </div>
    `;
    fragment.append(section);
  }

  if (visibleTopicCount === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No se encontraron temas con esa búsqueda. Prueba con otra palabra clave.";
    fragment.append(empty);
  }

  modulesContainer.append(fragment);
  wireTopicButtons();
  updateProgress();
  mathTypeset(modulesContainer);
}

function setActiveView(view, shouldScroll = false) {
  if (!isValidView(view)) {
    view = "inicio";
  }

  activeView = view;
  safeStorageSet(ACTIVE_VIEW_KEY, activeView);
  const meta = getViewMeta(activeView);
  activeViewKicker.textContent = accentText(meta.kicker);
  activeViewTitle.textContent = accentText(meta.title);
  activeViewSummary.textContent = accentText(meta.summary);

  modulesContainer.hidden = !isModuleView(activeView);
  Object.entries(resourcePanels).forEach(([panelId, panel]) => {
    panel.hidden = panelId !== activeView;
  });

  searchInput.value = "";
  searchInput.closest(".search-box").hidden = !isModuleView(activeView);

  viewControls.forEach((control) => {
    const isActive = control.dataset.view === activeView;
    control.classList.toggle("is-active", isActive);
    control.setAttribute("aria-current", isActive ? "page" : "false");
  });

  renderModules();
  if (activeView === "repaso") {
    renderQuiz();
  }
  if (activeView === "practica") {
    renderPractice();
  }

  if (shouldScroll) {
    window.requestAnimationFrame(() => {
      scrollToActiveView();
    });
  }
}

function topicCardTemplate(topic, moduleTitle, moduleId) {
  const checked = reviewedTopics.has(topic.id);
  const topicId = escapeHtml(topic.id);
  const studyNotes = getTopicStudyNotes(topic, moduleId);
  return `
    <article class="topic-card" id="tema-${topicId}" data-topic-id="${topicId}">
      <header class="topic-header">
        <div class="topic-title-group">
          <span class="topic-tag">${displayHtml(moduleTitle)}</span>
          <h3>${displayHtml(topic.title)}</h3>
        </div>
        <button class="review-toggle" type="button" aria-pressed="${checked}" data-review="${topicId}">
          ${checked ? "Revisado" : "Marcar"}
        </button>
      </header>

      <section class="topic-section">
        <h4>Explicación breve</h4>
        <p>${displayHtml(topic.explanation)}</p>
      </section>

      <section class="topic-section study-note-box">
        <h4>Apunte de estudio</h4>
        <ul class="study-note-list">
          ${studyNotes.map((note) => `<li>${displayHtml(note)}</li>`).join("")}
        </ul>
      </section>

      <section class="topic-section formula-box">
        <h4>Fórmulas importantes</h4>
        <ul class="formula-list">
          ${topic.formulas.map((formula) => `<li>${displayHtml(formula)}</li>`).join("")}
        </ul>
      </section>

      <section class="topic-section example-box">
        <h4>Ejemplo resuelto</h4>
        <p>${displayHtml(topic.example.prompt)}</p>
        <ol class="steps-list">
          ${topic.example.steps.map((step) => `<li>${displayHtml(step)}</li>`).join("")}
        </ol>
      </section>

      <section class="topic-section errors-box">
        <h4>Errores típicos</h4>
        <ul class="error-list">
          ${topic.mistakes.map((mistake) => `<li>${displayHtml(mistake)}</li>`).join("")}
        </ul>
      </section>

      <section class="topic-section exercise-box">
        <h4>Mini ejercicio</h4>
        <p>${displayHtml(topic.exercise)}</p>
        <button class="solution-toggle" type="button" aria-expanded="false" data-solution="${topicId}">
          Mostrar solución
        </button>
        <div class="solution-box" id="solucion-${topicId}" hidden>${displayHtml(topic.solution)}</div>
      </section>
    </article>
  `;
}

function wireTopicButtons() {
  document.querySelectorAll("[data-review]").forEach((button) => {
    button.addEventListener("click", () => {
      const topicId = button.dataset.review;
      if (reviewedTopics.has(topicId)) {
        reviewedTopics.delete(topicId);
      } else {
        reviewedTopics.add(topicId);
      }
      saveReviewedTopics();
      updateProgress();
      updateReviewButton(button, topicId);
    });
  });

  document.querySelectorAll("[data-solution]").forEach((button) => {
    button.addEventListener("click", () => {
      const solution = document.querySelector(`#solucion-${button.dataset.solution}`);
      const isHidden = solution.hidden;
      solution.hidden = !isHidden;
      button.setAttribute("aria-expanded", String(isHidden));
      button.textContent = isHidden ? "Ocultar solución" : "Mostrar solución";
      if (isHidden) {
        mathTypeset(solution);
      }
    });
  });
}

function updateReviewButton(button, topicId) {
  const isReviewed = reviewedTopics.has(topicId);
  button.setAttribute("aria-pressed", String(isReviewed));
  button.textContent = isReviewed ? "Revisado" : "Marcar";
}

function updateProgress() {
  const reviewedCount = allTopics.filter((topic) => reviewedTopics.has(topic.id)).length;
  const percent = Math.round((reviewedCount / allTopics.length) * 100);
  progressBar.style.width = `${percent}%`;
  progressPercent.textContent = `${percent}%`;
  progressText.textContent = `${reviewedCount} de ${allTopics.length} temas revisados`;
}

function renderCheatsheet() {
  cheatsheetGrid.innerHTML = cheatsheet
    .map(
      (item) => `
        <article class="cheat-card">
          <h3>${displayHtml(item.title)}</h3>
          <p>${displayHtml(item.body)}</p>
        </article>
      `
    )
    .join("");
  mathTypeset(cheatsheetGrid);
}

function renderPractice() {
  const filterOptions = [
    { id: "all", title: "Todas", count: practice.length },
    ...modules.map((module) => ({
      id: module.id,
      title: module.title,
      count: practice.filter((item) => item.moduleId === module.id).length
    }))
  ];

  practiceFilters.innerHTML = filterOptions
    .map(
      (option) => `
        <button class="${option.id === activePracticeArea ? "is-active" : ""}" type="button" data-practice-area="${option.id}">
          <span>${displayHtml(option.title)}</span>
          <strong>${option.count}</strong>
        </button>
      `
    )
    .join("");

  const selectedModules =
    activePracticeArea === "all" ? modules : modules.filter((module) => module.id === activePracticeArea);

  practiceGrid.innerHTML = selectedModules
    .map((module) => {
      const modulePractice = practice.filter((item) => item.moduleId === module.id);
      if (modulePractice.length === 0) {
        return "";
      }

      return `
        <section class="practice-area">
          <div class="practice-area-heading">
            <p class="section-kicker">${displayHtml(module.title)}</p>
            <h3>${displayHtml(module.title)}</h3>
            <span>${modulePractice.length} ejercicios</span>
          </div>
          <div class="practice-cards">
            ${modulePractice
              .map((item) => {
                const exerciseId = practice.indexOf(item);
                return `
                  <article class="practice-card">
                    <div class="practice-card-topline">
                      <span class="practice-chip">${displayHtml(item.difficulty)}</span>
                      <span>${displayHtml(item.moduleTitle)}</span>
                    </div>
                    <h3>${displayHtml(item.title)}</h3>
                    <p>${displayHtml(item.question)}</p>
                    <button class="solution-toggle" type="button" aria-expanded="false" data-practice="${exerciseId}">
                      Mostrar solución
                    </button>
                    <div class="solution-box" id="practice-${exerciseId}" hidden>${displayHtml(item.solution)}</div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");

  practiceFilters.querySelectorAll("[data-practice-area]").forEach((button) => {
    button.addEventListener("click", () => {
      activePracticeArea = button.dataset.practiceArea;
      renderPractice();
    });
  });

  document.querySelectorAll("[data-practice]").forEach((button) => {
    button.addEventListener("click", () => {
      const solution = document.querySelector(`#practice-${button.dataset.practice}`);
      const isHidden = solution.hidden;
      solution.hidden = !isHidden;
      button.setAttribute("aria-expanded", String(isHidden));
      button.textContent = isHidden ? "Ocultar solución" : "Mostrar solución";
      if (isHidden) {
        mathTypeset(solution);
      }
    });
  });

  mathTypeset(practiceGrid);
}

function renderQuiz() {
  if (activeQuizTest) {
    renderQuizQuestion();
    return;
  }

  testChooser.hidden = false;
  quizRunner.hidden = true;
  quizResult.hidden = true;
  testCards.innerHTML = quizTests
    .map(
      (test) => `
        <article class="test-card">
          <div class="test-card-topline">
            <span>${displayHtml(test.suggestedLevel)}</span>
            <strong>${test.questions.length} preguntas</strong>
          </div>
          <h3>${displayHtml(test.subject)}</h3>
          <p>Temas: ${displayHtml(test.questions.map((question) => question.topic).join(", "))}.</p>
          <button class="button primary" type="button" data-start-test="${escapeHtml(test.id)}">Comenzar prueba</button>
        </article>
      `
    )
    .join("");

  testCards.querySelectorAll("[data-start-test]").forEach((button) => {
    button.addEventListener("click", () => startQuiz(button.dataset.startTest));
  });
  mathTypeset(testCards);
}

function startQuiz(testId) {
  activeQuizTest = quizTests.find((test) => test.id === testId) || quizTests[0];
  currentQuizIndex = 0;
  quizStats = { correct: 0, answered: 0, misses: [] };
  quizAnswered = false;
  testChooser.hidden = true;
  quizRunner.hidden = false;
  quizResult.hidden = true;
  renderQuizQuestion();
  queueActiveTestScroll();
}

function renderQuizQuestion() {
  const item = activeQuizTest.questions[currentQuizIndex];
  const total = activeQuizTest.questions.length;
  const progress = Math.round(((currentQuizIndex + 1) / total) * 100);
  quizAnswered = false;
  quizModule.textContent = activeQuizTest.subject;
  quizTopic.textContent = item.topic;
  quizDifficulty.textContent = item.difficulty;
  quizProgressText.textContent = `Pregunta ${currentQuizIndex + 1} de ${total}`;
  quizProgressBar.style.width = `${progress}%`;
  quizQuestion.innerHTML = displayHtml(item.question);
  quizOptions.innerHTML = item.options
    .map(
      (option, index) => `
        <label class="quiz-option">
          <input type="radio" name="quiz-option" value="${index}" />
          <span>${displayHtml(option)}</span>
        </label>
      `
    )
    .join("");
  quizFeedback.hidden = true;
  quizFeedback.className = "quiz-feedback";
  quizFeedback.textContent = "";
  checkQuiz.disabled = false;
  nextQuiz.disabled = true;
  nextQuiz.textContent = currentQuizIndex === total - 1 ? "Ver resultado" : "Siguiente pregunta";
  updateQuizScore();
  mathTypeset(quizCard);
}

function updateQuizScore() {
  const total = activeQuizTest?.questions.length || 0;
  quizScore.textContent = `${quizStats.correct} correctas de ${quizStats.answered} respondidas · ${total} preguntas`;
}

function checkCurrentQuiz() {
  const selected = quizOptions.querySelector("input:checked");
  const item = activeQuizTest.questions[currentQuizIndex];

  if (!selected || quizAnswered) {
    if (!selected) {
      quizFeedback.hidden = false;
      quizFeedback.className = "quiz-feedback is-warning";
      quizFeedback.textContent = "Elige una alternativa antes de responder.";
    }
    return;
  }

  const selectedIndex = Number(selected.value);
  const isCorrect = selectedIndex === item.correctIndex;
  quizAnswered = true;
  quizStats.answered += 1;
  if (isCorrect) {
    quizStats.correct += 1;
  } else {
    quizStats.misses.push(item.topic);
  }

  quizFeedback.hidden = false;
  quizFeedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
  quizFeedback.innerHTML = displayHtml(`${isCorrect ? "Correcto." : "Revisa."} ${item.explanation}`);
  quizOptions.querySelectorAll("input").forEach((input) => {
    input.disabled = true;
  });
  checkQuiz.disabled = true;
  nextQuiz.disabled = false;
  updateQuizScore();
  mathTypeset(quizFeedback);
}

function moveQuiz() {
  if (!activeQuizTest) {
    renderQuiz();
    return;
  }
  if (!quizAnswered) {
    quizFeedback.hidden = false;
    quizFeedback.className = "quiz-feedback is-warning";
    quizFeedback.textContent = "Responde antes de avanzar.";
    return;
  }
  if (currentQuizIndex >= activeQuizTest.questions.length - 1) {
    showQuizResult();
    return;
  }
  currentQuizIndex += 1;
  renderQuizQuestion();
}

function getResultMessage(percent) {
  if (percent < 50) {
    return "Conviene repasar la base antes de seguir practicando ejercicios más difíciles.";
  }
  if (percent < 75) {
    return "Vas bien, pero todavía hay temas que reforzar. Revisa los errores y vuelve a intentarlo.";
  }
  if (percent < 90) {
    return "Buen resultado. Puedes pasar a ejercicios más exigentes.";
  }
  return "Excelente. Tienes una base sólida en esta materia.";
}

function getUniqueMissedTopics() {
  return [...new Set(quizStats.misses)];
}

function showQuizResult() {
  const total = activeQuizTest.questions.length;
  const percent = Math.round((quizStats.correct / total) * 100);
  const missedTopics = getUniqueMissedTopics();
  const missedText = missedTopics.length > 0 ? missedTopics.join(", ") : "sin temas fallados";
  quizRunner.hidden = true;
  testChooser.hidden = true;
  quizResult.hidden = false;
  quizResult.innerHTML = `
    <div class="quiz-result-head">
      <p class="section-kicker">${displayHtml(activeQuizTest.subject)}</p>
      <h3>Resultado: ${quizStats.correct}/${total}</h3>
      <strong>${percent}% de logro</strong>
    </div>
    <p class="quiz-result-message">${displayHtml(getResultMessage(percent))}</p>
    <div class="quiz-result-stats">
      <span>Correctas: ${quizStats.correct}</span>
      <span>Incorrectas: ${total - quizStats.correct}</span>
      <span>Temas para reforzar: ${displayHtml(missedText)}</span>
    </div>
    <div class="quiz-result-actions">
      <button class="button primary" type="button" data-quiz-action="retry">Reintentar prueba</button>
      <button class="button secondary" type="button" data-quiz-action="practice">Practicar ejercicios de esta materia</button>
      <button class="button secondary" type="button" data-quiz-action="module">Repasar módulo</button>
      <button class="button secondary" type="button" data-quiz-action="cheatsheet">Ver chuleta</button>
      <button class="button secondary" type="button" data-quiz-action="dashboard">Volver al dashboard</button>
      <button class="button ghost" type="button" data-quiz-action="back">Volver a pruebas</button>
    </div>
  `;
  quizResult.querySelectorAll("[data-quiz-action]").forEach((button) => {
    button.addEventListener("click", () => handleQuizResultAction(button.dataset.quizAction));
  });
  mathTypeset(quizResult);
}

function handleQuizResultAction(action) {
  if (action === "retry") {
    startQuiz(activeQuizTest.id);
    return;
  }
  if (action === "practice") {
    activePracticeArea = activeQuizTest.moduleId;
    setActiveView("practica", true);
    return;
  }
  if (action === "module") {
    setActiveView(activeQuizTest.moduleId, true);
    return;
  }
  if (action === "cheatsheet") {
    setActiveView("chuleta", true);
    return;
  }
  if (action === "dashboard") {
    activeQuizTest = null;
    renderQuiz();
    scrollToSection("#dashboard");
    return;
  }
  activeQuizTest = null;
  renderQuiz();
  scrollToSection("#repaso");
}

function filterWorkTopics(category) {
  document.querySelector("#workTopicsGrid")?.classList.toggle("is-filtered", category !== "all");
  workTopicCards.forEach((card) => {
    card.hidden = category !== "all" && card.dataset.topicCategory !== category;
  });

  topicCategoryFilters?.querySelectorAll("[data-topic-category]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.topicCategory === category);
  });
}

function placeResourcesEarly() {
  const quickAccess = document.querySelector("#accesos");
  const resources = document.querySelector("#recursos");
  if (quickAccess && resources && quickAccess.nextElementSibling !== resources) {
    quickAccess.after(resources);
  }

  const temas = document.querySelector("#temas");
  const material = document.querySelector("#material");
  if (temas && material && temas.nextElementSibling !== material) {
    temas.after(material);
  }

  const formato = document.querySelector("#formato");
  if (material && formato && material.nextElementSibling !== formato) {
    material.after(formato);
  }
}

function parseCanvasMockData(rawData) {
  const parsed = typeof rawData === "string" ? JSON.parse(rawData) : rawData;
  const courses = Array.isArray(parsed?.courses) ? parsed.courses : [];

  return {
    courses: courses.map((course, index) => ({
      id: course.id || `canvas-course-${index + 1}`,
      name: course.name || `Curso ${index + 1}`,
      modules: Array.isArray(course.modules) ? course.modules : [],
      assignments: Array.isArray(course.assignments)
        ? course.assignments.map((assignment, assignmentIndex) => ({
            title: assignment.title || `Evaluación ${assignmentIndex + 1}`,
            dueDate: assignment.dueDate || "",
            topics: Array.isArray(assignment.topics) ? assignment.topics : []
          }))
        : []
    }))
  };
}

function matchCanvasTopicsWithNexaMateModules(topics = []) {
  const haystack = topics.join(" ").toLowerCase();

  return modules.filter((module) => {
    const moduleText = `${module.title} ${module.summary} ${module.topics
      .map((topic) => `${topic.title} ${topic.keywords}`)
      .join(" ")}`.toLowerCase();
    return haystack
      .split(/\s+/)
      .filter((word) => word.length > 3)
      .some((word) => moduleText.includes(word));
  });
}

function renderImportedCourses(canvasData) {
  if (!importedCourses) {
    return;
  }

  const courses = canvasData.courses || [];
  if (courses.length === 0) {
    importedCourses.innerHTML = `<p class="empty-state">No se encontraron cursos en el archivo importado.</p>`;
    return;
  }

  importedCourses.innerHTML = courses
    .map((course) => {
      const assignmentTopics = course.assignments.flatMap((assignment) => assignment.topics || []);
      const matchedModules = matchCanvasTopicsWithNexaMateModules([...course.modules, ...assignmentTopics]);
      const matchedList =
        matchedModules.length > 0
          ? matchedModules
              .map(
                (module) => `
                  <button class="button secondary" type="button" data-canvas-module="${escapeHtml(module.id)}">
                    Repasar ${displayHtml(module.title)}
                  </button>
                `
              )
              .join("")
          : `<span class="status-pill">Sin coincidencias automáticas</span>`;

      return `
        <article class="imported-course-card">
          <span class="status-pill">Curso importado</span>
          <h3>${displayHtml(course.name)}</h3>
          <p><strong>Módulos Canvas:</strong> ${displayHtml(course.modules.join(", ") || "sin módulos declarados")}</p>
          <div class="assignment-list">
            ${course.assignments
              .map(
                (assignment) => `
                  <div>
                    <strong>${displayHtml(assignment.title || "Evaluación")}</strong>
                    <span>${displayHtml(assignment.dueDate || "sin fecha")}</span>
                    <p>${displayHtml((assignment.topics || []).join(", ") || "sin temas declarados")}</p>
                  </div>
                `
              )
              .join("")}
          </div>
          <div class="route-actions">${matchedList}</div>
        </article>
      `;
    })
    .join("");

  importedCourses.querySelectorAll("[data-canvas-module]").forEach((button) => {
    button.addEventListener("click", () => setActiveView(button.dataset.canvasModule, true));
  });
}

function loadCanvasDemoData() {
  const demoData = {
    courses: [
      {
        name: "Cálculo I",
        modules: ["Límites", "Derivadas", "Integrales"],
        assignments: [
          {
            title: "Control 1",
            dueDate: "2026-07-15",
            topics: ["Límites", "Continuidad"]
          },
          {
            title: "Tarea de derivadas",
            dueDate: "2026-07-24",
            topics: ["Regla de la cadena", "Optimización"]
          }
        ]
      }
    ]
  };

  renderImportedCourses(parseCanvasMockData(demoData));
  if (canvasImportStatus) {
    canvasImportStatus.textContent = "Demo cargada. NexaMate sugirió módulos relacionados con el curso.";
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  safeStorageSet(THEME_KEY, theme);
  themeToggle.querySelector(".theme-label").textContent = theme === "dark" ? "Claro" : "Oscuro";
}

function initTheme() {
  const stored = safeStorageGet(THEME_KEY);
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(stored || preferred);
}

function setMobileNav(open) {
  mobileNav.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar navegación" : "Abrir navegación");
  document.body.classList.toggle("nav-open", open);
}

function updateStickyActions() {
  document.body.classList.toggle("has-sticky-actions", window.scrollY > 260);
}

topicCategoryFilters?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-topic-category]");
  if (!button) {
    return;
  }
  filterWorkTopics(button.dataset.topicCategory);
});

loadCanvasDemo?.addEventListener("click", loadCanvasDemoData);

canvasFile?.addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) {
    return;
  }

  try {
    const text = await file.text();
    renderImportedCourses(parseCanvasMockData(text));
    if (canvasImportStatus) {
      canvasImportStatus.textContent = `Archivo "${file.name}" importado correctamente.`;
    }
  } catch {
    if (canvasImportStatus) {
      canvasImportStatus.textContent = "No se pudo leer el JSON. Revisa la estructura del archivo.";
    }
  }
});

materialPreviewToggle?.addEventListener("click", () => {
  const willOpen = materialPreview.hidden;
  materialPreview.hidden = !willOpen;
  materialPreviewToggle.setAttribute("aria-expanded", String(willOpen));
  materialPreviewToggle.textContent = willOpen ? "Ocultar ejemplo de material" : "Ver ejemplo de material";
  if (willOpen) {
    mathTypeset(materialPreview);
  }
});

searchInput.addEventListener("input", (event) => {
  renderModules(event.target.value);
});

viewControls.forEach((control) => {
  control.addEventListener("click", () => {
    setActiveView(control.dataset.view, true);
    setMobileNav(false);
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");

    if (!hash || hash === "#") {
      return;
    }

    const target = document.getElementById(hash.slice(1));
    if (!target) {
      return;
    }

    event.preventDefault();
    scrollToSection(target);
    history.pushState(null, "", hash);
    setMobileNav(false);
  });
});

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  applyTheme(current === "dark" ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  setMobileNav(mobileNav.hidden);
});

window.addEventListener("scroll", updateStickyActions, { passive: true });

mobileNav.addEventListener("click", (event) => {
  if (event.target.matches("[data-view], a")) {
    setMobileNav(false);
  }
});

checkQuiz.addEventListener("click", checkCurrentQuiz);
nextQuiz.addEventListener("click", moveQuiz);
resetQuiz.addEventListener("click", () => {
  if (activeQuizTest) {
    startQuiz(activeQuizTest.id);
    return;
  }
  renderQuiz();
});
backToTests.addEventListener("click", () => {
  activeQuizTest = null;
  renderQuiz();
});

window.addEventListener("katex-ready", () => {
  mathTypeset(document.body);
});

placeResourcesEarly();
initTheme();
updateStickyActions();
activeView = isValidView(safeStorageGet(ACTIVE_VIEW_KEY)) ? safeStorageGet(ACTIVE_VIEW_KEY) : "inicio";
renderCheatsheet();
renderPractice();
renderQuiz();
filterWorkTopics("all");
setActiveView(activeView);
