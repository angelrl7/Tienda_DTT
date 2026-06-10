const productosBase = [
  
];

const productosExtra    = JSON.parse(localStorage.getItem('productos_extra')      || '[]');
const productosBaseEdits = JSON.parse(localStorage.getItem('productos_base_edits') || '{}');
const productos = [
  ...productosBase.map(p => productosBaseEdits[p.id] ? { ...p, ...productosBaseEdits[p.id] } : p),
  ...productosExtra
];
