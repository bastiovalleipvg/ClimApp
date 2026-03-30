# ClimApp ⛅️🇨🇱

ClimApp es una aplicación web del clima moderna y dinámica, diseñada especialmente para mostrar información meteorológica precisa y en tiempo real de diversas ciudades y comunas de Chile.

## ✨ Características Principales

- **🧭 Búsqueda Dinámica:** Busca y selecciona fácilmente entre múltiples ciudades y comunas de todo el territorio chileno.
- **🕒 Reloj Local Preciso:** Muestra la fecha y hora exacta actualizadas en tiempo real, soportando las diferentes zonas horarias de Chile (Continental, Magallanes e Isla de Pascua).
- **🌡️ Datos en Tiempo Real:** Obtiene datos actualizados de temperatura, sensación térmica, humedad, velocidad del viento y estado del clima usando la API de [Open-Meteo](https://open-meteo.com/).
- **☀️ Índices Solares:** Visualiza la hora exacta del amanecer, atardecer y el índice UV máximo diario.
- **🎨 Interfaz Moderna:** Diseño atractivo utilizando _Glassmorphism_ (efecto cristal), tarjetas traslúcidas, animaciones suaves y diseño completamente adaptable (Responsive) con CSS nativo.

## 🚀 Tecnologías Utilizadas

- **Frontend:** HTML5 Semántico, CSS3 (Flexbox/Grid, Variables CSS), Vanilla JavaScript (ES6+).
- **APIs:** Open-Meteo API (Datos meteorológicos y Geocoding).
- **Herramientas:** Node.js (scripts de actualización interna).

## 📂 Organización del Proyecto

Actualmente, el proyecto tiene la siguiente estructura básica:

```text
ClimApp/
├── index.html          # Estructura principal de la aplicación.
├── style.css           # Estilos y diseño (Glassmorphism, Responsive).
├── script.js           # Lógica principal del lado del cliente y consumo de APIs.
├── comunas.js          # Datos y listado de comunas de Chile.
└── update_script.js    # Script de automatización en Node.js.
```

## 🛠️ Instalación y Uso

1. Clona este repositorio:
   ```bash
   git clone https://github.com/tu-usuario/ClimApp.git
   ```
2. Abre el archivo `index.html` en tu navegador web preferido, o utiliza una extensión como **Live Server** en VS Code para una mejor experiencia de desarrollo.
3. Para ejecutar el script de actualización de datos, asegúrate de tener [Node.js](https://nodejs.org/) instalado y ejecuta:
   ```bash
   node update_script.js
   ```

## 🔮 Futuras Mejoras (Roadmap)

- [ ] Refactorización a Módulos ES6 para separar la lógica de la UI y las peticiones a la API.
- [ ] Implementación de un empaquetador moderno como **Vite**.
- [ ] Fondos de pantalla dinámicos basados en el clima actual (ej. lluvioso, soleado).
- [ ] Manejo avanzado de errores y estados de carga (Skeleton loaders).
- [ ] Geolocalización automática del usuario al entrar a la aplicación.

---

_Desarrollado con ❤️ para saber siempre si hace falta llevar chaleco._
