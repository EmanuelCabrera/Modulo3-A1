Part 2: Conceptual Validation
1. Event Loop Architecture

El Event Loop es el mecanismo que utiliza Node.js para manejar concurrencia a pesar de ejecutarse en un entorno de un solo hilo. Todo el código síncrono se ejecuta en el Call Stack, mientras que las operaciones asíncronas (I/O, timers, peticiones de red, etc.) se delegan al sistema operativo o al thread pool de libuv.

Cuando estas operaciones finalizan, sus callbacks se encolan en la Task Queue. El Event Loop verifica constantemente si el Stack está vacío y, cuando lo está, toma la siguiente tarea de la cola y la ejecuta.
Este mecanismo permite que Node.js ejecute operaciones no bloqueantes y mantenga múltiples tareas en progreso sin detener el hilo principal.

2. Flow Control Patterns

El problema conocido como Callback Hell surge cuando se empiezan a anidar funciones callback unas dentro de otras, generando estructuras piramidales difíciles de leer y mantener. Esto incrementa la complejidad ciclomática, dificulta el manejo de errores y genera un alto acoplamiento entre funciones.

Las Promises mejoran este escenario al proveer un flujo más estructurado y predecible, desacoplando éxito y error (then / catch) y permitiendo encadenamiento sin anidación.
Por otro lado, async/await es una mejora sintáctica sobre Promises pero simplifica aún más el flujo, ya que puedo escribir código asíncrono como si fuera secuencial. Esto reduce la complejidad, facilita el manejo de errores con try/catch y mejora notablemente la legibilidad y mantenibilidad del código.

3. Promise Lifecycle

Una Promise atraviesa tres estados posibles:

pending: estado inicial, sin resultado aún.

fulfilled: la operación terminó con éxito.

rejected: la operación falló.

Las transiciones siempre van de pending hacia fulfilled o rejected, y el estado es inmutable una vez resuelto.

Si una Promise se rechaza y no manejo ese error (con .catch() o con try/catch en async/await), aparece un unhandled rejection.
En Node.js moderno esto puede provocar un warning o incluso terminar en un crash del proceso, ya que se trata de un error no capturado que deja el flujo en un estado inconsistente y puede interrumpir operaciones pendientes.

4. Syntax and Syntactic Sugar

Tanto .then() como async/await se basan en Promises, pero organizan el código de manera distinta.

.then(): es más declarativo, útil para composición funcional y para manejar múltiples Promises en paralelo, especialmente con Promise.all, Promise.race, etc.

async/await: ofrece un estilo más lineal y legible, ideal para flujos que dependen de pasos secuenciales. También mejora la gestión de errores mediante try/catch.

En general, uso async/await para procesos lineales o cuando quiero reducir profundidad y complejidad estructural. Dejo .then() para escenarios donde necesito componer Promises o coordinar concurrencia.

5. I/O Model

En Node.js es clave diferenciar entre operaciones CPU-bound y I/O-bound:

Las operaciones I/O-bound (acceso a disco, consultas a BD, operaciones de red) no bloquean el Event Loop porque se delegan al sistema operativo o al thread pool. Esto permite que el servidor siga respondiendo a otras solicitudes mientras espera los resultados.

Las operaciones CPU-bound (cálculos pesados, encriptación, compresión, transformaciones intensivas) sí bloquean el hilo principal, ya que JavaScript debe ejecutarlas directamente en el Call Stack.

Cuando una tarea CPU-intensiva corre en el main thread, el Event Loop se bloquea, incrementa la latencia y puede dejar la aplicación completamente inactiva. En estos casos conviene usar Worker Threads, procesos hijos o externalizar ese procesamiento a otros servicios para evitar bloquear la aplicación.