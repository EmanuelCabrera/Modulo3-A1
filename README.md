# Módulo 3 - Asincronía en Node.js

Este proyecto es una práctica educativa que demuestra diferentes patrones de programación asíncrona en Node.js. El objetivo es comparar y entender las diferencias entre callbacks, Promises, async/await y ejecución en paralelo.

## 📋 Descripción del Proyecto

El proyecto contiene ejercicios prácticos que leen tres archivos de texto de forma secuencial o paralela, utilizando diferentes técnicas de programación asíncrona:

- **Callbacks**: Implementación tradicional con funciones callback anidadas
- **Promises**: Uso de `.then()` y `.catch()` para manejar operaciones asíncronas
- **Async/Await**: Sintaxis moderna y más legible para código asíncrono
- **Promise.all**: Ejecución en paralelo de múltiples operaciones asíncronas

## 📁 Estructura del Proyecto

```
Modulo3-A1/
├── README.md
├── respuestas.md          # Respuestas conceptuales sobre Event Loop y asincronía
└── tarea/
    ├── tarea.js           # Archivo principal con los ejercicios
    └── inputs/
        ├── input1.txt     # Primer archivo de entrada
        ├── input2.txt     # Segundo archivo de entrada
        └── input3.txt     # Tercer archivo de entrada
```

## 🚀 Cómo Probar tarea.js

### Prerrequisitos

- Node.js instalado (versión 12 o superior recomendada)
- Acceso a la terminal/consola

### Pasos para Ejecutar

1. **Abrir la terminal** y navegar a la carpeta del proyecto:
   ```bash
   cd "C:\Users\Emanuel_Cabrera\Documents\CURSO MINDHUB\Modulo3-A1\tarea"
   ```

2. **Ejecutar el archivo tarea.js**:
   ```bash
   node tarea.js
   ```

### Probar Diferentes Ejercicios

El archivo `tarea.js` contiene 4 funciones diferentes. Para probar cada una, debes descomentar la función correspondiente en las líneas 119-122:

#### 1. Probar Callbacks
```javascript
// En tarea.js, descomenta la línea 119:
leerArchivosCallback();
```
Luego ejecuta: `node tarea.js`

#### 2. Probar Promises
```javascript
// En tarea.js, descomenta la línea 120:
leerArchivosPromesas();
```
Luego ejecuta: `node tarea.js`

#### 3. Probar Async/Await
```javascript
// En tarea.js, descomenta la línea 121:
leerArchivosAsync();
```
Luego ejecuta: `node tarea.js`

#### 4. Probar Promise.all (Ejecución en Paralelo)
```javascript
// En tarea.js, descomenta la línea 122:
leerArchivosParalelo();
```
Luego ejecuta: `node tarea.js`

### Ejemplo de Salida Esperada

Al ejecutar cualquiera de las funciones, deberías ver en consola algo como:

```
--- Iniciando Async/Await ---
Hola, este es el archivo 1. Este es el archivo 2. Y finalmente el archivo 3.
--- Fin de Async/Await ---
```

## 📚 Conceptos Aprendidos

Este proyecto cubre los siguientes conceptos clave de Node.js:

- **Event Loop**: Mecanismo de concurrencia en Node.js
- **Callback Hell**: Problemas de anidación excesiva con callbacks
- **Promises**: Manejo estructurado de operaciones asíncronas
- **Async/Await**: Sintaxis moderna para código asíncrono
- **Promise.all**: Ejecución paralela de múltiples promesas
- **I/O no bloqueante**: Operaciones de lectura de archivos asíncronas

Para más detalles conceptuales, consulta el archivo `respuestas.md`.

## 🔍 Notas Importantes

- Solo descomenta **una función a la vez** para ver claramente el comportamiento de cada patrón
- Todas las funciones realizan la misma tarea (leer y concatenar 3 archivos), pero con diferentes técnicas
- La función `leerArchivosParalelo()` es más eficiente ya que lee los archivos en paralelo en lugar de secuencialmente
- Asegúrate de que los archivos `input1.txt`, `input2.txt` e `input3.txt` existan en la carpeta `inputs/`

## 🐛 Solución de Problemas

Si encuentras errores al ejecutar:

1. **Error: Cannot find module**: Verifica que estás en la carpeta correcta (`tarea/`)
2. **Error: ENOENT**: Asegúrate de que los archivos de entrada existan en `inputs/`
3. **Error de sintaxis**: Verifica que solo tengas una función descomentada a la vez

## 📝 Autor

Proyecto del curso MINDHUB - Módulo 3

