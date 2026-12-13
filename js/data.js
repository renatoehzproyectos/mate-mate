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
L[3]={lab:'productos',explore:'Cambia a y b. Mira cómo se parte el cuadrado grande en cuatro regiones y qué área tiene cada una.',
 test:{q:'En (x + 5)², ¿cuál es el coeficiente del término del medio?',ans:10},reto:{q:'Calcula 51² pensando en (50 + 1)².',ans:2601}};
L[7]={lab:'cono',explore:'Cambia radio y altura. Compara el cono con el cilindro que lo contiene. ¿Cuántos conos llenan un cilindro?',
 test:{q:'Un cono tiene r = 3 y h = 4. ¿Cuánto mide su generatriz s?',ans:5},reto:{q:'Volumen de ese cono con π ≈ 3,14.',ans:37.68,tol:.1}};
L[9]={lab:'tales',explore:'Mueve las transversales y el ángulo. Compara a:b con c:d. Luego inclina la 2.ª transversal y observa qué se rompe.',
 test:{q:'SA = 4, AA′ = 2 y SB = 6, con AB paralela a A′B′. ¿Cuánto mide BB′?',ans:3},reto:{q:'Un palo de 2 m da sombra de 3 m. Un árbol da sombra de 12 m. ¿Altura del árbol?',ans:8}};
L[6]={lab:'sectores',explore:'Cambia el ángulo central y el radio. ¿Qué fracción del círculo es el sector? ¿Y del perímetro?',
 test:{q:'Sector de 120° en un círculo. ¿Qué fracción del área ocupa? Acepto 1/3.',ans:.3333,tol:.001},reto:{q:'Área de un sector de 60° con r = 6 y π ≈ 3,14.',ans:18.84,tol:.05}};
L[1]={lab:'racionales',explore:'Alterna × y +. Prueba k negativo y fraccionario. ¿Cuándo salta de lado la secuencia? ¿Cuándo se acerca a 0?',
 test:{q:'Calcula (−3/4) · (−2/3). Acepto fracción o decimal.',ans:.5},reto:{q:'Calcula −2,5 + 3/4 ÷ (−1/2).',ans:-4}};
L[5]={lab:'recta',explore:'Mueve a, b y c uno por vez. Las líneas punteadas son rectas con otro c. ¿Qué se mantiene igual?',
 test:{q:'En 2x + 4y = c, ¿cuál es la pendiente? Usa decimal.',ans:-.5},reto:{q:'La recta 3x + y = c pasa por (1, 2). ¿Cuánto vale c?',ans:5}};
L[10]={lab:'escala',explore:'Cambia n. El rectángulo ámbar es el modelo dentro del real. ¿Cómo cambian largos y área?',
 test:{q:'Un plano está a escala 1:500. ¿Cuántos metros reales son 4 cm del plano?',ans:20},reto:{q:'En esa escala, ¿por cuánto se divide el área real para obtener la del plano?',ans:250000}};
L[11]={lab:'vector',explore:'Cambia k, incluso a negativo. Compara el vector ámbar con el celeste: largo, dirección y sentido.',
 test:{q:'Vector (3, −2) por k = −2. ¿Cuánto vale la coordenada y?',ans:4},reto:{q:'k·(4, 6) = (2, 3). ¿Cuánto vale k?',ans:.5}};
L[12]={lab:'nube',explore:'Mueve la relación de −1 a 1 y pide muestras nuevas. ¿Cómo se ve cada relación? ¿Qué pasa en 0?',
 test:{q:'Sube x y también sube y, en franja angosta. Escribe 1 directa fuerte, 2 directa débil, 3 indirecta fuerte, 4 ninguna.',ans:1},reto:{q:'Los puntos bajan al subir x, en franja angosta. Misma clave de respuestas.',ans:3}};
L[13]={lab:'poblaciones',explore:'Cambia la separación y pide muestras nuevas. La recta punteada separa las dos nubes: mira cuántos puntos quedan mal.',
 test:{q:'Con separación 0, ¿cuántos de 60 quedan mal clasificados aprox.? Elige 0, 15, 30 o 60.',ans:30},reto:{q:'¿Se separan mejor si las nubes se alejan o se acercan? Escribe 1 si se alejan, 2 si se acercan.',ans:1}};
L[14]={lab:'arbol',explore:'Mueve P(A) y P(B). Cada hoja multiplica a lo largo de su rama. ¿Cómo sale P(A o B)?',
 test:{q:'Dos semáforos: verde el 50 % y verde el 35 %. ¿P(ambos verdes)?',ans:.175},reto:{q:'Con los mismos semáforos, ¿P(al menos uno verde)?',ans:.675,tol:.001}};
