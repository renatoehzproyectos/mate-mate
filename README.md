# Mate 1° medio: descubrimiento visual
Sitio estático (sin build). Método: Explora → Hipótesis → Valida → Reto, más repaso a los 2 días.
## Estructura
- `index.html`: shell. `css/style.css`: tokens y estilos móvil primero.
- `js/data.js`: unidades, OA y lecciones (`L[oa]`: lab, explore, test, reto).
- `js/labs.js`: un laboratorio por función `labs.nombre(root)`.
- `js/app.js`: rutas por hash (`#oa2`), progreso en localStorage (clave `am1`).
## Agregar una lección
1. Escribe `labs.nuevo(root)` en labs.js. 2. Añade `L[oa]={lab:'nuevo',explore,test,reto}` en data.js.
## Desplegar
`git init && git add . && git commit -m init`, súbelo a GitHub, importa el repo en Vercel (Framework: Other, sin build ni output dir).
## Pendiente
Los 15 OA tienen laboratorio. Siguiente: agregar casos límite y más preguntas por OA, y manifest PWA.
