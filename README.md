# 00073523_Repositorio_labo5


### 1. ¿Qué significa `className` en React?

`className` es el atributo que se utiliza en React (y en JSX, su sintaxis de marcado) para especificar la clase CSS de un elemento.

Se usa `className` en lugar del atributo HTML estándar `class` porque `class` es una palabra reservada en JavaScript, utilizada para declarar clases de JavaScript (ES6). Al usar `className`, se evita la colisión de nombres con esta palabra clave fundamental de JavaScript, aunque el resultado final en el DOM del navegador sigue siendo el atributo `class`.

### 2. ¿Las `props` tienen un límite?

No existe un límite técnico estricto** en cuanto a la cantidad o el tamaño de las `props` que se pueden pasar a un componente en React.

Sin embargo, en términos de buenas prácticas de desarrollo y mantenimiento, se desaconseja pasar una cantidad excesiva de `props` (un patrón conocido como Prop Drilling). Un componente que requiere demasiadas `props` suele ser una señal de que:


### 3. ¿Quién define las `props`?

Las `props` son definidas y pasadas por el componente padre (o contenedor) al componente hijo.

El componente padre** (el que renderiza al hijo) es quien decide qué propiedades (`props`) y qué valores se envían.
El componente hijo** (el que recibe las `props`) no tiene control sobre los valores que recibe; su función es únicamente leer esas propiedades para determinar su renderizado 