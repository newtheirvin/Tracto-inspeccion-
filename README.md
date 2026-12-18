# Transportes Innovativos — Inspecciones de Tractores

Aplicación web estática lista para GitHub y Vercel.

## Archivos
- `index.html`: Aplicación completa (formato exacto de `sistema_de_inspecciones_de_tractores_transportes_innovativos (1).html`).
- `vercel.json`: Configuración para que Vercel despliegue el sitio estático sin ejecutar `vitepress build docs`.

## Solución rápida si Vercel muestra error de VitePress
1. En Vercel, ve a **Settings → Build and Deployment**.
2. Cambia **Framework Preset** de `VitePress` a `Other`.
3. Deja **Build Command** vacío y **Output Directory** en `.` (o vacío).
4. Guarda y haz **Redeploy**.
