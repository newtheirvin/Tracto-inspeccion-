# Transportes Innovativos — Sistema de Inspecciones de Tractores (F001)

Paquete listo para subir a **GitHub**, desplegar en **Vercel** y conectar a **Google Sheets**.

## Archivos incluidos
- `index.html` — Aplicación web completa (Dashboard con 6 KPI, gráficas, los 14 conceptos exactos, historial, análisis de fallas, reportes CSV y configuración).
- `Code.gs` — Código de Google Apps Script preparado para tu pestaña `BASE DE DATOS`.
- `vercel.json` — Configuración de despliegue estático para Vercel.
- `.gitignore` — Archivos excluidos del repositorio.

## 1. Subir a GitHub y desplegar en Vercel
1. Descomprime este archivo `.zip`.
2. Sube los archivos (`index.html`, `vercel.json`, `README.md`, `.gitignore`) a la raíz de tu repositorio en GitHub.
   - *Opcional:* Si deseas usar tu imagen PNG oficial, colócala en la misma carpeta con el nombre `logo-innovativos.png` (si no está, la app muestra automáticamente el logotipo vectorial SVG integrado).
3. En Vercel, importa tu repositorio de GitHub y haz clic en **Deploy**.

## 2. Conectar Google Sheets
1. Abre tu hoja **Control de Inspecciones de Tractores y KPI 2026 (F001)**.
2. Ve a **Extensiones → Apps Script**.
3. Copia y pega el contenido de `Code.gs`.
4. Haz clic en **Implementar → Nueva implementación → Aplicación web**:
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier usuario
5. Copia la URL terminada en `/exec`.
6. Abre tu aplicación desplegada en Vercel, ve a **Sistema → Configuración**, pega la URL y presiona **Guardar y conectar**.
