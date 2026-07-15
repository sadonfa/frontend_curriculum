Portal Profesional - Curriculum Frontend

Esta es la interfaz de usuario del portal personal de Gerlin Gonzalez, desarrollada con React.js. El proyecto está diseñado bajo un enfoque de Single Page Application (SPA), priorizando la velocidad de carga y la visualización clara de la trayectoria profesional.
🚀 Tecnologías

    Framework: React.js

    Estilos: Tailwind CSS / CSS Modules

    Consumo de API: Axios / Fetch API

    Despliegue: Servidor web Nginx (archivos estáticos optimizados).

💻 Configuración Local

    Clonar e instalar dependencias:
    Bash

    git clone <URL_DE_TU_REPOSITORIO>
    cd frontend
    npm install

    Configuración de Variables:
    Crea un archivo .env en la raíz para definir la URL base de la API:
    Plaintext

    REACT_APP_API_URL=https://api.gegova.com.co/api/v1/

    Ejecución en desarrollo:
    Bash

    npm start

🏗 Construcción para Producción

Para generar los archivos estáticos listos para ser servidos por Nginx:
Bash

npm run build

Los archivos resultantes se encontrarán en la carpeta /build listos para ser desplegados en tu servidor.
📦 Estructura del Proyecto

    /src/components: Componentes modulares (Curriculum, Contacto, Header, etc.).

    /src/api: Configuración de servicios de conexión con el backend.

    /public: Recursos estáticos.