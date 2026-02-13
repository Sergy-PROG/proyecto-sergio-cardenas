🎚️ SoundFlow Studio Manager

Sistema interactivo desarrollado en JavaScript ES2023 para la gestión de estudios de grabación musical.
Permite visualizar y administrar de forma dinámica la información principal del estudio, sus funciones, estadísticas y enlaces relevantes, todo con una interfaz moderna y modo oscuro/claro animado.

📌 Dominio del proyecto

Sistema de gestión de estudios de grabación
Categoría: Entretenimiento y Medios

Este sistema representa digitalmente la administración de:

Reservas de cabinas

Control de equipos de audio

Gestión de técnicos de sonido

Historial de sesiones

Facturación

Monitoreo en tiempo real

🚀 Características principales

✅ Renderizado dinámico de información desde un objeto de datos
✅ Barras de nivel visuales para funciones del sistema
✅ Estadísticas en tiempo real del estudio
✅ Botón Mostrar más / Mostrar menos
✅ Copiar información al portapapeles con notificación (Toast)
✅ Modo claro / oscuro con transición suave
✅ Uso exclusivo de JavaScript moderno (ES2023)
✅ Diseño responsive y limpio con CSS personalizado

🧠 Conceptos de JavaScript aplicados

Este proyecto aplica obligatoriamente:

const y let

Arrow Functions

Template Literals

Destructuring

Manipulación del DOM

Event Listeners

localStorage

navigator.clipboard

Renderizado dinámico con .map()

| Sección      | Descripción                                         |
| ------------ | --------------------------------------------------- |
| Header       | Imagen representativa del estudio + nombre + código |
| Descripción  | Explicación del sistema                             |
| Contacto     | Email y teléfono con botón copiar                   |
| Funciones    | Lista de funcionalidades con barras de nivel        |
| Redes        | Enlaces del estudio                                 |
| Estadísticas | Métricas operativas del estudio                     |

🎨 Diseño y experiencia de usuario

El sistema cuenta con:

Avatar circular centrado

Tarjeta visual tipo dashboard

Animación suave al cambiar de tema

Diseño adaptable a móviles

Notificaciones tipo Toast

🌗 Funcionalidad de tema oscuro

El tema se guarda automáticamente en el navegador usando localStorage, manteniendo la preferencia del usuario.

📋 Ejemplo de datos manejados por el sistema

El sistema trabaja a partir de un objeto entityData que contiene:

Información general del estudio

Contacto

Funciones del sistema

Enlaces

Estadísticas

Todo el contenido visual se renderiza dinámicamente desde este objeto.