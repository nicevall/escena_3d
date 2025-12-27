# Escena 3D Interactiva con Three.js

## Descripción del Proyecto

Este proyecto consiste en una escena 3D interactiva que simula un sistema solar abstracto, renderizado completamente en el navegador web mediante la biblioteca Three.js. La implementación demuestra los principios fundamentales del renderizado tridimensional web, incorporando geometrías complejas, materiales que reaccionan a diferentes tipos de iluminación y animaciones fluidas que proporcionan dinamismo visual.

La composición fue diseñada con el objetivo de crear una experiencia visual inmersiva que permite comprender cómo los elementos geométricos, la iluminación y los materiales interactúan en un entorno tridimensional dentro del navegador.

## Estructura de la Composición

La escena está conformada por cinco figuras geométricas distintas, cada una posicionada estratégicamente en el espacio tridimensional para generar una composición visual coherente y balanceada. Estas geometrías fueron seleccionadas para demostrar la versatilidad de Three.js en el manejo de diferentes formas primitivas:

La esfera central funciona como el núcleo principal del sistema, simulando un elemento similar a un sol o centro gravitacional. Esta geometría utiliza un material con propiedades emisivas que le confieren un aspecto luminoso propio.

El cubo representa un elemento planetario que orbita alrededor de la esfera central mediante cálculos trigonométricos aplicados a su posición en cada frame de animación.

El toro actúa como un anillo orbital que circunda el sistema completo, proporcionando un elemento de profundidad espacial y complejidad visual a la composición general.

El cono simula un satélite artificial o elemento decorativo que incorpora un movimiento ondulatorio vertical, añadiendo variedad al patrón de movimiento general de la escena.

Finalmente, el cilindro complementa la estructura como un componente adicional que enriquece la composición visual mediante su rotación y posición angular en el espacio.

## Sistema de Iluminación

Para lograr un renderizado tridimensional efectivo, se implementó un esquema de iluminación mixto que combina diferentes tipos de fuentes lumínicas. Este enfoque permite crear sombras, reflejos y degradados que acentúan la tridimensionalidad de los objetos.

La luz ambiental proporciona una iluminación base suave de color gris con valor hexadecimal 0x404040 e intensidad de 1.5. Esta luz garantiza que ningún objeto quede completamente en oscuridad, manteniendo visibilidad en todas las áreas de la escena.

La luz direccional simula una fuente de luz similar a la solar, proyectándose desde las coordenadas (10, 10, 5) en el espacio tridimensional. Esta luz tiene habilitada la proyección de sombras con mapas de sombra de alta resolución (2048x2048 píxeles), lo cual genera un efecto de profundidad más realista.

Adicionalmente, se incorporaron dos luces puntuales que funcionan como fuentes de luz localizadas. La primera luz puntual emite color cian (0x00ffff) con intensidad de 0.8, mientras que la segunda emite color magenta (0xff00ff) con intensidad de 0.6. Ambas luces están programadas para moverse dinámicamente en el espacio, creando efectos de iluminación variables que añaden interés visual a la escena.

## Materiales Utilizados

La selección de materiales fue un aspecto fundamental del proyecto, ya que determina cómo los objetos responden a la iluminación implementada. Se eligieron dos tipos principales de materiales que garantizan la reacción apropiada a las fuentes de luz.

Para la esfera central, el toro y el cono se utilizó MeshStandardMaterial, que es un material basado en renderizado físicamente realista (PBR). La esfera presenta color naranja rojizo (0xff6b35) con metalness de 0.7 y propiedades emisivas que le otorgan un brillo interno. El toro utiliza color verde agua (0x95e1d3) con rugosidad de 0.4 y efecto metálico de 0.6. El cono implementa color rosa salmón (0xf38181) con rugosidad media de 0.5.

El cubo y el cilindro emplean MeshPhongMaterial, un material que calcula la iluminación utilizando el modelo de reflexión de Phong. El cubo presenta color turquesa (0x4ecdc4) con shininess de 100, generando reflejos especulares intensos de color cian. El cilindro utiliza color lavanda (0xaa96da) con shininess de 80 y reflexiones especulares púrpura.

