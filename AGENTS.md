# Vínculos · Continuidad del curso

## Punto de partida

El 16 de diciembre de 2026 se recuperó la edición 5 de [Vínculos en Sites](https://vinculos-curso-pareja.dressytangerine2048.chatgpt.site/). Esta edición desarrolla 8 capítulos con 4 temas cada uno. El texto suma 58 715 palabras según los recuentos del curso. La estimación de 4 h 54 min suma la duración de cada capítulo redondeada a 200 palabras por minuto. Los vídeos y ejercicios se cuentan aparte.

[GitHub Pages](https://rousellz.github.io/vinculos/) publica la raíz de main. Sites y el HTML descargable son copias independientes. Antes de retomar una revisión, comprueba la última versión de cada publicación y el historial de Git. Si han divergido, compara los cambios y conserva el trabajo más reciente en cada una. Registra aquí los cambios y pendientes al cerrar una revisión, sin incluir datos personales ni conversaciones privadas.

## Criterios de edición

- El curso se puede completar leyendo en español. La biblioteca opcional ofrece una ruta en español y otra que incluye recursos en inglés. Conserva ambas.
- Procura al menos media hora de lectura propia por capítulo. Evita alargar con repeticiones. Presenta el concepto y su objetivo antes de cada tema, desarrolla una escena concreta y comprueba con un caso nuevo qué aprendió el lector.
- Distingue lo observado de las inferencias. Explica los límites de cada estudio y verifica las fuentes antes de cambiar conclusiones. Evita diagnosticar a quien lee o a su pareja.
- En una revisión pedagógica, recorre los capítulos en orden. Comprueba que una persona pueda explicar y aplicar cada concepto al terminar. Revisa la pertinencia y disponibilidad de los enlaces audiovisuales por separado.
- La revisión editorial de los ocho capítulos ya está incorporada. El control automático cubre la estructura. La calidad de los ejemplos y la reproducción de medios externos requieren revisión aparte.

## Edición y comprobaciones

- Edita las lecciones, objetivos, referencias, casos y catálogos en data.js. La navegación y el progreso están en app.js. Las interacciones están en labs.js y dynamics.js. Los estilos están en style.css y dynamics.css.
- Conserva las rutas de capítulo y tema y la compatibilidad de la clave local vinculos-1. El progreso depende del navegador y del origen. Comprueba con datos de prueba que se puede retomar una lectura.
- Ejecuta `python -m http.server 8000 --bind 127.0.0.1` en la raíz y abre la portada. Prueba el acceso directo a #capitulo/1/1/1, el cambio de tema, la práctica, la biblioteca y el caso final.
- Genera el descargable con `python exportar.py`. Ejecuta `node verificar.cjs Vinculos-curso-interactivo.html`. Abre también el HTML generado para comprobar que funciona sin el servidor. Conserva los avisos de licencia de las tipografías.
- El HTML generado se distribuye por separado. No lo edites a mano ni lo uses para sustituir el código fuente. Al publicar, comprueba que el contenido servido coincide con la revisión prevista y deja constancia de qué copias se actualizaron.
