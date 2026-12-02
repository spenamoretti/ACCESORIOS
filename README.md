# Facturero

Generador de facturas para imprimir (A4) o guardar como PDF, con libro de ventas para llevar la contabilidad. Una sola página estática: `index.html`, sin servidor ni dependencias.

## Qué hace

- **Perfiles de emisor**, uno por negocio: logo, NIT, dirección, datos de pago y prefijo (SM, CYG…).
- **Consecutivo automático** por prefijo.
- **Unidades y metros:** cada línea tiene unidad (und, m, rollo, paquete, par, juego, caja, kg) y acepta decimales (12,5 m).
- **Catálogo por unidad:** el mismo producto guarda un precio por metro y otro por rollo. Se llena solo al guardar facturas y se ajusta en el botón *Catálogo*.
- **IVA por línea** (0 %, 5 %, 19 %), descuento % y retención opcional.
- **Guardado automático** al imprimir, enviar o pasar a una factura nueva.
- **Libro de ventas** (botón *Ventas*): filtro por mes, base, IVA, retención, total, pagado y saldo. Marca pagos y abonos, y exporta a Excel (libro y detalle por producto).
- **Enviar:** mensaje listo para WhatsApp o correo, y PDF para adjuntar.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `facturero`).
2. Sube `index.html`, `apps-script.gs` y este `README.md`.
3. Ve a **Settings → Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En un par de minutos queda en `https://TU-USUARIO.github.io/facturero/`.

## Dónde quedan los datos (importante para la contabilidad)

Por defecto todo se guarda en el navegador donde uses la página (no sale a ningún servidor). Si cambias de equipo o borras los datos del navegador, se pierde. Dos formas de protegerlo:

1. **Respaldo manual:** *Ventas → Respaldo (JSON)* y guarda el archivo. Se restaura con *Importar respaldo*.
2. **Google Sheets (recomendado):** cada factura guardada se envía a una hoja de cálculo tuya, que queda como libro contable en la nube.

### Conectar Google Sheets

1. Crea una hoja de cálculo nueva en Google Drive.
2. **Extensiones → Apps Script**, borra el contenido y pega `apps-script.gs`. Guarda.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: *Yo*. Quién tiene acceso: *Cualquier usuario*. Autoriza los permisos.
4. Copia la URL que termina en `/exec`.
5. En el facturero: **Ventas → Google Sheets…**, pega la URL y acepta enviar las facturas existentes.

Se crean dos hojas: **Ventas** (una fila por factura, con bases e IVA por tarifa, retención, pagado y saldo) y **Detalle** (una fila por producto vendido). Si editas una factura o registras un pago, la fila se actualiza; si borras una factura, se borra también en la hoja.

Ojo: quien tenga la URL del Apps Script puede enviarle datos a tu hoja. No la publiques en el repositorio. Se guarda solo en tu navegador.

## Aviso legal (Colombia)

Esto es un documento de control comercial. **No reemplaza la factura electrónica de venta** que exige la DIAN a los obligados a facturar. Si tu negocio está obligado, emite la factura legal por tu proveedor tecnológico autorizado y usa este facturero para cotizaciones, remisiones, cuentas de cobro y control interno. Los reportes del libro sirven de apoyo, pero no sustituyen la contabilidad formal ni al contador.
