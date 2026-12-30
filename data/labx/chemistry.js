/* Full practical write-ups for Chemistry: aim, apparatus, procedure, sample readings, calculation, result, errors and more viva. */
LABX('chemistry', {
  'Separate NaCl, sand and camphor': {
    aim: 'To separate a mixture of sodium chloride, sand and camphor and to find the percentage of each component recovered.',
    app: ['China dish', 'Glass funnel and cotton', 'Beakers and glass rod', 'Filter paper and funnel stand', 'Tripod, wire gauze and burner', 'Balance', 'Mixture of NaCl, sand and camphor'],
    steps: [
      'Weigh about 5 g of the dry mixture and place it in a clean china dish.',
      'Cover the mixture with an inverted funnel and place the dish on a wire gauze.',
      'Warm the dish until no more white fumes of camphor rise from the mixture.',
      'Cool, scrape the camphor from the inner side of the funnel and weigh it.',
      'Transfer the residue to a beaker, add about 20 mL of water and stir to dissolve the salt.',
      'Filter the mixture and wash the sand on the filter paper with a little water.',
      'Dry the sand and weigh it.',
      'Evaporate the filtrate in a weighed dish until crystals appear, cool, dry the salt and weigh it.'
    ],
    table: [['Component', 'Method of separation', 'Mass recovered (g)', 'Percentage of mixture'], [['Camphor', 'Sublimation', '1.38', '27.6'], ['Sand', 'Filtration', '1.46', '29.2'], ['Sodium chloride', 'Crystallisation of filtrate', '1.92', '38.4']]],
    calc: ['Mass of mixture taken = 5.00 g', ['steps', ['% of camphor = {1.38//5.00} × 100 = 27.6%', '% of sand = {1.46//5.00} × 100 = 29.2%', '% of sodium chloride = {1.92//5.00} × 100 = 38.4%', 'Total mass recovered = 1.38 + 1.46 + 1.92 = 4.76 g', 'Loss = 5.00 − 4.76 = 0.24 g, which is 4.8% of the mixture']]],
    result: 'The three components were separated. The mixture gave 27.6% camphor, 29.2% sand and 38.4% sodium chloride, with a loss of 4.8%.',
    err: ['Some camphor vapour escapes into the air before it condenses.', 'A little salt solution stays in the sand and filter paper.', 'Sand or salt is left sticking to the dish and glass rod during transfer.', 'The products may still be moist when weighed.'],
    viva: [['What is sublimation?', 'The direct change of a solid into vapour on heating, and of the vapour back into solid on cooling.'], ['On what property is filtration based here?', 'Sand is insoluble in water but sodium chloride is soluble.'], ['What is the filtrate?', 'The clear liquid that passes through the filter paper. Here it is salt solution.'], ['Is this separation a physical or a chemical change?', 'Physical, because no new substance is formed.']]
  },
  'Fractional crystallisation of ~KNO3~ and NaCl': {
    aim: 'To separate potassium nitrate from a mixture of ~KNO3~ and NaCl by fractional crystallisation.',
    app: ['Two beakers (100 mL)', 'Glass rod', 'Thermometer', 'Funnel and filter paper', 'Tripod, wire gauze and burner', 'Balance and measuring cylinder', '~KNO3~ (15 g) and NaCl (3 g)', 'Distilled water and ice-cold water'],
    steps: [
      'Weigh 15 g of ~KNO3~ and 3 g of NaCl and mix them in a beaker.',
      'Measure 15 mL of distilled water and add it to the mixture.',
      'Heat to about 80 °C and stir until all the solid dissolves.',
      'Filter the hot solution into a clean beaker to remove any insoluble matter.',
      'Allow the filtrate to cool to 20 °C and watch the crystals form.',
      'Filter off the crystals and keep the mother liquor separately.',
      'Wash the crystals with a very small amount of ice-cold water.',
      'Dry the crystals between filter papers and weigh them.'
    ],
    table: [['Temperature of solution', 'Observation', 'Inference'], [['80 °C', 'Clear colourless solution', 'Both salts are dissolved'], ['50 °C', 'Needle-shaped crystals begin to grow', 'Solution has become saturated with ~KNO3~'], ['20 °C', 'Large mass of long needles; 9.40 g after drying', '~KNO3~ crystallises out'], ['Mother liquor', 'Gives a white precipitate with ~AgNO3~', 'NaCl remains in solution']]],
    calc: ['Water used = 15 g. Solubility of ~KNO3~ at 20 °C is about 31.6 g per 100 g of water.', ['steps', ['~KNO3~ that stays dissolved = 31.6 × 15 ÷ 100 = 4.74 g', '~KNO3~ expected as crystals = 15.00 − 4.74 = 10.26 g', 'Percentage of expected yield = {9.40//10.26} × 100 = 91.6%']]],
    result: 'Pure ~KNO3~ crystals (9.40 g, about 91.6% of the expected mass) were separated and NaCl remained in the mother liquor.',
    err: ['Some ~KNO3~ crystallises on the filter paper and funnel during hot filtration.', 'Washing dissolves a part of the crystals.', 'Water lost by evaporation on heating changes the amount that stays dissolved.', 'Mother liquor trapped between the crystals carries NaCl with it.'],
    viva: [['What is fractional crystallisation?', 'The separation of dissolved solids that differ in solubility by crystallising them one at a time.'], ['Why does NaCl not crystallise on cooling here?', 'Its solubility hardly changes with temperature and the solution is not saturated with it.'], ['How can the crystals be made purer?', 'By dissolving them in the least hot water and crystallising again (recrystallisation).'], ['What happens if the solution is cooled very quickly?', 'Small crystals form that trap more impurities.']]
  },
  'Water of crystallisation of a hydrated salt': {
    aim: 'To determine the number of molecules of water of crystallisation in hydrated copper sulphate.',
    app: ['Crucible with lid', 'Crucible tongs', 'Pipe-clay triangle and tripod', 'Burner', 'Desiccator', 'Chemical balance', 'Hydrated copper sulphate'],
    steps: [
      'Heat a clean crucible with its lid, cool it in a desiccator and weigh it.',
      'Put about 2.5 g of powdered hydrated copper sulphate in the crucible and weigh again.',
      'Place the crucible on the pipe-clay triangle with the lid slightly open.',
      'Heat gently at first, then more strongly until the blue salt turns white.',
      'Cool the covered crucible in a desiccator and weigh it.',
      'Heat again for 5 minutes, cool and weigh.',
      'Repeat until the last two masses are almost equal.',
      'Calculate the masses of the dry salt and of the water lost.'
    ],
    table: [['S.N.', 'Weighing', 'Mass (g)'], [['1', 'Empty crucible + lid', '24.350'], ['2', 'Crucible + lid + hydrated salt', '26.847'], ['3', 'After first heating', '26.000'], ['4', 'After second heating', '25.946'], ['5', 'After third heating (constant)', '25.945']]],
    calc: ['~CuSO4~ = 159.5 g/mol and ~H2O~ = 18 g/mol.', ['steps', ['Mass of hydrated salt = 26.847 − 24.350 = 2.497 g', 'Mass of dry salt = 25.945 − 24.350 = 1.595 g', 'Mass of water lost = 26.847 − 25.945 = 0.902 g', 'Moles of ~CuSO4~ = 1.595 ÷ 159.5 = 0.0100 mol', 'Moles of ~H2O~ = 0.902 ÷ 18 = 0.0501 mol', 'n = 0.0501 ÷ 0.0100 = 5.01 ≈ 5']]],
    result: 'The number of molecules of water of crystallisation was found to be 5 (standard value 5), so the formula is ~CuSO4·5H2O~.',
    err: ['Too strong heating decomposes ~CuSO4~ into black CuO and gives a high value.', 'Too little heating leaves some water in the salt and gives a low value.', 'The starting salt may have lost some water on standing or may be damp.', 'A hot crucible weighed on the balance sets up air currents and gives a wrong mass.'],
    viva: [['What is water of crystallisation?', 'The fixed number of water molecules joined with one formula unit of a salt in its crystal.'], ['How can white anhydrous ~CuSO4~ be used?', 'To test for water, because it turns blue.'], ['Is the loss of water reversible here?', 'Yes. Adding water gives blue hydrated copper sulphate again.'], ['Name another hydrated salt and its formula.', 'Washing soda, ~Na2CO3·10H2O~.']]
  },
  'Volume of 1 mole of hydrogen at NTP': {
    aim: 'To determine the volume occupied by one mole of hydrogen gas at NTP.',
    app: ['Eudiometer tube (50 mL)', 'Large beaker or trough and tall jar of water', 'Magnesium ribbon', 'Sandpaper', 'Fine copper wire', 'Dilute HCl', 'Thermometer and barometer', 'Chemical balance'],
    steps: [
      'Clean a piece of magnesium ribbon with sandpaper and weigh it (about 0.04 g).',
      'Tie the ribbon in a loose cage of copper wire fixed to a cork or the mouth of the tube.',
      'Pour about 10 mL of dilute HCl into the eudiometer and carefully fill the rest with water.',
      'Insert the magnesium, close the mouth with a finger and invert the tube into the trough of water.',
      'Wait until the magnesium dissolves completely and tap the tube to free the bubbles.',
      'Transfer the tube to a tall jar and make the water levels inside and outside equal.',
      'Read the volume of gas, the room temperature and the atmospheric pressure.',
      'Repeat the experiment with two more weighed pieces.'
    ],
    table: [['S.N.', 'Mass of Mg (g)', 'Volume of ~H2~ (mL)', 'Temperature (K)', 'P_{atm} (mm Hg)'], [['1', '0.0360', '38.4', '298', '750'], ['2', '0.0380', '40.5', '298', '750'], ['3', '0.0400', '42.6', '298', '750']]],
    calc: ['These sample readings take the air pressure as 750 mm Hg. Use your own barometer reading: in Kathmandu it is only about 645 mm Hg. Vapour pressure of water at 25 °C = 23.8 mm Hg, so P_1 = 750 − 23.8 = 726.2 mm Hg. Atomic mass of Mg = 24.', ['steps', ['Trial 3: V_2 = {726.2 × 42.6 × 273//760 × 298} = 37.29 mL', 'Moles of ~H2~ = moles of Mg = 0.0400 ÷ 24 = 0.001667 mol', 'Molar volume = 37.29 ÷ 0.001667 = 22 370 mL = 22.37 L', 'Trial 1 gives 22.41 L and trial 2 gives 22.39 L', 'Mean = (22.41 + 22.39 + 22.37) ÷ 3 = 22.39 L']]],
    result: 'The volume of 1 mole of hydrogen at NTP was found to be 22.39 L (standard value 22.4 L).',
    err: ['Some hydrogen escapes while the tube is being inverted.', 'A small piece of magnesium floats up and stays unreacted.', 'The temperature of the gas may differ from the room temperature because the reaction gives out heat.', 'A very small mass of magnesium has a large percentage weighing error.'],
    viva: [['State Dalton’s law of partial pressures.', 'The total pressure of a mixture of non-reacting gases is the sum of their partial pressures.'], ['What is aqueous tension?', 'The pressure of water vapour in equilibrium with water at a given temperature.'], ['What is molar volume?', 'The volume of one mole of a gas. At NTP it is 22.4 L.'], ['Why is copper wire not attacked by dilute HCl?', 'Copper is below hydrogen in the reactivity series.'], ['What are NTP conditions?', '273 K (0 °C) and 760 mm Hg (1 atm).']]
  },
  'Precipitation and complex reactions': {
    aim: 'To carry out precipitation and complex formation reactions and to record the colours of the products.',
    app: ['Test tubes and stand', 'Droppers', 'Burner and test tube holder', 'Solutions of ~CuSO4~, ~FeSO4~, ~FeCl3~, ~BaCl2~, ~K2CrO4~, ~AgNO3~', 'NaOH and ~NH4OH~ solutions', '~K4[Fe(CN)6]~ solution and dilute ~H2SO4~'],
    steps: [
      'Take 2 mL of ~CuSO4~ solution in a test tube, add NaOH drop by drop and then warm it.',
      'To another portion of ~CuSO4~ add ammonia solution drop by drop and then in excess.',
      'Add ammonia solution to ~FeCl3~ solution and note the colour of the precipitate.',
      'Add NaOH solution to freshly prepared ~FeSO4~ solution.',
      'Add ~AgNO3~ solution to ~K2CrO4~ solution.',
      'Add ~BaCl2~ solution to dilute ~H2SO4~.',
      'Add a few drops of potassium ferrocyanide solution to ~FeCl3~ solution.',
      'Record each observation and write the equation.'
    ],
    table: [['Experiment', 'Observation', 'Inference'], [['~CuSO4~ + NaOH, then heat', 'Blue precipitate that turns black', '~Cu(OH)2~ changes to CuO'], ['~CuSO4~ + excess ~NH4OH~', 'Precipitate dissolves to a deep blue solution', 'Complex ~[Cu(NH3)4]SO4~'], ['~FeCl3~ + ~NH4OH~', 'Reddish brown precipitate', '~Fe(OH)3~'], ['~FeSO4~ + NaOH', 'Dirty green precipitate', '~Fe(OH)2~'], ['~K2CrO4~ + ~AgNO3~', 'Brick red precipitate', '~Ag2CrO4~'], ['~BaCl2~ + dilute ~H2SO4~', 'White precipitate', '~BaSO4~'], ['~FeCl3~ + ~K4[Fe(CN)6]~', 'Deep blue colour or precipitate', 'Prussian blue']]],
    calc: ['Other equations:', ['list', ['~Cu(OH)2 → CuO + H2O~ (on heating)', '~CuSO4 + 4NH3 → [Cu(NH3)4]SO4~', '~FeSO4 + 2NaOH → Fe(OH)2 + Na2SO4~', '~BaCl2 + H2SO4 → BaSO4 + 2HCl~', '~4FeCl3 + 3K4[Fe(CN)6] → Fe4[Fe(CN)6]3 + 12KCl~']], 'Ionic equations:', ['list', ['~Cu^2+ + 2OH^- → Cu(OH)2~', '~Fe^3+ + 3OH^- → Fe(OH)3~', '~2Ag^+ + CrO4^2- → Ag2CrO4~', '~Ba^2+ + SO4^2- → BaSO4~']]],
    result: 'The precipitates and complexes were formed with their characteristic colours.',
    err: ['Old ~FeSO4~ solution contains ~Fe^3+~ and gives a brownish precipitate instead of green.', 'Dirty tubes or mixed-up droppers give false colours.', 'Too concentrated solutions make the colours look too dark to judge.', 'Adding excess reagent at once hides the first precipitate.'],
    viva: [['What is a precipitation reaction?', 'A reaction in which an insoluble solid is formed when two solutions are mixed.'], ['What is a complex ion?', 'An ion in which a central metal ion is joined to molecules or ions by coordinate bonds.'], ['What is the ligand in ~[Cu(NH3)4]^2+~?', 'Ammonia. It donates a lone pair to ~Cu^2+~.'], ['Why does ~Fe(OH)2~ turn brown in air?', 'It is oxidised to ~Fe(OH)3~.'], ['When does a precipitate form?', 'When the ionic product is greater than the solubility product.']]
  },
  'Neutralise NaOH with HCl and recover NaCl': {
    aim: 'To neutralise sodium hydroxide solution with hydrochloric acid and to recover solid sodium chloride.',
    app: ['Burette and stand', 'Pipette (20 mL)', 'Conical flask', 'White tile', 'China dish', 'Tripod, wire gauze and burner', '1 M HCl, NaOH solution (about 1 M) and phenolphthalein'],
    steps: [
      'Rinse and fill the burette with 1 M HCl and note the initial reading.',
      'Pipette 20 mL of NaOH solution into a clean conical flask.',
      'Add 2 drops of phenolphthalein. The solution turns pink.',
      'Run in acid while swirling until the pink colour just disappears, and note the reading.',
      'Repeat until two readings agree.',
      'Take another 20 mL of NaOH and add the same volume of acid without any indicator.',
      'Evaporate the solution in a weighed china dish slowly until dry.',
      'Cool, weigh the dish with the salt and find the mass of NaCl.'
    ],
    table: [['S.N.', 'Volume of NaOH (mL)', 'Initial reading (mL)', 'Final reading (mL)', 'Volume of HCl (mL)'], [['1', '20.0', '0.0', '19.6', '19.6'], ['2', '20.0', '19.6', '39.1', '19.5'], ['3', '20.0', '0.0', '19.5', '19.5']]],
    calc: ['Concordant volume of HCl = 19.5 mL. Mass of NaCl recovered = 1.10 g.', ['steps', ['Molarity of NaOH = M_{acid}V_{acid} ÷ V_{base} = 1.0 × 19.5 ÷ 20.0 = 0.975 M', 'Moles of NaCl = moles of HCl = 1.0 × 19.5 ÷ 1000 = 0.0195 mol', 'Theoretical mass = 0.0195 × 58.5 = 1.14 g', 'Percentage yield = {1.10//1.14} × 100 = 96.5%']]],
    result: 'NaOH was neutralised by 19.5 mL of 1 M HCl and 1.10 g of NaCl was recovered (theoretical 1.14 g).',
    err: ['The end point is overshot by adding the last drops too fast.', 'An air bubble in the burette tip changes the volume read.', 'NaOH absorbs ~CO2~ from the air, so its strength changes.', 'The salt may hold some moisture when it is weighed.'],
    viva: [['What is neutralisation?', 'The reaction of an acid with a base to give salt and water.'], ['What type of salt is NaCl and what is the pH of its solution?', 'A normal salt of a strong acid and strong base. Its pH is about 7.'], ['Why is a white tile used?', 'To see the colour change clearly.'], ['Is neutralisation exothermic?', 'Yes. About 57.3 kJ of heat is given out per mole of water formed from a strong acid and strong base.']]
  },
  'Equivalent weight of magnesium by hydrogen displacement': {
    aim: 'To determine the equivalent weight of magnesium by the hydrogen displacement method.',
    app: ['Eudiometer tube', 'Trough and tall jar of water', 'Magnesium ribbon', 'Sandpaper', 'Fine copper wire', 'Dilute HCl', 'Thermometer and barometer', 'Chemical balance'],
    steps: [
      'Clean the magnesium ribbon and weigh a piece of about 0.04 g.',
      'Wrap it loosely in copper wire so that it cannot float away.',
      'Put dilute HCl in the eudiometer and fill it completely with water.',
      'Place the magnesium at the mouth and invert the tube into the trough of water.',
      'Wait until the metal dissolves and the gas cools to room temperature.',
      'Equalise the water levels and read the volume of hydrogen.',
      'Note the temperature and pressure and repeat with two more pieces.',
      'Convert each volume to NTP and calculate the equivalent weight.'
    ],
    table: [['S.N.', 'Mass of Mg (g)', 'Volume of ~H2~ (mL)', 'Temperature (K)', 'P_{atm} (mm Hg)'], [['1', '0.0360', '38.5', '300', '750'], ['2', '0.0380', '40.6', '300', '750'], ['3', '0.0400', '42.8', '300', '750']]],
    calc: ['These sample readings take the air pressure as 750 mm Hg. Use your own barometer reading: in Kathmandu it is only about 645 mm Hg. Vapour pressure of water at 27 °C = 26.7 mm Hg, so dry gas pressure = 750 − 26.7 = 723.3 mm Hg.', ['steps', ['Trial 3: V at NTP = {723.3 × 42.8 × 273//760 × 300} = 37.07 mL', 'E = {0.0400 × 11 200//37.07} = 12.09', 'Trial 1: E = 12.09 and trial 2: E = 12.10', 'Mean E = (12.09 + 12.10 + 12.09) ÷ 3 = 12.09', 'Percentage error = {12.09 − 12//12} × 100 = 0.75%']]],
    result: 'The equivalent weight of magnesium was found to be 12.09 (standard value 12).',
    err: ['An oxide layer left on the ribbon makes the volume low and the equivalent weight high.', 'Hydrogen is lost while the tube is inverted.', 'Air dissolved in the water comes out and adds to the gas volume.', 'The barometer or thermometer may be read wrongly.'],
    viva: [['Define equivalent weight of a metal.', 'The mass of the metal that displaces 1.008 g of hydrogen, or combines with 8 g of oxygen.'], ['How is equivalent weight related to atomic weight?', 'Equivalent weight = atomic weight ÷ valency.'], ['Can this method be used for copper?', 'No. Copper does not displace hydrogen from dilute acid.'], ['What is the volume of 1 g equivalent of hydrogen at NTP?', '11.2 L']]
  },
  'Solubility of a salt at room temperature': {
    aim: 'To determine the solubility of sodium chloride in water at room temperature.',
    app: ['Beaker and glass rod', 'Funnel and dry filter paper', 'China dish', 'Thermometer', 'Tripod, wire gauze or water bath and burner', 'Balance', 'Sodium chloride and distilled water'],
    steps: [
      'Take about 25 mL of distilled water in a beaker.',
      'Add NaCl little by little with stirring until some solid remains undissolved.',
      'Stir for a few more minutes and let the solution stand. Note its temperature.',
      'Weigh a clean dry china dish.',
      'Filter the saturated solution through a dry filter paper into the dish.',
      'Weigh the dish with the solution.',
      'Evaporate to dryness gently, preferably on a water bath.',
      'Cool, weigh the dish with the dry salt and heat again until the mass is constant.'
    ],
    table: [['S.N.', 'Empty dish (g)', 'Dish + solution (g)', 'Dish + dry salt (g)', 'Temperature (°C)'], [['1', '35.20', '49.00', '38.85', '25'], ['2', '34.80', '48.45', '38.41', '25'], ['3', '36.10', '49.75', '39.69', '25']]],
    calc: ['Mass of salt = (dish + salt) − dish. Mass of water = (dish + solution) − (dish + salt).', ['steps', ['Trial 1: salt = 3.65 g, water = 10.15 g, solubility = {3.65//10.15} × 100 = 35.96', 'Trial 2: salt = 3.61 g, water = 10.04 g, solubility = 35.96', 'Trial 3: salt = 3.59 g, water = 10.06 g, solubility = 35.69', 'Mean = (35.96 + 35.96 + 35.69) ÷ 3 = 35.87 g per 100 g of water']]],
    result: 'The solubility of NaCl at 25 °C was found to be 35.9 g per 100 g of water (standard value about 36 g).',
    err: ['The solution may not be fully saturated if stirring time is short.', 'Water evaporates during filtration and weighing.', 'The temperature changes while the solution is being prepared.', 'Salt crystals left moist give a high mass of salt.'],
    viva: [['Define solubility.', 'The mass of solute in grams that saturates 100 g of solvent at a given temperature.'], ['What is a supersaturated solution?', 'One that holds more solute than a saturated solution at the same temperature.'], ['What is a solubility curve?', 'A graph of solubility against temperature.'], ['Why is a dry filter paper used?', 'Water in a wet paper would dilute the saturated solution.']]
  },
  'Relative surface tension by drop count': {
    aim: 'To determine the surface tension of ethanol relative to water by the drop number method.',
    app: ['Stalagmometer', 'Rubber tube with pinch cock', 'Stand and clamp', 'Beakers', 'Thermometer', 'Ethanol and distilled water', 'Chromic acid for cleaning'],
    steps: [
      'Clean the stalagmometer, rinse it with distilled water and dry it.',
      'Clamp it vertically and suck distilled water up to above the upper mark.',
      'Control the flow with the pinch cock so that drops fall slowly.',
      'Count the drops formed while the liquid falls from the upper mark to the lower mark.',
      'Repeat three times and take the mean.',
      'Rinse with ethanol or dry the stalagmometer.',
      'Count the drops for the same volume of ethanol in the same way.',
      'Note the temperature and calculate using the densities.'
    ],
    table: [['S.N.', 'Drops of water (n_1)', 'Drops of ethanol (n_2)', 'Temperature (°C)'], [['1', '30', '78', '25'], ['2', '30', '78', '25'], ['3', '30', '78', '25']]],
    calc: ['Let water be liquid 1 and ethanol liquid 2. d_1 = 0.997 g/mL, d_2 = 0.789 g/mL, γ_1 = 72.0 mN/m at 25 °C.', ['steps', ['{γ_2//γ_1} = {n_1d_2//n_2d_1}', '{γ_2//γ_1} = {30 × 0.789//78 × 0.997} = 0.304', 'γ_2 = 0.304 × 72.0 = 21.9 mN/m']]],
    result: 'The relative surface tension of ethanol was 0.304 and its surface tension 21.9 mN/m at 25 °C (standard value about 22 mN/m).',
    err: ['Grease inside or on the dropping tip changes the drop size.', 'Vibration of the bench makes drops fall early.', 'Water left in the stalagmometer dilutes the ethanol.', 'Ethanol evaporates and its density changes.'],
    viva: [['Define surface tension.', 'The force acting along unit length on the surface of a liquid, at right angles to the line.'], ['What is the SI unit of surface tension?', 'N/m'], ['Why are liquid drops spherical?', 'Surface tension makes the surface area as small as possible.'], ['What is the effect of soap on the surface tension of water?', 'It lowers it.'], ['Why does water have a higher surface tension than ethanol?', 'Water has stronger hydrogen bonding between its molecules.']]
  },
  'Relative viscosity with Ostwald’s viscometer': {
    aim: 'To determine the viscosity of ethanol relative to water using Ostwald’s viscometer.',
    app: ['Ostwald viscometer', 'Stopwatch', 'Water bath and thermometer', 'Pipette', 'Rubber tube', 'Stand and clamp', 'Ethanol and distilled water'],
    steps: [
      'Clean and dry the viscometer and clamp it vertically in the water bath.',
      'Pipette a fixed volume of distilled water into the wider limb.',
      'Wait 5 minutes for it to reach the bath temperature.',
      'Suck the water up above the upper mark through the narrow limb.',
      'Release it and start the stopwatch when the level passes the upper mark.',
      'Stop the watch when it passes the lower mark. Repeat three times.',
      'Dry the viscometer and repeat with the same volume of ethanol.',
      'Calculate the relative viscosity from the mean times and densities.'
    ],
    table: [['S.N.', 'Time for water t_w (s)', 'Time for ethanol t_e (s)', 'Temperature (°C)'], [['1', '100.2', '155.1', '25'], ['2', '99.8', '154.9', '25'], ['3', '100.0', '155.0', '25']]],
    calc: ['Mean t_w = 100.0 s, mean t_e = 155.0 s, d_w = 0.997 g/mL, d_e = 0.785 g/mL.', ['steps', ['{η_e//η_w} = {d_e t_e//d_w t_w}', '{η_e//η_w} = {0.785 × 155.0//0.997 × 100.0} = 1.22', 'With η_w = 0.890 mPa s at 25 °C, η_e = 1.22 × 0.890 = 1.09 mPa s']]],
    result: 'The relative viscosity of ethanol was 1.22 and its viscosity 1.09 mPa s at 25 °C (standard value about 1.09 mPa s).',
    err: ['Dust particles partly block the capillary.', 'Reaction time in starting and stopping the watch changes the time.', 'Ethanol that has absorbed water gives a higher viscosity.', 'Drops of the previous liquid left inside change the composition.'],
    viva: [['What is the SI unit of the coefficient of viscosity?', 'Pa s (N s ~m^{-2}~).'], ['What is the CGS unit of viscosity?', 'Poise.'], ['Which flows more slowly, glycerol or water, and why?', 'Glycerol, because it has much more hydrogen bonding and so a higher viscosity.'], ['What is fluidity?', 'The reciprocal of viscosity.']]
  },
  'Prepare hydrogen gas and test it': {
    aim: 'To prepare hydrogen gas in the laboratory and to study its properties.',
    app: ['Woulfe bottle or flask', 'Thistle funnel', 'Delivery tube', 'Gas jars or test tubes', 'Water trough and beehive shelf', 'Granulated zinc', 'Dilute ~H2SO4~', 'Litmus paper, matchstick and acidified ~KMnO4~'],
    steps: [
      'Put granulated zinc in the Woulfe bottle and fit the thistle funnel and delivery tube.',
      'Check that all joints are air-tight.',
      'Pour water through the funnel until its lower end is covered.',
      'Add dilute ~H2SO4~ through the funnel.',
      'Let the gas run for a short time so that the air is driven out.',
      'Collect the gas over water in test tubes and gas jars.',
      'Test the smell, the action on moist litmus and on a burning matchstick held away from the apparatus.',
      'Add zinc to acidified ~KMnO4~ solution to see the action of nascent hydrogen, and compare by passing hydrogen gas into another portion.'
    ],
    table: [['Experiment', 'Observation', 'Inference'], [['Colour and smell', 'Colourless and odourless', 'Physical property of hydrogen'], ['Moist red and blue litmus', 'No change', 'Neutral gas'], ['Burning matchstick at the mouth of the tube', 'Burns with a “pop” sound', 'Hydrogen is combustible'], ['Zinc added to acidified ~KMnO4~', 'Pink colour disappears', 'Nascent hydrogen is a strong reducing agent'], ['Hydrogen gas passed into acidified ~KMnO4~', 'No visible change', 'Molecular hydrogen is less reactive']]],
    calc: ['Equations:', ['list', ['~Zn + H2SO4 → ZnSO4 + H2~', '~2H2 + O2 → 2H2O~', '~2KMnO4 + 3H2SO4 + 10[H] → K2SO4 + 2MnSO4 + 8H2O~']]],
    result: 'Hydrogen gas was prepared. It is colourless, odourless, neutral and combustible, and nascent hydrogen reduces acidified ~KMnO4~.',
    err: ['A leaking joint lets the gas escape.', 'Gas collected too early is mixed with air and gives a loud explosion rather than a soft pop.', 'If the funnel end is above the liquid, gas escapes through the funnel.', 'Very dilute acid gives the gas too slowly.'],
    viva: [['How is hydrogen collected and why?', 'By downward displacement of water, because it is only slightly soluble.'], ['What is nascent hydrogen?', 'Hydrogen at the moment of its formation, written [H].'], ['Why is dilute ~HNO3~ not used?', 'It is an oxidising agent and oxidises the hydrogen to water.'], ['Why is the thistle funnel dipped in the liquid?', 'To stop the gas from escaping through it.'], ['Name the isotopes of hydrogen.', 'Protium, deuterium and tritium.']]
  },
  'Prepare ammonia gas and test it': {
    aim: 'To prepare ammonia gas in the laboratory and to study its properties.',
    app: ['Hard glass tube or flask', 'Delivery tube', 'Lime tower with quicklime', 'Dry gas jars', 'Stand and burner', '~NH4Cl~ and dry slaked lime', 'Litmus paper, phenolphthalein, ~CuSO4~ solution and mercurous nitrate paper'],
    steps: [
      'Mix about 1 part of ~NH4Cl~ with 3 parts of dry slaked lime by mass.',
      'Put the mixture in a hard glass tube clamped with its mouth slightly downward.',
      'Connect the delivery tube to a lime tower containing quicklime.',
      'Heat the mixture gently.',
      'Collect the dry gas in an inverted gas jar by downward displacement of air.',
      'Hold moist red litmus near the mouth of the jar to check that it is full.',
      'Bubble the gas into water containing phenolphthalein and into ~CuSO4~ solution.',
      'Hold a paper dipped in mercurous nitrate in the gas and record all observations.'
    ],
    table: [['Experiment', 'Observation', 'Inference'], [['Smell', 'Sharp, pungent smell', 'Ammonia'], ['Moist red litmus', 'Turns blue', 'Basic gas'], ['Water with phenolphthalein', 'Turns pink', '~NH4OH~ is formed'], ['~CuSO4~ solution', 'Pale blue precipitate, then deep blue solution', 'Complex ~[Cu(NH3)4]SO4~'], ['Mercurous nitrate paper', 'Turns black', 'Finely divided mercury is formed'], ['Glass rod dipped in conc. HCl', 'Dense white fumes', '~NH4Cl~ is formed']]],
    calc: ['Equations:', ['list', ['~2NH4Cl + Ca(OH)2 → CaCl2 + 2H2O + 2NH3~', '~NH3 + H2O ⇌ NH4OH~', '~CuSO4 + 4NH3 → [Cu(NH3)4]SO4~', '~Hg2(NO3)2 + 2NH3 → Hg + Hg(NH2)NO3 + NH4NO3~', '~NH3 + HCl → NH4Cl~']]],
    result: 'Ammonia gas was prepared. It is a colourless, pungent, basic gas that is very soluble in water and forms a deep blue complex with ~Cu^2+~.',
    err: ['A damp mixture gives water that runs back and may crack the hot tube.', 'A loose joint lets ammonia leak out.', 'Weak heating gives too little gas to fill the jar.', 'Exhausted quicklime leaves the gas moist.'],
    viva: [['Why is the mouth of the tube kept slightly downward?', 'So that water formed does not flow back onto the hot glass and crack it.'], ['Why is anhydrous ~CaCl2~ not used to dry ammonia?', 'It combines with ammonia to form ~CaCl2·8NH3~.'], ['Why is ammonia a Lewis base?', 'Nitrogen has a lone pair that it can donate.'], ['What is the shape of the ammonia molecule?', 'Pyramidal, with ~sp^3~ nitrogen.'], ['Give one use of ammonia.', 'Making fertilisers such as urea.']]
  },
  'Prepare carbon dioxide gas and test it': {
    aim: 'To prepare carbon dioxide gas in the laboratory and to study its properties.',
    app: ['Woulfe bottle or flask', 'Thistle funnel', 'Delivery tube', 'Gas jars', 'Marble chips (~CaCO3~)', 'Dilute HCl', 'Lime water, moist blue litmus, magnesium ribbon and tongs'],
    steps: [
      'Put marble chips in the Woulfe bottle and fit the thistle funnel and delivery tube.',
      'Cover the lower end of the funnel with a little water.',
      'Add dilute HCl through the funnel.',
      'Collect the gas in upright gas jars by upward displacement of air.',
      'Test that the jar is full with a burning splint at its mouth.',
      'Hold moist blue litmus in the gas.',
      'Pass the gas through lime water, first for a short time and then for a long time.',
      'Lower a burning magnesium ribbon into a jar of the gas with tongs.'
    ],
    table: [['Experiment', 'Observation', 'Inference'], [['Colour and smell', 'Colourless and odourless', 'Physical property of ~CO2~'], ['Burning splint', 'Goes out', 'It does not support ordinary burning'], ['Moist blue litmus', 'Turns faint red', 'Weakly acidic gas'], ['Lime water (little gas)', 'Turns milky', 'Insoluble ~CaCO3~ is formed'], ['Lime water (excess gas)', 'Becomes clear again', 'Soluble ~Ca(HCO3)2~ is formed'], ['Burning magnesium', 'Continues to burn; white ash and black specks', '~CO2~ is reduced to carbon']]],
    calc: ['Equations:', ['list', ['~CaCO3 + 2HCl → CaCl2 + H2O + CO2~', '~CO2 + H2O ⇌ H2CO3~', '~CO2 + Ca(OH)2 → CaCO3 + H2O~', '~CaCO3 + H2O + CO2 → Ca(HCO3)2~', '~2Mg + CO2 → 2MgO + C~']]],
    result: 'Carbon dioxide was prepared. It is a colourless, heavy, weakly acidic gas that turns lime water milky.',
    err: ['Gas escapes through a leaking cork.', 'Air currents near the open jar carry the gas away.', 'Stale lime water that has already absorbed ~CO2~ gives a weak test.', 'Acid spray carried over with the gas affects the litmus test.'],
    viva: [['Why is ~CO2~ collected by upward displacement of air?', 'It is heavier than air.'], ['Why is ~CO2~ used in fire extinguishers?', 'It is heavy, does not burn and cuts off the air from the fire.'], ['Why should a magnesium fire not be put out with ~CO2~?', 'Magnesium keeps burning in ~CO2~.'], ['What is dry ice?', 'Solid carbon dioxide, which sublimes.'], ['What is the shape of the ~CO2~ molecule?', 'Linear.']]
  },
  'Detect acid and basic radicals in a salt': {
    aim: 'To detect the acid radical and the basic radical present in the given salt (sample salt: zinc sulphate, ~ZnSO4·7H2O~).',
    app: ['Test tubes, holder and stand', 'Burner', 'Charcoal block and blowpipe', 'Funnel and filter paper', 'Dilute and conc. acids', 'NaOH, ~NH4Cl~, ~NH4OH~, ~BaCl2~ and ~Co(NO3)2~ solutions', '~H2S~ gas or water and the given salt'],
    steps: [
      'Note the colour, smell and solubility of the salt.',
      'Carry out the dry tests: heating, charcoal cavity and cobalt nitrate test.',
      'Test a little salt with dilute ~H2SO4~ and then with conc. ~H2SO4~ for acid radicals.',
      'Prepare the original solution of the salt in distilled water.',
      'Do the confirmatory test for the acid radical.',
      'Add the group reagents for the basic radical in order: dil. HCl, ~H2S~ in acid medium, then ~NH4Cl~ with ~NH4OH~, then ~H2S~.',
      'Dissolve the group precipitate and do the confirmatory tests.',
      'Write the result with the name and formula of the salt.'
    ],
    table: [['Experiment', 'Observation', 'Inference'], [
      ['<b>Dry tests</b>: colour and appearance', 'White crystalline solid', '~Cu^2+~ and ~Fe~ salts are unlikely'],
      ['Solubility in water', 'Soluble, colourless solution', 'Water-soluble salt'],
      ['Heat in a dry test tube', 'Water droplets on the cooler part; white residue, yellow while hot', 'Hydrated salt; zinc may be present'],
      ['Heat on charcoal with ~Na2CO3~', 'Incrustation yellow when hot and white when cold', '~Zn^2+~ may be present'],
      ['Moisten the white residue with ~Co(NO3)2~ and heat strongly', 'Green mass', '~Zn^2+~ indicated'],
      ['Salt + dil. ~H2SO4~', 'No gas evolved', '~CO3^2-~ absent'],
      ['Salt + conc. ~H2SO4~, warm', 'No coloured or pungent gas', '~Cl^-~, ~Br^-~, ~I^-~ and ~NO3^-~ absent'],
      ['<b>Wet tests</b>: solution + ~BaCl2~', 'White precipitate', '~SO4^2-~ may be present'],
      ['Above precipitate + conc. HCl', 'Does not dissolve', '~SO4^2-~ confirmed'],
      ['Original solution + dil. HCl', 'No precipitate', 'Group I absent'],
      ['Acidified solution + ~H2S~', 'No precipitate', 'Group II absent'],
      ['Solution + ~NH4Cl~ + excess ~NH4OH~', 'No precipitate', 'Group III (~Al^3+~) absent'],
      ['Above solution + ~H2S~', 'White precipitate', 'Group IV: ~Zn^2+~ present'],
      ['Precipitate dissolved in dil. HCl, ~H2S~ boiled off, then NaOH drop by drop', 'White precipitate that dissolves in excess NaOH', '~Zn^2+~ confirmed'],
      ['Another portion + ~K4[Fe(CN)6]~', 'White or bluish white precipitate', '~Zn^2+~ confirmed']]],
    calc: ['Equations:', ['list', ['~ZnSO4 + BaCl2 → BaSO4 + ZnCl2~', '~ZnSO4 + H2S → ZnS + H2SO4~ (in ammoniacal medium, where ~NH4OH~ neutralises the acid)', '~ZnS + 2HCl → ZnCl2 + H2S~', '~ZnCl2 + 2NaOH → Zn(OH)2 + 2NaCl~', '~Zn(OH)2 + 2NaOH → Na2ZnO2 + 2H2O~', '~2ZnCl2 + K4[Fe(CN)6] → Zn2[Fe(CN)6] + 4KCl~']]],
    result: 'The acid radical is sulphate (~SO4^2-~) and the basic radical is zinc (~Zn^2+~). The given salt is zinc sulphate.',
    err: ['Impure reagents or tap water introduce extra ions such as ~Cl^-~ and ~SO4^2-~.', '~H2S~ left in the solution after dissolving ~ZnS~ gives a precipitate again with alkali.', 'Too little ~H2S~ gives incomplete precipitation.', 'Adding NaOH too fast dissolves the precipitate before it is seen.'],
    viva: [['Why is ~NH4Cl~ added before ~NH4OH~ in group III?', 'It lowers the ~OH^-~ concentration by the common ion effect, so that only group III hydroxides precipitate.'], ['Why does ~Zn(OH)2~ dissolve in excess NaOH?', 'It is amphoteric and forms soluble sodium zincate.'], ['How would you tell ~Al^3+~ from ~Zn^2+~ with excess ammonia?', '~Al(OH)3~ does not dissolve in excess ammonia, but ~Zn(OH)2~ does.'], ['What is Rinmann’s green?', 'The green mixed oxide of cobalt and zinc formed in the cobalt nitrate test.'], ['Why is the ~BaSO4~ precipitate tested with conc. HCl?', 'Barium carbonate and sulphite dissolve in acid, but ~BaSO4~ does not, so this confirms sulphate.']]
  },
  'Crystallisation of an impure salt': {
    aim: 'To prepare a saturated solution of an impure salt and to obtain pure crystals of the same salt by crystallisation.',
    app: ['Beakers and glass rod', 'China dish', 'Funnel, filter paper and stand', 'Tripod, wire gauze and burner', 'Balance', 'Impure copper sulphate or potash alum (about 10 g)'],
    steps: [
      'Weigh about 10 g of the impure salt.',
      'Dissolve it in the least amount of hot distilled water, stirring all the time.',
      'Filter the hot solution to remove insoluble impurities.',
      'Heat the filtrate in a china dish until a drop taken on a glass rod forms crystals on cooling.',
      'Cover the dish and let it cool slowly without disturbing it.',
      'Pour off the mother liquor, wash the crystals with a little cold water and dry them between filter papers.',
      'Weigh the crystals and note their shape and colour.'
    ],
    table: [['Quantity', 'Reading'], [['Mass of impure salt', '10.0 g'], ['Mass of pure, dry crystals', '7.6 g'], ['Colour and shape', 'Blue, regular crystals (copper sulphate)']]],
    calc: ['Percentage recovery = 7.6 ÷ 10.0 × 100 = 76%.', 'Some salt always stays dissolved in the mother liquor, so the recovery is less than 100%.'],
    result: 'Pure crystals of the salt were obtained; the recovery was 76% in the sample readings.',
    err: ['Evaporating too far makes impurities dry onto the crystals.', 'Fast cooling gives small, impure crystals.', 'Too much water lowers the yield.', 'Washing with a lot of water dissolves some crystals.'],
    viva: [['What is crystallisation?', 'A method of getting a pure solid from its solution by forming crystals.'], ['What is the crystallisation point?', 'The stage at which the hot solution is just saturated, so crystals form on cooling.'], ['Why is the hot solution filtered?', 'To remove the insoluble impurities before crystals form.'], ['Why do slow-cooled crystals look larger?', 'Molecules have time to join the few crystals already growing instead of forming many small ones.']]
  },
  'Separate sand and calcium carbonate with dilute acid': {
    aim: 'To separate the components of a mixture of two insoluble solids, sand and calcium carbonate, one of which dissolves in dilute acid.',
    app: ['Beakers and glass rod', 'Funnel, filter paper and stand', 'China dish and burner', 'Balance', 'Dilute HCl and sodium carbonate solution', 'Mixture of sand and calcium carbonate (about 4 g)'],
    steps: [
      'Weigh about 4 g of the mixture into a beaker.',
      'Add dilute HCl a little at a time, stirring, until the fizzing stops.',
      'Filter the mixture. Wash the sand on the paper with water, dry it and weigh it.',
      'To the filtrate (calcium chloride solution) add sodium carbonate solution until no more white precipitate forms.',
      'Filter off the calcium carbonate, wash it with water, dry it and weigh it.'
    ],
    table: [['Quantity', 'Reading'], [['Mass of mixture', '4.0 g'], ['Mass of dry sand', '2.4 g'], ['Mass of calcium carbonate recovered', '1.5 g']]],
    calc: ['Sand = 2.4 ÷ 4.0 × 100 = 60%.', 'Calcium carbonate = 1.5 ÷ 4.0 × 100 = 37.5%.', 'Loss = (4.0 − 3.9) ÷ 4.0 × 100 = 2.5%.'],
    result: 'The mixture was separated into sand (60%) and calcium carbonate (37.5%), with a loss of 2.5% in the sample readings.',
    err: ['Too little acid leaves calcium carbonate with the sand.', 'Too little sodium carbonate leaves calcium in the filtrate.', 'Some solid stays on the filter paper.', 'Damp solids weigh too much.'],
    viva: [['Name the gas given off with the acid.', 'Carbon dioxide; it turns lime water milky.'], ['Why is sand not attacked by dilute HCl?', 'Sand is silica, which does not react with dilute acids.'], ['Name the white precipitate formed with sodium carbonate.', 'Calcium carbonate.'], ['Which method is used: physical or chemical?', 'A chemical method, because the carbonate is changed into a soluble salt and back.']]
  },
  'Pure water by distillation': {
    aim: 'To obtain pure water from a given sample of impure water by distillation.',
    app: ['Distillation flask', 'Liebig condenser and rubber tubes', 'Receiver (conical flask)', 'Thermometer and cork', 'Stand, wire gauze and burner', 'Porcelain pieces', 'Impure (salty or coloured) water', 'Silver nitrate solution and dilute nitric acid'],
    steps: [
      'Fill the distillation flask half full with impure water and add a few porcelain pieces.',
      'Fix the thermometer so that its bulb is just below the side tube.',
      'Connect the condenser; let cold water enter at the lower end and leave at the upper end.',
      'Heat the flask gently and note the steady temperature of the vapour.',
      'Throw away the first few drops and collect the rest of the distillate in the receiver.',
      'Stop before the flask becomes dry.',
      'Test the impure water and the distillate with dilute nitric acid and silver nitrate.'
    ],
    table: [['Test', 'Impure water', 'Distillate'], [['Appearance', 'Coloured or cloudy', 'Clear and colourless'], ['Boiling temperature', '—', 'Steady, a little below 100 °C in Kathmandu'], ['Acidified ~AgNO3~', 'White precipitate (chloride present)', 'No precipitate']]],
    result: 'Pure water was obtained by distillation; the distillate gave no test for chloride.',
    err: ['Bumping can carry impure water into the condenser.', 'A thermometer placed too low reads the liquid, not the vapour.', 'Poor cooling lets vapour escape.', 'Distilling to dryness can crack the flask.'],
    viva: [['Why does water boil at about 95 to 96 °C in Kathmandu?', 'The air pressure is lower at that height, and a liquid boils when its vapour pressure equals the air pressure.'], ['What is the distillate?', 'The liquid collected after its vapour is condensed.'], ['Why are the first drops thrown away?', 'They may carry dirt from the apparatus.'], ['Which impurities cannot be removed by simple distillation?', 'Liquids or gases that boil at nearly the same temperature as water.']]
  },
  'Precipitate barium sulphate and weigh it': {
    aim: 'To carry out the precipitation reaction of barium chloride and sulphuric acid and to obtain solid barium sulphate.',
    app: ['Beakers and glass rod', 'Measuring cylinder', 'Funnel, filter paper and stand', 'Burner and wire gauze', 'Balance', 'Barium chloride (2.08 g of anhydrous salt)', 'Dilute sulphuric acid', 'Silver nitrate solution'],
    steps: [
      'Dissolve 2.08 g of barium chloride in about 50 mL of distilled water.',
      'Warm the solution and add dilute sulphuric acid slowly, stirring, until no more precipitate forms.',
      'Keep the beaker warm for a few minutes so that the precipitate settles.',
      'Weigh a dry filter paper and filter the mixture through it.',
      'Wash the precipitate with hot water until the washings give no white precipitate with silver nitrate.',
      'Dry the paper with the precipitate and weigh it.'
    ],
    table: [['Quantity', 'Reading'], [['Mass of barium chloride', '2.08 g (0.010 mol)'], ['Mass of dry barium sulphate', '2.21 g']]],
    calc: ['Molar mass of ~BaCl2~ = 137 + 71 = 208 g; of ~BaSO4~ = 137 + 32 + 64 = 233 g.', 'From the equation 1 mol ~BaCl2~ gives 1 mol ~BaSO4~, so 0.010 mol gives 2.33 g.', 'Percentage yield = 2.21 ÷ 2.33 × 100 = 94.8%.'],
    result: 'White barium sulphate was obtained; the yield was 94.8% in the sample readings.',
    err: ['Very fine precipitate passes through the filter paper.', 'Precipitate left in the beaker lowers the yield.', 'A damp precipitate gives too high a mass.', 'Unwashed precipitate carries barium chloride.'],
    viva: [['What is a precipitate?', 'An insoluble solid formed when two solutions react.'], ['Write the ionic equation.', '~Ba^2+ + SO4^2- → BaSO4~'], ['Why is the mixture warmed?', 'Warming makes the small particles grow, so they settle and filter more easily.'], ['How do you know washing is complete?', 'The washings give no white precipitate with silver nitrate.']]
  },
  'Ferrous to ferric ion: a redox reaction': {
    aim: 'To test for ferrous ions in a given solution and to oxidise them to ferric ions.',
    app: ['Test tubes, stand and holder', 'Burner', 'Droppers', 'Freshly made ferrous sulphate solution', 'Dilute sulphuric acid and concentrated nitric acid', 'NaOH solution', 'Potassium ferricyanide, potassium ferrocyanide and potassium thiocyanate solutions'],
    steps: [
      'Take 2 mL of ferrous sulphate solution in each of three test tubes.',
      'Add NaOH to the first, potassium ferricyanide to the second and potassium thiocyanate to the third. Note the colours.',
      'To 5 mL of ferrous sulphate solution add 2 mL of dilute sulphuric acid and 3 or 4 drops of concentrated nitric acid.',
      'Warm gently in a fume cupboard until the colour turns yellow-brown.',
      'Divide the oxidised solution into three parts and add NaOH, potassium ferrocyanide and potassium thiocyanate.',
      'Record each colour and write the equations.'
    ],
    table: [['Reagent', 'Ferrous solution (before)', 'After oxidation'], [['NaOH', 'Dirty green precipitate, ~Fe(OH)2~', 'Reddish brown precipitate, ~Fe(OH)3~'], ['Potassium ferricyanide', 'Deep blue (Turnbull’s blue)', 'Brown colour only'], ['Potassium ferrocyanide', 'Light blue or white', 'Deep blue (Prussian blue)'], ['Potassium thiocyanate', 'No red colour (or faint)', 'Blood red colour']]],
    calc: ['Equations:', ['list', ['~6FeSO4 + 3H2SO4 + 2HNO3 → 3Fe2(SO4)3 + 2NO + 4H2O~', '~FeCl3 + 3KSCN → Fe(SCN)3 + 3KCl~', 'Ionic: ~Fe^2+ → Fe^3+ + e^-~ (oxidation)']]],
    result: 'Ferrous ions were detected and were oxidised to ferric ions by nitric acid.',
    err: ['Old ferrous solution already holds ferric ions and gives a faint red with thiocyanate.', 'Too much nitric acid gives brown fumes that hide the colours.', 'Mixed-up droppers spoil the tests.'],
    viva: [['What is oxidation in terms of electrons?', 'Loss of electrons.'], ['Which is the oxidising agent here?', 'Nitric acid.'], ['Why is ferrous sulphate solution made fresh?', 'Air slowly oxidises ferrous ions to ferric ions.'], ['Name the gas given off.', 'Nitric oxide, which turns brown in air as it forms nitrogen dioxide.']]
  },
  'Electrolysis of copper sulphate and copper plating': {
    aim: 'To study the electrolysis of copper sulphate solution with copper electrodes and to plate an object with copper.',
    app: ['Beaker (voltameter)', 'Copper plate (anode)', 'Clean iron key or nail (cathode)', 'Battery or DC supply, rheostat, ammeter and switch', 'Copper sulphate solution with a little dilute sulphuric acid', 'Sandpaper, balance and stop clock'],
    steps: [
      'Clean the key with sandpaper and dilute acid, rinse, dry and weigh it.',
      'Join the copper plate to the positive terminal and the key to the negative terminal.',
      'Dip both in copper sulphate solution and switch on.',
      'Keep the current at 0.5 A with the rheostat for 20 minutes.',
      'Switch off, take out the key, rinse it gently, dry it and weigh it again.',
      'Note the colour of the coat and of the solution.'
    ],
    table: [['Quantity', 'Reading'], [['Current', '0.50 A'], ['Time', '20 min = 1200 s'], ['Mass of key before', '12.450 g'], ['Mass of key after', '12.640 g']]],
    calc: ['Charge Q = It = 0.50 × 1200 = 600 C.', 'Z for copper = 63.5 ÷ (2 × 96500) = 3.29 × 10^-4 g C^-1.', 'Expected mass m = ZQ = 3.29 × 10^-4 × 600 = 0.197 g.', 'Mass gained = 12.640 − 12.450 = 0.190 g, which is 96% of the expected mass.'],
    result: 'Copper was deposited on the cathode; 0.190 g was deposited against 0.197 g expected by Faraday’s first law.',
    err: ['A greasy surface gives a patchy coat.', 'Too large a current gives a loose, powdery deposit.', 'The current may drift if it is not checked.', 'Rubbing the key while drying removes copper.'],
    viva: [['State Faraday’s first law.', 'The mass deposited is proportional to the charge passed: m = ZIt.'], ['Why is the object made the cathode?', 'Positive copper ions move to the negative electrode and are deposited there.'], ['Why is a little sulphuric acid added?', 'It makes the solution conduct better and stops copper salts from hydrolysing.'], ['Give two uses of electroplating.', 'To prevent rusting and to make things look attractive, as in chromium or silver plating.']]
  },
  'Molecular weight of a metal carbonate by titration': {
    aim: 'To determine the molecular weight of a given metal carbonate (~M2CO3~) by titration with standard hydrochloric acid.',
    app: ['Burette and stand', 'Pipette (25 mL)', 'Volumetric flask (250 mL)', 'Conical flasks', 'Balance and weighing bottle', 'Standard 0.1 N HCl', 'Methyl orange indicator', 'The metal carbonate'],
    steps: [
      'Weigh 1.325 g of the dry carbonate and dissolve it in distilled water.',
      'Make the solution up to 250 mL in the volumetric flask and shake well.',
      'Pipette 25 mL of it into a conical flask and add 2 drops of methyl orange.',
      'Titrate with 0.1 N HCl from the burette until the colour changes from yellow to orange red.',
      'Repeat until three readings agree.'
    ],
    table: [['No.', 'Initial reading (mL)', 'Final reading (mL)', 'Volume of HCl (mL)'], [['1', '0.0', '25.1', '25.1'], ['2', '0.0', '25.0', '25.0'], ['3', '0.0', '25.0', '25.0']]],
    calc: ['Concordant volume = 25.0 mL. N₁V₁ = N₂V₂ gives N of carbonate = 0.1 × 25.0 ÷ 25 = 0.1 N.', 'Mass per litre = 1.325 × 1000 ÷ 250 = 5.30 g L^-1.', 'Equivalent weight E = 5.30 ÷ 0.1 = 53.', 'Molecular weight = 2E = 106. So 2M + 60 = 106 and M = 23: the metal is sodium.'],
    result: 'The molecular weight of the carbonate was 106; it is sodium carbonate.',
    err: ['Air bubbles in the burette tip give a wrong reading.', 'Reading the meniscus at an angle (parallax).', 'Not rinsing the burette with the acid dilutes it.', 'Overshooting the end point.'],
    viva: [['What is a standard solution?', 'A solution whose strength is known exactly.'], ['Why is the titration repeated?', 'To get concordant readings and reduce random error.'], ['What is the equivalent weight of sodium carbonate?', '53, half of its molecular weight 106.'], ['What is the colour of methyl orange in acid and in base?', 'Red in acid and yellow in base.']]
  },
  'Properties of hydrogen sulphide': {
    aim: 'To prepare hydrogen sulphide and to study its physical, analytical and reducing properties.',
    app: ['Kipp’s apparatus or a flask with thistle funnel and delivery tube', 'Ferrous sulphide and dilute sulphuric acid', 'Test tubes and stand', 'Lead acetate paper', 'Solutions of ~CuSO4~, ~ZnSO4~ with ammonia, acidified ~KMnO4~, acidified ~K2Cr2O7~ and bromine water', 'Fume cupboard'],
    steps: [
      'Working in a fume cupboard, add dilute sulphuric acid to ferrous sulphide and collect the gas.',
      'Note its colour and waft its smell gently.',
      'Hold moist lead acetate paper at the mouth of the tube.',
      'Pass the gas through copper sulphate solution, then through zinc sulphate solution made alkaline with ammonia.',
      'Pass the gas through acidified potassium permanganate, acidified potassium dichromate and bromine water.',
      'Record each observation and write the equations.'
    ],
    table: [['Test', 'Observation', 'Inference'], [['Colour and smell', 'Colourless, smell of rotten eggs', 'Hydrogen sulphide'], ['Lead acetate paper', 'Turns black', 'PbS formed'], ['~CuSO4~ solution', 'Black precipitate', 'CuS'], ['~ZnSO4~ + ammonia', 'White precipitate', 'ZnS'], ['Acidified ~KMnO4~', 'Purple colour fades; solution turns milky', 'Reducing agent; sulphur set free'], ['Acidified ~K2Cr2O7~', 'Orange turns green', 'Reducing agent'], ['Bromine water', 'Yellow colour fades; pale yellow sulphur', 'Reducing agent']]],
    calc: ['Equations:', ['list', ['~FeS + H2SO4 → FeSO4 + H2S~', '~H2S + CuSO4 → CuS + H2SO4~', '~2KMnO4 + 3H2SO4 + 5H2S → K2SO4 + 2MnSO4 + 8H2O + 5S~', '~K2Cr2O7 + 4H2SO4 + 3H2S → K2SO4 + Cr2(SO4)3 + 7H2O + 3S~', '~Br2 + H2S → 2HBr + S~']]],
    result: 'Hydrogen sulphide is a colourless, foul-smelling gas that precipitates metal sulphides and acts as a reducing agent.',
    err: ['Leaks from the apparatus are dangerous and lower the gas flow.', 'Passing gas too fast gives poor reactions.', 'Dry lead acetate paper reacts slowly; it must be moist.'],
    viva: [['Why is hydrogen sulphide not collected over water?', 'It is fairly soluble in water.'], ['Is it heavier or lighter than air?', 'Slightly heavier (molar mass 34 against about 29 for air).'], ['Why is it dangerous?', 'It is poisonous; even small amounts cause headache and larger amounts can kill.'], ['Why does CuS precipitate in acid but ZnS needs an alkaline solution?', 'CuS is far less soluble, so even the low sulphide concentration in acid is enough.']]
  },
  'Properties of sulphuric acid': {
    aim: 'To study the solubility, acidic, precipitating and dehydrating properties of sulphuric acid.',
    app: ['Beakers and test tubes', 'Thermometer', 'Blue litmus paper', 'Dilute and concentrated sulphuric acid', 'Barium chloride solution', 'Sugar and blue copper sulphate crystals', 'Goggles and fume cupboard'],
    steps: [
      'Note the temperature of 20 mL of water, add 2 mL of concentrated acid slowly with stirring, and note the temperature again.',
      'Dip blue litmus paper into the dilute acid.',
      'Add barium chloride solution to the dilute acid.',
      'In a fume cupboard, add a few drops of concentrated acid to a little sugar in a beaker.',
      'Add a few drops of concentrated acid to some blue copper sulphate crystals.',
      'Record each observation.'
    ],
    table: [['Test', 'Observation', 'Inference'], [['Acid added to water', 'Temperature rises sharply', 'Dissolving gives out much heat'], ['Blue litmus', 'Turns red', 'Acidic'], ['Barium chloride', 'White precipitate', '~BaSO4~; sulphate present'], ['Sugar + concentrated acid', 'Black, spongy mass that swells; steam', 'Dehydration: carbon left'], ['Blue copper sulphate + concentrated acid', 'Crystals turn white', 'Water of crystallisation removed']]],
    calc: ['Equations:', ['list', ['~C12H22O11 → 12C + 11H2O~', '~CuSO4·5H2O → CuSO4 + 5H2O~', '~BaCl2 + H2SO4 → BaSO4 + 2HCl~']]],
    result: 'Sulphuric acid dissolves in water with much heat, is acidic, precipitates barium sulphate and is a strong dehydrating agent.',
    err: ['Adding water to the acid can make it boil and splash.', 'Spilled concentrated acid burns skin and clothes; wash at once with plenty of water.', 'Damp sugar reacts unevenly.'],
    viva: [['Why is concentrated sulphuric acid used to dry gases?', 'It absorbs water strongly.'], ['Can it dry ammonia?', 'No. Ammonia is a base and reacts with it.'], ['Why is it called the king of chemicals?', 'It is used in making fertilisers, detergents, paints, batteries and many other chemicals.'], ['What is the difference between dehydration and drying?', 'Drying removes water that is present; dehydration removes the elements of water from inside a compound.']]
  },
  'Chloride, sulphate and carbonate in tap water': {
    aim: 'To detect the presence of chloride, sulphate and carbonate ions in a sample of tap water and in distilled water.',
    app: ['Beakers, test tubes and droppers', 'Burner', 'Tap water and distilled water', 'Silver nitrate solution and dilute nitric acid', 'Barium chloride solution and dilute HCl', 'Lime water'],
    steps: [
      'Boil 100 mL of tap water down to about 20 mL and cool it. Do the same with distilled water.',
      'Chloride: to a portion add dilute nitric acid, then silver nitrate solution.',
      'Sulphate: to another portion add dilute HCl, then barium chloride solution.',
      'Carbonate: to a third portion add dilute HCl and pass any gas into lime water.',
      'Repeat every test with the concentrated distilled water and compare.'
    ],
    table: [['Test', 'Tap water', 'Distilled water', 'Inference'], [['~HNO3~ + ~AgNO3~', 'White turbidity', 'Clear', 'Chloride in tap water'], ['HCl + ~BaCl2~', 'White turbidity', 'Clear', 'Sulphate in tap water'], ['HCl, gas into lime water', 'Few bubbles; lime water slightly milky', 'No bubbles', 'Carbonate or bicarbonate in tap water']]],
    result: 'Chloride, sulphate and carbonate ions were found in the tap water sample (results depend on the source) and none in distilled water.',
    err: ['Unclean test tubes give false turbidity.', 'Too dilute a sample may give no visible test.', 'Tap water from different sources gives different results.'],
    viva: [['Why is the water boiled down first?', 'To make the dissolved ions more concentrated and easier to detect.'], ['Why is HCl added before barium chloride?', 'To remove carbonate, which would also give a white precipitate with barium ions.'], ['Which ions make water hard?', 'Calcium and magnesium ions, often with bicarbonate, sulphate or chloride.'], ['What does a control experiment show?', 'That a change is caused by the substance tested and not by the reagents.']]
  }
});
