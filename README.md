# Modelado en Optimización · sitio del curso

Sitio estático para GitHub Pages. Secciones públicas: Inicio, Integrantes y Reglamento. Tablero, Preparciales, Banco de problemas y Resultados piden ingresar (estudiante con su código, sin clave). Seguimiento es solo para el equipo docente, con la clave del equipo.

## Cómo se protege la información
- El repositorio es público: nada legible de un estudiante se guarda aquí.
- `data/resultados.json`: cada resultado va cifrado con el código y la clave que el estudiante escribe en su hoja.
- `data/equipo.json`: seguimiento cifrado con la llave del equipo (`data/llave.json`). Solo se abre con la clave que el equipo creó en `#configurar`.
- `data/tablero.json`: solo promedios por sección y semana.

## Corrida diaria (Claude del curso, 8:00 p. m.)
1. Lee el buzón «Preparciales» de Bloque Neón, califica y actualiza la carpeta privada (`resultados.json`, `esfuerzo.json`, `tablero.json`).
2. `python3 tools/build.py --privado RUTA_PRIVADA`
3. Commit y push de `data/`.
