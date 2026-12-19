// ════════════════════════════════════════════════════════════════
// GlowUpSV · Diseño de QR
// Sin credenciales de GeneraQR ni de pico. Usa el estilo por defecto
// hasta que el dueño conecte su propio proyecto.
// ════════════════════════════════════════════════════════════════
(function (global) {
  "use strict";

  async function getActiveDesign() {
    return null;
  }
  async function listMyDesigns() {
    return [];
  }
  async function setActiveDesign() {
    throw new Error("El diseño de QR se configura cuando GlowUpSV tenga su backend.");
  }
  async function connectGeneraQR() {
    throw new Error("GeneraQR no está conectado en esta tienda.");
  }

  global.GeneraQRDesign = {
    getActiveDesign,
    listMyDesigns,
    setActiveDesign,
    connectGeneraQR
  };
  global.getActiveQrDesign = getActiveDesign;
})(window);
