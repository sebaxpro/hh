# Láser Cleaning Chile — Sitio Web Oficial

Sitio web corporativo y de captación comercial para **Láser Cleaning Chile** (Concepción, Chile).

## Estructura del Proyecto
```text
laser-cleaning-chile/
├── index.html          # Estructura principal y secciones de servicios/equipos
├── css/
│   └── styles.css      # Estilos personalizados complementarios
├── js/
│   └── main.js         # Simulador láser, selector de potencia y conexión WhatsApp
├── public/
│   └── logo.png        # Logotipo corporativo
├── vercel.json         # Configuración de despliegue estático en Vercel
└── README.md
```

## Cómo editar en Visual Studio Code
1. Descomprime el archivo `.zip` y abre la carpeta `laser-cleaning-chile` en **VS Code**.
2. Instala la extensión **Live Server** (opcional) y haz clic en *Go Live* para ver cambios en tiempo real.

## Cómo subir a GitHub y desplegar en Vercel
1. Inicializa el repositorio en la terminal de VS Code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: web Laser Cleaning Chile"
   ```
2. Crea un repositorio nuevo en GitHub y vincula el remoto (`git remote add origin ...` y `git push -u origin main`).
3. En **Vercel**, haz clic en **Add New Project**, importa el repositorio desde GitHub y presiona **Deploy** (no requiere comandos de build ni dependencias externas).
