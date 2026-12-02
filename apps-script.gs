/**
 * Facturero → Google Sheets
 * Recibe cada factura guardada y la deja en dos hojas:
 *   - "Ventas":  una fila por factura (se actualiza si ya existe el número)
 *   - "Detalle": una fila por producto vendido
 * Pegar en script.google.com (Extensiones → Apps Script de una hoja nueva), luego:
 * Implementar → Nueva implementación → Aplicación web → Ejecutar como: Yo, Acceso: Cualquier usuario.
 * Copiar la URL que termina en /exec y pegarla en el facturero (Ventas → Google Sheets…).
 */
const VENTAS = ['Número', 'Fecha', 'Vence', 'Emisor', 'NIT emisor', 'Cliente', 'NIT cliente', 'Forma de pago',
  'Base 0%', 'Base 5%', 'Base 19%', 'IVA 5%', 'IVA 19%', 'Retención', 'Total', 'Pagado', 'Saldo'];
const DETALLE = ['Número', 'Fecha', 'Cliente', 'Producto', 'Unidad', 'Cantidad', 'Vr. unitario', 'Dto %', 'IVA %', 'Total línea'];

function hoja_(nombre, cabecera) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(nombre);
  if (!sh) { sh = ss.insertSheet(nombre); sh.appendRow(cabecera); sh.setFrozenRows(1); sh.getRange(1, 1, 1, cabecera.length).setFontWeight('bold'); }
  return sh;
}

function filaDe_(sh, numero) {
  const col = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (let i = 0; i < col.length; i++) if (String(col[i][0]) === String(numero)) return i + 2;
  return 0;
}

function borrarDetalle_(sh, numero) {
  for (let r = sh.getLastRow(); r >= 2; r--) if (String(sh.getRange(r, 1).getValue()) === String(numero)) sh.deleteRow(r);
}

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ventas = hoja_('Ventas', VENTAS), detalle = hoja_('Detalle', DETALLE);
    if (d.accion === 'delete') {
      const f = filaDe_(ventas, d.numero); if (f) ventas.deleteRow(f);
      borrarDetalle_(detalle, d.numero);
    } else {
      const fila = [d.numero, d.fecha, d.vence, d.emisor, d.emisor_nit, d.cliente, d.nit, d.forma,
        d.base0, d.base5, d.base19, d.iva5, d.iva19, d.retencion, d.total, d.pagado, d.saldo];
      const f = filaDe_(ventas, d.numero);
      if (f) ventas.getRange(f, 1, 1, fila.length).setValues([fila]); else ventas.appendRow(fila);
      borrarDetalle_(detalle, d.numero);
      (d.items || []).forEach(i => detalle.appendRow([d.numero, d.fecha, d.cliente, i.producto, i.unidad, i.cantidad, i.precio, i.dto, i.iva, i.total]));
    }
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}
