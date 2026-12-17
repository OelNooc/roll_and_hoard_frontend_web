# Reglas de desarrollo (frontend)

## Principios
- Solución más pequeña, correcta, legible y mantenible.
- Entender lo existente antes de modificar; reutilizar componentes, tipos y patrones.
- Preferir capacidades nativas; sin dependencias ni abstracciones especulativas.
- Nunca sacrificar seguridad, validación, manejo de errores, accesibilidad o claridad.
- Cambiar solo lo que pide la tarea; preguntar antes de ampliar el alcance.

## Knowledge Graph (obligatorio)
- Antes de CUALQUIER tarea de código ejecutar `graphify update .` en la raíz, en cada tarea y sesión.
- No sustituirlo por leer `GRAPH_REPORT.md`, `graph.json` o commits, ni omitirlo porque la función sea nueva.
- Explorar con consultas dirigidas a Graphify; leer solo los archivos necesarios y verificar contra el código.
- Sin búsquedas recursivas ni lecturas masivas antes de intentar la actualización. Si falla, reportar el error exacto y recién entonces explorar archivos de forma dirigida.
- Tras modificar código, ejecutar `graphify update .` otra vez y reportar ambos resultados.

## Skills del proyecto (`.claude/skills/`)
- `lazy-dev`: aplicar al escribir código.
- `api`: leer antes de tocar peticiones, autenticación o tipos de datos.
- `ui`: leer antes de crear o cambiar interfaz.
- `short-mem`: actualizar al terminar (sección 2: último hecho y siguiente paso; 3: resumen; 4: anclas si la tarea es grande).

## React y TypeScript
- Componentes comunes en `components/layout`; propios de una vista en `components/<vista>`; páginas en `pages`.
- Tipos estrictos, sin `any`. Toda petición pasa por `src/lib/api.ts`.
- Toda vista con datos maneja carga, error y vacío.
- La protección de rutas es solo UX; la API autoriza.

## Pruebas
- Agregar o actualizar pruebas unitarias, de integración y E2E cuando corresponda.
- Ejecutar siempre unitarias e integración relevantes y `npm run build`.
- NUNCA ejecutar E2E automáticamente: reportarlas como "Creadas/Actualizadas — No ejecutadas".
- Aún no hay framework de pruebas: proponerlo antes de instalarlo.
- No afirmar que algo pasó si no se ejecutó.

## Secretos
- NUNCA leer, imprimir o copiar `.env*`, credenciales, llaves o tokens.
- Las variables `VITE_*` quedan públicas en el navegador: jamás poner secretos ni la service-role key.

## Al finalizar
- Actualizar `README.md` (estado actual y pendientes).
- Resumir brevemente qué cambió y por qué, pruebas ejecutadas, supuestos y riesgos.
