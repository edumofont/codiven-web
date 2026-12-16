// Catálogo real CODIVEN: 3 Máquinas Necta + Telmarkt NT Contactless + Configurador inteligente
(function () {
  window.CODIVEN_MACHINES = {
    'barista-1000': {
      id: 'barista-1000',
      name: 'Necta Barista 1000 Touch',
      badge: 'Café de Pie · Alta Capacidad',
      tagline: 'Experiencia coffee-to-go premium para grandes oficinas, fábricas y centros con alto tránsito.',
      image: './img/barista_1000_touch.jpg',
      idealFor: 'Empresas de +50 personas, naves industriales, hospitales y campus.',
      highlights: [
        'Pantalla táctil Full HD 24" sin marco (cristal templado de 6 mm)',
        'Gran autonomía: 650 a 1.000 vasos (Dual Cup) y hasta 5 kg de café en grano',
        'Grupo de café Z4000 con dosificación variable y bebidas personalizadas',
        'Terminal Telmarkt NT integrado: Apple Pay, Google Pay, NFC y tarjeta bancaria',
        'Conectividad Wi-Fi, Bluetooth y 3G/4G para telemetría y gestión remota'
      ],
      specs: [
        { label: 'Dimensiones', value: '1830 × 650 × 760 mm' },
        { label: 'Peso / Potencia', value: '170 kg · 2500 W' },
        { label: 'Pantalla', value: 'Full HD 24" Frameless' },
        { label: 'Capacidad vasos', value: '650 – 1.000 (Dual Cup)' }
      ]
    },
    'barista-300': {
      id: 'barista-300',
      name: 'Necta Barista 300 Touch',
      badge: 'Sobremesa · Oficinas y Pymes',
      tagline: 'Calidad de cafetería profesional en formato compacto de sobremesa con eficiencia Clase A.',
      image: './img/barista_300_touch.jpg',
      idealFor: 'Oficinas, despachos, clínicas y salas de reuniones (10 a 50 personas).',
      highlights: [
        'Pantalla táctil Full HD 13,3" intuitiva y personalizable',
        'Hasta 300 vasos, 7 contenedores solubles y 3 mezcladores',
        'Grupo Z4000 con tecnología al vacío opcional para aroma recién molido',
        'Eficiencia energética Clase A con bajo consumo en espera',
        'Pago Contactless Telmarkt NT (tarjeta, móvil, reloj y bonos de empresa)'
      ],
      specs: [
        { label: 'Dimensiones', value: '760 × 600 × 660 mm' },
        { label: 'Peso / Potencia', value: '70 kg · 1950 W' },
        { label: 'Pantalla', value: 'Full HD 13,3"' },
        { label: 'Eficiencia', value: 'Clase A · Hasta 300 vasos' }
      ]
    },
    'gusto-8-pro': {
      id: 'gusto-8-pro',
      name: 'Necta Gusto 8 Pro Touch',
      badge: 'Snacks, Frescos y Bebidas Frías',
      tagline: 'Máxima visibilidad VisioShop con pantalla táctil, cesta múltiple y alérgenos en pantalla.',
      image: './img/gusto_8_pro_touch.jpg',
      idealFor: 'Todo tipo de empresas, colegios, gimnasios y hospitales; combinable con gama Barista.',
      highlights: [
        'Pantalla táctil de 7" con modo cesta de compra múltiple (varios productos en 1 pago)',
        'Información nutricional y de alérgenos en pantalla + soporte de voz Muxubot IA',
        'Bandejas modulares VisioShop y temperatura uniforme con refrigerante natural R290',
        'Compatible con Control de Edad +18 (DNI NFC / OCR) y tarjetas prepago',
        'Estética combinable nativamente con Barista 1000 Touch'
      ],
      specs: [
        { label: 'Configuración', value: 'Espirales · Snacks y Frías' },
        { label: 'Pantalla', value: 'Táctil 7" (Cesta múltiple)' },
        { label: 'Refrigeración', value: 'Gas natural R290 Eco' },
        { label: 'Integración', value: 'Combinable con Barista' }
      ]
    }
  };

  window.CODIVEN_TELMARKT_FEATURES = [
    {
      icon: '💳',
      title: 'Pago Universal Contactless',
      desc: 'Tarjetas Visa/Mastercard, NFC, Apple Pay y Google Pay. Cero monedas necesarias y cobro en menos de 2 segundos.'
    },
    {
      icon: '🎟️',
      title: 'Prepago y Bonos de Empresa',
      desc: 'Tarjetas NFC como monedero electrónico para empleados o invitados, recargas desde la máquina y bonos promocionales.'
    },
    {
      icon: '🪪',
      title: 'Control de Edad (+18)',
      desc: 'Verificación automática mediante NFC (DNI español) y OCR (pasaportes/documentos internacionales) para productos restringidos.'
    },
    {
      icon: '🗣️',
      title: 'Alérgenos por Voz (Muxubot IA)',
      desc: 'Identifica los alérgenos al seleccionar un producto e informa mediante voz clara para una compra 100% inclusiva.'
    },
    {
      icon: '📊',
      title: 'Stock y Telemetría en Tiempo Real',
      desc: 'Control de stock por carril, alertas automáticas de reposición, gestión remota de precios y rutas geolocalizadas.'
    },
    {
      icon: '🧾',
      title: 'Verifactu, TicketBAI y 4G/5G',
      desc: 'Conectividad MDB/USB con 4G/5G/WiFi, facturación electrónica adaptada a normativa y liquidaciones rápidas en 24h.'
    }
  ];

  function getTheme() {
    const isLuxuryDark = document.body.classList.contains('bg-[#090b10]');
    const isTealDark = document.body.classList.contains('bg-[#030d0e]');
    const isDark = isLuxuryDark || isTealDark || document.body.classList.contains('bg-[#070B12]') || document.body.classList.contains('bg-[#0B111A]');
    if (isLuxuryDark) {
      return {
        isDark: true,
        surface: 'bg-[#0c0f16] text-slate-100 border-amber-500/30',
        border: 'border-slate-800',
        muted: 'text-slate-300',
        subMuted: 'text-slate-400',
        cardBg: 'bg-slate-900/90 border-slate-800',
        badge: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
        accent: 'text-amber-400',
        check: 'text-amber-400',
        primaryBtn: 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black',
        secondaryBtn: 'border border-amber-500/40 text-amber-300 hover:bg-slate-800'
      };
    }
    if (isDark) {
      return {
        isDark: true,
        surface: 'bg-[#07191a] text-slate-100 border-teal-400/40',
        border: 'border-white/10',
        muted: 'text-slate-300',
        subMuted: 'text-slate-400',
        cardBg: 'bg-[#030d0e] border-white/10',
        badge: 'bg-teal-400/15 text-teal-300 border border-teal-400/30',
        accent: 'text-teal-300',
        check: 'text-teal-400',
        primaryBtn: 'bg-teal-400 hover:bg-teal-300 text-slate-950 font-black',
        secondaryBtn: 'border border-teal-400/40 text-teal-300 hover:bg-slate-900'
      };
    }
    return {
      isDark: false,
      surface: 'bg-white text-slate-900 border-slate-200',
      border: 'border-slate-100',
      muted: 'text-slate-600',
      subMuted: 'text-slate-500',
      cardBg: 'bg-slate-50 border-slate-200',
      badge: 'bg-teal-600/15 text-teal-700 border border-teal-600/25',
      accent: 'text-teal-700',
      check: 'text-teal-600',
      primaryBtn: 'bg-teal-600 hover:bg-teal-700 text-white font-bold',
      secondaryBtn: 'border border-slate-300 hover:bg-slate-50 text-slate-800'
    };
  }

  function ensureMachineModal() {
    if (document.getElementById('codiven-machine-modal')) return;
    const t = getTheme();

    const modal = document.createElement('div');
    modal.id = 'codiven-machine-modal';
    modal.className = 'hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4';
    modal.onclick = function (e) { if (e.target === modal) modal.classList.add('hidden'); };
    modal.innerHTML = `
      <div class="w-full max-w-2xl rounded-3xl border ${t.surface} shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div class="flex items-center justify-between px-6 py-4 border-b ${t.border}">
          <div class="flex items-center gap-2.5">
            <span id="cm-badge" class="px-3 py-1 rounded-full text-xs font-bold ${t.badge}"></span>
          </div>
          <button onclick="document.getElementById('codiven-machine-modal').classList.add('hidden')" class="w-8 h-8 rounded-full flex items-center justify-center ${t.muted} hover:bg-slate-500/15 font-bold text-lg cursor-pointer">✕</button>
        </div>
        <div class="p-6 overflow-y-auto space-y-5">
          <div class="grid sm:grid-cols-12 gap-5 items-center">
            <div class="sm:col-span-5 rounded-2xl overflow-hidden border ${t.cardBg} h-72 bg-[#f4f5f7] p-3 flex items-center justify-center">
              <img id="cm-img" src="" alt="" class="w-full h-full object-contain">
            </div>
            <div class="sm:col-span-7 space-y-3">
              <h3 id="cm-title" class="text-2xl font-extrabold tracking-tight"></h3>
              <p id="cm-tagline" class="text-sm ${t.muted} leading-relaxed"></p>
              <div class="rounded-xl p-3 border ${t.cardBg} text-xs">
                <span class="font-bold ${t.accent} block mb-0.5">Ideal para:</span>
                <span id="cm-ideal" class="${t.muted}"></span>
              </div>
              <div id="cm-specs" class="grid grid-cols-2 gap-2 pt-1"></div>
            </div>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider ${t.accent} mb-2.5">Especificaciones destacadas</h4>
            <ul id="cm-highlights" class="space-y-2 text-sm ${t.muted}"></ul>
          </div>
          <div class="flex flex-wrap gap-3 pt-3 border-t ${t.border}">
            <a id="cm-wa" href="#" target="_blank" class="flex-1 min-w-[180px] text-center py-3 px-4 rounded-xl text-sm transition ${t.primaryBtn}">Pedir esta máquina por WhatsApp</a>
            <a id="cm-mail" href="#" class="flex-1 min-w-[180px] text-center py-3 px-4 rounded-xl font-bold text-sm transition ${t.secondaryBtn}">Solicitar ficha por Email</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  window.openMachineModal = function (machineId) {
    const m = window.CODIVEN_MACHINES[machineId];
    if (!m) return;
    ensureMachineModal();
    const t = getTheme();

    document.getElementById('cm-badge').textContent = m.badge;
    document.getElementById('cm-img').src = m.image;
    document.getElementById('cm-img').alt = m.name;
    document.getElementById('cm-title').textContent = m.name;
    document.getElementById('cm-tagline').textContent = m.tagline;
    document.getElementById('cm-ideal').textContent = m.idealFor;

    document.getElementById('cm-specs').innerHTML = m.specs.map(s => `
      <div class="rounded-lg p-2.5 border ${t.cardBg}">
        <div class="text-[11px] ${t.subMuted}">${s.label}</div>
        <div class="text-xs font-bold mt-0.5">${s.value}</div>
      </div>
    `).join('');

    document.getElementById('cm-highlights').innerHTML = m.highlights.map(h => `
      <li class="flex items-start gap-2"><span class="${t.check} font-bold">✓</span><span>${h}</span></li>
    `).join('');

    const msg = encodeURIComponent(`Hola Codiven, me interesa instalar la máquina ${m.name} con pago Contactless Telmarkt NT. ¿Podéis asesorarme?`);
    document.getElementById('cm-wa').href = `https://wa.me/34608738961?text=${msg}`;
    document.getElementById('cm-mail').href = `mailto:info@codiven.net?subject=${encodeURIComponent('Información ' + m.name)}&body=${msg}`;

    document.getElementById('codiven-machine-modal').classList.remove('hidden');
  };

  window.computeCodivenPack = function (loc, size, offer) {
    const isLarge = size === 'Más de 60' || loc === 'Nave / Fábrica';
    const isSmall = size === 'Menos de 20';
    const coffeeModel = isLarge ? 'Necta Barista 1000 Touch' : 'Necta Barista 300 Touch';

    let equip = '';
    if (offer === 'Café + Agua') {
      equip = `${coffeeModel} + Dispensador de Agua`;
    } else if (offer === 'Café + Snacks') {
      equip = `${coffeeModel} + Necta Gusto 8 Pro Touch`;
    } else {
      equip = isSmall
        ? 'Necta Barista 300 Touch + Necta Gusto 8 Pro Touch'
        : 'Necta Barista 1000 Touch + Necta Gusto 8 Pro Touch';
    }

    const freq = size === 'Menos de 20' ? 'Quincenal (con alerta Muxunav)' : (size === '20 a 60' ? 'Semanal (telemetría en vivo)' : '2-3 veces / semana');
    const summary = `Pack recomendado para ${size} personas en ${loc}: ${equip}, con terminal Telmarkt NT (Apple/Google Pay, tarjeta, prepago y alérgenos por voz) y asistencia técnica directa en Lleida.`;
    return { equip, freq, summary };
  };
})();

