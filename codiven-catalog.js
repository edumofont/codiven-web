// Catálogo oficial CODIVEN: 9 Soluciones (Necta + Mixtas + Cápsulas Lavazza + Agua 20L) + Telmarkt NT + Configurador
(function () {
  window.CODIVEN_MACHINES = {
    'barista-1000': {
      id: 'barista-1000',
      category: 'cafe',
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
      category: 'cafe',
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
    'barista-200': {
      id: 'barista-200',
      category: 'cafe',
      name: 'Necta Barista 200',
      badge: 'Sobremesa Compacta · Café en Grano',
      tagline: 'Diseño compacto y robusto con café Lavazza recién molido, ideal para oficinas medianas y pequeñas.',
      image: './img/barista_200.png',
      idealFor: 'Oficinas, talleres, estudios y zonas de descanso con espacio reducido.',
      highlights: [
        'Selección directa de espresso, cortado, cappuccino y chocolate caliente',
        'Tolva superior visible de café en grano para aroma recién molido',
        'Formato compacto adaptable sobre mueble o base con almacenaje',
        'Compatible con terminal Contactless Telmarkt NT (tarjeta, móvil y prepago)',
        'Mantenimiento y reposición propia periódica en Lleida'
      ],
      specs: [
        { label: 'Formato', value: 'Sobremesa Compacta' },
        { label: 'Café', value: 'Grano recién molido' },
        { label: 'Pago', value: 'Telmarkt NT Contactless' },
        { label: 'Ideal para', value: '10 – 35 personas' }
      ]
    },
    'concerto': {
      id: 'concerto',
      category: 'cafe',
      name: 'Necta Concerto',
      badge: 'Café de Pie · Versátil',
      tagline: 'Máquina de pie equilibrada y de gran fiabilidad con doble panel retroiluminado y amplia carta de bebidas.',
      image: './img/necta_concerto.png',
      idealFor: 'Empresas medianas y grandes, centros educativos, clínicas y polígonos.',
      highlights: [
        'Amplia variedad de bebidas calientes (café en grano, descafeinado, té, chocolate)',
        'Panel de selección directo, rápido y resistente al uso intensivo',
        'Combinable en batería junto a expendedoras de snacks Necta Melodia / Gusto',
        'Compatible con pago Contactless Telmarkt NT (Apple Pay, Google Pay, tarjeta)',
        'Servicio completo de limpieza, reposición y asistencia técnica en Lleida'
      ],
      specs: [
        { label: 'Formato', value: 'De pie · Alto rendimiento' },
        { label: 'Capacidad', value: 'Hasta 500 vasos' },
        { label: 'Pago', value: 'Telmarkt NT Contactless' },
        { label: 'Integración', value: 'Combinable con Snacks' }
      ]
    },
    'gusto-8-pro': {
      id: 'gusto-8-pro',
      category: 'mixtas',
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
    },
    'mixta-compacta': {
      id: 'mixta-compacta',
      category: 'mixtas',
      name: 'Máquina Mixta (Café arriba + Snack abajo)',
      badge: '2 en 1 · Cafetera + Snacks y Frías',
      tagline: 'Todo en un solo equipo: módulo superior de café caliente y módulo inferior refrigerado de snacks y bebidas.',
      image: './img/mixta_compacta.png',
      idealFor: 'Oficinas, comercios y naves que buscan servicio completo ocupando el mínimo espacio.',
      highlights: [
        'Cafetera automática integrada en la parte superior y vitrina de snacks/bebidas abajo',
        'Ofrece café recién molido, refrescos, agua, snacks dulces/salados y sándwiches',
        'Aprovecha al máximo el espacio en pasillos, comedores o recepciones',
        'Pago unificado Contactless Telmarkt NT (tarjeta, móvil, reloj y bonos)',
        'Instalación, reposición y mantenimiento periódico realizado por Codiven'
      ],
      specs: [
        { label: 'Configuración', value: 'Café arriba + Snack abajo' },
        { label: 'Espacio', value: 'Compacto (1 solo equipo)' },
        { label: 'Pago', value: 'Telmarkt NT Contactless' },
        { label: 'Ideal para', value: '15 – 45 personas' }
      ]
    },
    'conjunto-combinado': {
      id: 'conjunto-combinado',
      category: 'mixtas',
      name: 'Conjunto Combinado Grande (Café + Snack juntas)',
      badge: 'Batería Completa · Alta Demanda',
      tagline: 'Cafetera de pie gran formato acoplada junto a expendedora de snacks y bebidas frías para dar servicio total.',
      image: './img/conjunto_combinado.png',
      idealFor: 'Fábricas, grandes oficinas, centros logísticos, colegios y hospitales.',
      highlights: [
        'Dos máquinas hermanadas juntas: módulo de café de gran capacidad + módulo snacks/frías',
        'Centralización de pago y telemetría inteligente con terminal Telmarkt NT',
        'Gran autonomía para turnos continuos y plantillas numerosas',
        'Combinación personalizable de bebidas calientes, aguas, refrescos, snacks y bocadillos',
        'Reposición frecuente programada y SAT propio en Lleida y provincia'
      ],
      specs: [
        { label: 'Configuración', value: 'Cafetera + Snack juntas' },
        { label: 'Capacidad', value: 'Alta demanda (+50 pers.)' },
        { label: 'Pago', value: 'Telmarkt NT Contactless' },
        { label: 'Producto', value: 'Café + Frías + Snacks' }
      ]
    },
    'capsulas-lavazza': {
      id: 'capsulas-lavazza',
      category: 'cafe',
      name: 'Cafeteras con Cápsulas Lavazza',
      badge: 'Cápsulas Lavazza · Despachos y Pymes',
      tagline: 'El auténtico espresso italiano en cápsulas monodosis Lavazza con cero limpieza y máxima comodidad.',
      image: './img/capsulas_lavazza.png',
      idealFor: 'Despachos profesionales, salas de juntas, clínicas, peluquerías y oficinas de 3 a 20 personas.',
      highlights: [
        'Cápsulas selladas Lavazza que conservan todo el aroma hasta el momento de servir',
        'Variedad de blends: espresso intenso, descafeinado, lungo, cortado e infusiones',
        'Equipos compactos, silenciosos y muy fáciles de usar en cualquier rincón',
        'Reposición cómoda de cajas de cápsulas, vasos, paletinas y azúcar a domicilio',
        'Sin obras ni tomas de agua complicadas: enchufar y disfrutar'
      ],
      specs: [
        { label: 'Sistema', value: 'Cápsulas Lavazza' },
        { label: 'Instalación', value: 'Enchufe estándar (sin obra)' },
        { label: 'Suministro', value: 'Cajas + complementos' },
        { label: 'Ideal para', value: '3 – 20 personas' }
      ]
    },
    'fuente-agua-20l': {
      id: 'fuente-agua-20l',
      category: 'agua',
      name: 'Fuentes de Agua con Garrafones de 20L',
      badge: 'Hidratación Empresa · Garrafones 20L',
      tagline: 'Servicio completo de dispensadores de agua fría y natural/caliente con entrega periódica de garrafones de 20 litros.',
      image: './img/fuente_agua_20l.jpg',
      idealFor: 'Oficinas, almacenes, talleres, salas de espera, gimnasios y hogares en Lleida.',
      highlights: [
        'Dispensadores modernos de agua fría, natural o caliente listos en minutos',
        'Servicio programado de garrafones de 20 litros sin que tengas que cargar ni pedir',
        'Sin necesidad de toma de agua ni fontanería: solo un enchufe eléctrico',
        'Higienización y mantenimiento periódico del dispensador incluido',
        'Ideal para combinar con cualquier máquina de café, cápsulas o snacks'
      ],
      specs: [
        { label: 'Formato', value: 'Garrafones de 20 Litros' },
        { label: 'Temperatura', value: 'Fría / Natural / Caliente' },
        { label: 'Instalación', value: 'Sin fontanería (solo enchufe)' },
        { label: 'Reposición', value: 'Entrega periódica Lleida' }
      ]
    }
  };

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

    const msg = encodeURIComponent(`Hola Codiven, me interesa recibir información sobre: ${m.name}.`);
    document.getElementById('cm-wa').href = `https://wa.me/34608738961?text=${msg}`;
    document.getElementById('cm-mail').href = `mailto:codiven@codiven.net?subject=${encodeURIComponent('Información ' + m.name)}&body=${msg}`;

    document.getElementById('codiven-machine-modal').classList.remove('hidden');
  };

  window.computeCodivenPack = function (loc, size, offer) {
    const isLarge = size === 'Más de 60' || loc === 'Nave / Fábrica';
    const isSmall = size === 'Menos de 20';

    let equip = '';
    if (offer === 'Cápsulas Lavazza') {
      equip = isSmall
        ? 'Cafetera Cápsulas Lavazza + Fuente Agua 20L'
        : 'Cafetera Cápsulas Lavazza + Necta Barista 200';
    } else if (offer === 'Fuentes de Agua 20L') {
      equip = isLarge
        ? '2× Fuentes de Agua + Garrafones 20L'
        : 'Fuente de Agua + Garrafones 20L';
    } else if (offer === 'Café + Agua') {
      equip = isSmall
        ? 'Cafetera Cápsulas Lavazza / Barista 200 + Fuente Agua 20L'
        : (isLarge ? 'Necta Barista 1000 Touch + Fuente Agua 20L' : 'Necta Barista 300 Touch + Fuente Agua 20L');
    } else if (offer === 'Mixta (Café + Snack)') {
      equip = isLarge
        ? 'Conjunto Combinado (Necta Concerto + Snack Melodia)'
        : 'Máquina Mixta (Café arriba + Snack abajo)';
    } else if (offer === 'Café + Snacks') {
      equip = isSmall
        ? 'Máquina Mixta Compacta (Café arriba + Snack abajo)'
        : (isLarge ? 'Conjunto Combinado (Café + Snack) / Barista 1000 + Gusto 8 Pro' : 'Necta Barista 300 Touch + Necta Gusto 8 Pro Touch');
    } else {
      equip = isSmall
        ? 'Máquina Mixta Compacta + Fuente de Agua 20L'
        : 'Necta Barista 1000 Touch + Necta Gusto 8 Pro Touch + Fuente Agua 20L';
    }

    const freq = size === 'Menos de 20' ? 'Quincenal (con alerta Muxunav)' : (size === '20 a 60' ? 'Semanal (telemetría en vivo)' : '2-3 veces / semana');
    const summary = `Pack recomendado para ${size} personas en ${loc}: ${equip}, con pago Contactless Telmarkt NT (cuando aplica) y asistencia técnica directa en Lleida.`;
    return { equip, freq, summary };
  };
})();
