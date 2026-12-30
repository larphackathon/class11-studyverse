/* Task 267: the parts of every chapter in the order of the textbook's list of contents. Loaded after all lessons. Parts the book does not have stand next to their nearest relative.
   Two exceptions on purpose: vectors/resolve stays before products, and m-derivative keeps first principles before the rules, because the later parts use them. */
Object.entries({
  /* Physics */
  'physical-quantities': 'units writing instruments dimensions analysis convert derive constants limits precision sigfig estimate errors',
  equations: 'terms suvat fall relative river projhoriz projectile range tower problems',
  dynamics: 'newton fbd momentum lift conserve moments balance com friction incline frictionuse',
  'work-energy': 'work variable energy theorem conservation power massenergy forces collisions inelastic',
  gravitation: 'law gvalue variation field potential escape satellites kinds geo energy gps centre',
  elasticity: 'stress hooke spring moduli experiment energy wires poisson graph materials uses',
  'thermal-expansion': 'solids effects density pullinger differential force liquids dulong',
  'quantity-of-heat': 'capacity calorimetry cooling liquid mechanical latent measure mixing boiling triple',
  refraction: 'laws index shift depth tir uses sky',
  prisms: 'deviation minimum measure small grazing reflecting',
  lenses: 'image formula displacement maker visual power liquid',
  dispersion: 'spectrum power pure aberration achromat spherical scatter',
  'electric-charges': 'charge charging theories surface coulomb multiple',
  'electric-field': 'field lines several dipole gauss apply uniform',
  'electric-potential': 'potential system difference gradient equipotential',
  'dc-circuits': 'drift ohm iv combination devices divider power emf',
  'recent-trends': 'particles families leptons quarks contents stars quasars universe dark',
  /* Chemistry */
  foundation: 'scope words masses valency formulas equations percent',
  'states-of-matter': 'kinetic laws partial diffusion ideal real liquids surface liquid-crystals solids crystals polymorphism',
  equilibrium: 'physical dynamic constant importance chatelier industry',
  'organic-basics': 'carbon separate unique classes groups series formulas petroleum fuel',
  hydrocarbons: 'alkanes alkanereactions alkenes additions ozonolysis alkynes alkynereactions tests physical kolbe conversions',
  'applied-basics': 'industry stages money cashflow plant batch environment',
  /* Biology */
  biomolecules: 'carbs proteins lipids nucleic enzymes water',
  cell: 'two-kinds wall cover mito plastids organelles ribosome nucleus chromosomes cilia',
  fungi: 'domains naming flora fungi classes mucor-yeast yeast mushroom uses lichen',
  conservation: 'diversity methods protected wetlands wildlife iucn endangered',
  /* Computer */
  'comp-intro': 'what applications history gen-detail units types classes mobile',
  'number-system': 'systems from-decimal to-decimal groups binary-sums mul-div complements',
  office: 'suite word-more slides-more sheet sheet-more database domain',
  programming: 'languages levels errors design flowcharts control codes',
  'c-basics': 'features structure words types constants scope statements operators ops-more io formulas',
  css: 'rule three selectors look box cascade page',
  security: 'cia crime malware spam more-threats protect',
  'cyber-law': 'society ip signature law areas borders policy ict-impact',
  /* Mathematics */
  'm-series': 'basics ap approofs gp hp means infinite special',
  'm-curves': 'tests symmetry periodic monotonic transform sketch quadratic rational waves explog',
  'm-derivative': 'first algfirst trigfirst invfirst expfirst differentiable rules chain implicit special inversetrig geometry',
  'm-dynamics': 'uniform gravity incline problems',
  /* Nepali */
  'n-shabda': 'kosh koshabhyas bhandar srot srotbistar mul',
  'n-rupayan': 'koti linga lingabistar adar vachanpurush karak sangati abhyas',
  'n-vakya': 'karan uddeshya vistarabhyas kalpaksha bhavvachya kathanbistar',
  'n-pratibedan': 'tippani pratibedan prakar karyakram ghatana pratikriya abhivyakti abhivyaktinamuna',
  'n-vyavaharik': 'dhancha namuna chithi sampadak vivaran nimantranasuchana models dainiki chinari jokhaj'
}).forEach(([t, ids]) => ORDER(t, ids.split(' ')));
/* the lesson part that answers a question, named by hand where matching by words finds no clear winner (mistake notebook links) */
window.QLINK = { 'n-samas-q10': 'dvitva', 'n-varna-q9': 'sthan', 'n-vakya-q6': 'uddeshya', 'n-nibandha-q5': 'sanrachana' };
