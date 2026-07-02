# NexaMate Study Platform

Esta es una copia independiente de NexaMate enfocada exclusivamente como plataforma de estudio. No corresponde a la landing comercial de clases particulares y no modifica el proyecto original.

## Objetivo

NexaMate Study Platform sirve para organizar contenidos, repasar módulos, practicar ejercicios, rendir pruebas de alternativas y revisar fórmulas clave desde una página estática sin backend.

## Cómo ejecutar

Puedes abrir `index.html` directamente en el navegador.

También puedes usar un servidor local simple:

```bash
python3 -m http.server 4173
```

Luego abre:

```text
http://127.0.0.1:4173/
```

## Estructura

- `index.html`: estructura de la plataforma, dashboard, recursos, ruta de estudio, progreso y Canvas.
- `styles.css`: estilos responsive, modo claro/oscuro y componentes visuales.
- `app.js`: contenidos, ejercicios, pruebas, chuleta, progreso, navegación y mock de Canvas.
- `README.md`: documentación de esta copia independiente.

## Funciones principales

- Módulos explicativos por materia.
- Ejercitación por área con soluciones desplegables.
- Pruebas de alternativas por materia.
- Chuleta de fórmulas.
- Buscador interno para módulos.
- Barra de progreso guardada en `localStorage`.
- Modo claro/oscuro.
- Navegación responsive.
- Importador demo para datos tipo Canvas.

## Cómo editar contenidos

En `app.js`:

- Módulos: edita el arreglo `modules`.
- Ejercicios: edita el arreglo `practice`.
- Pruebas: edita el arreglo `quizTests`.
- Chuleta: edita el arreglo `cheatsheet`.

Cada tema de `modules` puede incluir explicación, fórmulas, ejemplo resuelto, errores típicos y ejercicio breve.

## Progreso

El progreso se guarda en `localStorage` con claves propias de esta copia:

- `nexamate-study-reviewed-topics`
- `nexamate-study-theme`
- `nexamate-study-active-view-v1`

Esto evita mezclar el avance con otras versiones de NexaMate.

## Pruebas de alternativas

Las pruebas están organizadas por materia:

- Álgebra y precálculo
- Funciones y gráficos
- Trigonometría
- Límites y continuidad
- Derivadas
- Integrales
- Álgebra lineal inicial
- Ecuaciones diferenciales introductorias

Cada prueba muestra puntaje, porcentaje, correctas, incorrectas, temas para reforzar y acciones internas: reintentar, practicar, repasar módulo, ver chuleta o volver al dashboard.

## Integración futura con Canvas

La sección “Integración con Canvas” no usa credenciales ni se conecta a una API real. Está preparada para importar un JSON de prueba con esta estructura:

```json
{
  "courses": [
    {
      "name": "Cálculo I",
      "modules": ["Límites", "Derivadas", "Integrales"],
      "assignments": [
        {
          "title": "Control 1",
          "dueDate": "2026-07-15",
          "topics": ["Límites", "Continuidad"]
        }
      ]
    }
  ]
}
```

Funciones relacionadas en `app.js`:

- `parseCanvasMockData`
- `renderImportedCourses`
- `matchCanvasTopicsWithNexaMateModules`

La idea futura es que Canvas entregue cursos, módulos y evaluaciones, y NexaMate sugiera contenidos, ejercicios, pruebas y fórmulas asociadas.

## Nota de independencia

La carpeta original `outputs/math-study-platform` queda intacta. Todos los cambios de esta versión están en `outputs/nexamate-study-platform`.
