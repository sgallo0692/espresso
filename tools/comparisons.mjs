// Each comparison answers a different question. Pod IDs are checked at build time.
export default [
  {
    slug:'melozio-caffeine', short:'Melozio, Boost & decaf',
    title:'Nespresso Melozio caffeine by sleeve weight',
    answer:'A 10.8 g Melozio pod has about 145 mg of caffeine in a 230 ml cup. The older 12.5 g capsule lists 170 mg. Melozio Boost is about 200 mg and Melozio Decaffeinato is about 11 mg.',
    ids:'vertuo-melozio vertuo-melozio-boost vertuo-melozio-decaffeinato vertuo-half-caffeinato',
    question:'How can I tell which Melozio I have?',
    tip:'Check the net weight on the box. For a ten-pod sleeve, 108 g means 10.8 g per pod. A 125 g sleeve of regular Melozio is the older 12.5 g version. Two 10.8 g pods add up to about 290 mg, compared with 340 mg for two older pods.',
    related:['stormio-vs-melozio','nespresso-caffeine-changes','nespresso-decaf-caffeine']
  },
  {
    slug:'double-espresso-caffeine',short:'Chiaro, Dolce & Scuro',
    title:'Nespresso double espresso caffeine',
    answer:'In an 80 ml cup, Double Espresso Scuro has about 170 mg of caffeine. Chiaro and Dolce each have 115 mg. Chiaro Decaffeinato has about 3 mg.',
    ids:'vertuo-double-espresso-scuro vertuo-double-espresso-chiaro vertuo-double-espresso-dolce vertuo-double-espresso-chiaro-decaffeinato vertuo-bianco-doppio vertuo-ice-leggero',
    question:'Does one double espresso equal two singles?',
    tip:'Two Voltesso pods give you 80 ml and about 128 mg. That is 13 mg more than Chiaro and 42 mg less than Scuro for the same volume. For a latte, the milk changes the drink size but the amount from the coffee stays the same.',
    related:['bianco-doppio-caffeine','vertuo-espresso-caffeine','iced-nespresso-caffeine']
  },
  {
    slug:'stormio-vs-melozio',short:'Stormio vs. Melozio',
    title:'Stormio vs. Melozio caffeine',
    answer:'Regular Stormio has about 130 mg and Melozio has 145 mg per 230 ml cup in the 10.8 g recipes. Stormio tastes bolder, yet Melozio has 15 mg more caffeine.',
    ids:'vertuo-stormio vertuo-melozio vertuo-stormio-boost vertuo-melozio-boost vertuo-odacio',
    question:'What changes when I choose Boost?',
    tip:'Both Boost varieties list about 200 mg per mug. That adds roughly 70 mg to the 10.8 g Stormio recipe and 55 mg to the 10.8 g Melozio recipe. If you have a 12.5 g sleeve of regular coffee, use the earlier values below.',
    related:['melozio-caffeine','strongest-nespresso-pods','nespresso-caffeine-changes']
  },
  {
    slug:'bianco-doppio-caffeine',short:'Bianco Doppio vs. Forte',
    title:'Bianco Doppio, Piccolo & Forte caffeine',
    answer:'Bianco Doppio has about 85 mg of caffeine per 80 ml double espresso in a 9 g capsule. Bianco Piccolo has 75 mg in 40 ml. Bianco Forte has 160 mg in a 230 ml mug.',
    ids:'vertuo-bianco-doppio vertuo-bianco-piccolo vertuo-bianco-forte vertuo-double-espresso-dolce',
    question:'Which Bianco gives me a stronger latte?',
    tip:'For a more concentrated coffee base, Piccolo has about 1.88 mg per ml versus 1.06 mg per ml for Doppio. For more total caffeine in one capsule, Forte leads the three. Two Piccolo capsules give you 150 mg in 80 ml before adding milk.',
    related:['double-espresso-caffeine','iced-nespresso-caffeine','nespresso-vertuo-caffeine']
  },
  {
    slug:'iced-nespresso-caffeine',short:'Ice Leggero vs. Ice Forte',
    title:'Nespresso iced coffee caffeine',
    answer:'Ice Leggero has about 120 mg in an 80 ml brew. Ice Forte has 161 mg in 230 ml, a difference of 41 mg. Cold Brew Style has about 114 mg in a larger 355 ml serving.',
    ids:'vertuo-ice-leggero vertuo-ice-forte vertuo-cold-brew-style vertuo-sunny-almond-vanilla-over-ice vertuo-pistachio-vanilla-over-ice vertuo-coconut-vanilla-over-ice original-athens-freddo-intenso original-freddo-delicato',
    question:'Does melting ice reduce the amount of caffeine?',
    tip:'Ice dilutes the drink. If you finish it, you still get the caffeine from the full brew. For example, adding 120 ml of milk to an 80 ml Ice Leggero brings the volume to 200 ml while the coffee still contributes about 120 mg.',
    related:['double-espresso-caffeine','bianco-doppio-caffeine','nespresso-flavored-pods']
  },
  {
    slug:'vertuo-espresso-caffeine',short:'Altissio, Diavolitto & Voltesso',
    title:'Vertuo espresso caffeine per shot',
    answer:'A 40 ml Vertuo espresso ranges from 64 mg for Voltesso to 140 mg for Il Caffè in this comparison. Altissio has about 100 mg and Diavolitto has 135 mg.',
    ids:'vertuo-voltesso vertuo-orafio vertuo-altissio vertuo-diavolitto vertuo-il-caffe vertuo-altissio-decaffeinato',
    question:'Can a single shot have more caffeine than a double?',
    tip:'Yes. One Diavolitto has about 20 mg more than one 80 ml Double Espresso Chiaro. If you make two shots of Altissio with separate pods, the total is about 200 mg. Check the weight if you have older sleeves.',
    related:['double-espresso-caffeine','strongest-nespresso-pods','nespresso-vertuo-caffeine']
  },
  {
    slug:'fortado-caffeine',short:'Fortado & Gran Lungo',
    title:'Fortado and Vertuo Gran Lungo caffeine',
    answer:'The 8.4 g version of Fortado lists about 125 mg of caffeine per 150 ml cup. The 10 g version lists 195 mg. Fortado Decaffeinato has about 7 mg.',
    ids:'vertuo-fortado vertuo-fortado-decaffeinato vertuo-arondio vertuo-inizio vertuo-costa-rica vertuo-ethiopia',
    question:'Why do Fortado charts disagree?',
    tip:'The difference between the two Fortado recipes is 70 mg per cup. A ten-pod sleeve marked 84 g corresponds to the 125 mg figure. For a similarly sized coffee with a lighter taste, Inizio is within 5 mg of the 8.4 g Fortado.',
    related:['nespresso-caffeine-changes','nespresso-decaf-caffeine','nespresso-vertuo-caffeine']
  },
  {
    slug:'nespresso-original-espresso-caffeine',short:'Kazaar, Napoli & Arpeggio',
    title:'Kazaar, Napoli, Ristretto & Arpeggio caffeine',
    answer:'Brewed as 25 ml ristrettos, Palermo Kazaar has about 113 mg of caffeine, Napoli 109 mg, Ristretto Italiano 75 mg and Firenze Arpeggio 63 mg.',
    ids:'original-palermo-kazaar original-napoli original-ristretto-italiano original-firenze-arpeggio original-arpeggio-extra original-firenze-arpeggio-decaffeinato',
    question:'Which Original pod has the highest intensity?',
    tip:'Napoli scores 13 out of 13 for taste intensity. Kazaar scores 12 and has about 4 mg more caffeine at the listed ristretto size. If you brew Kazaar as a 40 ml espresso, Nespresso also quotes about 120 mg for that longer pour.',
    related:['nespresso-original-caffeine','nespresso-lungo-caffeine','strongest-nespresso-pods']
  },
  {
    slug:'nespresso-lungo-caffeine',short:'Original lungo pods',
    title:'Nespresso Original lungo caffeine',
    answer:'For 110 ml lungos, Cape Town Envivo has about 110 mg, Buenos Aires 93 mg, Tokyo Vivalto 82 mg, Stockholm Fortissio 80 mg, Vienna Linizio 75 mg and Shanghai 60 mg.',
    ids:'original-cape-town-envivo-lungo original-buenos-aires-lungo original-tokyo-vivalto-lungo original-stockholm-fortissio-lungo original-vienna-linizio-lungo original-shanghai-lungo',
    question:'Does a longer coffee mean more caffeine?',
    tip:'A 110 ml Shanghai Lungo has about the same amount of caffeine as a 40 ml Volluto. Cape Town Envivo adds 50 mg compared with Shanghai at the same cup size. Use the sleeve weight to distinguish the two Shanghai recipes.',
    related:['nespresso-original-espresso-caffeine','nespresso-original-caffeine','fortado-caffeine']
  },
  {
    slug:'nespresso-flavored-pods',short:'Vanilla, caramel & hazelnut',
    title:'Flavored Nespresso pods by caffeine',
    answer:'Sweet Vanilla, Golden Caramel, Roasted Hazelnut and Rich Chocolate each list about 140 mg in a 230 ml Vertuo mug. Original Vaniglia, Caramello and Nocciola list 56 mg in a 110 ml lungo.',
    ids:'vertuo-sweet-vanilla vertuo-golden-caramel vertuo-roasted-hazelnut vertuo-rich-chocolate vertuo-sweet-vanilla-decaffeinato original-vaniglia original-caramello original-nocciola original-cioccolatino',
    question:'How do I compare similar flavors across machines?',
    tip:'Check the machine line before the flavor. A Sweet Vanilla mug has two and a half times the caffeine of one Vaniglia lungo. For a decaf vanilla mug, Sweet Vanilla Decaffeinato has about 3 mg.',
    related:['iced-nespresso-caffeine','nespresso-decaf-caffeine','nespresso-caffeine-changes']
  },
  {
    slug:'half-caffeinato-caffeine',short:'Half Caffeinato vs. decaf',
    title:'How much caffeine is in Half Caffeinato?',
    answer:'One Vertuo Half Caffeinato pod contains about 83 mg in a 230 ml mug. That is 62 mg less than the 10.8 g version of regular Melozio and 72 mg more than Melozio Decaffeinato.',
    ids:'vertuo-half-caffeinato vertuo-melozio vertuo-melozio-decaffeinato vertuo-solelio vertuo-sweet-vanilla-decaffeinato',
    question:'How much is in two half-caf pods?',
    tip:'Two Half Caffeinato pods total about 166 mg in 460 ml. For a single 230 ml mug, mixing half a brewed cup of regular Melozio with half a cup of its decaf equivalent gives about 78 mg using the amounts above.',
    related:['melozio-caffeine','nespresso-decaf-caffeine','nespresso-vertuo-caffeine']
  }
];
