// Currículo Mineduc 1° medio. Para agregar un laboratorio: añade el id en `lab` y define L[oa].
export const U=[
{n:1,h:72,oa:[[1,'Operaciones con racionales'],[2,'Potencias de exponente entero'],[3,'Productos notables'],[7,'Cono: área y volumen']]},
{n:2,h:54,oa:[[4,'Sistemas de ecuaciones 2×2'],[5,'Rectas ax + by = c'],[6,'Sectores y segmentos circulares']]},
{n:3,h:63,oa:[[8,'Homotecia'],[9,'Teorema de Tales'],[10,'Semejanza y escala'],[11,'Homotecia vectorial']]},
{n:4,h:77,oa:[[12,'Nubes de puntos'],[13,'Comparar poblaciones'],[14,'Reglas de probabilidad'],[15,'Azar y tabla de Galton']]}];
// test = fase Valida (caso nuevo), reto = fase Reto (transferencia). tol = tolerancia numérica.
export const L={
2:{lab:'potencias',explore:'Elige una base y baja el exponente de 4 a −4. Mira qué pasa con los pasos de la cadena al cruzar el 0.',
 test:{q:'Según tu regla, ¿cuánto es (1/2)^−3?',ans:8},reto:{q:'Calcula (2/3)^−2. Acepto 9/4 o decimal.',ans:2.25,tol:.01}},
4:{lab:'sistemas',explore:'Mueve una pendiente o un intercepto a la vez. Busca cuándo las rectas se cruzan, son paralelas o se superponen.',
 test:{q:'y = 2x + 1 e y = −x + 4 se cruzan. ¿Cuánto vale x ahí?',ans:1},reto:{q:'y = 3x + 2 e y = 3x − 5. Escribe 0 (sin solución), 1 (una) o 99 (infinitas).',ans:0}},
8:{lab:'homotecia',explore:'Cambia el factor k, incluso a negativo. Observa lados, orientación y área de la imagen.',
 test:{q:'Un triángulo de área 6 se transforma con k = −2. ¿Área de la imagen?',ans:24},reto:{q:'¿Qué |k| duplica el área? Usa 2 decimales.',ans:1.41,tol:.01}},
15:{lab:'galton',explore:'Suelta bolitas varias veces. ¿Por qué se acumulan al centro? Reinicia y repite para comparar.',
 test:{q:'Con 5 niveles, ¿cuántos caminos distintos llegan al casillero de 2 izquierdas y 3 derechas?',ans:10},reto:{q:'¿Probabilidad de ese casillero? Acepto 5/16 o decimal.',ans:.3125,tol:.001}}};
