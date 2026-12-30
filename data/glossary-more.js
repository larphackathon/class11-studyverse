/* More Nepali meanings for words that the booklet answers use often. Standard Nepali textbook terms only; terms that Nepali classes keep in English are left out. */
(() => {
  const add = (pre, o) => { for (const k in o) { const key = pre ? pre + ':' + k : k; if (!window.GLOSSARY[key]) window.GLOSSARY[key] = o[k]; } };
  add('', {
    work: ['कार्य', 'Force times the distance moved along the force.'],
    constant: ['स्थिरांक', 'A quantity whose value does not change.'],
    dimensions: ['आयाम', 'The powers of mass, length and time in a quantity.'],
    proportional: ['समानुपातिक', 'Two quantities that change by the same factor.'],
    parallel: ['समानान्तर', 'Running side by side, always the same distance apart.'],
    horizontal: ['तेर्सो', 'Level, parallel to the ground.'],
    vertical: ['ठाडो', 'Straight up and down.'],
    surface: ['सतह', 'The outside face of a body.'],
    radius: ['अर्धव्यास', 'Distance from the centre to the edge of a circle or sphere.'],
    thermal: ['तापीय', 'To do with heat.'],
    expansion: ['प्रसार', 'Increase in size on heating.'],
    mirror: ['ऐना', 'A smooth surface that reflects light regularly.'],
    lens: ['लेन्स', 'A piece of glass with curved faces that refracts light.'],
    medium: ['माध्यम', 'The material through which light or a wave travels.'],
    potential: ['विभव', 'Work done per unit charge (or mass) to bring it from infinity.'],
    current: ['विद्युत धारा', 'Charge flowing in each second.']
  });
  add('chemistry', {
    bond: ['बन्धन', 'The force that holds atoms together.'],
    reaction: ['प्रतिक्रिया', 'A change in which new substances are formed.'],
    substance: ['पदार्थ', 'Any kind of matter.'],
    dilute: ['पातलो', 'Containing a small amount of solute.'],
    concentrated: ['गाढा', 'Containing a large amount of solute.'],
    vapour: ['वाष्प', 'The gas form of a substance that is usually liquid.'],
    organic: ['कार्बनिक', 'Compounds of carbon, mainly with hydrogen.']
  });
  add('biology', {
    community: ['समुदाय', 'All the populations living together in one area.'],
    population: ['जनसंख्या', 'All the members of one species in one area.']
  });
  add('', {
    electron: ['इलेक्ट्रोन', 'A tiny negatively charged particle found in every atom.'],
    electric: ['विद्युतीय', 'To do with electric charge or current.'],
    kinetic: ['गतिज', 'To do with motion: kinetic energy is energy of motion, ½mv².'],
    particle: ['कण', 'A very small piece of matter.'],
    equation: ['समीकरण', 'A statement that two expressions are equal.'],
    circuit: ['परिपथ', 'A closed path through which current flows.'],
    nuclear: ['नाभिकीय', 'To do with the nucleus of an atom.'],
    angular: ['कोणीय', 'To do with turning through an angle.'],
    relative: ['सापेक्ष', 'Measured with respect to something else.'],
    motion: ['गति', 'Change of position with time.'],
    quantity: ['परिमाण', 'Anything that can be measured.'],
    liquid: ['तरल (द्रव)', 'Matter with a fixed volume but no fixed shape.'],
    solid: ['ठोस', 'Matter with a fixed shape and volume.'],
    positive: ['धनात्मक', 'Greater than zero, or with a + charge.'],
    negative: ['ऋणात्मक', 'Less than zero, or with a − charge.']
  });
  add('chemistry', {
    molecular: ['आणविक', 'To do with molecules.'],
    atomic: ['परमाणविक', 'To do with atoms.'],
    structure: ['संरचना', 'How the atoms are arranged and joined.'],
    percentage: ['प्रतिशत', 'Parts out of every hundred.'],
    principle: ['सिद्धान्त', 'A basic rule or law.']
  });
  add('biology', {
    cavity: ['गुहा', 'A hollow space inside the body.'],
    segment: ['खण्ड', 'One of a series of similar body parts in a row.'],
    division: ['विभाजन', 'Splitting of one cell into two or more.'],
    female: ['मादा (स्त्री)', 'The sex that makes eggs.']
  });
  /* task 152: words used in the project guides */
  add('', {
    'relative humidity': ['सापेक्ष आर्द्रता', 'The water vapour in the air compared with the most the air could hold at that temperature, as a percentage.'],
    humidity: ['आर्द्रता', 'The amount of water vapour in the air.'],
    'latent heat': ['लीन ताप', 'Heat taken in or given out when a substance changes state, with no change of temperature.'],
    'limiting friction': ['सीमान्त घर्षण', 'The largest friction force, just before a body starts to slide.'],
    'potential divider': ['विभव विभाजक', 'Resistors in series that share a voltage, so one part gets a smaller voltage.'],
    'minimum deviation': ['न्यूनतम विचलन', 'The smallest angle through which a prism turns a ray of light.'],
    'alternative energy': ['वैकल्पिक ऊर्जा', 'Energy from sources other than fossil fuels, such as the sun, water, wind and biogas.']
  });
  /* task 152: words used in the project guides */
  add('chemistry', {
    corrosion: ['क्षयीकरण', 'Slow eating away of a metal by air, water or chemicals.'],
    rusting: ['खिया लाग्नु', 'Corrosion of iron to hydrated iron(III) oxide; it needs both water and oxygen.'],
    adulteration: ['मिसावट', 'Mixing a cheaper or harmful substance into food.'],
    turbidity: ['धमिलोपन', 'Cloudiness of water caused by tiny particles floating in it.'],
    humus: ['ह्युमस (कुहिएको जैविक पदार्थ)', 'Dark organic matter in soil, from decayed plants and animals.'],
    pesticide: ['कीटनाशक विषादी', 'A chemical used to kill pests that harm crops.'],
    hardness: ['पानीको कडापन', 'The property of water that stops soap from lathering, caused by calcium and magnesium salts.'],
    titration: ['अनुमापन', 'Adding one solution to another from a burette to find the volume that just reacts.'],
    catenation: ['शृङ्खलन', 'The power of an element, mainly carbon, to join with itself into long chains.'],
    polymer: ['बहुलक', 'A very large molecule made of many small units joined together.'],
    adsorption: ['अधिशोषण', 'Holding of molecules on the surface of a solid.'],
    chlorination: ['क्लोरिनेसन (क्लोरिनले पानी शुद्ध पार्ने)', 'Adding chlorine to water to kill germs.']
  });
  /* task 152: words used in the project guides */
  add('biology', {
    cryptogam: ['अपुष्प वनस्पति', 'A plant with no flowers or seeds, such as algae, mosses and ferns.'],
    hydrophyte: ['जलीय वनस्पति', 'A plant adapted to live in or on water.'],
    xerophyte: ['मरुद्भिद् (सुख्खा ठाउँको वनस्पति)', 'A plant adapted to live in dry places.'],
    mesophyte: ['समोद्भिद् (सामान्य ठाउँको वनस्पति)', 'A plant of places with a moderate supply of water.'],
    biotechnology: ['जैविक प्रविधि', 'Using living things or their parts to make useful products.'],
    'tissue culture': ['तन्तु संवर्धन', 'Growing new plants from small pieces of tissue on a nutrient medium.'],
    microbe: ['सूक्ष्मजीव', 'A living thing too small to see without a microscope.']
  });
})();
