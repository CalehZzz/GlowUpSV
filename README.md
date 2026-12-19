# GlowUpSV

Tienda en línea de looksmaxxing para hombres en El Salvador.
Misma estructura de páginas y flujo de compra que la tienda de referencia, con marca, paleta y catálogo propios.

Paleta (igual que el inventario): fondo `#12100e`, acentos oro/bronce `#c4a35a` y `#d4af37`.

## Entrega

GlowUpSV es **solo en línea**. Todos los pedidos van con **envío a domicilio**. No hay sucursal, retiro ni checkout presencial.

## Configuración

No reutilizar credenciales de pico.

- Firebase / Firestore: `js/config.js` apunta al proyecto `glowupsv-d0dc0` (bucket `glowupsv-d0dc0.firebasestorage.app`).
- Wompi: secretos de Cloud Functions `WOMPI_APP_ID` y `WOMPI_API_SECRET` (aún pendientes de cargar).
- Google Maps: `GOOGLE_MAPS_API_KEY` en `js/shipping-map.js`.

Mientras `USE_MOCK_CATALOG` esté activo, el catálogo sale de `js/mock-catalog.js` (datos locales de demostración). El inicio de sesión y Firestore sí usan el proyecto real.

## Páginas

| Ruta | Página |
|------|--------|
| `/` | Catálogo |
| `/mis-pedidos/` | Mis pedidos |
| `/seguimiento/` | Seguimiento |
| `/perfil/` | Perfil |
| `/mis-tarjetas/` | Tarjetas de sellos |
| `/tarjetas/` | Tarjeta pública |
| `/admin/` | Panel admin |
| `/juego/` | Minijuego (admin) |

Sirve el sitio por HTTP (`python3 -m http.server`), no con `file://`.