Es importante destacar que no se utilizó MeshBasicMaterial en ningún elemento de la escena, cumpliendo con el requisito de implementar exclusivamente materiales que reaccionan a la iluminación para generar sombras, brillos y volumen perceptible.

## Animación y Dinamismo

La escena incorpora un sistema de animación continua implementado mediante requestAnimationFrame, que sincroniza las actualizaciones visuales con la tasa de refresco del navegador para garantizar fluidez. Cada objeto posee su propio patrón de movimiento diferenciado.

La esfera central rota en sus ejes X e Y con velocidades de 0.005 y 0.01 radianes por frame respectivamente. El cubo combina rotación en sus ejes X e Y con un movimiento orbital calculado mediante funciones trigonométricas seno y coseno que determinan su posición alrededor de la esfera central.

El toro rota lentamente en sus ejes Z e Y con velocidades de 0.003 y 0.002 radianes por frame. El cono presenta rotación en ejes X e Y complementada con un desplazamiento vertical ondulatorio generado mediante la función seno aplicada al tiempo transcurrido.

El cilindro rota en sus ejes X y Z con velocidades diferenciadas. Las dos luces puntuales también están animadas, desplazándose en trayectorias circulares calculadas mediante funciones trigonométricas, lo cual genera variaciones dinámicas en la iluminación de toda la escena.

## Tecnologías Implementadas

El proyecto fue desarrollado utilizando Three.js versión r128 como biblioteca principal para el renderizado 3D mediante WebGL. La estructura base del documento se construyó con HTML5, mientras que los estilos visuales y efectos de interfaz se implementaron con CSS3, incluyendo gradientes lineales y efectos de desenfoque de fondo (backdrop-filter).

La lógica de programación y el sistema de animación fueron desarrollados en JavaScript ES6, aprovechando las características modernas del lenguaje para mantener un código limpio y estructurado.

## Estructura del Proyecto

El repositorio contiene tres archivos principales. El archivo index.html proporciona la estructura HTML base y enlaza tanto la biblioteca Three.js como el script principal. El archivo main.js contiene toda la lógica de implementación de Three.js, incluyendo la configuración de la escena, la creación de objetos, la iluminación y el bucle de animación. Este documento README.md ofrece la documentación completa del proyecto.

## Instrucciones de Ejecución

Para ejecutar el proyecto, se debe clonar o descargar este repositorio en la máquina local. Posteriormente, basta con abrir el archivo index.html en cualquier navegador web moderno compatible con WebGL (Chrome, Firefox, Safari, Edge en sus versiones recientes). La escena 3D se cargará automáticamente y la animación comenzará sin necesidad de interacción adicional.

No se requiere instalación de dependencias adicionales ya que Three.js se carga directamente desde una red de distribución de contenido (CDN), lo cual simplifica significativamente el proceso de ejecución.

## Conceptos Técnicos Demostrados

Este proyecto ilustra varios conceptos fundamentales del renderizado 3D web. Se implementaron los tres componentes esenciales de Three.js: Scene (escena), Camera (cámara) y Renderer (renderizador), que constituyen la base de cualquier aplicación 3D con esta biblioteca.

Se demuestra la creación e instanciación de geometrías primitivas y su posicionamiento preciso en el espacio tridimensional mediante coordenadas cartesianas. Se aplica el concepto de Mesh, entendido como la combinación de una geometría (forma matemática) con un material (apariencia visual).

La implementación incluye materiales avanzados que calculan la interacción con múltiples fuentes de luz, generando efectos visuales realistas. El sistema de iluminación multicapa incorpora diferentes tipos de luces con proyección de sombras configurada.

El bucle de animación está optimizado mediante requestAnimationFrame para sincronización con el refresco del monitor. Además, se implementó responsividad para adaptar automáticamente el renderizado a diferentes tamaños de ventana del navegador.

## Consideraciones Finales

Este proyecto fue desarrollado como parte de la actividad académica "Fundamentos de renderizado 3D web" y tiene como propósito demostrar la comprensión práctica de los conceptos fundamentales del renderizado tridimensional en entornos web mediante Three.js.
