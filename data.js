// Per-pod records. Amounts in mg refer to the listed serving in ml. Null means unreported.
const podSources = {
  "chart0": [
    "Alvin Bunk · Original chart",
    "https://docs.google.com/spreadsheets/d/1kZJCdTmqQla2ha3DDYyixQDIUuf9wLvt3122akBkhgM/edit#gid=0"
  ],
  "chart1": [
    "Alvin Bunk · Vertuo chart",
    "https://docs.google.com/spreadsheets/d/1kZJCdTmqQla2ha3DDYyixQDIUuf9wLvt3122akBkhgM/edit#gid=745674875"
  ],
  "chart2": [
    "Alvin Bunk · Professional chart",
    "https://docs.google.com/spreadsheets/d/1kZJCdTmqQla2ha3DDYyixQDIUuf9wLvt3122akBkhgM/edit#gid=1743050205"
  ],
  "chart3": [
    "Alvin Bunk · Vertuo archive",
    "https://docs.google.com/spreadsheets/d/1kZJCdTmqQla2ha3DDYyixQDIUuf9wLvt3122akBkhgM/edit#gid=846647301"
  ],
  "chart4": [
    "Alvin Bunk · Original archive",
    "https://docs.google.com/spreadsheets/d/1kZJCdTmqQla2ha3DDYyixQDIUuf9wLvt3122akBkhgM/edit#gid=1098329298"
  ],
  "o17": [
    "Nespresso Taiwan · Firenze Arpeggio",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-arpeggio-coffee-capsule"
  ],
  "o18": [
    "Nespresso Taiwan · Firenze Arpeggio Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-arpeggio-decaffeinato-coffee-capsule"
  ],
  "oExtra": [
    "Nespresso Denmark · Arpeggio Extra",
    "https://www.nespresso.com/dk/en/order/capsules/original/arpeggio-extra-coffee"
  ],
  "oRoon": [
    "Roon · Original caffeine chart",
    "https://www.takeroon.com/blog/nespresso-pod-caffeine-chart"
  ],
  "o14": [
    "Nespresso Taiwan · Blueberry Cheesecake",
    "https://www.nespresso.com/tw/en/order/capsules/original/festive-collection-blueberry-cheesecake-ol"
  ],
  "o5": [
    "Nespresso Taiwan · Buenos Aires Lungo",
    "https://www.nespresso.com/tw/en/order/capsules/original/buenos-aires-lungo-coffee-pods"
  ],
  "o8": [
    "Nespresso Taiwan · Cape Town Envivo Lungo",
    "https://www.nespresso.com/tw/en/order/capsules/original/cape-town-envivo-lungo-coffee-pod"
  ],
  "o9": [
    "Nespresso Taiwan · Capriccio",
    "https://www.nespresso.com/tw/en/order/capsules/original/capriccio"
  ],
  "o10": [
    "Nespresso Taiwan · Caramello",
    "https://www.nespresso.com/tw/en/order/capsules/original/caramello-coffee-pod"
  ],
  "oDream": [
    "Your Dream Coffee · Original caffeine chart",
    "https://yourdreamcoffee.com/nespresso-caffeine-content/"
  ],
  "o11": [
    "Nespresso Taiwan · Cioccolatino",
    "https://www.nespresso.com/tw/en/order/capsules/original/cioccolatino-coffee-pods"
  ],
  "o1": [
    "Nespresso Taiwan · Colombia",
    "https://www.nespresso.com/tw/en/order/capsules/original/arabica-colombian-coffee-pods"
  ],
  "o2": [
    "Nespresso Taiwan · Corto",
    "https://www.nespresso.com/tw/en/order/capsules/original/barista-creations-corto-coffee"
  ],
  "o13": [
    "Nespresso Taiwan · Cosi",
    "https://www.nespresso.com/tw/en/order/capsules/original/cosi"
  ],
  "o15": [
    "Nespresso Taiwan · Crystal Spark Espresso",
    "https://www.nespresso.com/tw/en/order/capsules/original/festive-collection-crystal-spark-espresso-ol"
  ],
  "o16": [
    "Nespresso Taiwan · Hazelnut Brownie",
    "https://www.nespresso.com/tw/en/order/capsules/original/festive-collection-hazelnut-brownie-flavor-ol"
  ],
  "o27": [
    "Nespresso Taiwan · India",
    "https://www.nespresso.com/tw/en/order/capsules/original/monsoon-indian-coffee-pods"
  ],
  "o41": [
    "Nespresso Taiwan · Indonesia",
    "https://www.nespresso.com/tw/en/order/capsules/original/wet-hulled-indonesian-coffee-pods"
  ],
  "o19": [
    "Nespresso Taiwan · Palermo Kazaar",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-kazaar-coffee-capsule"
  ],
  "o20": [
    "Nespresso Taiwan · Genova Livanto",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-livanto-coffee-capsule"
  ],
  "o25": [
    "Nespresso Taiwan · Maple Pecan",
    "https://www.nespresso.com/tw/en/order/capsules/original/maple-pecan-ol"
  ],
  "o26": [
    "Nespresso Taiwan · Miami Espresso",
    "https://www.nespresso.com/tw/en/order/capsules/original/miami-espresso-coffee-pods"
  ],
  "o21": [
    "Nespresso Taiwan · Napoli",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-napoli-coffee-capsule"
  ],
  "o4": [
    "Nespresso Taiwan · Nicaragua",
    "https://www.nespresso.com/tw/en/order/capsules/original/black-honey-nicaragua-coffee-pods"
  ],
  "o28": [
    "Nespresso Taiwan · Nocciola",
    "https://www.nespresso.com/tw/en/order/capsules/original/nocciola-coffee-pods"
  ],
  "o42": [
    "Nespresso Taiwan · Paris Espresso",
    "https://www.nespresso.com/tw/en/order/capsules/original/wex-paris-espresso-coffee-pods"
  ],
  "o29": [
    "Nespresso Taiwan · Pumpkin Spice Cake",
    "https://www.nespresso.com/tw/en/order/capsules/original/pumpkin-spice-cake-original-coffee-pods"
  ],
  "o30": [
    "Nespresso Taiwan · Rio de Janeiro Espresso",
    "https://www.nespresso.com/tw/en/order/capsules/original/rio-de-janeiro-espresso-coffee-pods"
  ],
  "o22": [
    "Nespresso Taiwan · Ristretto Italiano",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-ristretto-italiano"
  ],
  "o31": [
    "Nespresso Taiwan · Ristretto Italiano Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/original/ristretto-italiano-decaffeinato"
  ],
  "o23": [
    "Nespresso Taiwan · Roma",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-roma-coffee-capsule"
  ],
  "o3": [
    "Nespresso Taiwan · Scuro",
    "https://www.nespresso.com/tw/en/order/capsules/original/barista-creations-scuro-coffee"
  ],
  "o33": [
    "Nespresso Taiwan · Shanghai Lungo",
    "https://www.nespresso.com/tw/en/order/capsules/original/shanghai-lungo-coffee-pods"
  ],
  "o34": [
    "Nespresso Taiwan · Stockholm Fortissio Lungo",
    "https://www.nespresso.com/tw/en/order/capsules/original/stockholm-fortissio-lungo-coffee"
  ],
  "o35": [
    "Nespresso Taiwan · Tokyo Vivalto Lungo",
    "https://www.nespresso.com/tw/en/order/capsules/original/tokyo-vivalto-lungo-coffee-pods"
  ],
  "o36": [
    "Nespresso Taiwan · Vaniglia",
    "https://www.nespresso.com/tw/en/order/capsules/original/vaniglia-coffee-pods"
  ],
  "o24": [
    "Nespresso Taiwan · Venezia",
    "https://www.nespresso.com/tw/en/order/capsules/original/ispirazione-venezia-coffee-capsule"
  ],
  "o37": [
    "Nespresso Taiwan · Vienna Linizio Lungo",
    "https://www.nespresso.com/tw/en/order/capsules/original/vienna-linizio-lungo-coffee-pods"
  ],
  "o39": [
    "Nespresso Taiwan · Volluto",
    "https://www.nespresso.com/tw/en/order/capsules/original/volluto"
  ],
  "o40": [
    "Nespresso Taiwan · Volluto Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/original/volluto-decaffeinato"
  ],
  "o43": [
    "Nespresso Taiwan · Yuzu Vanilla Over Ice",
    "https://www.nespresso.com/tw/en/order/capsules/original/yuzu-vanilla-over-ice-ol"
  ],
  "vt27": [
    "Nespresso Taiwan · Active with B6",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/active-coffee-pod"
  ],
  "vt31": [
    "Nespresso Taiwan · Altissio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/altissio-vertuo-espresso-pods"
  ],
  "vt9": [
    "Nespresso Taiwan · Alto Ambrato",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/alto-ambrato"
  ],
  "vt10": [
    "Nespresso Taiwan · Alto Onice",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/alto-onice"
  ],
  "vt11": [
    "Nespresso Taiwan · Arondio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/arrondio-vertuo-coffee-pods"
  ],
  "vt0": [
    "Nespresso Taiwan · Bianco Doppio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/bianco-doppio-coffee-pod"
  ],
  "vt1": [
    "Nespresso Taiwan · Bianco Forte",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/bianco-forte-coffee-pod"
  ],
  "viced": [
    "Your Dream Coffee · Vertuo caffeine chart",
    "https://yourdreamcoffee.com/nespresso-caffeine-content/"
  ],
  "vt42": [
    "Nespresso Taiwan · Blueberry Cheesecake",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/festive-collection-blueberry-cheesecake-vl"
  ],
  "vblue": [
    "Nespresso Singapore · Blue Bottle Bold",
    "https://www.nespresso.com/sg/en/order/capsules/vertuo/blue-bottle-bold-blend"
  ],
  "vjoy": [
    "Nespresso USA · Café Joyeux",
    "https://www.nespresso.com/us/en/order/capsules/vertuo/cafe-joyeux-vertuo-coffee-pods"
  ],
  "vt12": [
    "Nespresso Taiwan · Colombia",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/master-origin-colombia-vertuo-coffee-pods"
  ],
  "vt13": [
    "Nespresso Taiwan · Costa Rica",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/costa-rica-vertuo-coffee-pods"
  ],
  "vt43": [
    "Nespresso Taiwan · Crystal Spark Double Espresso",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/festive-collection-crystal-spark-espresso-vl"
  ],
  "vt33": [
    "Nespresso Taiwan · Diavolitto",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/diavolitto-vertuo-espresso-pods"
  ],
  "vt34": [
    "Nespresso Taiwan · Double Espresso Chiaro",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/double-espresso-chiaro-vertuo-coffee-pods"
  ],
  "vt35": [
    "Nespresso Taiwan · Double Espresso Chiaro Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/double-espresso-chiaro-decaffeinato"
  ],
  "vt36": [
    "Nespresso Taiwan · Double Espresso Dolce",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/double-espresso-dolce-coffee-pods"
  ],
  "vt37": [
    "Nespresso Taiwan · Double Espresso Scuro",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/double-espresso-scuro-vertuo-coffee-pods"
  ],
  "vt14": [
    "Nespresso Taiwan · El Salvador",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/master-origins-el-salvador"
  ],
  "vt15": [
    "Nespresso Taiwan · Ethiopia",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/ethiopia-vertuo-coffee-pods"
  ],
  "vt16": [
    "Nespresso Taiwan · Fortado",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/fortado-vertuo-coffee-pods"
  ],
  "vt17": [
    "Nespresso Taiwan · Fortado Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/fortado-decaffeinato-coffee-pods"
  ],
  "vt28": [
    "Nespresso Taiwan · Ginseng Delight",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/ginseng-delight"
  ],
  "vt2": [
    "Nespresso Taiwan · Golden Caramel",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/golden-caramel-coffee-pods"
  ],
  "vt18": [
    "Nespresso Taiwan · Half Caffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/half-caffeinato-vertuo-coffee-pods"
  ],
  "vt44": [
    "Nespresso Taiwan · Hazelnut Brownie",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/festive-collection-Hazelnut-brownie-vl"
  ],
  "vt38": [
    "Nespresso Taiwan · Il Caffè",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/il-caffe-vertuo-coffee-capsules"
  ],
  "vt19": [
    "Nespresso Taiwan · Inizio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/inizio-coffee-pods"
  ],
  "vt20": [
    "Nespresso Taiwan · Intenso",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/intenso-vertuo-coffee-pods"
  ],
  "vt21": [
    "Nespresso Taiwan · Melozio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/melozio-vertuo-coffee-pods"
  ],
  "vmel": [
    "Nespresso USA · Melozio Boost",
    "https://www.nespresso.com/us/en/order/capsules/vertuo/melozio-boost-vertuo-coffee-pods"
  ],
  "vt22": [
    "Nespresso Taiwan · Melozio Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/melozio-vertuo-coffee-pods-decaffeinato"
  ],
  "vt23": [
    "Nespresso Taiwan · Mexico",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/master-origin-mexico-vertuo-coffee-pods"
  ],
  "vt8": [
    "Nespresso Taiwan · NOLA Style Blend",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/nola-blue-bottle-style-coffee-pod"
  ],
  "vt24": [
    "Nespresso Taiwan · Odacio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/odacio-vertuo-coffee-pods"
  ],
  "vt39": [
    "Nespresso Taiwan · Orafio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/orafio-coffee-pods"
  ],
  "vt30": [
    "Nespresso Taiwan · Carafe Pour-Over Style Intense",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/carafe-pour-over-style-vertuo-coffee-pods"
  ],
  "vt3": [
    "Nespresso Taiwan · Pumpkin Spice Cake",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/pumpkin-spice-cake-coffee-pods-vertuo"
  ],
  "vt4": [
    "Nespresso Taiwan · Rich Chocolate",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/rich-chocolate-coffee-pods"
  ],
  "vt40": [
    "Nespresso Taiwan · Ristretto Intenso",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/ristretto-intenso-vertuo"
  ],
  "vt5": [
    "Nespresso Taiwan · Roasted Hazelnut",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/roasted-hazelnut-coffee-pods"
  ],
  "vt25": [
    "Nespresso Taiwan · Solelio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/solelio-vertuo-coffee-pods"
  ],
  "vt46": [
    "Nespresso Taiwan · Starbucks Blonde Espresso Roast",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/starbucks-blonde-espresso-roast"
  ],
  "vt47": [
    "Nespresso Taiwan · Starbucks Caffè Verona",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/starbucks-caffe-verona"
  ],
  "vUS": [
    "Nespresso USA · Vertuo catalog",
    "https://www.nespresso.com/us/en/vertuo-coffee-pods"
  ],
  "vt48": [
    "Nespresso Taiwan · Starbucks Espresso Roast",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/starbucks-espresso-roast"
  ],
  "vt49": [
    "Nespresso Taiwan · Starbucks Pike Place Roast",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/starbucks-pike-place-roast"
  ],
  "vt50": [
    "Nespresso Taiwan · Starbucks Single-Origin Colombia",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/starbucks-single-origin-colombia-vertuo-coffee-pods"
  ],
  "vt45": [
    "Nespresso Taiwan · Starbucks Veranda Blend",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/starbucks-veranda-blend"
  ],
  "vt26": [
    "Nespresso Taiwan · Stormio",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/stormio-vertuo-coffee-pods"
  ],
  "vstor": [
    "Nespresso USA · Stormio Boost",
    "https://www.nespresso.com/us/en/order/capsules/vertuo/stormio-boost-vertuo-coffee-pods"
  ],
  "vt6": [
    "Nespresso Taiwan · Sweet Vanilla",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/sweet-vanilla-coffee-pods"
  ],
  "vt7": [
    "Nespresso Taiwan · Sweet Vanilla Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/sweet-vanilla-decaffeinato"
  ],
  "vt29": [
    "Nespresso Taiwan · Vivida with B12",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/vivida-vertuo-coffee-pods"
  ],
  "vt41": [
    "Nespresso Taiwan · Voltesso",
    "https://www.nespresso.com/tw/en/order/capsules/vertuo/voltesso-espresso-vertuo-espresso-pods"
  ],
  "professional-amaretti-decaffeinato": [
    "Nespresso Taiwan · Amaretti Decaffeinato",
    "https://www.nespresso.com/pro/tw/en/order/capsules/amaretti-decaffeinato-box"
  ],
  "professional-caffe-caramello": [
    "Nespresso Taiwan · Caffè Caramello",
    "https://www.nespresso.com/pro/tw/en/order/capsules/caffe-caramello-capsule-box"
  ],
  "professional-caffe-nocciola": [
    "Nespresso Taiwan · Caffè Nocciola",
    "https://www.nespresso.com/pro/tw/en/order/capsules/caffe-nocciola-coffee-capsule"
  ],
  "professional-caffe-vanilio": [
    "Nespresso Taiwan · Caffè Vanilio",
    "https://www.nespresso.com/pro/tw/en/order/capsules/caffe-vanilio-capsule-box"
  ],
  "professional-decaffeinato": [
    "Nespresso Taiwan · Decaffeinato",
    "https://www.nespresso.com/pro/tw/en/order/capsules/coffee-decaffeinato-box"
  ],
  "professional-finezzo": [
    "Nespresso Taiwan · Finezzo",
    "https://www.nespresso.com/pro/tw/en/order/capsules/coffee-finezzo-box"
  ],
  "professional-forte": [
    "Nespresso Taiwan · Forte",
    "https://www.nespresso.com/pro/tw/en/order/capsules/coffee-forte-box"
  ],
  "professional-guatemala": [
    "Nespresso Taiwan · Guatemala",
    "https://www.nespresso.com/pro/tw/en/order/capsules/origin-guatemala-coffee-capsule"
  ],
  "professional-indonesia": [
    "Nespresso Taiwan · Indonesia",
    "https://www.nespresso.com/pro/tw/en/order/capsules/origins-indonesia-coffee"
  ],
  "professional-intenso": [
    "Nespresso Taiwan · Intenso",
    "https://www.nespresso.com/pro/tw/en/order/capsules/coffee-intenso-box"
  ],
  "professional-leggero": [
    "Nespresso Taiwan · Leggero",
    "https://www.nespresso.com/pro/tw/en/order/capsules/coffee-leggero-box"
  ],
  "professional-ristretto": [
    "Nespresso Taiwan · Ristretto",
    "https://www.nespresso.com/pro/tw/en/order/capsules/coffee-ristretto"
  ],
  "professional-ristretto-intenso": [
    "Nespresso Taiwan · Ristretto Intenso",
    "https://www.nespresso.com/pro/tw/en/order/capsules/coffee-ristretto-intenso"
  ],
  "professional-starbucks-blonde-espresso-roast": [
    "Nespresso Taiwan · Starbucks Blonde Espresso Roast",
    "https://www.nespresso.com/pro/tw/en/order/capsules/starbucks-blonde-espresso-roast-coffee-pods"
  ],
  "professional-starbucks-espresso-roast": [
    "Nespresso Taiwan · Starbucks Espresso Roast",
    "https://www.nespresso.com/pro/tw/en/order/capsules/starbucks-espresso-roast-coffee-pods"
  ],
  "professional-starbucks-house-blend": [
    "Nespresso Taiwan · Starbucks House Blend",
    "https://www.nespresso.com/pro/tw/en/order/capsules/starbucks-house-blend-coffee-pods"
  ],
  "o6": [
    "Nespresso Taiwan · Bukeela ka Ethiopia",
    "https://www.nespresso.com/tw/en/order/capsules/original/bukeela-ka-ethiopia"
  ],
  "o7": [
    "Nespresso Taiwan · Cádiz Espresso",
    "https://www.nespresso.com/tw/en/order/capsules/original/cadiz-espresso"
  ],
  "o32": [
    "Nespresso Taiwan · Rosabaya de Colombia",
    "https://www.nespresso.com/tw/en/order/capsules/original/rosabaya-de-colombia"
  ],
  "o38": [
    "Nespresso Taiwan · Vivalto Lungo Decaffeinato",
    "https://www.nespresso.com/tw/en/order/capsules/original/vivalto-lungo-decaffeinato"
  ],
  "o12": [
    "Nespresso Taiwan · Coconut Over Ice",
    "https://www.nespresso.com/tw/en/order/capsules/original/coconut-ice-coffee-pods-2021"
  ]
};

