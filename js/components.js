// ════════════════════════════════════════════════════════════════
// GlowUpSV · Componentes compartidos (nav, carrito, modales, toast)
// Se inyectan en TODAS las páginas para tener una sola fuente de verdad.
// ════════════════════════════════════════════════════════════════

(function () {
  const CHROME = `
<!-- ═══ NAV ═══ -->
<nav id="mainNav">
  <div class="brand" onclick="goHomeFromLogo()">
    <img src="${glowupUrl('/logo.png')}" class="brand-icon" alt="GlowUpSV">
    <span class="brand-name">GlowUpSV</span>
  </div>
  <div class="nav-right">
    <div class="nav-menu" id="navMenu">
      <button type="button" class="nav-menu-btn" id="navMenuBtn" onclick="toggleNavMenu(event)" aria-label="Abrir menú" aria-expanded="false" aria-controls="navMenuPanel">
        <span class="nav-menu-bars" aria-hidden="true"><span></span><span></span><span></span></span>
      </button>
      <div class="nav-menu-panel" id="navMenuPanel" role="menu">
        <span id="juegoNavBtn" class="hidden">
          <button class="nbtn nbtn-ghost" onclick="showPage('juego');closeNavMenu()">LED Arena</button>
        </span>
        <button class="nbtn nbtn-ghost nbtn-orders" onclick="showPage('myOrders');closeNavMenu()">Mis Pedidos</button>
        <span id="adminNavBtn" class="hidden">
          <button class="nbtn nbtn-ghost" onclick="showPage('adminPanel');closeNavMenu()" style="color:var(--b600);font-weight:700">Admin</button>
        </span>
        <span id="inventoryNavBtn" class="hidden">
          <button class="nbtn nbtn-ghost" onclick="window.open('https://calehzzz.github.io/GlowUpSVInventory/','_blank');closeNavMenu()" style="color:var(--b600);font-weight:700">Inventario</button>
        </span>
        <span id="stampsNavBtn" class="hidden">
          <button class="nbtn nbtn-ghost nbtn-stamps" id="stampsNavLabelBtn" onclick="showPage('stampCards');closeNavMenu()">Mis tarjetas</button>
        </span>
        <span id="navCreditsBadge" class="nav-credits-badge hidden" role="status"></span>
        <span id="profileNavBtn" class="hidden">
          <button class="nbtn nbtn-ghost" onclick="showPage('profile');closeNavMenu()">Perfil</button>
        </span>
        <div id="authNavArea">
          <button class="nbtn nbtn-outline" onclick="closeNavMenu();toggleAuth()">Iniciar Sesión</button>
        </div>
      </div>
    </div>
    <button class="cart-btn" onclick="closeNavMenu();openCart()">
      <svg class="cart-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg> <span class="cart-btn-label">Carrito</span>
      <span class="cbadge hidden" id="cartBadge">0</span>
    </button>
  </div>
</nav>

<!-- ═══ AUTH SIDEBAR ═══ -->
<div class="auth-overlay" id="authOverlay">
  <div class="auth-backdrop" onclick="closeAuth()"></div>
  <div class="auth-box">
    <div class="auth-tabs">
      <button class="atab active" id="tab-login" onclick="switchAuthTab('login')">Iniciar Sesión</button>
      <button class="atab" id="tab-register" onclick="switchAuthTab('register')">Registrarse</button>
    </div>
    <div class="auth-panel" id="panel-login">
      <div id="authLoginFields"></div>
      <div class="auth-err" id="loginErr">Correo o contraseña incorrectos</div>
      <button class="btn-auth" id="loginSubmitBtn" onclick="doLogin()" style="display:none">Ingresar</button>
      <div class="auth-divider" id="authLoginDivider" style="display:none"><span>o continúa con</span></div>
      <button class="btn-google" onclick="doGoogleLogin()">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
        Continuar con Google
      </button>
    </div>
    <div class="auth-panel hidden" id="panel-register">
      <p class="google-register-hint">Crea tu cuenta con Google para realizar pedidos fácilmente. Sin contraseñas, sin complicaciones.</p>
      <button class="btn-google" onclick="doGoogleLogin()">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
        Registrarse con Google
      </button>
    </div>
  </div>
</div>

<!-- ═══ CART PANEL ═══ -->
<div class="coverlay" id="cartOverlay" onclick="closeCart()"></div>
<div class="cpanel" id="cartPanel">
  <div class="cpanel-hd">
    <h2><svg class="cart-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg> Carrito</h2>
    <button class="xbtn" onclick="closeCart()">✕</button>
  </div>
  <div class="citems" id="cartItems"></div>
  <div class="cfoot">
    <div id="cartShipProgress" class="ship-progress-wrap" style="display:none"></div>
    <div class="ctotal-row">
      <span class="ctotal-lbl">Subtotal</span>
      <span class="ctotal-val" id="cartTotal">$0.00</span>
    </div>
    <div id="cartPinesLine" style="display:none"></div>
    <div id="cartShippingLine" style="display:none"></div>
    <button class="btn-checkout" onclick="openCheckout()">Confirmar Pedido →</button>
  </div>
</div>

<!-- ═══ CHECKOUT MODAL ═══ -->
<div class="moverlay" id="checkoutModal">
  <div class="modal">
    <div class="mhd">
      <h2>Datos del Pedido</h2>
      <button class="xbtn" onclick="closeModal('checkoutModal')">✕</button>
    </div>
    <div class="mbody">
      <div class="osummary" id="checkoutSummary"></div>
      <div id="checkoutPromoContainer" class="checkout-promo-wrap"></div>
      <label class="flabel">Nombre Completo *</label>
      <input type="text" id="studentName" class="finput" placeholder="Tu nombre completo">
      <div id="checkoutSucursalInfo" style="background:var(--b50);border:1.5px solid var(--b200);border-radius:9px;padding:10px 14px;margin-bottom:14px;font-size:.82rem;color:var(--g700)"></div>
      <div id="shippingSection">
        <div class="section-sep"><span>Datos de envío</span></div>
        <div style="display:flex;align-items:center;gap:8px;background:var(--b50);border:1.5px solid var(--b200);border-radius:9px;padding:9px 12px;margin-bottom:12px">
          <p style="margin:0;font-size:.8rem;color:var(--b600)">Entrega estimada: <b>aprox. 1 día hábil</b> (normalmente al día siguiente). Envío a domicilio en todo El Salvador.</p>
        </div>
        <div class="frow">
          <div>
            <label class="flabel">Teléfono *</label>
            <input type="tel" id="shipPhone" class="finput" placeholder="7000-0000" inputmode="tel">
          </div>
          <div>
            <label class="flabel">Teléfono adicional (opcional)</label>
            <input type="tel" id="shipPhone2" class="finput" placeholder="7000-0000" inputmode="tel">
          </div>
        </div>
        <div class="frow">
          <div>
            <label class="flabel">Departamento *</label>
            <select id="shipDepartment" class="fselect">
              <option value="">Seleccionar...</option>
              <option>Ahuachapán</option>
              <option>Santa Ana</option>
              <option>Sonsonate</option>
              <option>Chalatenango</option>
              <option>La Libertad</option>
              <option>San Salvador</option>
              <option>Cuscatlán</option>
              <option>La Paz</option>
              <option>Cabañas</option>
              <option>San Vicente</option>
              <option>Usulután</option>
              <option>San Miguel</option>
              <option>Morazán</option>
              <option>La Unión</option>
            </select>
          </div>
          <div>
            <label class="flabel">Municipio *</label>
            <input type="text" id="shipCity" class="finput" placeholder="Ej. Soyapango">
          </div>
        </div>
        <label class="flabel">Dirección *</label>
        <input type="text" id="shipAddress" class="finput" placeholder="Calle, número, colonia, pasaje...">
        <label class="flabel">Punto de referencia *</label>
        <input type="text" id="shipRef" class="finput" placeholder="Portón negro, frente al parque...">
        <label class="flabel">Indicaciones (opcional)</label>
        <input type="text" id="shipNotes" class="finput" placeholder="Instrucciones para la entrega...">
        <div class="section-sep"><span>Ubicación en el mapa *</span></div>
        <p class="ship-map-lead">Buscá tu dirección o tocá el mapa para poner el pin exacto. Es obligatorio.</p>
        <div id="shipPlacesHost" class="ship-places-host"></div>
        <div class="ship-map-actions">
          <button type="button" class="nbtn nbtn-outline" id="shipUseLocationBtn" onclick="useMyShippingLocation()">Usar mi ubicación</button>
        </div>
        <div id="shipMapWrap" class="ship-map-wrap">
          <div id="shipMap" class="ship-map" role="application" aria-label="Mapa para marcar ubicación de entrega"></div>
        </div>
        <p id="shipMapStatus" class="ship-map-status">Obligatorio: tocá el mapa, buscá tu dirección o usá tu ubicación.</p>
        <input type="hidden" id="shipLat" value="">
        <input type="hidden" id="shipLng" value="">
      </div>

      <div id="paymentSection">
        <div class="section-sep"><span>Método de pago</span></div>
        <div class="pay-methods">
          <button type="button" class="pay-opt active" id="payCard" onclick="selectPayment('tarjeta')"><span>Tarjeta / Bitcoin</span></button>
          <button type="button" class="pay-opt" id="payCash" onclick="selectPayment('efectivo')"><span>Efectivo</span></button>
        </div>
        <div id="cardFields">
          <div class="wompi-secure" style="display:flex;align-items:center;gap:8px;background:var(--b50);border:1.5px solid var(--b200);border-radius:9px;padding:10px 13px">
              <p class="pay-note" style="margin:0;font-size:.8rem;color:var(--g700)">Serás redirigido a la pasarela segura de <b>Wompi</b>, donde podrás pagar con <b>tarjeta</b> o <b>Bitcoin</b>. GlowUpSV nunca ve ni guarda tu información de pago.</p>
          </div>
        </div>
        <div id="cashNote" style="display:none">
          <p class="pay-note" id="cashNoteText">Pagarás en efectivo al momento de recibir tu pedido.</p>
        </div>
      </div>
    </div>
    <div class="mfoot">
      <button class="btn-sec" onclick="closeModal('checkoutModal')">Cancelar</button>
      <button class="btn-pri" id="placeOrderBtn" onclick="placeOrder()">Realizar Pedido ✓</button>
    </div>
  </div>
</div>

<!-- ═══ ORDER DETAIL MODAL ═══ -->
<div class="moverlay" id="orderDetailModal">
  <div class="modal">
    <div class="mhd">
      <h2 id="orderDetailTitle">Detalle del Pedido</h2>
      <button class="xbtn" onclick="closeModal('orderDetailModal')">✕</button>
    </div>
    <div class="mbody" id="orderDetailBody"></div>
    <div class="mfoot">
      <button class="btn-sec" onclick="closeModal('orderDetailModal')">Cerrar</button>
    </div>
  </div>
</div>

<!-- ═══ QR VIEWER MODAL ═══ -->
<div class="moverlay" id="qrViewerModal">
  <div class="modal">
    <div class="mhd">
      <h2>Código QR del Pedido</h2>
      <button class="xbtn" onclick="closeModal('qrViewerModal')">✕</button>
    </div>
    <div class="mbody" style="text-align:center">
      <div class="scode-box">
        <div class="scode-lbl">Código de seguimiento</div>
        <div class="scode" id="qrViewerCode">--</div>
        <div id="qr-viewer-container" style="display:flex;justify-content:center;margin-top:18px;"></div>
      </div>
      <p style="font-size:.78rem;color:var(--g400);margin-top:10px">Guarda este código para seguir tu envío a domicilio.</p>
    </div>
    <div class="mfoot">
      <button class="btn-pri" onclick="closeModal('qrViewerModal')">Cerrar</button>
    </div>
  </div>
</div>

<!-- ═══ SUCCESS MODAL ═══ -->
<div class="moverlay" id="successModal">
  <div class="modal">
    <div class="mbody">
      <div class="success-wrap">
        <div class="sicon">✓</div>
        <h2 style="font-size:1.25rem;font-weight:700;color:var(--g900);margin-bottom:5px;letter-spacing:-.01em">¡Pedido Confirmado!</h2>
        <p style="color:var(--g400);font-size:.85rem;margin-bottom:4px">Tu pedido fue registrado exitosamente.</p>
        <div class="scode-box">
          <div class="scode-lbl">Tu código de seguimiento</div>
          <div class="scode" id="generatedCode">--</div>
          <div id="qr-pedido" style="display:flex;justify-content:center;margin-top:18px;"></div>
        </div>
        <div id="successOrderSummary"></div>
        <p style="font-size:.78rem;color:var(--g400);padding-bottom:6px" id="successHint">Guarda tu código de seguimiento.</p>
      </div>
    </div>
    <div class="mfoot">
      <button class="btn-pri" onclick="onSuccessClose()">Ver Mis Pedidos</button>
    </div>
  </div>
</div>

<!-- ═══ TERMS & CONDITIONS MODAL ═══ -->
<div class="moverlay" id="termsModal" style="z-index:650">
  <div class="modal">
    <div class="mhd">
      <h2>Términos y condiciones</h2>
      <button class="xbtn" onclick="closeModal('termsModal')">✕</button>
    </div>
    <div class="mbody">
      <div class="terms-body">
        <p style="font-size:.72rem;color:var(--g400);margin-bottom:12px">Última actualización: diciembre 2026. GlowUpSV podrá actualizar estos términos en cualquier momento; el uso continuado de la tienda después de un cambio implica su aceptación.</p>
        <h4>1. Aceptación</h4>
        <p>Al realizar un pedido en GlowUpSV aceptas íntegramente los presentes términos y condiciones, así como nuestras políticas de envío, pago, sellos, descuentos y créditos.</p>
        <h4>2. Pedidos y pagos</h4>
        <p>Los precios se muestran en dólares de los Estados Unidos (USD). El pedido se confirma una vez registrado en el sistema. Los pagos con tarjeta o Bitcoin se procesan de forma segura a través de Wompi. GlowUpSV puede solicitar un teléfono de contacto para coordinar la entrega a domicilio.</p>
        <h4>3. Envíos a domicilio</h4>
        <p>GlowUpSV es una tienda en línea. Todos los pedidos se envían a domicilio en El Salvador. El costo de envío depende del subtotal del pedido: <b>$3.49</b> para pedidos menores a $13, <b>$2.49</b> de $13 a $19.99, <b>$1.99</b> de $20 a $23.99 y <b>GRATIS</b> a partir de $24. Este costo se suma al total del pedido. El tiempo de entrega es estimado y puede variar según la zona. Una vez confirmado el pedido, recibirás un ID de rastreo para dar seguimiento a tu envío.</p>
        <h4>4. Devoluciones</h4>
        <p><b>No se aceptan devoluciones.</b> Todas las ventas son finales. Te recomendamos revisar bien tu pedido antes de confirmarlo.</p>
        <h4>5. Cancelaciones</h4>
        <p>Un pedido a domicilio <b>solo puede cancelarse mientras esté en estado pendiente y antes de que se haya generado la guía de envío</b>. Una vez creada la guía de envío (pedido confirmado), <b>el pedido ya no puede cancelarse</b>.</p>
        <h4>6. Tarjeta de sellos</h4>
        <p>Por cada pedido elegible recibes un sello en tu tarjeta digital. Al completar <b>8 sellos</b> obtienes un <b>40% de descuento</b> para usar en tu siguiente compra en línea. El sello se otorga por pedido, no por la cantidad de productos ni el monto gastado, y queda a criterio de GlowUpSV qué pedidos son elegibles para sumar sello. La tarjeta y sus sellos son personales, intransferibles y no canjeables por efectivo. El 40% de descuento obtenido no tiene fecha de vencimiento salvo que se indique lo contrario, pero se pierde si la tarjeta es anulada por uso indebido. GlowUpSV puede congelar, anular o reiniciar una tarjeta de sellos en caso de detectar mal uso, fraude o abuso del sistema.</p>
        <h4>7. Descuentos, códigos promocionales y créditos de tienda</h4>
        <p>GlowUpSV puede ofrecer descuentos asignados a un cliente específico, códigos promocionales de uso general, y créditos de tienda (saldo a favor otorgado por GlowUpSV, donde 1 crédito equivale a $1 USD). Estos beneficios <b>no son acumulables entre sí ni con ofertas de producto</b>: solo se puede aplicar un descuento o beneficio por pedido, salvo que se indique expresamente lo contrario.</p>
        <p>Los créditos de tienda pueden tener fecha de vencimiento, montos máximos y condiciones de uso específicas. <b>Algunos productos, marcas, categorías o promociones pueden estar excluidos</b> de estas ofertas y del uso de créditos. Si un producto no es elegible, el crédito no podrá aplicarse (total o parcialmente) sobre ese artículo.</p>
        <p>GlowUpSV puede congelar, corregir, limitar o bloquear el uso de créditos ante irregularidades, errores de acreditación o uso indebido. Todo descuento, código o crédito es otorgado a discreción de GlowUpSV y puede ser modificado, revocado o dado por expirado en cualquier momento, sin perjuicio de los derechos que la ley aplicable reconozca al consumidor.</p>
        <h4>8. Restricción por deudas pendientes</h4>
        <p><b>Ningún descuento, promoción, código, crédito de tienda ni el 40% obtenido por la tarjeta de sellos podrá aplicarse, usarse ni abonarse a ningún tipo de deuda, saldo pendiente o cuenta por cobrar que el cliente tenga con GlowUpSV, sea cual sea su origen.</b> Estos beneficios son exclusivamente para reducir el precio de compras nuevas y al contado.</p>
        <h4>9. Uso indebido de la plataforma</h4>
        <p>GlowUpSV se reserva el derecho de cancelar pedidos, suspender cuentas o restringir el acceso a la tienda, sellos, descuentos y créditos ante sospecha de fraude, abuso del sistema de sellos o descuentos, pedidos falsos, o cualquier uso que perjudique a GlowUpSV o a otros clientes.</p>
        <h4>10. Contacto</h4>
        <p>Escríbenos al 73263663 o a <a href="mailto:glowupsvsupport@gmail.com">glowupsvsupport@gmail.com</a>.</p>
      </div>
    </div>
    <div class="mfoot">
      <button class="btn-pri" onclick="closeModal('termsModal')">Entendido</button>
    </div>
  </div>
</div>

<!-- ═══ QR SCANNER MODAL (solo admin) ═══ -->
<div class="moverlay" id="qrScanModal" style="z-index:700">
  <div class="modal" style="max-width:420px">
    <div class="mhd">
      <h2>Escanear QR</h2>
      <button class="xbtn" onclick="closeQrScanner()">✕</button>
    </div>
    <div class="mbody" style="text-align:center">
      <div id="qrScanVideoWrap" style="position:relative;width:100%;aspect-ratio:1/1;background:#0b0b0f;border-radius:14px;overflow:hidden;margin-bottom:10px">
        <video id="qrScanVideo" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;display:block"></video>
        <div style="position:absolute;inset:12%;border:2.5px solid rgba(255,255,255,.55);border-radius:16px;pointer-events:none"></div>
      </div>
      <p id="qrScanMsg" style="font-size:.82rem;color:var(--g400);min-height:1.2em">Apunta la cámara al código QR del pedido.</p>
    </div>
    <div class="mfoot">
      <button class="btn-sec" onclick="closeQrScanner()">Cancelar</button>
    </div>
  </div>
</div>

<!-- ═══ CALIFICAR PEDIDO (domicilio) ═══ -->
<div class="moverlay" id="rateOrderModal" style="z-index:680">
  <div class="modal" style="max-width:420px">
    <div class="mhd">
      <h2 id="rateOrderTitle">Calificar pedido</h2>
      <button type="button" class="xbtn" onclick="closeModal('rateOrderModal')" aria-label="Cerrar">✕</button>
    </div>
    <div class="mbody">
      <p class="rate-lead">¿Cómo te fue con tu pedido a domicilio?</p>
      <div class="rate-block">
        <div class="rate-label">Producto</div>
        <div class="rate-stars" id="rateProductStars" role="radiogroup" aria-label="Calificación del producto"></div>
      </div>
      <div class="rate-block">
        <div class="rate-label">Envío</div>
        <div class="rate-stars" id="rateShippingStars" role="radiogroup" aria-label="Calificación del envío"></div>
      </div>
      <p id="rateOrderErr" class="rate-err" hidden>Elegí una calificación de 1 a 5 para producto y envío.</p>
    </div>
    <div class="mfoot">
      <button type="button" class="btn-sec" onclick="closeModal('rateOrderModal')">Cancelar</button>
      <button type="button" class="btn-pri" id="rateOrderSubmitBtn" onclick="submitOrderRating()">Enviar</button>
    </div>
  </div>
</div>

<!-- ═══ TOAST ═══ -->
<div class="toast" id="toast"></div>`;
  document.body.insertAdjacentHTML("afterbegin", CHROME);

  const FOOTER = `
<footer class="site-footer">
  <div class="foot-inner">
    <div class="foot-col">
      <div class="foot-brand">GlowUpSV</div>
      <p class="foot-tag">Tienda en línea de looksmaxxing para hombres. Pedidos en línea con envío a domicilio en todo El Salvador.</p>
    </div>
    <div class="foot-col">
      <div class="foot-h">Contacto</div>
      <a class="foot-link" href="https://wa.me/50373263663">73263663</a>
      <a class="foot-link" href="mailto:glowupsvsupport@gmail.com">glowupsvsupport@gmail.com</a>
    </div>
    <div class="foot-col">
      <div class="foot-h">Información</div>
      <a class="foot-link" href="#" onclick="openModal('termsModal');return false">Términos y condiciones</a>
      <span class="foot-link foot-static foot-ship-free">Envío desde $3.49 · <b>GRATIS desde $24</b></span>
      <span class="foot-link foot-static">Pedidos en línea 24/7 · Solo envío a domicilio</span>
    </div>
  </div>
  <div class="foot-bottom">© <span id="footYear"></span> GlowUpSV · El Salvador. Todos los derechos reservados.</div>
</footer>`;
  document.body.insertAdjacentHTML("beforeend", FOOTER);
  const _fy = document.getElementById("footYear");
  if (_fy) _fy.textContent = new Date().getFullYear();
})();
