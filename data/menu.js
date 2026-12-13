/**
 * =========================================================================
 * MENU_DATA — ESTRUCTURA EDITABLE DE LA CARTA DE "EL TOLDO"
 * =========================================================================
 * Los precios van como números enteros (CLP).
 */
const MENU_DATA = [
  // 1. APERITIVOS EN GENERAL
  {
    id: 'aperitivos-cervezas',
    title: 'Aperitivos & Cervezas',
    subcategories: [
      {
        title: 'Aperitivos',
        items: [
          {
            id: 'ap-pisco-sour',
            name: 'Pisco Sour',
            variants: [
              { label: 'Normal', price: 5500 },
              { label: 'Doble', price: 8800 },
            ],
          },
          {
            id: 'ap-pisco-sour-esp',
            name: 'Pisco Sour Especial',
            variants: [
              { label: 'Normal', price: 6600 },
              { label: 'Doble', price: 9200 },
            ],
          },
          { id: 'ap-pisco-toldo', name: 'Pisco del Toldo 40°', price: 7500 },
          {
            id: 'ap-mango-sour',
            name: 'Mango sour',
            variants: [
              { label: 'Normal', price: 6600 },
              { label: 'Doble', price: 8900 },
            ],
          },
          {
            id: 'ap-vaina',
            name: 'Vaina',
            variants: [
              { label: 'Normal', price: 5500 },
              { label: 'Doble', price: 8200 },
            ],
          },
          { id: 'ap-mojito', name: 'Mojito cubano - sabores', price: 7800 },
          { id: 'ap-daikiri', name: 'Daikiri sabores', price: 6900 },
          { id: 'ap-aperol', name: 'Aperol Spritz', price: 7500 },
          { id: 'ap-ramazzotti', name: 'Ramazzotti Spritz', price: 7500 },
          { id: 'ap-mule', name: 'Moscatel / London / Moscow Mule', price: 7800 },
          { id: 'ap-caipirina', name: 'Caipiriña / Caipiroska', price: 6900 },
          { id: 'ap-margarita', name: 'Tequila margarita', price: 6900 },
          { id: 'ap-whisky-sour', name: 'Whisky Sour (Et. Roja)', price: 7900 },
          { id: 'ap-amaretto', name: 'Amaretto Sour', price: 6500 },
          { id: 'ap-martini', name: 'Martini', price: 6800 },
          { id: 'ap-jager', name: 'Jägermeister', price: 6500 },
          { id: 'ap-tom-collins', name: 'Tom Collins', price: 7200 },
          {
            id: 'ap-primavera',
            name: 'Primavera',
            variants: [
              { label: 'Sin licor', price: 4900 },
              { label: 'Con licor', price: 6200 },
            ],
          },
          {
            id: 'ap-campari',
            name: 'Campari c/ Tónica',
            variants: [
              { label: 'Normal', price: 6900 },
              { label: 'Corto', price: 5500 },
            ],
          },
          {
            id: 'ap-vodka-naranja',
            name: 'Vodka naranja',
            variants: [
              { label: 'Normal', price: 6900 },
              { label: 'Corto', price: 5500 },
            ],
          },
          {
            id: 'ap-adelc',
            name: 'A. del C. 35° c/ bebida',
            variants: [
              { label: 'Normal', price: 6900 },
              { label: 'Corto', price: 5000 },
            ],
          },
          {
            id: 'ap-cuba-libre',
            name: 'Cuba libre',
            variants: [
              { label: 'Normal', price: 6900 },
              { label: 'Corto', price: 5200 },
            ],
          },
          {
            id: 'ap-johnnie-walker',
            name: 'Whisky Johnnie Walker',
            variants: [
              { label: 'Etiqueta Roja', price: 6900 },
              { label: 'Etiqueta Negra', price: 7900 },
            ],
          },
        ],
      },
      {
        title: 'Especialidades de la casa (Tragos)',
        items: [
          {
            id: 'tr-terremoto',
            name: 'Terremoto 500 cc',
            desc: 'Helado piña al agua y pipeño de Chillán',
            price: 8500,
          },
          {
            id: 'tr-borgona-500',
            name: 'Borgoña / Clery 500 cc',
            desc: 'Frutilla o Chirimoya (temporada)',
            price: 8500,
          },
          {
            id: 'tr-borgona-1l',
            name: 'Borgoña / Clery 1 litro',
            desc: 'Frutilla o Chirimoya (temporada)',
            price: 15500,
          },
        ],
      },
      {
        title: 'Cervezas',
        items: [
          { id: 'cer-Budweiser-cero', name: 'Budweiser Cero', price: 4100 },
          { id: 'cer-royal-heineken-budweiser', name: 'Royal, Heineken, Budweiser', price: 4100 },
          { id: 'cer-corona-sol', name: 'Corona - Sol', price: 4800 },
          { id: 'cer-kross', name: 'Kross - variedades', price: 5500 },
          { id: 'cer-austral', name: 'Austral - variedades', price: 5500 },
          { id: 'cer-kunstmann', name: 'Kunstmann - variedades', price: 5500 },
          {
            id: 'cer-michelada-chelada',
            name: 'Michelada o chelada',
            desc: 'Limón, sal, merkén, tabasco, salsa inglesa, pimienta.',
            price: 1900,
          },
          { id: 'cer-mojito-corona', name: 'Mojito Corona', price: 7500 },
        ],
      },
    ],
  },
  {
    id: 'bebidas-jugos',
    title: 'Bebidas & Jugos',
    subcategories: [
      {
        title: 'Bebidas y Jugos naturales',
        items: [
          { id: 'bj-jugos', name: 'Jugos Naturales (450 cc)', price: 5300 },
          { id: 'bj-limonada-sola', name: 'Limonada sola (450 cc)', price: 5100 },
          {
            id: 'bj-limonada-sabor',
            name: 'Limonada saborizada (450 cc)',
            desc: 'Menta Jengibre - Pepino Menta o Albahaca.',
            price: 5300,
          },
          { id: 'bj-bebida', name: 'Bebida 350 cc', price: 3100 },
          { id: 'bj-agua', name: 'Agua mineral', price: 2900 },
          { id: 'bj-nectar', name: 'Néctar Andina', price: 3100 },
          { id: 'bj-redbull', name: 'Red Bull', price: 3800 },
        ],
      },
    ],
  },
  {
    id: 'vinos',
    title: 'Vinos',
    subcategories: [
      {
        title: 'Viña Miguel Torres',
        items: [
          { id: 'vmt-lapostolle', name: 'Casa Lapostolle', variants: [{ label: '750 cc', price: 21500 }] },
          {
            id: 'vmt-sd-cs',
            name: 'Santa Digna Cabernet Sauvignon',
            variants: [
              { label: '750 cc', price: 19500 },
              { label: '375 cc', price: 9900 },
            ],
          },
          {
            id: 'vmt-sd-car',
            name: 'Santa Digna Carmènere',
            variants: [
              { label: '750 cc', price: 19500 },
              { label: '375 cc', price: 9900 },
            ],
          },
          {
            id: 'vmt-sd-mer',
            name: 'Santa Digna Merlot',
            variants: [
              { label: '750 cc', price: 19500 },
              { label: '375 cc', price: 9900 },
            ],
          },
          {
            id: 'vmt-sd-sb',
            name: 'Santa Digna Sauvignon Blanc',
            variants: [
              { label: '750 cc', price: 19500 },
              { label: '375 cc', price: 9900 },
            ],
          },
          {
            id: 'vmt-sd-pn',
            name: 'Santa Digna Pinot Noir',
            variants: [{ label: '750 cc', price: 19500 }],
          },
          {
            id: 'vmt-mulas',
            name: 'Las Mulas (orgánico) Carmènere',
            variants: [{ label: '750 cc', price: 17500 }],
          },
          { id: 'vmt-botellin', name: 'Botellín Santa Digna 175 cc', price: 5900 },
          {
            id: 'vmt-estelado',
            name: 'Estelado (espumante)',
            variants: [{ label: '750 cc', price: 16000 }],
          },
        ],
      },
      {
        title: 'Viña Concha y Toro',
        items: [
          {
            id: 'vct-marques',
            name: 'Marqués Casa Concha',
            variants: [{ label: '750 cc', price: 23500 }],
          },
          {
            id: 'vct-casillero',
            name: 'Casillero del Diablo',
            variants: [
              { label: '750 cc', price: 16500 },
              { label: '375 cc', price: 8800 },
            ],
          },
          {
            id: 'vct-gran-res',
            name: 'Gran reserva orgánico',
            variants: [{ label: '750 cc', price: 17500 }],
          },
          { id: 'vct-botellin', name: 'Botellín 175 cc', price: 3800 },
          {
            id: 'vct-emiliana',
            name: 'Santa Emiliana',
            variants: [
              { label: '750 cc', price: 9500 },
              { label: '375 cc', price: 6300 },
            ],
          },
        ],
      },
      {
        title: 'Viña Carmen y Viña Santa Rita',
        items: [
          {
            id: 'vcs-medalla-real',
            name: 'Medalla Real',
            variants: [{ label: '750 cc', price: 15500 }],
          },
          {
            id: 'vcs-tres-medallas',
            name: 'Tres Medallas',
            variants: [
              { label: '750 cc', price: 9900 },
              { label: '375 cc', price: 6900 },
            ],
          },
          {
            id: 'vcs-margaux',
            name: 'Carmen Margaux',
            variants: [
              { label: '750 cc', price: 9900 },
              { label: '375 cc', price: 6900 },
            ],
          },
          {
            id: 'vcs-rhin',
            name: 'Carmen Rhin',
            variants: [
              { label: '750 cc', price: 9900 },
              { label: '375 cc', price: 6900 },
            ],
          },
        ],
      },
      {
        title: 'Especialidades en vino',
        items: [
          {
            id: 've-borgona-500',
            name: 'Borgoña / Clery 500 cc',
            desc: 'Frutilla y Chirimoya (temporada)',
            price: 8500,
          },
          {
            id: 've-borgona-1l',
            name: 'Borgoña / Clery 1 litro',
            desc: 'Frutilla y Chirimoya (temporada)',
            price: 15500,
          },
          {
            id: 've-terremoto',
            name: 'Terremoto 500 cc',
            desc: 'Helado piña al agua y pipeño de Chillán',
            price: 8500,
          },
        ],
      },
    ],
  },

  // 2. ENTRADAS, ENSALADAS Y ACOMPAÑAMIENTOS
  {
    id: 'entradas-ensaladas',
    title: 'Entradas & Ensaladas',
    subcategories: [
      {
        title: 'Entradas',
        items: [
          { id: 'ent-consome', name: 'Consomé de ave', price: 4900 },
          { id: 'ent-empanada', name: 'Empanada de la casa', price: 4200 },
          { id: 'ent-palta-reina', name: 'Palta reina / York', price: 5800 },
          { id: 'ent-entremes', name: 'Entremés individual', price: 5800 },
          { id: 'ent-papas-champi', name: 'Papas Champi', price: 5700 },
        ],
      },
      {
        title: 'Ensaladas',
        callout: {
          label: 'Vegetales ofrecidos',
          text: 'Apio, palta, palmito, pepino, lechuga, cebolla, tomate, zanahoria, brócoli, poroto verde, betarraga, choclo, arvejas, habas, berros, espárrago.',
        },
        items: [
          { id: 'ens-tradicional', name: 'Ensalada Individual Tradicional o Surtida', price: 5600 },
          { id: 'ens-palta', name: 'Ensalada Individual con palta', price: 5900 },
          { id: 'ens-palmito', name: 'Ensalada Individual con palmito', price: 5900 },
          { id: 'ens-palmito-palta', name: 'Ensalada Individual c/ palmito y palta', price: 6200 },
          {
            id: 'ens-vegetariano',
            name: 'Vegetariano campesino',
            desc: 'Mix de verduras acompañadas de palmito, palta, queso fresco, huevo duro, papas salteadas, aceitunas y camote.',
            price: 10500,
          },
        ],
      },
    ],
  },
  {
    id: 'acompanamientos',
    title: 'Acompañamientos',
    subcategories: [
      {
        title: null,
        items: [
          { id: 'ac-arroz', name: 'Arroz', price: 3800 },
          { id: 'ac-arroz-prim', name: 'Arroz primavera', price: 4500 },
          { id: 'ac-papas-cocidas', name: 'Papas cocidas', price: 3200 },
          { id: 'ac-papas-fritas', name: 'Papas fritas o doradas', price: 4600 },
          { id: 'ac-pure', name: 'Puré de papas', price: 4600 },
          { id: 'ac-pure-picante', name: 'Puré picante', price: 4900 },
          { id: 'ac-papas-mayo', name: 'Papas mayo', price: 4800 },
          { id: 'ac-papas-chaucha', name: 'Papas chaucha', price: 4600 },
          { id: 'ac-papas-salteadas', name: 'Papas salteadas', price: 5500 },
          { id: 'ac-choclo-crema', name: 'Choclo a la crema', price: 5500 },
          { id: 'ac-salsa-champ', name: 'Salsa de champiñones', price: 5700 },
          { id: 'ac-champ-salt', name: 'Champiñones salteados', price: 5700 },
          { id: 'ac-agregado-pobre', name: 'Agregado a lo pobre', price: 7200 },
          { id: 'ac-huevos', name: 'Par de huevos fritos', price: 2100 },
        ],
      },
    ],
  },

  // 3. COMIDA DE LA CASA (COCINA CHILENA, CARNES Y POLLO)
  {
    id: 'cocina-chilena',
    title: 'Cocina Chilena',
    subcategories: [
      {
        title: 'Especialidades de la casa',
        items: [
          { id: 'cc-pastel-choclo', name: 'Pastel de choclo', price: 12900 },
          { id: 'cc-cazuela-vacuno', name: 'Cazuela vacuno Asado Tira', price: 12500 },
          { id: 'cc-cazuela-ave', name: 'Cazuela de ave', price: 11500 },
          { id: 'cc-plateada', name: 'Plateada 250 gr.', price: 11500 },
          { id: 'cc-porotos', name: 'Porotos granados', price: 9500 },
          { id: 'cc-porotos-asado', name: 'Porotos granados c/ asado (Liso o Vetado)', price: 11200 },
          {
            id: 'cc-pan-amasado',
            name: 'Pan amasado',
            variants: [
              { label: 'kilo', price: 4000 },
              { label: 'medio kilo', price: 2000 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'carnes-pollo',
    title: 'Carnes & Pollo',
    subcategories: [
      {
        title: 'Carnes finas',
        items: [
          { id: 'cf-lomo-liso', name: 'Lomo liso 300 g', price: 15500 },
          { id: 'cf-lomo-pobre', name: 'Lomo pobre (Liso o Vetado)', price: 19500 },
          { id: 'cf-lomo-vasca', name: 'Lomo vasca (Liso o Vetado)',desc:"Corte de carne bañado con salsa de ajo y acompañado con papas chaucha ", price: 20500 },
          { id: 'cf-lomo-chorizo', name: 'Lomo chorizo 400 g (Liso)', price: 19500 },
          { id: 'cf-lomo-vetado', name: 'Lomo vetado 350 g', price: 18500 },
          { id: 'cf-filete-medallon', name: 'Filete medallón 300 g', price: 18500 },
          { id: 'cf-filete-champinon', name: 'Filete Champiñón',desc:"Filete bañado con salsa de champiñon ", price: 20500 },
          { id: 'cf-filete-pobre', name: 'Filete a lo pobre', price: 20500 },
          { id: 'cf-porterhouse', name: 'Porterhouse 500 g',desc:"Corte de carne que es dividido por un hueso en forma 'T', que separa el lomo liso del filete ", price: 23500 },
          { id: 'cf-fierrito', name: 'Fierrito (Liso)',desc:"Una varilla metálica repleta de jugosa carne, sabrosa longaniza y verduras asadas a la parrilla", price: 15500 },
          { id: 'cf-escalopa-milanesa', name: 'Escalopa milanesa (Liso)',desc:"Un delgado y jugoso lomo liso apanado, frito hasta quedar dorado y ultra crocante por fuera.", price: 15500 },
          { id: 'cf-escalopa-kaiser', name: 'Escalopa Kaiser (Liso)',desc:"Jugoso lomo liso apanado, dorado y ultra crocante por fuera, relleno con exquisito jamón y queso derretido", price: 18500 },
        ],
      },
      {
        title: 'Cerdo e interiores',
        items: [
          { id: 'ci-chuletas', name: 'Chuletas de cerdo (par)', price: 9500 },
          { id: 'ci-costillar', name: 'Costillar de cerdo 500 gr.', price: 15500 },
          { id: 'ci-arrollado', name: 'Arrollado con agregado', price: 14500 },
          { id: 'ci-pernil', name: 'Pernil con agregado', price: 14500 },
          { id: 'ci-ubres', name: 'Porción de ubres', price: 8500 },
          { id: 'ci-chunchules', name: 'Porción de chunchules', price: 8500 },
          { id: 'ci-mollejas', name: 'Porción de Mollejas', price: 8500 },
          { id: 'ci-longanizas', name: 'Porción longanizas artesanales', price: 5900 },
          { id: 'ci-prietas', name: 'Porción de prietas', price: 5900 },
        ],
      },
      {
        title: 'Pollo',
        items: [
          { id: 'po-trutro', name: 'Cuarto pollo trutro', price: 7200 },
          { id: 'po-pechuga', name: 'Cuarto pollo pechuga', price: 7600 },
          { id: 'po-medio', name: 'Medio pollo', price: 15500 },
        ],
      },
    ],
  },

  // 4. PARRILLADAS
  {
    id: 'parrilladas',
    title: 'Parrilladas',
    subcategories: [
      {
        title: null,
        items: [
          {
            id: 'parr-media-carne',
            name: 'Parrila media carne ',
            desc: '3 cortes de lomo liso y 3 cortes de lomo vertado acompañado por papas cocidas.',
            price: 49000,
          },
          {
            id: 'parr-2-3',
            name: 'Parrillada para 2 a 3',
            desc: '4 cortes de vacuno, 2 chuletas, 1 prieta, 1 longaniza y papas cocidas.',
            price: 55500,
          },
          {
            id: 'parr-2-3-only-lomo',
            name: 'Parrillada para 2 a 3 con Lomo',
            desc: '4 cortes de vacuno que son entre lomo liso y lomo vetado, 2 chuletas, 1 prieta, 1 longaniza y papas cocidas.',
            price: 61500,
          },
          {
            id: 'parr-3-5',
            name: 'Parrillada para 3 a 5',
            desc: '6 cortes de vacuno, 3 chuletas, 2 prietas, 2 longanizas y papas cocidas.',
            price: 79000,
          },
          {
            id: 'parr-3-5-only-lomo',
            name: 'Parrillada para 3 a 5 con Lomo',
            desc: '6 cortes de vacuno que son entre lomo liso y lomo vetado, 3 chuletas, 2 prietas, 2 longanizas y papas cocidas.',
            price: 86500,
          },
          {
            id: 'parr-4-6',
            name: 'Parrillada para 4 a 6',
            desc: '8 cortes de vacuno, 4 chuletas, 2 prietas, 2 longanizas y papas cocidas.',
            price: 95000,
          },
          {
            id: 'parr-pollo-5',
            name: 'Parrillada con pollo para 5',
            desc: '4 trozos de vacuno, medio pollo, 3 chuletas, 3 longanizas y papas cocidas.',
            price: 78000,
          },
          {
            id: 'parr-carne-6',
            name: 'Parrillada de carne para 6',
            desc: '6 cortes de lomo liso y 6 cortes de lomo vetado acompañado de papas cocidas.',
            price: 98000,
          },
        ],
      },
    ],
  },

  // 5. POSTRES & CAFETERÍA
  {
    id: 'postres-cafeteria',
    title: 'Postres & Cafetería',
    subcategories: [
      {
        title: 'Postres de la casa',
        items: [
          {
            id: 'pos-charrua',
            name: 'Copa Charrúa',
            desc: 'Copa de macedonia natural con tres sabores de helado a elección, galletas y salsa de chocolate.',
            price: 6800,
          },
          {
            id: 'pos-celestino',
            name: 'Panqueque Celestino',
            desc: 'Panqueque relleno con manjar, espolvoreado con azúcar flor.',
            price: 5700,
          },
          {
            id: 'pos-imperial',
            name: 'Panqueque Imperial',
            desc: 'Panqueque relleno con manjar y dos sabores de helado a elección cubierto de crema y salsa de chocolate.',
            price: 7500,
          },
          {
            id: 'pos-serenense',
            name: 'Panqueque Serenense',
            desc: 'Panqueque relleno con manjar y papayas flambeadas en licor de naranja.',
            price: 7900,
          },
          {
            id: 'pos-sureno',
            name: 'Panqueque Sureño',
            desc: 'Panqueque relleno con manjar y frambuesas, espolvoreado con azúcar flor.',
            price: 7900,
          },
          {
            id: 'pos-marron',
            name: 'Marrón Glacé',
            desc: 'Postre de castañas con dos sabores de helado a elección cubierto de crema y coco rallado.',
            price: 7200,
          },
          {
            id: 'pos-tortilla-ron',
            name: 'Tortilla al Ron',
            desc: 'Brazo esponjoso humedecido y flambeado con Ron. Para dos personas.',
            price: 15000,
          },
          { id: 'pos-leche-asada', name: 'Leche asada', price: 5800 },
          { id: 'pos-mote', name: 'Mote con huesillos', price: 5500 },
          { id: 'pos-macedonia', name: 'Macedonia natural', price: 4800 },
        ],
      },
      {
        title: 'Helados y otros',
        callout: {
          label: 'Sabores de helado',
          text: 'Vainilla, lúcuma, frutilla, chocolate, piña, pasas al ron, chirimoya alegre, pistacho, dulce de leche, cafe helado y frambuesa.',
        },
        items: [
          { id: 'hel-copa-3', name: 'Copa helado tres sabores', price: 5900 },
          { id: 'hel-cafe-helado', name: 'Café helado', price: 6500 },
          { id: 'hel-banana', name: 'Banana Split', price: 6500 },
          { id: 'hel-papayas-alm', name: 'Papayas en almíbar', price: 5700 },
          { id: 'hel-papayas-alegres', name: 'Papayas alegres o tristes', price: 6200 },
          { id: 'hel-duraznos', name: 'Duraznos al jugo', price: 4300 },
          { id: 'hel-castanas', name: 'Castañas en almíbar', price: 5900 },
          { id: 'hel-agr-crema', name: 'Agregado: Porción de crema', price: 1300 },
          { id: 'hel-agr-choco', name: 'Agregado: Porción salsa de chocolate', price: 1300 },
          { id: 'hel-agr-bolita', name: 'Agregado: Bolita de helado', price: 2500 },
        ],
      },
      {
        title: 'Bebidas calientes',
        items: [
          {
            id: 'caf-nescafe',
            name: 'Café (nescafé)',
            variants: [{ label: 'Simple', price: 2900 }],
          },
          {
            id: 'caf-expreso',
            name: 'Café Expreso',
            variants: [
              { label: 'Simple', price: 3500 },
              { label: 'Doble', price: 4500 },
            ],
          },
          {
            id: 'caf-cortado',
            name: 'Café Cortado',
            variants: [
              { label: 'Simple', price: 3800 },
              { label: 'Doble', price: 4800 },
            ],
          },
          {
            id: 'caf-capuchino',
            name: 'Café Capuchino',
            variants: [
              { label: 'Simple', price: 3900 },
              { label: 'Doble', price: 4900 },
            ],
          },
          {
            id: 'caf-te',
            name: 'Té Variedades',
            variants: [{ label: 'Simple', price: 3200 }],
          },
          {
            id: 'caf-hierbas',
            name: 'Agua de hierbas',
            variants: [{ label: 'Simple', price: 2500 }],
          },
        ],
      },
    ],
  },
];
