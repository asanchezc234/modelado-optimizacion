# Agentes de Modelado en Optimización (IIND2501)

Cinco agentes que hacen el trabajo repetitivo del curso. Cada uno es una **skill**: una carpeta con sus instrucciones (`SKILL.md`), su código (`scripts/`) y su horario (`TAREA.md`). Los ejecuta el **Claude del curso**, una cuenta de Claude del equipo docente, desde la app de escritorio, con la sesión de Bloque Neón iniciada en su navegador integrado.

| Agente | Qué hace | Cuándo | Deja |
|---|---|---|---|
| **Simón Plex** (`simon/`) | Corrige las complementarias con la rúbrica | Jueves, 6:00 p. m. | Nota y comentarios por criterio, **ocultos**, en Bloque Neón |
| **Julián** (`julian/`) | Corrige los preparciales | Todos los días, 8:00 p. m. | Nota y PDF comentado en el buzón «Preparciales»; resultado cifrado en el sitio |
| **Dualberto** (`dualberto/`) | Crea los cuestionarios personalizados | Al cerrar cada proyecto o laboratorio | Un cuestionario por estudiante, **inactivo** y solo para él o ella |
| **Holgura** (`holgura/`) | Mantiene el sitio al día con Bloque Neón | Todos los días, 8:45 p. m. | Tablero y cifras del sitio, solo agregados |
| **Ana Lisis** (`ana/`) | Hace el resumen semanal y califica a los demás agentes | Lunes, 7:00 a. m. | Informe al equipo: correo, complementarias, preparciales, uso del sitio, tokens y nota de cada agente |

## Reglas comunes
- Todo lo que escriben en Bloque Neón queda **oculto**; el asistente revisa y lo hace visible. Ningún agente publica, activa ni notifica.
- Ningún dato de estudiantes va al repositorio público del sitio (Holgura revisa antes de cada publicación).
- Nadie escribe contraseñas: la sesión la inicia una persona del equipo.
- Cada agente registra al final de cada corrida los tokens que gastó (estimados) con `scripts/registrar_corrida.py`; Ana Lisis los suma cada semana.

## Cómo se instalan (una vez, en la cuenta del Claude del curso)
1. En la app de escritorio de Claude, en la configuración de Skills, subir el `.zip` de cada agente (la copia completa la tiene el equipo docente; la de este sitio no trae configuración ni soluciones).
2. Copiar `config.ejemplo.json` como `config.privado.json` y llenarlo (cuenta, semestre, secciones, carpeta privada).
3. Crear una tarea programada por agente con el horario y el texto de su `TAREA.md`.
4. Dejar el computador encendido, la app abierta y la sesión de Bloque Neón iniciada en su navegador integrado.

Licencia de uso: material del equipo docente de Modelado en Optimización, Universidad de los Andes.
