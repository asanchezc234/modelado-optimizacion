# Ejemplo de pregunta (Lab de implementación 1, 2026-20)

**Título:** Tu bodega en los meses 6 y 7

**Enunciado:** (con la gráfica de inventario del propio estudiante)
Según **tu** modelo, al final del mes 6 la bodega queda exactamente llena: 110 t de Espresso + 34 t de Americano + 116 t de Latte = 260 t. En el mes 7 tu modelo **no produce** nada de Espresso ni de Latte.

a) ¿Por qué a tu modelo le conviene producir Espresso en el mes 6 y guardarlo, en vez de producirlo en el mes 7? Justifica con números de tu archivo: costo de producción (590 en el mes 6 y 610 en el mes 7), costo de almacenamiento (18) y la pérdida de cada mes (2,6 % y 3,0 %).

b) ¿Qué línea de **tu** código impide que guarde todavía más café en el mes 6? Cópiala y explica qué pasaría con el costo total si esa restricción no existiera.

**Respuesta esperada (AnswerKey):** Para entregar 1 t en el mes 7: produciendo en el mes 7 cuesta 610/(1−0,03) ≈ 628,9; produciendo en el mes 6 cuesta 590/(1−0,026) + 18 ≈ 623,7. Producir antes es más barato. La restricción que lo limita es la de capacidad, activa en el mes 6 (260 = k). Sin ella el costo total bajaría o quedaría igual, nunca subiría, porque se relaja el problema. Puntaje completo: compara costo efectivo con pérdida y almacenamiento, e identifica la restricción de capacidad como activa.

**Por qué es buena:** usa sus propios números, no se responde copiando teoría y obliga a leer su propio código.