const podData = [
  {"id":"original-amaha-awe-uganda","name":"Amaha awe Uganda","line":"Original","type":"Reviving Origins","brews":[40,110],"grams":5.5,"intensity":8,"bitterness":4,"acidity":2,"body":4,"roast":4,"mg":80,"aroma":"Sandalwood, floral","source":"chart0","year":2020,"ml":40,"image":"images/amaha_awe_uganda_originalline.png"},
  {"id":"original-firenze-arpeggio","name":"Firenze Arpeggio","line":"Original","type":"Ispirazione Italiana","brews":[25,40],"grams":5.3,"intensity":9,"bitterness":4,"acidity":2,"body":4,"roast":4,"mg":63,"aroma":"Intensely Roasted, Cocoa","source":"o17","year":1993,"ml":25,"alias":"Ispirazione Arpeggio","image":"images/arpeggio.png"},
  {"id":"original-firenze-arpeggio-decaffeinato","name":"Firenze Arpeggio Decaffeinato","line":"Original","type":"Decaffeinato","brews":[25,40],"grams":5.5,"intensity":9,"bitterness":4,"acidity":2,"body":4,"roast":4,"mg":2,"aroma":"Intensely roasted, Cocoa","source":"o18","year":2015,"ml":25,"alias":"Ispirazione Italiana Ispirazione Arpeggio Decaffeinato","image":"images/arpeggio_decaffeinato.png"},
  {"id":"original-arpeggio-extra","name":"Arpeggio Extra","line":"Original","type":"Extra Caffeine","brews":[25,40],"grams":5.3,"intensity":9,"bitterness":3,"acidity":4,"body":4,"roast":3,"mg":100,"aroma":"Intensely Roasted, Cocoa","source":"oExtra","year":2024,"ml":40,"alias":"Ispirazione Italiana Firenze Arpeggio extra caffeine","info":"Nespresso Denmark lists about 100 mg. The comparison chart lists 95 mg.","image":"images/pods/original-arpeggio-extra.webp"},
  {"id":"original-athens-freddo-intenso","name":"Athens Freddo Intenso","line":"Original","type":"World Explorations Espresso","brews":[40],"grams":4.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":56,"aroma":"Cereal, woody","source":"oRoon","year":2021,"ml":40,"alias":"Barista Creations iced over ice World Explorations","image":"images/freddo_intenso.png"},
  {"id":"original-blueberry-cheesecake","name":"Blueberry Cheesecake","line":"Original","type":"Festive limited edition 2026","brews":[40,110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Blueberry cheesecake","source":"o14","year":2026,"ml":110,"alias":"Nespresso x Swarovski","image":"images/pods/original-blueberry-cheesecake.webp"},
  {"id":"original-brazil-organic","name":"Brazil Organic","line":"Original","type":"Master Origin","brews":[40,110],"grams":5.4,"intensity":7,"bitterness":2,"acidity":1,"body":2,"roast":5,"mg":null,"aroma":"Malt cereal, sweet caramel","source":"chart0","year":2022,"ml":40,"image":"images/brazil_organic_originalline.png"},
  {"id":"original-buenos-aires-lungo","name":"Buenos Aires Lungo","line":"Original","type":"World Explorations Lungo","brews":[110],"grams":5,"intensity":4,"bitterness":1,"acidity":2,"body":1,"roast":1,"mg":93,"aroma":"Sweet, caramel, popcorn","source":"o5","year":2021,"robusta":true,"ml":110,"alias":"World Explorations Buenos Aires Lungo","previous":{"grams":5.6,"mg":104},"info":"The earlier 5.6 g capsule was listed at 104 mg.","image":"images/pods/original-buenos-aires-lungo.webp"},
  {"id":"original-cafe-joyeux","name":"Café Joyeux","line":"Original","type":"Espresso","brews":[40,110],"grams":5.3,"intensity":5,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":null,"aroma":"Cereal & biscuity","source":"chart0","year":2024,"alias":"Cafe Joyeux","ml":40,"image":"images/pods/original-cafe-joyeux.webp"},
  {"id":"original-cafecito-de-cuba","name":"Cafecito de Cuba","line":"Original","type":"Pure Origin limited edition","brews":[25],"grams":5,"intensity":10,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":70,"aroma":"Smoky, wood, tobacco","source":"chart0","year":2019,"ml":25,"image":"images/pods/original-cafecito-de-cuba.webp"},
  {"id":"original-cape-town-envivo-lungo","name":"Cape Town Envivo Lungo","line":"Original","type":"World Explorations Lungo","brews":[110],"grams":5.5,"intensity":10,"bitterness":4,"acidity":1,"body":4,"roast":5,"mg":110,"aroma":"Roastiness, Woody","source":"o8","year":2021,"robusta":true,"ml":110,"alias":"World Explorations Cape Town Lungo","image":"images/cape_town_lungo.png"},
  {"id":"original-capriccio","name":"Capriccio","line":"Original","type":"Espresso","brews":[40],"grams":4.3,"intensity":5,"bitterness":3,"acidity":3,"body":2,"roast":2,"mg":64,"aroma":"Cereals","source":"o9","year":1986,"robusta":true,"ml":40,"alias":"Original Collection","image":"images/capriccio.png"},
  {"id":"original-caramello","name":"Caramello","line":"Original","type":"Barista Creations","brews":[110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Creamy & Caramel","source":"o10","year":2023,"ml":110,"alias":"Barista Creations","image":"images/pods/original-caramello.webp"},
  {"id":"original-chiaro","name":"Chiaro","line":"Original","type":"Barista Creations","brews":[25,40],"grams":4.8,"intensity":null,"bitterness":1,"acidity":null,"body":4,"roast":1,"mg":49,"aroma":"Creamy caramel, sweet","source":"oDream","year":2017,"ml":25,"alias":"Barista Creations","image":"images/chiaro.png"},
  {"id":"original-cioccolatino","name":"Cioccolatino","line":"Original","type":"Barista Creations","brews":[110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Creamy & Chocolate","source":"o11","year":2023,"ml":110,"alias":"Barista Creations","image":"images/pods/original-cioccolatino.webp"},
  {"id":"original-coconut-vanilla-flavor-over-ice","name":"Coconut Vanilla Flavor Over Ice","line":"Original","type":"Barista Creations limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":62,"aroma":"Coconut, vanilla","source":"chart0","year":2025,"ml":40,"image":"images/coconut_vanilla_flavor_over_ice.png"},
  {"id":"original-colombia","name":"Colombia","line":"Original","type":"Master Origin","brews":[40,110],"grams":5.7,"intensity":6,"bitterness":3,"acidity":4,"body":3,"roast":3,"mg":64,"aroma":"Fruity-winey","source":"o1","year":2019,"ml":40,"alias":"Master Origins","image":"images/colombia_originalline.png"},
  {"id":"original-corto","name":"Corto","line":"Original","type":"Barista Creations","brews":[40],"grams":5.8,"intensity":null,"bitterness":5,"acidity":null,"body":4,"roast":5,"mg":103,"aroma":"Spicy","source":"o2","robusta":true,"ml":40,"alias":"Barista Creations","image":"images/corto.png"},
  {"id":"original-cosi","name":"Cosi","line":"Original","type":"Espresso","brews":[40],"grams":4.8,"intensity":4,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Cereals, Fruity","source":"o13","year":1986,"ml":40,"alias":"Original Collection","image":"images/cosi.png"},
  {"id":"original-crystal-spark-espresso","name":"Crystal Spark Espresso","line":"Original","type":"Festive limited edition 2026","brews":[40],"grams":5.3,"intensity":8,"bitterness":3,"acidity":2,"body":4,"roast":2,"mg":85,"aroma":"Toasted cereal","source":"o15","year":2026,"ml":40,"alias":"Nespresso x Swarovski","image":"images/pods/original-crystal-spark-espresso.webp"},
  {"id":"original-decaffeinato","name":"Decaffeinato","line":"Original","type":"Compostable","brews":[40],"grams":null,"intensity":7,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":null,"aroma":"Intense","source":"chart0","year":2023,"ml":40,"image":"images/decaffeinato_originalline.png"},
  {"id":"original-esperanza-de-colombia","name":"Esperanza de Colombia","line":"Original","type":"Reviving Origins","brews":[40,110],"grams":5.3,"intensity":5,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":58,"aroma":"Yellow fruit, cereal","source":"chart0","year":2019,"ml":40,"image":"images/esperanza_de_colombia_originalline.png"},
  {"id":"original-freddo-delicato","name":"Freddo Delicato","line":"Original","type":"Barista Creations","brews":[40],"grams":5.8,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":72,"aroma":"Fruity","source":"oDream","year":2021,"ml":40,"alias":"Barista Creations iced over ice","image":"images/freddo_delicato.png"},
  {"id":"original-freddo-intenso","name":"Freddo Intenso","line":"Original","type":"Barista Creations","brews":[40],"grams":4.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":56,"aroma":"Cereal, woody","source":"chart0","year":2021,"ml":40,"image":"images/freddo_intenso.png"},
  {"id":"original-hawaii-kona","name":"Hawaii Kona","line":"Original","type":"Pure Origin limited edition","brews":[40],"grams":5.8,"intensity":5,"bitterness":3,"acidity":3,"body":4,"roast":3,"mg":72,"aroma":"Tropical & nutty","source":"chart0","year":2012,"ml":40,"image":"images/pods/original-hawaii-kona.webp"},
  {"id":"original-hazelnut-brownie","name":"Hazelnut Brownie","line":"Original","type":"Festive limited edition 2026","brews":[40,110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Brownie flavor","source":"o16","year":2026,"ml":110,"alias":"Nespresso x Swarovski","image":"images/pods/original-hazelnut-brownie.webp"},
  {"id":"original-india","name":"India","line":"Original","type":"Master Origin","brews":[40,110],"grams":5.5,"intensity":11,"bitterness":5,"acidity":1,"body":3,"roast":5,"mg":105,"aroma":"Spicy","source":"o27","year":2019,"robusta":true,"ml":40,"alias":"Master Origins","image":"images/india.png"},
  {"id":"original-indonesia","name":"Indonesia","line":"Original","type":"Master Origin","brews":[40,110],"grams":5.7,"intensity":8,"bitterness":2,"acidity":4,"body":3,"roast":3,"mg":72,"aroma":"Woody","source":"o41","year":2019,"ml":40,"alias":"Master Origins","image":"images/indonesia_originalline.png"},
  {"id":"original-ispirazione-aosta","name":"Ispirazione Aosta","line":"Original","type":"Compostable","brews":[40],"grams":4.8,"intensity":5,"bitterness":3,"acidity":4,"body":5,"roast":3,"mg":null,"aroma":"Smooth & balanced","source":"chart0","year":2023,"ml":40,"image":"images/ispirazione_aosta.png"},
  {"id":"original-ispirazione-emilia","name":"Ispirazione Emilia","line":"Original","type":"Compostable","brews":[25,40],"grams":4.8,"intensity":7,"bitterness":3,"acidity":3,"body":5,"roast":3,"mg":null,"aroma":"Rich & intense","source":"chart0","year":2023,"ml":40,"image":"images/ispirazione_emilia.png"},
  {"id":"original-ispirazione-palermo","name":"Ispirazione Palermo","line":"Original","type":"Compostable","brews":[25,40],"grams":5.5,"intensity":10,"bitterness":4,"acidity":2,"body":5,"roast":4,"mg":null,"aroma":"Spicy & woody","source":"chart0","year":2023,"robusta":true,"ml":40,"image":"images/ispirazione_palermo.png"},
  {"id":"original-ispirazione-sicily","name":"Ispirazione Sicily","line":"Original","type":"Compostable","brews":[25,40],"grams":null,"intensity":8,"bitterness":3,"acidity":3,"body":4,"roast":3,"mg":null,"aroma":"Black & intense","source":"chart0","year":2023,"ml":40,"image":"images/ispirazione_sicily.png"},
  {"id":"original-istanbul-espresso","name":"Istanbul Espresso","line":"Original","type":"World Explorations Espresso","brews":[25,40],"grams":5.6,"intensity":8,"bitterness":3,"acidity":4,"body":3,"roast":3,"mg":85,"aroma":"Fruit, almond","source":"oDream","year":2022,"robusta":true,"ml":40,"alias":"World Explorations","image":"images/istanbul_espresso.png"},
  {"id":"original-kahawa-ya-congo","name":"Kahawa ya Congo","line":"Original","type":"Reviving Origins","brews":[40,110],"grams":5.5,"intensity":7,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":null,"aroma":"Biscuit, cereal, fruity","source":"chart0","year":2021,"ml":40,"image":"images/kahawa_ya_congo_originalline.png"},
  {"id":"original-palermo-kazaar","name":"Palermo Kazaar","line":"Original","type":"Ispirazione Italiana","brews":[25,40],"grams":6,"intensity":12,"bitterness":5,"acidity":1,"body":5,"roast":5,"mg":113,"aroma":"Woody, Spicy","source":"o19","year":2010,"robusta":true,"info":"The 25 ml label lists 113 mg. Nespresso also quotes about 120 mg for a 40 ml espresso.","ml":25,"alias":"Ispirazione Italiana Ispirazione Kazaar","image":"images/kazaar.png"},
  {"id":"original-lisboa-bica","name":"Lisbon Bica","line":"Original","type":"World Explorations Espresso limited edition","brews":[25],"grams":5.1,"intensity":10,"bitterness":4,"acidity":2,"body":4,"roast":4,"mg":70,"aroma":"Spicy, dry fruits","source":"oRoon","year":2024,"robusta":true,"ml":25,"alias":"Lisboa Bica Espresso","image":"images/pods/original-lisboa-bica.webp"},
  {"id":"original-genova-livanto","name":"Genova Livanto","line":"Original","type":"Ispirazione Italiana","brews":[40],"grams":5.3,"intensity":7,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":64,"aroma":"Caramel","source":"o20","year":1995,"ml":40,"alias":"Ispirazione Italiana Ispirazione Livanto","image":"images/livanto.png"},
  {"id":"original-maple-pecan","name":"Maple Pecan","line":"Original","type":"Barista Creations limited edition","brews":[110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Maple & Pecan","source":"o25","year":2025,"ml":110,"alias":"Barista Creations","image":"images/maple_pecan_originalline.png"},
  {"id":"original-miami-espresso","name":"Miami Espresso","line":"Original","type":"World Explorations Espresso","brews":[25,40],"grams":5.6,"intensity":9,"bitterness":4,"acidity":1,"body":4,"roast":5,"mg":85,"aroma":"Pepper, tobacco","source":"o26","year":2022,"robusta":true,"ml":40,"alias":"World Explorations","image":"images/miami.png"},
  {"id":"original-no-20","name":"Nº 20","line":"Original","type":"Pure Origin limited edition","brews":[40],"grams":5.3,"intensity":null,"bitterness":2,"acidity":4,"body":3,"roast":2,"mg":50,"aroma":"Orange blossom & Citrus","source":"chart0","year":2023,"alias":"N20 No 20 Number 20","ml":40,"image":"images/n_20_originalline.png"},
  {"id":"original-change-please","name":"Change Please","line":"Original","type":"Special edition","brews":[40,110],"grams":5.2,"intensity":5,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":null,"aroma":"Cereal & biscuity","source":"chart0","year":2024,"ml":40,"alias":"Nespresso for change Please","image":"images/nespresso_for_change_please_originalline.png"},
  {"id":"original-napoli","name":"Napoli","line":"Original","type":"Ispirazione Italiana","brews":[25,40],"grams":5.7,"intensity":13,"bitterness":5,"acidity":1,"body":5,"roast":5,"mg":109,"aroma":"Woody, Spicy","source":"o21","year":2019,"robusta":true,"ml":25,"alias":"Ispirazione Italiana Ispirazione Napoli","image":"images/napoli.png"},
  {"id":"original-nicaragua","name":"Nicaragua","line":"Original","type":"Master Origin","brews":[40,110],"grams":4.5,"intensity":5,"bitterness":1,"acidity":2,"body":2,"roast":2,"mg":59,"aroma":"Sweet honey","source":"o4","year":2018,"ml":40,"alias":"Master Origins","previous":{"grams":5,"mg":65},"info":"The earlier 5 g capsule was listed at 65 mg.","image":"images/nicaragua.png"},
  {"id":"original-nocciola","name":"Nocciola","line":"Original","type":"Barista Creations","brews":[110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Rich & Nutty","source":"o28","year":2023,"ml":110,"alias":"Barista Creations","image":"images/pods/original-nocciola.webp"},
  {"id":"original-paris-espresso","name":"Paris Espresso","line":"Original","type":"World Explorations Espresso","brews":[40],"grams":5.6,"intensity":6,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":75,"aroma":"Cereal, Biscuit","source":"o42","year":2022,"robusta":true,"ml":40,"alias":"World Explorations Paris Espresso","image":"images/paris_espresso.png"},
  {"id":"original-peru-organic-compostable","name":"Peru Organic Compostable","line":"Original","type":"Compostable","brews":[40],"grams":null,"intensity":5,"bitterness":2,"acidity":4,"body":5,"roast":2,"mg":null,"aroma":"Rich & intense","source":"chart0","year":2023,"ml":40,"alias":"Peru Organic","image":"images/peru_organic_originalline.png"},
  {"id":"original-pistachio-vanilla-flavor-over-ice","name":"Pistachio Vanilla Flavor Over Ice","line":"Original","type":"Barista Creations limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":62,"aroma":"Pistachio, vanilla","source":"chart0","year":2025,"ml":40,"image":"images/pistachio_vanilla_flavor_over_ice.png"},
  {"id":"original-pumpkin-spice-cake","name":"Pumpkin Spice Cake","line":"Original","type":"Seasonal limited edition","brews":[110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Pumpkin pie, clove","source":"o29","year":2022,"ml":110,"image":"images/pumpkin_spice_cake.png"},
  {"id":"original-rio-de-janeiro-espresso","name":"Rio de Janeiro Espresso","line":"Original","type":"World Explorations Espresso","brews":[40],"grams":5.5,"intensity":9,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":77,"aroma":"Herbal, spicy","source":"o30","year":2022,"ml":40,"alias":"World Explorations","image":"images/rio_de_janeiro_espresso.png"},
  {"id":"original-ristretto-italiano","name":"Ristretto Italiano","line":"Original","type":"Ispirazione Italiana","brews":[25,40],"grams":5.7,"intensity":10,"bitterness":3,"acidity":4,"body":4,"roast":4,"mg":75,"aroma":"Intensely Roasted, Fruity","source":"o22","year":1997,"robusta":true,"ml":25,"alias":"Ispirazione Italiana Ispirazione Ristretto","image":"images/ristretto_originalline.png"},
  {"id":"original-ristretto-italiano-decaffeinato","name":"Ristretto Italiano Decaffeinato","line":"Original","type":"Decaffeinato","brews":[25,40],"grams":5.7,"intensity":10,"bitterness":4,"acidity":3,"body":4,"roast":4,"mg":2,"aroma":"Intensely roasted, hint of fruit","source":"o31","year":2014,"robusta":true,"ml":25,"alias":"Ispirazione Italiana Ispirazione Ristretto Decaffeinato","image":"images/ristretto_decaffeinato.png"},
  {"id":"original-roma","name":"Roma","line":"Original","type":"Ispirazione Italiana","brews":[25,40],"grams":4.8,"intensity":8,"bitterness":4,"acidity":4,"body":3,"roast":3,"mg":63,"aroma":"Woody, Cereals","source":"o23","year":1991,"robusta":true,"ml":25,"alias":"Ispirazione Italiana Ispirazione Roma","image":"images/roma.png"},
  {"id":"original-scuro","name":"Scuro","line":"Original","type":"Barista Creations","brews":[40],"grams":5.5,"intensity":null,"bitterness":3,"acidity":null,"body":4,"roast":2,"mg":73,"aroma":"Intense","source":"o3","year":2017,"ml":40,"alias":"Barista Creations","image":"images/scuro.png"},
  {"id":"original-shanghai-lungo","name":"Shanghai Lungo","line":"Original","type":"World Explorations Lungo","brews":[110],"grams":5,"intensity":5,"bitterness":1,"acidity":2,"body":2,"roast":2,"mg":60,"aroma":"Orange, peach, fruit","source":"o33","year":2021,"robusta":true,"ml":110,"alias":"World Explorations Shanghai Lungo","previous":{"grams":5.6,"mg":82},"info":"The earlier 5.6 g capsule was listed at 82 mg.","image":"images/pods/original-shanghai-lungo.webp"},
  {"id":"original-starbucks-blonde-espresso-roast","name":"Starbucks Blonde Espresso Roast","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.3,"intensity":6,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":64.2,"aroma":"Smooth & sweet","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-breakfast-blend","name":"Starbucks Breakfast Blend","line":"Original","type":"Starbucks by Nespresso","brews":[40,110],"grams":5.6,"intensity":7,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Lively & citrusy","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-caramel-flavored-coffee","name":"Starbucks Caramel Flavored Coffee","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.1,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Smooth caramel","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-chocolate-hazelnut","name":"Starbucks Chocolate Hazelnut","line":"Original","type":"Starbucks by Nespresso","brews":[110],"grams":5.1,"intensity":5,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Rich & nutty notes","source":"chart0","year":2026,"ml":110,"image":"images/original.svg"},
  {"id":"original-starbucks-colombia","name":"Starbucks Colombia","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.7,"intensity":7,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":66.9,"aroma":"Toasted walnut & herbs","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-caffe-verona","name":"Starbucks Caffè Verona","line":"Original","type":"Starbucks by Nespresso","brews":[25,40],"grams":5.5,"intensity":10,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":68.5,"aroma":"Dark cocoa & caramelized sugar","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-espresso-roast","name":"Starbucks Espresso Roast","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.7,"intensity":11,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":61.9,"aroma":"Rich molasses & caramel","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-espresso-roast-decaf","name":"Starbucks Espresso Roast Decaf","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.5,"intensity":11,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":3,"aroma":"Rich molasses & caramel","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-house-blend","name":"Starbucks House Blend","line":"Original","type":"Starbucks by Nespresso","brews":[110],"grams":5.7,"intensity":8,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":74.5,"aroma":"Toffee & dusted cocoa","source":"chart0","ml":110,"image":"images/original.svg"},
  {"id":"original-starbucks-italian-style-roast","name":"Starbucks Italian Style Roast","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.6,"intensity":11,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Roasty with sweet notes","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-pike-place-roast","name":"Starbucks Pike Place Roast","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.3,"intensity":7,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":71.6,"aroma":"Cocoa & rich praline","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-ristretto-shot","name":"Starbucks Ristretto Shot","line":"Original","type":"Starbucks by Nespresso","brews":[25,40],"grams":5.7,"intensity":11,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Smooth caramel and red fruits","source":"chart0","year":2026,"ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-single-origin-guatemala","name":"Starbucks Single-Origin Guatemala","line":"Original","type":"Starbucks by Nespresso","brews":[40,110],"grams":5.2,"intensity":5,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Bright citrus & caramel","source":"chart0","year":2025,"ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-single-origin-sumatra","name":"Starbucks Single-Origin Sumatra","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.5,"intensity":10,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":54.5,"aroma":"Earthy & herbal","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-sunny-day-blend","name":"Starbucks Sunny Day Blend","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.6,"intensity":5,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Dried berries & vanilla","source":"chart0","year":2025,"ml":40,"image":"images/original.svg"},
  {"id":"original-starbucks-vanilla-flavored-coffee","name":"Starbucks Vanilla Flavored Coffee","line":"Original","type":"Starbucks by Nespresso","brews":[40],"grams":5.1,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Creamy vanilla","source":"chart0","ml":40,"image":"images/original.svg"},
  {"id":"original-stockholm-fortissio-lungo","name":"Stockholm Fortissio Lungo","line":"Original","type":"World Explorations Lungo","brews":[110],"grams":6,"intensity":8,"bitterness":3,"acidity":2,"body":3,"roast":4,"mg":80,"aroma":"Sweet Cereal, Malted","source":"o34","year":2021,"ml":110,"alias":"World Explorations Stockholm Lungo","image":"images/stockholm_fortissio_lungo.png"},
  {"id":"original-tamuka-mu-zimbabwe","name":"Tamuka mu Zimbabwe","line":"Original","type":"Reviving Origins","brews":[40,110],"grams":5.5,"intensity":5,"bitterness":2,"acidity":4,"body":3,"roast":2,"mg":56,"aroma":"Fruity, flowery","source":"chart0","year":2020,"ml":40,"image":"images/tamuka_mu_zimbabwe_originalline.png"},
  {"id":"original-tanzania","name":"Tanzania","line":"Original","type":"Master Origin limited edition","brews":[40,110],"grams":5.4,"intensity":5,"bitterness":2,"acidity":5,"body":3,"roast":2,"mg":60,"aroma":"Red fruits & cereal","source":"chart0","year":2025,"ml":40,"image":"images/tanzania_originalline.png"},
  {"id":"original-tokyo-vivalto-lungo","name":"Tokyo Vivalto Lungo","line":"Original","type":"World Explorations Lungo","brews":[110],"grams":5.8,"intensity":6,"bitterness":2,"acidity":1,"body":3,"roast":3,"mg":82,"aroma":"Floral, Hint of fruit","source":"o35","year":2021,"ml":110,"alias":"World Explorations Tokyo Lungo","image":"images/tokyo_vivalto_lungo.png"},
  {"id":"original-vaniglia","name":"Vaniglia","line":"Original","type":"Barista Creations","brews":[110],"grams":4.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":56,"aroma":"Velvety & Vanilla","source":"o36","year":2023,"ml":110,"alias":"Barista Creations","image":"images/vaniglia.png","previous":{"grams":5,"mg":62},"info":"The earlier 5 g capsule was listed at 62 mg."},
  {"id":"original-vaniglia-decaffeinato","name":"Vaniglia Decaffeinato","line":"Original","type":"Barista Creations Decaf","brews":[110],"grams":5,"intensity":null,"bitterness":1,"acidity":2,"body":2,"roast":2,"mg":2,"aroma":"Custardy & Vanilla","source":"chart0","year":2025,"ml":110,"alias":"Barista Creations","image":"images/pods/original-vaniglia-decaffeinato.webp"},
  {"id":"original-venezia","name":"Venezia","line":"Original","type":"Ispirazione Italiana","brews":[25,40],"grams":5.6,"intensity":8,"bitterness":3,"acidity":1,"body":4,"roast":4,"mg":77,"aroma":"Mellow","source":"o24","year":2020,"robusta":true,"ml":25,"alias":"Ispirazione Italiana Ispirazione Venezia","image":"images/venezia.png"},
  {"id":"original-vienna-linizio-lungo","name":"Vienna Linizio Lungo","line":"Original","type":"World Explorations Lungo","brews":[110],"grams":5.5,"intensity":6,"bitterness":2,"acidity":1,"body":2,"roast":3,"mg":75,"aroma":"Malty Cereal, Sweet","source":"o37","year":2021,"ml":110,"alias":"World Explorations Vienna Lungo","image":"images/vienna_linizio_lungo.png"},
  {"id":"original-vienna-lungo-decaffeinato","name":"Vienna Lungo Decaffeinato","line":"Original","type":"World Explorations Lungo","brews":[110],"grams":5.2,"intensity":6,"bitterness":2,"acidity":2,"body":2,"roast":3,"mg":null,"aroma":"Malty Cereal, Sweet","source":"chart0","year":2024,"ml":110,"image":"images/pods/original-vienna-lungo-decaffeinato.webp"},
  {"id":"original-volluto","name":"Volluto","line":"Original","type":"Espresso","brews":[40],"grams":4.5,"intensity":4,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Cereals, Fruity","source":"o39","year":1986,"ml":40,"alias":"Original Collection","image":"images/volluto.png"},
  {"id":"original-volluto-decaffeinato","name":"Volluto Decaffeinato","line":"Original","type":"Decaffeinato","brews":[40],"grams":4.5,"intensity":4,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":2,"aroma":"Cereal, Fruity","source":"o40","year":2015,"ml":40,"alias":"Original Collection","image":"images/volluto_decaffeinato.png","previous":{"grams":4.9,"mg":1.7},"info":"The earlier 4.9 g capsule was listed at 1.7 mg."},
  {"id":"original-yuzu-vanilla-over-ice","name":"Yuzu Vanilla Over Ice","line":"Original","type":"Barista Creations limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":62,"aroma":"Yuzu & vanilla","source":"o43","year":2025,"ml":40,"alias":"Barista Creations Iced Yuzu Vanilla","image":"images/pods/original-yuzu-vanilla-over-ice.webp"},
  {"id":"original-zambia","name":"Zambia","line":"Original","type":"Master Origin limited edition","brews":[40,110],"grams":5.1,"intensity":7,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":null,"aroma":"Fruit & cereals","source":"chart0","year":2024,"ml":40,"image":"images/zambia_originalline.png"},
  {"id":"original-zurich-lungo","name":"Zurich Lungo","line":"Original","type":"World Explorations Lungo limited edition","brews":[110],"grams":5.6,"intensity":7,"bitterness":2,"acidity":2,"body":3,"roast":3,"mg":null,"aroma":"Cereal, caramel and citrus","source":"chart0","year":2024,"ml":110,"image":"images/zurich_lungo.png"},
  {"id":"vertuo-active-with-b6","name":"Active with B6","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":120,"aroma":"Almond, vanilla & B6","source":"vt27","collection":"Barista Creations limited edition","info":"This figure is for the 10 g capsule. Check your sleeve for a revised recipe.","ml":80,"alias":"Active B6","image":"images/active_with_b6.png"},
  {"id":"vertuo-altissio","name":"Altissio","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.4,"intensity":9,"bitterness":3,"acidity":2,"body":4,"roast":4,"mg":100,"aroma":"Full-bodied and creamy","source":"vt31","previous":{"grams":7,"mg":108},"info":"The earlier 7 g version was listed at 108 mg.","ml":40,"image":"images/altissio.png"},
  {"id":"vertuo-altissio-decaffeinato","name":"Altissio Decaffeinato","line":"Vertuo","type":"Espresso","brews":[40],"grams":7,"intensity":9,"bitterness":3,"acidity":2,"body":4,"roast":4,"mg":4,"aroma":"Cereal, roasted","source":"chart1","ml":40,"image":"images/altissio_decaffeinato.png"},
  {"id":"vertuo-alto-ambrato","name":"Alto Ambrato","line":"Vertuo","type":"Alto XL","brews":[355],"grams":17.1,"intensity":4,"bitterness":2,"acidity":1,"body":2,"roast":2,"mg":170,"aroma":"Honeyed & delicate","source":"vt9","robusta":true,"xl":true,"ml":355,"image":"images/alto_ambrato.png"},
  {"id":"vertuo-alto-onice","name":"Alto Onice","line":"Vertuo","type":"Alto XL","brews":[355],"grams":17.1,"intensity":7,"bitterness":3,"acidity":1,"body":3,"roast":3,"mg":190,"aroma":"Roasted & woody","source":"vt10","robusta":true,"xl":true,"ml":355,"image":"images/alto_onice.png"},
  {"id":"vertuo-amaha-awe-uganda","name":"Amaha awe Uganda","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":10,"intensity":6,"bitterness":4,"acidity":2,"body":4,"roast":4,"mg":135,"aroma":"Woody, flowery","source":"chart1","collection":"Reviving Origins","ml":150,"alias":"Reviving Origins Uganda","image":"images/amaha_awe_uganda_vertuoline.png"},
  {"id":"vertuo-arondio","name":"Arondio","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":8.8,"intensity":6,"bitterness":3,"acidity":3,"body":4,"roast":3,"mg":130,"aroma":"Cereal and mild","source":"vt11","robusta":true,"previous":{"grams":10,"mg":150},"info":"The earlier 10 g version was listed at 150 mg.","ml":150,"image":"images/arondio.png"},
  {"id":"vertuo-bianco-doppio","name":"Bianco Doppio","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":9,"intensity":null,"bitterness":1,"acidity":null,"body":null,"roast":1,"mg":85,"aroma":"Cereal, Caramel & biscuit","source":"vt0","collection":"Barista Creations","previous":{"grams":10.2,"mg":105},"info":"The earlier 10.2 g version was listed at 105 mg.","ml":80,"image":"images/bianco_doppio.png"},
  {"id":"vertuo-bianco-forte","name":"Bianco Forte","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":4,"acidity":1,"body":2,"roast":5,"mg":160,"aroma":"Dark roasted","source":"vt1","collection":"Barista Creations","ml":230,"image":"images/bianco_forte.png"},
  {"id":"vertuo-bianco-piccolo","name":"Bianco Piccolo","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.2,"intensity":null,"bitterness":2,"acidity":1,"body":null,"roast":3,"mg":75,"aroma":"Caramel and biscuit","source":"viced","collection":"Barista Creations","ml":40,"image":"images/bianco_piccolo.png"},
  {"id":"vertuo-blueberry-cheesecake","name":"Blueberry Cheesecake","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Blueberry Cheesecake","source":"vt42","collection":"Festive limited edition 2026","ml":230,"alias":"Festive Collection Blueberry Cheesecake Flavoured","image":"images/pods/vertuo-blueberry-cheesecake.webp"},
  {"id":"vertuo-blue-bottle-bold-blend","name":"Blue Bottle Bold Blend","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":11.5,"intensity":5,"bitterness":1,"acidity":2,"body":1,"roast":1,"mg":null,"aroma":"Sweet caramel, nuts, malted","source":"vblue","collection":"Limited Edition","ml":230,"image":"images/blue_bottle_blend_no_2.png"},
  {"id":"vertuo-cafe-de-cuba","name":"Café de Cuba","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":8,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":156,"aroma":"Roasted and dense","source":"chart1","collection":"Reviving Origins","ml":230,"alias":"Reviving Origins Cuba","image":"images/caf_de_cuba.png"},
  {"id":"vertuo-cafe-joyeux","name":"Café Joyeux","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":5,"bitterness":2,"acidity":3,"body":3,"roast":2,"mg":null,"aroma":"Caramel & vegetable","source":"vjoy","ml":230,"image":"images/caf_joyeux_vertuoline.png"},
  {"id":"vertuo-cafecito-de-puerto-rico","name":"Cafecito de Puerto Rico","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.5,"intensity":10,"bitterness":4,"acidity":1,"body":3,"roast":5,"mg":165,"aroma":"Intense cocoa","source":"chart1","collection":"Reviving Origins","ml":80,"alias":"Reviving Origins Puerto Rico","image":"images/pods/vertuo-cafecito-de-puerto-rico.webp"},
  {"id":"vertuo-cinnamon-apple-crisp","name":"Cinnamon Apple Crisp","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Cinnamon and apple","source":"chart1","ml":230,"image":"images/pods/vertuo-cinnamon-apple-crisp.webp"},
  {"id":"vertuo-coconut-vanilla-over-ice","name":"Coconut Vanilla Over Ice","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":140,"aroma":"Coconut, vanilla","source":"chart1","collection":"Barista Creations limited edition","ml":230,"alias":"Coconut Vanilla Flavor Over Ice","image":"images/coconut_vanilla_over_ice.png"},
  {"id":"vertuo-cold-brew-style","name":"Cold Brew Style","line":"Vertuo","type":"Alto XL","brews":[355],"grams":17.1,"intensity":7,"bitterness":2,"acidity":1,"body":null,"roast":2,"mg":114,"aroma":"Roasted & Caramel","source":"viced","robusta":true,"xl":true,"ml":355,"alias":"Cold Brew Style Intense Cold Brew Intense","image":"images/cold_brew_intense.png"},
  {"id":"vertuo-colombia","name":"Colombia","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":5,"bitterness":1,"acidity":4,"body":2,"roast":2,"mg":135,"aroma":"Fruity and winey","source":"vt12","collection":"Master Origin","previous":{"grams":12.5,"mg":165},"info":"The earlier 12.5 g version was listed at 165 mg.","ml":230,"alias":"Master Origins Colombia","image":"images/colombia_vertuoline.png"},
  {"id":"vertuo-costa-rica","name":"Costa Rica","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":9.3,"intensity":7,"bitterness":4,"acidity":2,"body":4,"roast":4,"mg":100,"aroma":"Cereal and mild","source":"vt13","collection":"Master Origin","previous":{"grams":10.5,"mg":140},"info":"The earlier 10.5 g version was listed at 140 mg.","ml":150,"alias":"Master Origins Costa Rica","image":"images/costa_rica.png"},
  {"id":"vertuo-crystal-spark-double-espresso","name":"Crystal Spark Double Espresso","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":6,"bitterness":3,"acidity":3,"body":4,"roast":3,"mg":125,"aroma":"Biscuit, cocoa","source":"vt43","collection":"Festive limited edition 2026","ml":80,"alias":"Festive Collection Crystal Spark","image":"images/pods/vertuo-crystal-spark-double-espresso.webp"},
  {"id":"vertuo-diavolitto","name":"Diavolitto","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.4,"intensity":11,"bitterness":4,"acidity":1,"body":5,"roast":5,"mg":135,"aroma":"Highly intense and powerful","source":"vt33","robusta":true,"previous":{"grams":7,"mg":144},"info":"The earlier 7 g version was listed at 144 mg.","ml":40,"image":"images/diavolitto.png"},
  {"id":"vertuo-double-espresso-chiaro","name":"Double Espresso Chiaro","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":9.1,"intensity":8,"bitterness":3,"acidity":2,"body":4,"roast":3,"mg":115,"aroma":"Dense and wild","source":"vt34","previous":{"grams":10,"mg":135},"info":"The earlier 10 g version was listed at 135 mg.","ml":80,"image":"images/double_espresso_chiaro.png"},
  {"id":"vertuo-double-espresso-chiaro-decaffeinato","name":"Double Espresso Chiaro Decaffeinato","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":8,"bitterness":3,"acidity":2,"body":4,"roast":3,"mg":3,"aroma":"Dense and wild","source":"vt35","ml":80,"image":"images/double_espresso_chiaro_decaffeinato.png"},
  {"id":"vertuo-double-espresso-dolce","name":"Double Espresso Dolce","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":8.5,"intensity":5,"bitterness":2,"acidity":2,"body":3,"roast":3,"mg":115,"aroma":"Cereal & malt","source":"vt36","robusta":true,"previous":{"grams":9.5,"mg":133},"info":"The earlier 9.5 g version was listed at 133 mg.","ml":80,"image":"images/double_espresso_dolce.png"},
  {"id":"vertuo-double-espresso-scuro","name":"Double Espresso Scuro","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":8.8,"intensity":11,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":170,"aroma":"Dark and bold","source":"vt37","robusta":true,"previous":{"grams":10,"mg":150},"info":"The earlier 10 g version was listed at 150 mg.","ml":80,"image":"images/double_espresso_scuro.png"},
  {"id":"vertuo-el-salvador","name":"El Salvador","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":5,"bitterness":1,"acidity":4,"body":2,"roast":2,"mg":140,"aroma":"Sweet & Jam","source":"vt14","collection":"Master Origin","ml":230,"alias":"Master Origins El Salvador","image":"images/el_salvador.png"},
  {"id":"vertuo-esperanza-de-colombia","name":"Esperanza de Colombia","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":5,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":150,"aroma":"Fruit, cereal","source":"chart1","collection":"Reviving Origins","ml":230,"alias":"Reviving Origins Colombia","image":"images/esperanza_de_colombia_vertuoline.png"},
  {"id":"vertuo-ethiopia","name":"Ethiopia","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":9.5,"intensity":4,"bitterness":2,"acidity":4,"body":3,"roast":2,"mg":119,"aroma":"Flowery, berry","source":"vt15","collection":"Master Origin","ml":150,"alias":"Master Origins Ethiopia","image":"images/ethiopia_vertuoline.png"},
  {"id":"vertuo-fortado","name":"Fortado","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":8.4,"intensity":8,"bitterness":5,"acidity":2,"body":5,"roast":5,"mg":125,"aroma":"Intense and full-bodied","source":"vt16","robusta":true,"previous":{"grams":10,"mg":195},"info":"The earlier 10 g version was listed at 195 mg.","ml":150,"image":"images/fortado.png"},
  {"id":"vertuo-fortado-decaffeinato","name":"Fortado Decaffeinato","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":10,"intensity":8,"bitterness":5,"acidity":2,"body":5,"roast":5,"mg":7,"aroma":"Roasted, woody","source":"vt17","robusta":true,"ml":150,"image":"images/fortado_decaffeinato.png"},
  {"id":"vertuo-french-lavender-vanilla-decaf","name":"French Lavender & Vanilla Decaf","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":1,"acidity":2,"body":2,"roast":2,"mg":3,"aroma":"French lavender and vanilla","source":"chart1","collection":"Barista Creations limited edition","ml":230,"alias":"French Lavender Vanilla Decaffeinato","image":"images/french_lavender_and_vanilla_decaf.png"},
  {"id":"vertuo-gingerbread","name":"Gingerbread","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Gingerbread","source":"chart1","collection":"Seasonal limited edition","ml":230,"alias":"Holiday","image":"images/pods/vertuo-gingerbread.webp"},
  {"id":"vertuo-ginseng-delight","name":"Ginseng Delight","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":9.5,"intensity":null,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":85,"aroma":"Soft caramel & delicate ginseng","source":"vt28","robusta":true,"ml":80,"image":"images/ginseng_delight.png"},
  {"id":"vertuo-golden-caramel","name":"Golden Caramel","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":140,"aroma":"Creamy & biscuity","source":"vt2","collection":"Barista Creations","previous":{"grams":12.5,"mg":159},"info":"The earlier 12.5 g version was listed at 159 mg.","ml":230,"image":"images/golden_caramel.png"},
  {"id":"vertuo-half-caffeinato","name":"Half Caffeinato","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":5,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":83,"aroma":"Sweet and velvety","source":"vt18","ml":230,"alias":"Half caff half caf","image":"images/half_caffeinato.png"},
  {"id":"vertuo-hawaii-kona","name":"Hawaii Kona","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":6,"bitterness":2,"acidity":2,"body":3,"roast":2,"mg":null,"aroma":"Fruity, nutty","source":"chart1","collection":"Limited Edition","ml":80,"alias":"Hawaii Kona LE","image":"images/hawaii_kona_le.png"},
  {"id":"vertuo-hazelino-muffin","name":"Hazelino Muffin","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":170,"aroma":"Hazelnut-flavored","source":"chart1","collection":"Barista Creations","ml":230,"image":"images/hazelino_muffin.png"},
  {"id":"vertuo-hazelnut-brownie","name":"Hazelnut Brownie","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Hazelnut Brownie","source":"vt44","collection":"Festive limited edition 2026","ml":230,"alias":"Festive Brownie Hazelnut","image":"images/pods/vertuo-hazelnut-brownie.webp"},
  {"id":"vertuo-ice-forte","name":"Ice Forte","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":161,"aroma":"Cereal, woody, peppery","source":"viced","collection":"Barista Creations","ml":230,"alias":"Iced Forte","image":"images/ice_forte.png"},
  {"id":"vertuo-ice-leggero","name":"Ice Leggero","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":120,"aroma":"Toasted cereal, fruity","source":"viced","ml":80,"alias":"Iced Leggero","image":"images/ice_leggero.png"},
  {"id":"vertuo-il-caffe","name":"Il Caffè","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.3,"intensity":11,"bitterness":4,"acidity":1,"body":5,"roast":5,"mg":140,"aroma":"Cereal, spicy","source":"vt38","robusta":true,"ml":40,"image":"images/il_caff.png"},
  {"id":"vertuo-inizio","name":"Inizio","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":10,"intensity":4,"bitterness":2,"acidity":4,"body":3,"roast":2,"mg":120,"aroma":"Floral & cereal","source":"vt19","ml":150,"image":"images/inizio.png"},
  {"id":"vertuo-intenso","name":"Intenso","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":11.5,"intensity":9,"bitterness":4,"acidity":2,"body":4,"roast":4,"mg":180,"aroma":"Deep and dense","source":"vt20","robusta":true,"previous":{"grams":12.5,"mg":195},"info":"The earlier 12.5 g version was listed at 195 mg.","ml":230,"alias":"Intenso (coffee)","image":"images/intenso_coffee.png"},
  {"id":"vertuo-jamaica-blue-mountain","name":"Jamaica Blue Mountain","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.2,"intensity":7,"bitterness":3,"acidity":2,"body":3,"roast":4,"mg":62,"aroma":"Woody, spicy","source":"chart1","collection":"Limited Edition","ml":40,"alias":"Jamaica Blue Mountain LE","image":"images/pods/vertuo-jamaica-blue-mountain.webp"},
  {"id":"vertuo-kahawa-ya-congo","name":"Kahawa ya Congo","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":6,"bitterness":2,"acidity":2,"body":3,"roast":2,"mg":150,"aroma":"Cereal, nutty, fruity","source":"chart1","collection":"Reviving Origins","ml":230,"alias":"Reviving Origins Kawaha Congo","image":"images/kahawa_ya_congo_vertuoline.png"},
  {"id":"vertuo-maple-pecan","name":"Maple Pecan","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":125,"aroma":"Maple & pecan","source":"chart1","collection":"Limited Edition","ml":230,"image":"images/maple_pecan_vertuoline.png"},
  {"id":"vertuo-melozio","name":"Melozio","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":6,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":145,"aroma":"Biscuity, cereal","source":"vt21","previous":{"grams":12.5,"mg":170},"info":"The earlier 12.5 g version was listed at 170 mg.","ml":230,"image":"images/melozio.png"},
  {"id":"vertuo-melozio-boost","name":"Melozio Boost","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":6,"bitterness":2,"acidity":1,"body":3,"roast":3,"mg":200,"aroma":"Biscuity, cereal","source":"vmel","info":"Nespresso gives 180 mg as the minimum for this added-caffeine blend.","ml":230,"alias":"Melozio Go","image":"images/melozio_boost.png"},
  {"id":"vertuo-melozio-decaffeinato","name":"Melozio Decaffeinato","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":6,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":11,"aroma":"Cereal, Honey","source":"vt22","ml":230,"info":"Like other decaf coffees, this blend still contains a small amount of caffeine.","image":"images/melozio_decaffeinato.png"},
  {"id":"vertuo-mexico","name":"Mexico","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":7,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":190,"aroma":"Intense and spiced","source":"vt23","robusta":true,"collection":"Master Origin","ml":230,"alias":"Master Origins Mexico","image":"images/mexico.png"},
  {"id":"vertuo-change-please","name":"Change Please","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":5,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":null,"aroma":"Caramel & cereal","source":"chart1","collection":"Special edition","ml":230,"alias":"Nespresso for change please","image":"images/nespresso_for_change_please_vertuoline.png"},
  {"id":"vertuo-nola-style-blend","name":"NOLA Style Blend","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":9.5,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":135,"aroma":"Chicory","source":"vt8","robusta":true,"collection":"Limited Edition","ml":80,"alias":"Blue Bottle NOLA chicory New Orleans","image":"images/nola_style_blend.png"},
  {"id":"vertuo-no-20","name":"Nº 20","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":87,"aroma":"Orange blossom & Citrus","source":"chart1","collection":"Limited Edition","ml":80,"alias":"N20 No 20 Number 20","image":"images/n_20_vertuoline.png"},
  {"id":"vertuo-oatly-barista-edition","name":"Oatly Barista Edition","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Sweet & cereal notes","source":"chart1","collection":"Limited Edition","ml":80,"image":"images/oatly_barista_edition.png"},
  {"id":"vertuo-odacio","name":"Odacio","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":7,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":125,"aroma":"Bold and lively","source":"vt24","previous":{"grams":12.5,"mg":170},"info":"The earlier 12.5 g version was listed at 170 mg.","ml":230,"image":"images/odacio.png"},
  {"id":"vertuo-orafio","name":"Orafio","line":"Vertuo","type":"Espresso","brews":[40],"grams":5.2,"intensity":6,"bitterness":3,"acidity":1,"body":2,"roast":3,"mg":80,"aroma":"Cereal, liquorice, spicy","source":"vt39","robusta":true,"previous":{"grams":6.2,"mg":110},"info":"The earlier 6.2 g version was listed at 110 mg.","ml":40,"image":"images/orafio.png"},
  {"id":"vertuo-papua-new-guinea","name":"Papua New Guinea","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":4,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Fruity, jammy","source":"chart1","collection":"Limited Edition","ml":230,"image":"images/papua_new_guinea_vertuoline.png"},
  {"id":"vertuo-peppermint-pinwheel","name":"Peppermint Pinwheel","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Sweet candy, peppermint","source":"chart1","collection":"Seasonal limited edition","ml":230,"alias":"Holiday","image":"images/pods/vertuo-peppermint-pinwheel.webp"},
  {"id":"vertuo-pistachio-vanilla-over-ice","name":"Pistachio Vanilla Over Ice","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":120,"aroma":"Pistachio, vanilla","source":"chart1","collection":"Barista Creations limited edition","ml":80,"image":"images/pistachio_vanilla_over_ice.png"},
  {"id":"vertuo-carafe-pour-over-style-intense","name":"Carafe Pour-Over Style Intense","line":"Vertuo","type":"Carafe","brews":[535],"grams":17.1,"intensity":null,"bitterness":4,"acidity":1,"body":2,"roast":3,"mg":230,"aroma":"Woody cedar","source":"vt30","xl":true,"info":"The amount shown covers the whole carafe. Half a carafe has about 115 mg.","ml":535,"alias":"Carafe pour over intense","image":"images/pour_over_style_intense.png"},
  {"id":"vertuo-carafe-pour-over-style-mild","name":"Carafe Pour-Over Style Mild","line":"Vertuo","type":"Carafe","brews":[535],"grams":17.1,"intensity":null,"bitterness":2,"acidity":1,"body":3,"roast":2,"mg":257,"aroma":"Cereal, sweet","source":"chart1","xl":true,"info":"The amount shown covers the whole carafe. Half a carafe has about 129 mg.","ml":535,"alias":"Carafe pour over mild","image":"images/pour_over_style_mild.png"},
  {"id":"vertuo-pumpkin-spice-cake","name":"Pumpkin Spice Cake","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":140,"aroma":"Sweet pumpkin, cinnamon","source":"vt3","collection":"Seasonal limited edition","ml":230,"alias":"Pumpkin Spice Cake LE","image":"images/pods/vertuo-pumpkin-spice-cake.webp","info":"The chart also lists 140 mg for the 10 g capsule."},
  {"id":"vertuo-rich-chocolate","name":"Rich Chocolate","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":140,"aroma":"Creamy & chocolate","source":"vt4","collection":"Barista Creations","ml":230,"image":"images/rich_chocolate.png"},
  {"id":"vertuo-ristretto-classico","name":"Ristretto Classico","line":"Vertuo","type":"Ristretto","brews":[25],"grams":7,"intensity":9,"bitterness":4,"acidity":3,"body":3,"roast":4,"mg":null,"aroma":"Roasted & berry","source":"chart1","ml":25,"image":"images/ristretto_classico.png"},
  {"id":"vertuo-ristretto-intenso","name":"Ristretto Intenso","line":"Vertuo","type":"Ristretto","brews":[25],"grams":6,"intensity":12,"bitterness":5,"acidity":2,"body":5,"roast":4,"mg":85,"aroma":"Spicy & woody","source":"vt40","robusta":true,"previous":{"grams":7,"mg":120},"info":"The earlier 7 g version was listed at 120 mg.","ml":25,"image":"images/ristretto_classico.png"},
  {"id":"vertuo-roasted-hazelnut","name":"Roasted Hazelnut","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":140,"aroma":"Rich & nutty","source":"vt5","collection":"Barista Creations","previous":{"grams":12.5,"mg":170},"info":"The earlier 12.5 g version was listed at 170 mg.","ml":230,"image":"images/roasted_hazelnut.png"},
  {"id":"vertuo-samra-origins-tanzania-blend","name":"Samra Origins Tanzania Blend","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":5,"bitterness":1,"acidity":4,"body":2,"roast":2,"mg":95,"aroma":"Citrus & dry cereal","source":"chart1","collection":"Limited Edition","ml":80,"alias":"The Weeknd SAMRA Tanzania Blend","image":"images/samra_tanzania_blend.png"},
  {"id":"vertuo-solelio","name":"Solelio","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":2,"bitterness":1,"acidity":3,"body":1,"roast":1,"mg":100,"aroma":"Fruity and lightly-bodied","source":"vt25","previous":{"grams":12.5,"mg":133},"info":"The earlier 12.5 g version was listed at 133 mg.","ml":230,"image":"images/solelio.png"},
  {"id":"vertuo-starbucks-blonde-espresso-roast","name":"Starbucks Blonde Espresso Roast","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.8,"intensity":6,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":75,"aroma":"Sweet citrus","source":"vt46","collection":"Starbucks by Nespresso","ml":40,"image":"images/starbucks_blonde_espresso_roast_vertuoline.png"},
  {"id":"vertuo-starbucks-caffe-verona","name":"Starbucks Caffè Verona","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":10,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":165,"aroma":"Cocoa & Caramelized sugar","source":"vt47","collection":"Starbucks by Nespresso","ml":230,"image":"images/starbucks_caff_verona_vertuoline.png"},
  {"id":"vertuo-starbucks-cinnamon-dolce","name":"Starbucks Cinnamon Dolce","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Cinnamon & brown sugar","source":"chart1","collection":"Starbucks by Nespresso","ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-starbucks-creamy-vanilla","name":"Starbucks Creamy Vanilla","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":5,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Vanilla & shortbread","source":"vUS","collection":"Starbucks by Nespresso","ml":230,"image":"images/starbucks_creamy_vanilla.png"},
  {"id":"vertuo-starbucks-blonde-espresso-roast-double-espresso","name":"Starbucks Blonde Espresso Roast Double Espresso","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Smooth & sweet","source":"vUS","collection":"Starbucks by Nespresso","ml":80,"alias":"Starbucks Double Espresso Blonde","image":"images/pods/vertuo-starbucks-blonde-espresso-roast-double-espresso.webp"},
  {"id":"vertuo-starbucks-espresso-roast","name":"Starbucks Espresso Roast","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.8,"intensity":11,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":70,"aroma":"Molasses & caramel","source":"vt48","collection":"Starbucks by Nespresso","ml":40,"image":"images/starbucks_espresso_roast_vertuoline.png"},
  {"id":"vertuo-starbucks-french-roast","name":"Starbucks French Roast","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Dark caramel & sweet smoke","source":"chart1","collection":"Starbucks by Nespresso","ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-starbucks-holiday-blend","name":"Starbucks Holiday Blend","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.4,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Sweet maple & herbal notes","source":"chart1","collection":"Starbucks by Nespresso","ml":230,"image":"images/pods/vertuo-starbucks-holiday-blend.webp"},
  {"id":"vertuo-starbucks-iced-double-espresso","name":"Starbucks Iced Double Espresso","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Smooth & sweet","source":"vUS","collection":"Starbucks by Nespresso","ml":80,"image":"images/pods/vertuo-starbucks-iced-double-espresso.webp"},
  {"id":"vertuo-starbucks-iced-double-espresso-brown-sugar-cinnamon","name":"Starbucks Iced Double Espresso Brown Sugar Cinnamon","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Brown sugar & baked cinnamon","source":"vUS","collection":"Starbucks by Nespresso","ml":80,"alias":"Starbucks Iced Double Espresso Brown Sugar","image":"images/pods/vertuo-starbucks-iced-double-espresso-brown-sugar-cinnamon.webp"},
  {"id":"vertuo-starbucks-iced-double-espresso-caramel","name":"Starbucks Iced Double Espresso Caramel","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Buttery & smooth notes","source":"vUS","collection":"Starbucks by Nespresso","ml":80,"image":"images/pods/vertuo-starbucks-iced-double-espresso-caramel.webp"},
  {"id":"vertuo-starbucks-iced-double-espresso-vanilla","name":"Starbucks Iced Double Espresso Vanilla","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Velvety & rich notes","source":"vUS","collection":"Starbucks by Nespresso","ml":80,"image":"images/pods/vertuo-starbucks-iced-double-espresso-vanilla.webp"},
  {"id":"vertuo-starbucks-pike-place-roast","name":"Starbucks Pike Place Roast","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":7,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":170,"aroma":"Cocoa & praline","source":"vt49","collection":"Starbucks by Nespresso","ml":230,"image":"images/starbucks_pike_place_roast_vertuoline.png"},
  {"id":"vertuo-starbucks-peppermint","name":"Starbucks Peppermint","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.4,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Sweet cocoa & peppermint notes","source":"chart1","collection":"Starbucks by Nespresso","ml":230,"image":"images/pods/vertuo-starbucks-peppermint.webp"},
  {"id":"vertuo-starbucks-pumpkin-spice","name":"Starbucks Pumpkin Spice","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Pumpkin & sweet spices","source":"chart1","collection":"Starbucks by Nespresso","ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-starbucks-single-origin-colombia","name":"Starbucks Single-Origin Colombia","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":7,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":170,"aroma":"Walnut & herbs","source":"vt50","collection":"Starbucks by Nespresso","ml":230,"image":"images/starbucks_single_origin_colombia.png"},
  {"id":"vertuo-starbucks-single-origin-sumatra","name":"Starbucks Single Origin Sumatra","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12,"intensity":10,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Earthy & herbal notes","source":"vUS","collection":"Starbucks by Nespresso","ml":230,"image":"images/pods/vertuo-starbucks-single-origin-sumatra.webp"},
  {"id":"vertuo-starbucks-smooth-caramel","name":"Starbucks Smooth Caramel","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":5,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Buttery caramel & vanilla","source":"vUS","collection":"Starbucks by Nespresso","ml":230,"image":"images/starbucks_smooth_caramel.png"},
  {"id":"vertuo-starbucks-sunsera-blend","name":"Starbucks Sunsera Blend","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Bright citrus & toasted almond","source":"chart1","collection":"Starbucks by Nespresso","ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-starbucks-veranda-blend","name":"Starbucks Veranda Blend","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":6,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":165,"aroma":"Roasted chocolatey","source":"vt45","collection":"Starbucks by Nespresso","ml":230,"image":"images/starbucks_veranda_blend.png"},
  {"id":"vertuo-stormio","name":"Stormio","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":8,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":130,"aroma":"Rich and strong","source":"vt26","previous":{"grams":12.5,"mg":165},"info":"The earlier 12.5 g version was listed at 165 mg.","ml":230,"image":"images/stormio.png"},
  {"id":"vertuo-stormio-boost","name":"Stormio Boost","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":8,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":200,"aroma":"Spicy, woody","source":"vstor","info":"Nespresso gives 180 mg as the minimum for this added-caffeine blend.","ml":230,"alias":"Stormio Go","image":"images/stormio_boost.png"},
  {"id":"vertuo-sunny-almond-vanilla-over-ice","name":"Sunny Almond Vanilla Over Ice","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":120,"aroma":"Almond, vanilla","source":"chart1","collection":"Barista Creations limited edition","ml":80,"image":"images/sunny_almond_vanilla_over_ice.png"},
  {"id":"vertuo-sweet-vanilla","name":"Sweet Vanilla","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":140,"aroma":"Creamy & sweet","source":"vt6","collection":"Barista Creations","previous":{"grams":12.5,"mg":166},"info":"The earlier 12.5 g version was listed at 166 mg.","ml":230,"image":"images/sweet_vanilla.png"},
  {"id":"vertuo-sweet-vanilla-decaffeinato","name":"Sweet Vanilla Decaffeinato","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":3,"aroma":"Creamy & sweet","source":"vt7","collection":"Barista Creations","ml":230,"image":"images/pods/vertuo-sweet-vanilla-decaffeinato.webp"},
  {"id":"vertuo-tamuka-mu-zimbabwe","name":"Tamuka mu Zimbabwe","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.2,"intensity":5,"bitterness":4,"acidity":4,"body":3,"roast":2,"mg":56,"aroma":"Winey, berry","source":"chart1","collection":"Reviving Origins","ml":40,"alias":"Reviving Origins Zimbabwe","image":"images/pods/vertuo-tamuka-mu-zimbabwe.webp"},
  {"id":"vertuo-samra-origins-togetherness-blend","name":"Samra Origins Togetherness Blend","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":7,"bitterness":2,"acidity":4,"body":3,"roast":2,"mg":120,"aroma":"Woody & earthy","source":"chart1","collection":"Limited Edition","ml":80,"alias":"The Weeknd","image":"images/samra_tanzania_blend.png"},
  {"id":"vertuo-tropical-coconut-flavor-over-ice","name":"Tropical Coconut Flavor Over Ice","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":165,"aroma":"Coconut, vanilla","source":"chart1","collection":"Barista Creations limited edition","ml":230,"image":"images/tropical_coconut_flavor_over_ice.png"},
  {"id":"vertuo-vanilla-custard-pie","name":"Vanilla Custard Pie","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":166,"aroma":"Vanilla flavored","source":"chart1","collection":"Barista Creations","ml":230,"image":"images/vanilla_custard_pie.png"},
  {"id":"vertuo-vivida-with-b12","name":"Vivida with B12","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":6,"bitterness":2,"acidity":1,"body":3,"roast":3,"mg":170,"aroma":"Sweet and cereal","source":"vt29","ml":230,"alias":"Vivida B12","image":"images/vivida_with_b12.png"},
  {"id":"vertuo-voltesso","name":"Voltesso","line":"Vertuo","type":"Espresso","brews":[40],"grams":5.2,"intensity":4,"bitterness":2,"acidity":4,"body":3,"roast":2,"mg":64,"aroma":"Light and sweet","source":"vt41","ml":40,"image":"images/voltesso.png"},
  {"id":"vertuo-white-chocolate-strawberry","name":"White Chocolate Strawberry","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":132,"aroma":"White Chocolate & Strawberry","source":"chart1","collection":"Limited Edition","ml":230,"image":"images/white_chocolate_strawberry.png"},
  {"id":"professional-amaretti-decaffeinato","name":"Amaretti Decaffeinato","line":"Professional","type":"Barista Creations","brews":[40,110],"grams":6.1,"intensity":null,"bitterness":1,"acidity":4,"body":1,"roast":2,"mg":1,"aroma":"Almond, Biscuity","source":"professional-amaretti-decaffeinato","ml":110,"image":"images/amaretti_decaffeinato.png"},
  {"id":"professional-bianco-delicato","name":"Bianco Delicato","line":"Professional","type":"Barista Creations","brews":[40],"grams":6.4,"intensity":null,"bitterness":2,"acidity":null,"body":null,"roast":2,"mg":77,"aroma":"Sweet smooth","source":"chart2","ml":40,"image":"images/bianco_delicato.png"},
  {"id":"professional-bianco-intenso","name":"Bianco Intenso","line":"Professional","type":"Barista Creations","brews":[40],"grams":6.3,"intensity":null,"bitterness":3,"acidity":null,"body":null,"roast":3,"mg":73,"aroma":"Intense","source":"chart2","ml":40,"image":"images/bianco_intenso.png"},
  {"id":"professional-brazil-organic","name":"Brazil Organic","line":"Professional","type":"Origins","brews":[25,40],"grams":null,"intensity":4,"bitterness":3,"acidity":2,"body":1,"roast":3,"mg":null,"aroma":"Sweet & satiny smooth","source":"chart2","ml":40,"image":"images/brazil_organic_professional_line.png"},
  {"id":"professional-caffe-caramello","name":"Caffè Caramello","line":"Professional","type":"Barista Creations","brews":[40],"grams":6,"intensity":null,"bitterness":3,"acidity":3,"body":1,"roast":2,"mg":60,"aroma":"Caramel flavoured","source":"professional-caffe-caramello","ml":40,"image":"images/caff_caramello.png"},
  {"id":"professional-caffe-nocciola","name":"Caffè Nocciola","line":"Professional","type":"Barista Creations","brews":[40],"grams":6.1,"intensity":null,"bitterness":3,"acidity":3,"body":1,"roast":2,"mg":68,"aroma":"Hazelnut flavoured","source":"professional-caffe-nocciola","ml":40,"image":"images/caff_nocciola.png"},
  {"id":"professional-caffe-vanilio","name":"Caffè Vanilio","line":"Professional","type":"Barista Creations","brews":[40],"grams":6,"intensity":null,"bitterness":3,"acidity":3,"body":1,"roast":2,"mg":68,"aroma":"Vanilla flavoured","source":"professional-caffe-vanilio","ml":40,"image":"images/caff_vanilio.png"},
  {"id":"professional-colombia-organic","name":"Colombia Organic","line":"Professional","type":"Origins","brews":[40,110],"grams":6.3,"intensity":6,"bitterness":3,"acidity":4,"body":1,"roast":2,"mg":null,"aroma":"Sweet, toasted cereal","source":"chart2","ml":40,"image":"images/colombia_organic.png"},
  {"id":"professional-congo-organic","name":"Congo Organic","line":"Professional","type":"Origins","brews":[40,110],"grams":6.3,"intensity":7,"bitterness":3,"acidity":3,"body":1,"roast":4,"mg":null,"aroma":"Fruity, toasted cereal","source":"chart2","ml":40,"image":"images/congo_organic.png"},
  {"id":"professional-decaffeinato","name":"Decaffeinato","line":"Professional","type":"Classic","brews":[40],"grams":6.3,"intensity":7,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":2,"aroma":"Cocoa & toasted","source":"professional-decaffeinato","robusta":true,"ml":40,"image":"images/decaffeinato_professional_line.png"},
  {"id":"professional-finezzo","name":"Finezzo","line":"Professional","type":"Classic","brews":[40,110],"grams":6,"intensity":5,"bitterness":1,"acidity":4,"body":2,"roast":2,"mg":69,"aroma":"Flowery","source":"professional-finezzo","ml":110,"image":"images/finezzo.png"},
  {"id":"professional-forte","name":"Forte","line":"Professional","type":"Classic","brews":[40,110],"grams":6,"intensity":7,"bitterness":2,"acidity":4,"body":3,"roast":3,"mg":64,"aroma":"Malted cereal & berry","source":"professional-forte","ml":40,"image":"images/forte.png"},
  {"id":"professional-forte-extra","name":"Forte Extra","line":"Professional","type":"Classic","brews":[40,110],"grams":6,"intensity":8,"bitterness":2,"acidity":3,"body":4,"roast":4,"mg":115,"aroma":"Extra caffeine","source":"chart2","ml":40,"image":"images/forte_extra.png"},
  {"id":"professional-guatemala","name":"Guatemala","line":"Professional","type":"Origins","brews":[40,110],"grams":6.3,"intensity":6,"bitterness":1,"acidity":3,"body":2,"roast":2,"mg":95,"aroma":"Malted cereal","source":"professional-guatemala","robusta":true,"ml":40,"image":"images/guatemala.png"},
  {"id":"professional-ice-intenso","name":"Ice Intenso","line":"Professional","type":"Barista Creations","brews":[40],"grams":null,"intensity":null,"bitterness":null,"acidity":null,"body":1,"roast":null,"mg":null,"aroma":"Intense","source":"chart2","ml":40,"image":"images/ice_intenso.png"},
  {"id":"professional-indonesia","name":"Indonesia","line":"Professional","type":"Origins","brews":[25,40],"grams":6.5,"intensity":9,"bitterness":3,"acidity":4,"body":4,"roast":4,"mg":95,"aroma":"Woody & malted cereal","source":"professional-indonesia","ml":40,"image":"images/indonesia_professional_line.png"},
  {"id":"professional-intenso","name":"Intenso","line":"Professional","type":"Classic","brews":[40,110],"grams":6.2,"intensity":8,"bitterness":3,"acidity":1,"body":3,"roast":3,"mg":100,"aroma":"Intensely roasted & cocoa","source":"professional-intenso","robusta":true,"ml":110,"image":"images/intenso.png"},
  {"id":"professional-leggero","name":"Leggero","line":"Professional","type":"Classic","brews":[40,110],"grams":6,"intensity":6,"bitterness":2,"acidity":4,"body":3,"roast":3,"mg":72,"aroma":"Toasted cereal & cocoa","source":"professional-leggero","robusta":true,"ml":40,"image":"images/leggero.png"},
  {"id":"professional-peru-organic","name":"Peru Organic","line":"Professional","type":"Origins","brews":[40,110],"grams":6.3,"intensity":6,"bitterness":2,"acidity":4,"body":3,"roast":2,"mg":null,"aroma":"Fruity, toasted cereal","source":"chart2","ml":40,"image":"images/peru_organic_professional_line.png"},
  {"id":"professional-pumpkin-spice","name":"Pumpkin Spice","line":"Professional","type":"Limited Edition","brews":[40],"grams":6.1,"intensity":null,"bitterness":3,"acidity":3,"body":1,"roast":2,"mg":null,"aroma":"Pumpkin Spice Flavored","source":"chart2","ml":40,"image":"images/professional.svg"},
  {"id":"professional-ristretto","name":"Ristretto","line":"Professional","type":"Classic","brews":[25],"grams":6,"intensity":9,"bitterness":4,"acidity":3,"body":4,"roast":4,"mg":55,"aroma":"Cocoa & intensely roasted","source":"professional-ristretto","ml":25,"image":"images/ristretto_professional_line.png"},
  {"id":"professional-ristretto-intenso","name":"Ristretto Intenso","line":"Professional","type":"Classic","brews":[25],"grams":6,"intensity":12,"bitterness":4,"acidity":2,"body":2,"roast":4,"mg":95,"aroma":"Spicy & woody","source":"professional-ristretto-intenso","robusta":true,"ml":25,"image":"images/ristretto_intenso_professional_line.png","info":"This amount is for a 25 ml ristretto. Nespresso USA quotes 120 mg per cup in its general FAQ."},
  {"id":"professional-starbucks-blonde-espresso-roast","name":"Starbucks Blonde Espresso Roast","line":"Professional","type":"Starbucks by Nespresso","brews":[25,40],"grams":6.4,"intensity":6,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":68,"aroma":"Smooth & sweet","source":"professional-starbucks-blonde-espresso-roast","ml":40,"image":"images/starbucks_blonde_espresso_roast_professional_line.png"},
  {"id":"professional-starbucks-espresso-roast","name":"Starbucks Espresso Roast","line":"Professional","type":"Starbucks by Nespresso","brews":[25,40],"grams":6.4,"intensity":11,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":68,"aroma":"Rich & caramelly notes","source":"professional-starbucks-espresso-roast","ml":40,"image":"images/starbucks_espresso_roast_professional_line.png"},
  {"id":"professional-starbucks-house-blend","name":"Starbucks House Blend","line":"Professional","type":"Starbucks by Nespresso","brews":[110],"grams":6.4,"intensity":8,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":95,"aroma":"Rich & toffee notes","source":"professional-starbucks-house-blend","ml":110,"image":"images/starbucks_house_blend_professional_line.png"},
  {"id":"vertuo-aflorazio","name":"Aflorazio","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":null,"intensity":4,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":135,"aroma":"Floral and delicate","source":"chart3","archive":true,"ml":150,"image":"images/vertuo.svg"},
  {"id":"vertuo-aged-sumatra","name":"Aged Sumatra","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":8,"bitterness":4,"acidity":1,"body":3,"roast":4,"mg":null,"aroma":"Woody & spicy","source":"chart3","collection":"Limited Edition","archive":true,"ml":80,"image":"images/aged_sumatra_vertuoline.png"},
  {"id":"vertuo-almond-croissant","name":"Almond Croissant","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Toasted almond flavored","source":"chart3","collection":"Festive limited edition 2024","archive":true,"ml":230,"image":"images/pods/vertuo-almond-croissant.webp"},
  {"id":"vertuo-bianco-leggero","name":"Bianco Leggero","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":1,"acidity":null,"body":null,"roast":1,"mg":140,"aroma":"Sweet biscuit","source":"chart3","collection":"Barista Creations","archive":true,"ml":80,"image":"images/pods/vertuo-bianco-leggero.webp"},
  {"id":"vertuo-blue-bottle-blend-no-1","name":"Blue Bottle Blend No. 1","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":10.5,"intensity":4,"bitterness":1,"acidity":4,"body":2,"roast":1,"mg":null,"aroma":"Jammy, ripe fruit, caramel","source":"chart3","collection":"Limited Edition","archive":true,"ml":150,"image":"images/pods/vertuo-blue-bottle-blend-no-1.webp"},
  {"id":"vertuo-blue-bottle-blend-no-2","name":"Blue Bottle Blend No. 2","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":9.5,"intensity":7,"bitterness":3,"acidity":4,"body":3,"roast":3,"mg":null,"aroma":"Fruity & biscuity","source":"chart3","collection":"Limited Edition","archive":true,"ml":80,"image":"images/blue_bottle_blend_no_2.png"},
  {"id":"vertuo-blue-bottle-single-origin-no-1","name":"Blue Bottle Single Origin No. 1","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":3,"bitterness":1,"acidity":4,"body":2,"roast":2,"mg":null,"aroma":"Complex & fruity","source":"chart3","collection":"Limited Edition","archive":true,"ml":230,"image":"images/pods/vertuo-blue-bottle-single-origin-no-1.webp"},
  {"id":"vertuo-caramel-cookie","name":"Caramel Cookie","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":159,"aroma":"Caramel flavored","source":"chart3","collection":"Barista Creations","archive":true,"ml":230,"image":"images/pods/vertuo-caramel-cookie.webp"},
  {"id":"vertuo-chocolate-fudge","name":"Chocolate Fudge","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":160,"aroma":"Dark chocolate flavored","source":"chart3","collection":"Barista Creations","archive":true,"ml":230,"image":"images/pods/vertuo-chocolate-fudge.webp"},
  {"id":"vertuo-decaffeinato","name":"Decaffeinato","line":"Vertuo","type":"Coffee","brews":[230],"grams":null,"intensity":6,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":2,"aroma":"Round and malty","source":"chart3","archive":true,"ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-alto-dolce","name":"Alto Dolce","line":"Vertuo","type":"Alto XL","brews":[414],"grams":null,"intensity":4,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":190,"aroma":"Smooth & Round","source":"chart3","archive":true,"ml":414,"alias":"Dolce","image":"images/vertuo.svg"},
  {"id":"vertuo-elvazio","name":"Elvazio","line":"Vertuo","type":"Coffee","brews":[230],"grams":null,"intensity":4,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":165,"aroma":"Delicate and fruity","source":"chart3","archive":true,"ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-cinnamon-candied-tamarind","name":"Cinnamon & Candied Tamarind","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Cinnamon & tamarind","source":"chart3","collection":"Festive limited edition 2025","archive":true,"ml":230,"alias":"FC Flav Cinnamon & Candied Tamarind","image":"images/pods/vertuo-cinnamon-candied-tamarind.webp"},
  {"id":"vertuo-sweet-almond-hibiscus","name":"Sweet Almond & Hibiscus","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Almond & hibiscus","source":"chart3","collection":"Festive limited edition 2025","archive":true,"ml":230,"alias":"FC Flav Sweet Almond & Hibiscus","image":"images/pods/vertuo-sweet-almond-hibiscus.webp"},
  {"id":"vertuo-festive-black","name":"Festive Black","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":7,"bitterness":3,"acidity":2,"body":2,"roast":3,"mg":115,"aroma":"Woody & Spicy","source":"chart3","collection":"Festive limited edition 2023","archive":true,"ml":80,"image":"images/pods/vertuo-festive-black.webp"},
  {"id":"vertuo-festive-collection-double-espresso","name":"Festive Collection Double Espresso","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":7,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":null,"aroma":"Cereal & caramel","source":"chart3","collection":"Festive limited edition 2025","archive":true,"ml":80,"alias":"Fest. Coll. Double Espresso","image":"images/fest_coll_double_espresso.png"},
  {"id":"vertuo-forest-almond","name":"Forest Almond","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":150,"aroma":"Almond, vanilla","source":"chart3","collection":"Festive 2021","archive":true,"ml":230,"alias":"Forest Almond Flavor","image":"images/vertuo.svg"},
  {"id":"vertuo-forest-black","name":"Forest Black","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":6,"bitterness":2,"acidity":1,"body":3,"roast":3,"mg":150,"aroma":"Woody, spicy","source":"chart3","collection":"Festive 2021","archive":true,"ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-forest-fruit","name":"Forest Fruit","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":150,"aroma":"Juicy, berry, sweet pastry","source":"chart3","collection":"Festive 2021","archive":true,"ml":230,"alias":"Forest Fruit Flavor","image":"images/vertuo.svg"},
  {"id":"vertuo-frosted-caramel-nut","name":"Frosted Caramel Nut","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":160,"aroma":"Caramel & Almond","source":"chart3","collection":"Festive limited edition 2023","archive":true,"ml":230,"image":"images/pods/vertuo-frosted-caramel-nut.webp"},
  {"id":"vertuo-giornio","name":"Giornio","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":null,"intensity":4,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":165,"aroma":"Floral and velvety","source":"chart3","archive":true,"ml":230,"image":"images/vertuo.svg"},
  {"id":"vertuo-infinitely-double-espresso","name":"Infinitely Double Espresso","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":6,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":110,"aroma":"Fruity & cereal","source":"chart3","collection":"Festive 2021","archive":true,"ml":80,"image":"images/pods/vertuo-infinitely-double-espresso.webp"},
  {"id":"vertuo-infinitely-fruity-raspberry","name":"Infinitely Fruity Raspberry","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":3,"acidity":2,"body":2,"roast":3,"mg":160,"aroma":"Raspberry","source":"chart3","collection":"Festive 2021","archive":true,"ml":230,"image":"images/pods/vertuo-infinitely-fruity-raspberry.webp"},
  {"id":"vertuo-infinitely-gourmet-hazelnut","name":"Infinitely Gourmet Hazelnut","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":3,"acidity":2,"body":2,"roast":3,"mg":160,"aroma":"Hazelnut","source":"chart3","collection":"Festive 2021","archive":true,"ml":230,"image":"images/pods/vertuo-infinitely-gourmet-hazelnut.webp"},
  {"id":"vertuo-alto-intenso","name":"Alto Intenso","line":"Vertuo","type":"Alto XL","brews":[414],"grams":null,"intensity":7,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":190,"aroma":"Smooth & Strong","source":"chart3","robusta":true,"archive":true,"ml":414,"alias":"Intenso (Alto)","image":"images/vertuo.svg"},
  {"id":"vertuo-intenso-decaffeinato","name":"Intenso Decaffeinato","line":"Vertuo","type":"Espresso","brews":[40],"grams":null,"intensity":7,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":2,"aroma":"Dense and harmonious","source":"chart3","robusta":true,"archive":true,"ml":40,"alias":"Intenso, Decaf (espresso)","image":"images/vertuo.svg"},
  {"id":"vertuo-starbucks-reserve-remix","name":"Starbucks Reserve Remix","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":6,"bitterness":2,"acidity":3,"body":2,"roast":1,"mg":null,"aroma":"Complex & fruity","source":"chart3","collection":"Limited Edition","archive":true,"ml":80,"alias":"Nespresso|Starbucks Reserve Remix","image":"images/pods/vertuo-starbucks-reserve-remix.webp"},
  {"id":"vertuo-nicaragua-la-cumplida","name":"Nicaragua La Cumplida","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":12.5,"intensity":5,"bitterness":2,"acidity":3,"body":3,"roast":2,"mg":165,"aroma":"Fruity and candied","source":"chart3","collection":"Master Origin","archive":true,"ml":80,"image":"images/pods/vertuo-nicaragua-la-cumplida.webp"},
  {"id":"vertuo-ontuoso-decaffeinato","name":"Ontuoso Decaffeinato","line":"Vertuo","type":"Gran Lungo","brews":[150],"grams":null,"intensity":4,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":2,"aroma":"Malty and unctuous","source":"chart3","archive":true,"ml":150,"alias":"Ontuoso, Decaf","image":"images/vertuo.svg"},
  {"id":"vertuo-peanut-and-roasted-sesame","name":"Peanut and Roasted Sesame","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":10.8,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":140,"aroma":"Nutty & sesame flavored","source":"chart3","collection":"Festive limited edition 2024","archive":true,"ml":230,"image":"images/pods/vertuo-peanut-and-roasted-sesame.webp"},
  {"id":"vertuo-peru-organic","name":"Peru Organic","line":"Vertuo","type":"Espresso","brews":[40],"grams":7.2,"intensity":6,"bitterness":3,"acidity":4,"body":3,"roast":3,"mg":85,"aroma":"Toasted sweet cereal, fruity","source":"chart3","collection":"Master Origin","archive":true,"ml":40,"image":"images/peru_organic_vertuoline.png"},
  {"id":"vertuo-seasonal-delight-spices","name":"Seasonal Delight Spices","line":"Vertuo","type":"Coffee / Mug","brews":[230],"grams":12.5,"intensity":null,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":160,"aroma":"Festive Citrus & Spice","source":"chart3","collection":"Festive limited edition","archive":true,"ml":230,"image":"images/pods/vertuo-seasonal-delight-spices.webp"},
  {"id":"vertuo-tanzania","name":"Tanzania","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":5,"bitterness":1,"acidity":4,"body":2,"roast":2,"mg":95,"aroma":"Citrus & cereal","source":"chart3","collection":"Limited Edition","archive":true,"ml":80,"image":"images/tanzania_vertuoline.png"},
  {"id":"vertuo-toccanto","name":"Toccanto","line":"Vertuo","type":"Espresso","brews":[40],"grams":6.2,"intensity":5,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":84,"aroma":"Candied fruit, pineapple","source":"chart3","archive":true,"ml":40,"image":"images/pods/vertuo-toccanto.webp"},
  {"id":"vertuo-unforgettable-double-espresso","name":"Unforgettable Double Espresso","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10.2,"intensity":8,"bitterness":4,"acidity":3,"body":4,"roast":4,"mg":135,"aroma":"Toasted cereal & woody","source":"chart3","robusta":true,"collection":"Festive limited edition 2024","archive":true,"ml":80,"image":"images/pods/vertuo-unforgettable-double-espresso.webp"},
  {"id":"vertuo-whiskey-essence","name":"Whiskey Essence","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":null,"aroma":"Whiskey flavor & Ripe fruits","source":"chart3","collection":"Barista Creations limited edition","archive":true,"ml":80,"image":"images/pods/vertuo-whiskey-essence.webp"},
  {"id":"vertuo-yuzu-vanilla-over-ice","name":"Yuzu Vanilla Over Ice","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":10,"intensity":null,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":120,"aroma":"Yuzu & vanilla","source":"chart3","collection":"Barista Creations limited edition","archive":true,"ml":80,"image":"images/pods/vertuo-yuzu-vanilla-over-ice.webp"},
  {"id":"vertuo-zambia","name":"Zambia","line":"Vertuo","type":"Double Espresso","brews":[80],"grams":12.5,"intensity":6,"bitterness":2,"acidity":3,"body":3,"roast":3,"mg":null,"aroma":"Fruit & cereals","source":"chart3","collection":"Master Origin limited edition","archive":true,"ml":80,"image":"images/zambia_vertuoline.png"},
  {"id":"original-aged-sumatra","name":"Aged Sumatra","line":"Original","type":"Pure Origin limited edition","brews":[40,110],"grams":5.5,"intensity":7,"bitterness":3,"acidity":1,"body":3,"roast":4,"mg":68,"aroma":"Woody, spicy, cocoa","source":"chart4","year":2016,"archive":true,"ml":40,"image":"images/aged_sumatra_originalline.png"},
  {"id":"original-almond-croissant","name":"Almond Croissant","line":"Original","type":"Festive limited edition 2024","brews":[40,110],"grams":4.9,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Toasted almond flavor","source":"chart4","year":2024,"archive":true,"ml":40,"image":"images/pods/original-almond-croissant.webp"},
  {"id":"original-amaretti","name":"Amaretti","line":"Original","type":"Festive limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":64,"aroma":"Almond Biscuit","source":"chart4","year":2020,"archive":true,"ml":40,"image":"images/pods/original-amaretti.webp"},
  {"id":"original-bukeela-ka-ethiopia","name":"Bukeela ka Ethiopia","line":"Original","type":"Pure Origin","brews":[110],"grams":6,"intensity":3,"bitterness":1,"acidity":2,"body":1,"roast":1,"mg":74,"aroma":"Fruity, floral","source":"o6","archive":true,"info":"An older release. The label lists caffeine per serving without a volume. The size shown is the recommended brew.","ml":110,"alias":"Discontinued","image":"images/pods/original-bukeela-ka-ethiopia.webp"},
  {"id":"original-cadiz-espresso","name":"Cádiz Espresso","line":"Original","type":"World Explorations Espresso limited edition","brews":[40],"grams":5.2,"intensity":8,"bitterness":3,"acidity":2,"body":4,"roast":3,"mg":90,"aroma":"Caramel, cocoa","source":"o7","year":2024,"robusta":true,"archive":true,"ml":40,"alias":"World Explorations","image":"images/pods/original-cadiz-espresso.webp"},
  {"id":"original-cafe-istanbul","name":"Café Istanbul","line":"Original","type":"Limited Ed 2019","brews":[25,40],"grams":5.5,"intensity":10,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Intense, spicy","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-cafe-istanbul.webp"},
  {"id":"original-cafecito-de-puerto-rico","name":"Cafecito de Puerto Rico","line":"Original","type":"Pure Origin limited edition","brews":[40],"grams":5.8,"intensity":11,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":null,"aroma":"Cocoa and black pepper","source":"chart4","year":2021,"archive":true,"ml":40,"image":"images/pods/original-cafecito-de-puerto-rico.webp"},
  {"id":"original-caffe-florian","name":"Caffè Florian","line":"Original","type":"Ispirazione Italiana limited edition","brews":[25,40],"grams":5.3,"intensity":9,"bitterness":4,"acidity":3,"body":4,"roast":4,"mg":65,"aroma":"Woody & spicy","source":"chart4","year":2025,"archive":true,"ml":40,"image":"images/caff_florian.png"},
  {"id":"original-cafezinho-do-brasil","name":"Cafezinho do Brasil","line":"Original","type":"Pure Origin limited edition","brews":[40],"grams":5.5,"intensity":9,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":null,"aroma":"Walnut, sandalwood & herbal.","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-cafezinho-do-brasil.webp"},
  {"id":"original-caramel-creme-brulee","name":"Caramel Crème Brûlée","line":"Original","type":"Barista Creations","brews":[25,40],"grams":5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":62,"aroma":"Caramel","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-caramel-creme-brulee.webp"},
  {"id":"original-caramelito","name":"Caramelito","line":"Original","type":"Variation","brews":[40],"grams":null,"intensity":6,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":68,"aroma":"Caramel","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-caramelito.webp"},
  {"id":"original-ciocattino","name":"Ciocattino","line":"Original","type":"Variation","brews":[40],"grams":null,"intensity":6,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":68,"aroma":"Chocolate","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-ciocattino.webp"},
  {"id":"original-cocoa-truffle","name":"Cocoa Truffle","line":"Original","type":"Barista Creations","brews":[25,40],"grams":5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":62,"aroma":"Dark chocolate","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-cocoa-truffle.webp"},
  {"id":"original-dharkan","name":"Dharkan","line":"Original","type":"Intenso","brews":[25,40],"grams":5.5,"intensity":11,"bitterness":5,"acidity":1,"body":4,"roast":5,"mg":75,"aroma":"Bitter Cocoa, Cereals","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-dharkan.webp"},
  {"id":"original-dulsao-do-brasil","name":"Dulsão do Brasil","line":"Original","type":"Pure Origin","brews":[40],"grams":null,"intensity":4,"bitterness":2,"acidity":2,"body":2,"roast":2,"mg":84,"aroma":"Sweet cereals","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-dulsao-do-brasil.webp"},
  {"id":"original-ethiopia","name":"Ethiopia","line":"Original","type":"Master Origin","brews":[40,110],"grams":5.7,"intensity":4,"bitterness":2,"acidity":4,"body":2,"roast":2,"mg":65,"aroma":"Fruity-winey","source":"oRoon","year":2019,"archive":true,"ml":40,"alias":"Master Origins","image":"images/ethiopia_originalline.png"},
  {"id":"original-envivo-lungo","name":"Envivo Lungo","line":"Original","type":"Lungo","brews":[110],"grams":5.5,"intensity":9,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":99,"aroma":"Woody","source":"chart4","robusta":true,"archive":true,"ml":110,"image":"images/pods/original-envivo-lungo.webp"},
  {"id":"original-festive-collection-espresso","name":"Festive Collection Espresso","line":"Original","type":"Festive limited edition 2025","brews":[40],"grams":5.8,"intensity":7,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":null,"aroma":"Fruity & cereal","source":"chart4","year":2025,"archive":true,"ml":40,"image":"images/pods/original-festive-collection-espresso.webp"},
  {"id":"original-cinnamon-candied-tamarind","name":"Cinnamon & Candied Tamarind","line":"Original","type":"Festive limited edition 2025","brews":[40,110],"grams":4.9,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":null,"aroma":"Cinnamon & tamarind","source":"chart4","year":2025,"archive":true,"ml":40,"alias":"FC Flav Cinnamon & Candied Tamarind","image":"images/pods/original-cinnamon-candied-tamarind.webp"},
  {"id":"original-sweet-almond-hibiscus","name":"Sweet Almond & Hibiscus","line":"Original","type":"Festive limited edition 2025","brews":[40,110],"grams":4.9,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":null,"aroma":"Almond & hibiscus","source":"chart4","year":2025,"archive":true,"ml":40,"alias":"FC Flav Sweet Almond & Hibiscus","image":"images/pods/original-sweet-almond-hibiscus.webp"},
  {"id":"original-festive-black-espresso","name":"Festive Black Espresso","line":"Original","type":"Festive limited edition","brews":[40],"grams":5.4,"intensity":7,"bitterness":3,"acidity":2,"body":2,"roast":3,"mg":65,"aroma":"Woody & Spicy","source":"chart4","year":2023,"archive":true,"ml":40,"image":"images/pods/original-festive-black-espresso.webp"},
  {"id":"original-filter-style-intense","name":"Filter Style Intense","line":"Original","type":"Barista Creations","brews":[150],"grams":4.8,"intensity":null,"bitterness":2,"acidity":1,"body":1,"roast":5,"mg":60,"aroma":"Roasted & smoky","source":"chart4","year":2023,"archive":true,"ml":150,"image":"images/pods/original-filter-style-intense.webp"},
  {"id":"original-filter-style-mild","name":"Filter Style Mild","line":"Original","type":"Barista Creations","brews":[150],"grams":4.8,"intensity":null,"bitterness":1,"acidity":1,"body":1,"roast":2,"mg":60,"aroma":"Floral & malted cereal","source":"chart4","year":2023,"archive":true,"ml":150,"image":"images/pods/original-filter-style-mild.webp"},
  {"id":"original-forest-almond","name":"Forest Almond","line":"Original","type":"Festive limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":60,"aroma":"Vanilla, almond and fruit","source":"chart4","archive":true,"ml":40,"alias":"Forest Almond Flavor","image":"images/pods/original-forest-almond.webp"},
  {"id":"original-forest-black","name":"Forest Black","line":"Original","type":"Festive limited edition","brews":[40],"grams":5.3,"intensity":7,"bitterness":3,"acidity":2,"body":3,"roast":3,"mg":60,"aroma":"Woody, spicy","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-forest-black.webp"},
  {"id":"original-forest-fruit","name":"Forest Fruit","line":"Original","type":"Festive limited edition","brews":[40],"grams":5.3,"intensity":6,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":null,"aroma":"Woody, spicy","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-forest-fruit.webp"},
  {"id":"original-fortissio-lungo","name":"Fortissio Lungo","line":"Original","type":"Lungo","brews":[110],"grams":6,"intensity":8,"bitterness":3,"acidity":2,"body":3,"roast":4,"mg":85,"aroma":"Sweet cereal, malty toasted","source":"chart4","archive":true,"ml":110,"image":"images/pods/original-fortissio-lungo.webp"},
  {"id":"original-frosted-caramel-nut","name":"Frosted Caramel Nut","line":"Original","type":"Festive limited edition","brews":[40,110],"grams":4.9,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Caramel & Almond","source":"chart4","year":2023,"archive":true,"ml":40,"image":"images/pods/original-frosted-caramel-nut.webp"},
  {"id":"original-galapagos-special-reserve","name":"Galapagos Special Reserve","line":"Original","type":"Pure Origin limited edition","brews":[40],"grams":5.8,"intensity":7,"bitterness":3,"acidity":2,"body":3,"roast":4,"mg":68,"aroma":"Sweet, cereal","source":"chart4","year":2021,"archive":true,"ml":40,"image":"images/pods/original-galapagos-special-reserve.webp"},
  {"id":"original-honduras","name":"Honduras","line":"Original","type":"Master Origin limited edition","brews":[40,110],"grams":5.5,"intensity":8,"bitterness":4,"acidity":2,"body":3,"roast":3,"mg":null,"aroma":"Cereal, cocoa","source":"chart4","year":2022,"archive":true,"ml":40,"image":"images/pods/original-honduras.webp"},
  {"id":"original-il-caffe","name":"Il Caffè","line":"Original","type":"Festive limited edition","brews":[25,40],"grams":5.8,"intensity":13,"bitterness":5,"acidity":1,"body":4,"roast":5,"mg":129,"aroma":"Cereal & woody","source":"chart4","year":2020,"robusta":true,"archive":true,"ml":40,"image":"images/pods/original-il-caffe.webp"},
  {"id":"original-indriya","name":"Indriya","line":"Original","type":"Pure Origin","brews":[25,40],"grams":null,"intensity":10,"bitterness":4,"acidity":3,"body":4,"roast":4,"mg":75,"aroma":"Spicy","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-indriya.webp"},
  {"id":"original-infinitely-espresso","name":"Infinitely Espresso","line":"Original","type":"Festive limited edition","brews":[40],"grams":5.5,"intensity":6,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":70,"aroma":"Fruity & cereal","source":"chart4","year":2022,"archive":true,"ml":40,"image":"images/pods/original-infinitely-espresso.webp"},
  {"id":"original-infinitely-fruity-raspberry","name":"Infinitely Fruity Raspberry","line":"Original","type":"Festive limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":3,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Raspberry & cereal","source":"chart4","year":2022,"archive":true,"ml":40,"image":"images/pods/original-infinitely-fruity-raspberry.webp"},
  {"id":"original-infinitely-gourmet-hazelnut","name":"Infinitely Gourmet Hazelnut","line":"Original","type":"Festive limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":3,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Hazelnut","source":"chart4","year":2022,"archive":true,"ml":40,"image":"images/pods/original-infinitely-gourmet-hazelnut.webp"},
  {"id":"original-jamaica-blue-mountain","name":"Jamaica Blue Mountain","line":"Original","type":"Pure Origin limited edition","brews":[40],"grams":5.2,"intensity":7,"bitterness":3,"acidity":2,"body":3,"roast":4,"mg":62,"aroma":"Pepper, Cinnamon, Nutmeg","source":"chart4","year":2021,"archive":true,"ml":40,"image":"images/jamaica_blue_mountain.png"},
  {"id":"original-la-cumplida-refinada","name":"La Cumplida Refinada","line":"Original","type":"Master Origin","brews":[40,110],"grams":4.8,"intensity":5,"bitterness":2,"acidity":3,"body":3,"roast":2,"mg":57,"aroma":"Candied cherries, pomegranate","source":"chart4","year":2021,"archive":true,"ml":40,"image":"images/pods/original-la-cumplida-refinada.webp"},
  {"id":"original-liminha-over-ice","name":"Liminha Over Ice","line":"Original","type":"Barista Creations limited edition","brews":[40],"grams":5.8,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":72,"aroma":"Lime, mint","source":"chart4","year":2022,"archive":true,"ml":40,"image":"images/pods/original-liminha-over-ice.webp"},
  {"id":"original-linizio-lungo","name":"Linizio Lungo","line":"Original","type":"Lungo","brews":[110],"grams":5.5,"intensity":4,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":72,"aroma":"Cereal","source":"chart4","archive":true,"ml":110,"image":"images/pods/original-linizio-lungo.webp"},
  {"id":"original-milano-intenso","name":"Milano Intenso","line":"Original","type":"Ispirazione limited edition","brews":[25,40],"grams":5.4,"intensity":8,"bitterness":3,"acidity":2,"body":3,"roast":4,"mg":77,"aroma":"Cocoa & cereal","source":"chart4","year":2023,"robusta":true,"archive":true,"ml":40,"image":"images/pods/original-milano-intenso.webp"},
  {"id":"original-millennio","name":"Millennio","line":"Original","type":"Ispirazione limited edition","brews":[25,40],"grams":5.6,"intensity":8,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":75,"aroma":"Spicy and hint of fruit","source":"chart4","year":2021,"archive":true,"ml":40,"image":"images/pods/original-millennio.webp"},
  {"id":"original-novecento","name":"Novecento","line":"Original","type":"Ispirazione limited edition","brews":[25,40],"grams":5.7,"intensity":9,"bitterness":4,"acidity":1,"body":4,"roast":4,"mg":90,"aroma":"Intense with heavy body","source":"chart4","year":2021,"robusta":true,"archive":true,"ml":40,"image":"images/pods/original-novecento.webp"},
  {"id":"original-papua-new-guinea","name":"Papua New Guinea","line":"Original","type":"Master Origin limited edition","brews":[40,110],"grams":5.2,"intensity":5,"bitterness":2,"acidity":3,"body":3,"roast":2,"mg":57,"aroma":"Fruit, jam","source":"chart4","year":2022,"archive":true,"ml":40,"image":"images/papua_new_guinea_originalline.png"},
  {"id":"original-paris-black","name":"Paris Black","line":"Original","type":"Variations 2018","brews":[40],"grams":5.7,"intensity":9,"bitterness":5,"acidity":1,"body":4,"roast":4,"mg":null,"aroma":"Syrup, spicy, woody","source":"chart4","robusta":true,"archive":true,"ml":40,"image":"images/pods/original-paris-black.webp"},
  {"id":"original-peanut-and-roasted-sesame","name":"Peanut and Roasted Sesame","line":"Original","type":"Festive limited edition 2024","brews":[110],"grams":4.9,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Nutty & sesame flavored","source":"chart4","year":2024,"archive":true,"ml":110,"image":"images/pods/original-peanut-and-roasted-sesame.webp"},
  {"id":"original-peru-organic","name":"Peru Organic","line":"Original","type":"Master Origin","brews":[40,110],"grams":5.8,"intensity":6,"bitterness":3,"acidity":4,"body":3,"roast":3,"mg":null,"aroma":"Fruity-vegetables","source":"chart4","year":2021,"archive":true,"ml":40,"image":"images/peru_organic_originalline_1.png"},
  {"id":"original-rosabaya-de-colombia","name":"Rosabaya de Colombia","line":"Original","type":"Pure Origin","brews":[40],"grams":5.5,"intensity":6,"bitterness":3,"acidity":5,"body":3,"roast":3,"mg":64,"aroma":"Fruity-winey","source":"o32","archive":true,"info":"An older release. The label lists caffeine per serving without a volume. The size shown is the recommended brew.","ml":40,"alias":"Discontinued","image":"images/pods/original-rosabaya-de-colombia.webp"},
  {"id":"original-tribute-to-milano","name":"Tribute to Milano","line":"Original","type":"Limited Edition","brews":[25,40],"grams":5.3,"intensity":9,"bitterness":3,"acidity":1,"body":4,"roast":4,"mg":77,"aroma":"Chocolate, hazelnut & fruity","source":"chart4","year":2015,"robusta":true,"archive":true,"ml":40,"image":"images/pods/original-tribute-to-milano.webp"},
  {"id":"original-tribute-to-trieste","name":"Tribute to Trieste","line":"Original","type":"Limited Edition","brews":[25,40],"grams":null,"intensity":9,"bitterness":5,"acidity":1,"body":1,"roast":5,"mg":71,"aroma":"Fruity-cereal","source":"chart4","year":2013,"robusta":true,"archive":true,"ml":40,"image":"images/pods/original-tribute-to-trieste.webp"},
  {"id":"original-unforgettable-espresso","name":"Unforgettable Espresso","line":"Original","type":"Festive limited edition 2024","brews":[40],"grams":5.3,"intensity":8,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":70,"aroma":"Toasted cereal & woody","source":"chart4","year":2024,"robusta":true,"archive":true,"ml":40,"image":"images/pods/original-unforgettable-espresso.webp"},
  {"id":"original-seasonal-delight-spices","name":"Seasonal Delight Spices","line":"Original","type":"Festive limited edition","brews":[40,110],"grams":4.9,"intensity":null,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":60,"aroma":"Festive Citrus & Spice","source":"chart4","year":2023,"archive":true,"ml":40,"image":"images/pods/original-seasonal-delight-spices.webp"},
  {"id":"original-torta-di-nocciole","name":"Torta Di Nocciole","line":"Original","type":"Festive limited edition","brews":[40],"grams":4.9,"intensity":null,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":64,"aroma":"Hazelnut Cake","source":"chart4","year":2020,"archive":true,"ml":40,"image":"images/pods/original-torta-di-nocciole.webp"},
  {"id":"original-umutima-wa-lake-kivu-rwanda","name":"Umutima wa Lake Kivu Rwanda","line":"Original","type":"Pure Origin limited edition","brews":[40,110],"grams":5.5,"intensity":6,"bitterness":2,"acidity":3,"body":2,"roast":2,"mg":66,"aroma":"Bright, juicy fruit","source":"chart4","year":2020,"archive":true,"ml":40,"image":"images/pods/original-umutima-wa-lake-kivu-rwanda.webp"},
  {"id":"original-vanilla-eclair","name":"Vanilla Éclair","line":"Original","type":"Barista Creations","brews":[25,40],"grams":5,"intensity":null,"bitterness":1,"acidity":1,"body":2,"roast":2,"mg":62,"aroma":"Vanilla","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-vanilla-eclair.webp"},
  {"id":"original-vanilio","name":"Vanilio","line":"Original","type":"Variation","brews":[40],"grams":5.3,"intensity":6,"bitterness":3,"acidity":3,"body":3,"roast":3,"mg":68,"aroma":"Vanilla","source":"chart4","archive":true,"ml":40,"image":"images/pods/original-vanilio.webp"},
  {"id":"original-vivalto-lungo","name":"Vivalto Lungo","line":"Original","type":"Lungo","brews":[110],"grams":6,"intensity":4,"bitterness":2,"acidity":2,"body":2,"roast":3,"mg":81,"aroma":"Floral, roasted","source":"chart4","archive":true,"ml":110,"image":"images/pods/original-vivalto-lungo.webp"},
  {"id":"original-vivalto-lungo-decaffeinato","name":"Vivalto Lungo Decaffeinato","line":"Original","type":"Decaffeinato","brews":[110],"grams":5.5,"intensity":4,"bitterness":2,"acidity":2,"body":2,"roast":3,"mg":3,"aroma":"Fruity, floral","source":"o38","archive":true,"info":"An older release, distinct from Tokyo Vivalto Lungo.","ml":110,"alias":"Discontinued","image":"images/pods/original-vivalto-lungo-decaffeinato.webp"},
  {"id":"original-coconut-over-ice","name":"Coconut Over Ice","line":"Original","type":"Barista Creations limited edition","brews":[40],"grams":5.3,"intensity":null,"bitterness":null,"acidity":null,"body":null,"roast":null,"mg":63,"aroma":"Coconut, vanilla","source":"o12","year":2021,"archive":true,"ml":40,"alias":"Coconut Flavour over Ice","image":"images/pods/original-coconut-over-ice.webp"}
];
