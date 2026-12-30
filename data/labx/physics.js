/* Full practical write-ups for Physics: aim, apparatus, procedure, sample readings, calculation, result, errors and more viva. */
LABX('physics', {
  'Law of moments with a half-metre rule': {
    aim: 'To verify the principle of moments using a half-metre rule.',
    app: ['Half-metre rule', 'Stand with clamp', 'Three loops of thin thread', 'Slotted weights with hangers'],
    steps: [
      'Tie a thread loop at the middle of the rule and hang it from the clamp.',
      'Slide the loop until the rule rests horizontally, and note this position of the pivot.',
      'Hang a known weight W_1 (hanger included) on one side of the pivot with a thread loop.',
      'Hang another known weight W_2 on the other side.',
      'Slide the loop of W_2 until the rule is horizontal again.',
      'Note the positions of both loops and find the distances d_1 and d_2 from the pivot.',
      'Repeat with different weights and distances.',
      'Calculate W_1d_1 and W_2d_2 for each set and compare them.'
    ],
    table: [['S.N.', 'W_1 (N)', 'd_1 (cm)', 'W_2 (N)', 'd_2 (cm)', 'W_1d_1 (N cm)', 'W_2d_2 (N cm)'], [
      ['1', '0.98', '15.0', '1.96', '7.6', '14.7', '14.9'],
      ['2', '0.98', '20.0', '1.96', '9.9', '19.6', '19.4'],
      ['3', '1.47', '16.0', '1.96', '12.1', '23.5', '23.7'],
      ['4', '1.96', '10.0', '0.98', '20.1', '19.6', '19.7']
    ]],
    calc: [
      'Weight = mass × g, with g = 9.8 m s^{-2}. For 100 g, W = 0.100 × 9.8 = 0.98 N.',
      ['steps', ['Set 1: W_1d_1 = 0.98 × 15.0 = 14.7 N cm and W_2d_2 = 1.96 × 7.6 = 14.9 N cm.', 'Ratios {W_1d_1//W_2d_2} for the four sets are 0.99, 1.01, 0.99 and 0.99.', 'Mean ratio = {0.99 + 1.01 + 0.99 + 0.99//4} = 0.995, which is 1.0 to two significant figures.']]
    ],
    result: 'The clockwise and anticlockwise moments were equal within experimental error (mean ratio 0.995, standard value 1; difference 0.5%). The principle of moments is verified.',
    err: ['The thread loops have a finite width, so the point of action of a weight is uncertain.', 'The marked values of the slotted weights and hangers may not be exact.', 'The rule may not be uniform, or air currents may keep it swinging.'],
    viva: [
      ['What is the moment of a force?', 'The product of the force and the perpendicular distance of its line of action from the pivot.'],
      ['What is the SI unit of moment?', 'Newton metre (N m).'],
      ['Is moment a scalar or a vector?', 'It is a vector. Its direction is along the axis of rotation.'],
      ['What are the two conditions of equilibrium of a rigid body?', 'The resultant force is zero and the resultant moment about any point is zero.'],
      ['Give an everyday use of moments.', 'A long spanner gives a larger moment, so a tight nut turns with a smaller force.']
    ]
  },
  'Coefficient of friction of two surfaces': {
    aim: 'To determine the coefficient of limiting friction between a wooden block and a wooden board.',
    app: ['Horizontal wooden board with a pulley at one end', 'Wooden block with a hook', 'Light string', 'Scale pan', 'Weights', 'Spirit level', 'Physical balance'],
    steps: [
      'Make the board horizontal with the spirit level.',
      'Find the mass of the block and of the empty scale pan.',
      'Place the block on the board and join it to the pan by a string over the pulley.',
      'Add small weights to the pan, tapping the board gently, until the block just starts to slide.',
      'Record the total force F = weight of pan + weights in it.',
      'Put 100 g on the block and find the new limiting force.',
      'Repeat with 200 g and 300 g on the block.',
      'Calculate R = mg and μ_s = {F//R} for each load, and find the mean.'
    ],
    table: [['S.N.', 'Total sliding mass m (g)', 'R = mg (N)', 'Limiting force F (N)', 'μ_s = F/R'], [
      ['1', '200', '1.96', '0.79', '0.403'],
      ['2', '300', '2.94', '1.17', '0.398'],
      ['3', '400', '3.92', '1.58', '0.403'],
      ['4', '500', '4.90', '1.95', '0.398']
    ]],
    calc: [
      ['steps', ['Set 1: R = 0.200 × 9.8 = 1.96 N, so μ_s = {0.79//1.96} = 0.403.', 'Mean μ_s = {0.403 + 0.398 + 0.403 + 0.398//4} = 0.40.']]
    ],
    result: 'The coefficient of limiting friction between wood and wood was found to be 0.40 (the usual range for dry wood on wood is about 0.25 to 0.5).',
    err: ['The surfaces are not equally rough at all places.', 'Friction at the pulley adds to the measured force.', 'The smallest weight added may be too large to find the exact limiting value.'],
    viva: [
      ['What is limiting friction?', 'The largest value of static friction, acting when the body is just about to slide.'],
      ['Has the coefficient of friction any unit?', 'No. It is a ratio of two forces.'],
      ['What is the angle of friction?', 'The angle between the normal reaction and the resultant of the normal reaction and limiting friction. Its tangent is μ_s.'],
      ['Why is rolling friction used in ball bearings?', 'Rolling friction is much smaller than sliding friction.'],
      ['How can friction be reduced?', 'By polishing, using lubricants or using ball bearings.']
    ]
  },
  'Young’s modulus of a wire': {
    aim: 'To determine Young’s modulus of the material of a steel wire.',
    app: ['Searle’s apparatus with experimental and reference wires', 'Half-kilogram slotted weights', 'Metre scale', 'Micrometer screw gauge'],
    steps: [
      'Hang a dead load on both wires to remove kinks and keep them straight.',
      'Measure the original length L of the experimental wire from the support to the frame.',
      'Measure the diameter of the wire with the screw gauge and find the mean radius r.',
      'Level the spirit level with the micrometer screw and note the zero reading.',
      'Add 1.0 kg to the experimental wire, level the spirit level again and note the reading.',
      'Increase the load in steps of 1.0 kg and note each reading.',
      'Remove the loads in the same steps and note the readings again.',
      'Find the mean extension for each load and calculate Y = {MgL//πr^2e}, where M is the added load and e the mean extension.'
    ],
    table: [['S.N.', 'Added load M (kg)', 'e while loading (mm)', 'e while unloading (mm)', 'Mean e (mm)'], [
      ['1', '1.0', '0.49', '0.51', '0.50'],
      ['2', '2.0', '0.99', '1.01', '1.00'],
      ['3', '3.0', '1.48', '1.50', '1.49'],
      ['4', '4.0', '2.00', '2.00', '2.00']
    ]],
    calc: [
      'Length L = 2.00 m. Mean diameter = 0.50 mm, so r = 0.25 × 10^{-3} m and A = πr^2 = 1.96 × 10^{-7} m^2.',
      ['steps', ['{M//e} (kg mm^{-1}) for the four loads: 2.00, 2.00, 2.01, 2.00. Mean = 2.00.', 'So {Mg//e} = 2.00 × 10^3 × 9.8 = 1.96 × 10^4 N m^{-1}.', 'Y = {1.96 × 10^4 × 2.00//1.96 × 10^{-7}} = 2.0 × 10^{11} N m^{-2}.']]
    ],
    result: 'Young’s modulus of steel was found to be 2.0 × 10^{11} N m^{-2} (standard value about 2.0 × 10^{11} N m^{-2}).',
    err: ['The wire may have small kinks, which straighten and give a false extension.', 'The support may yield slightly under the load.', 'The temperature may change during the experiment and change the length of the wire.', 'The screw of the micrometer may have backlash error.'],
    viva: [
      ['Define Young’s modulus.', 'The ratio of tensile stress to tensile strain within the elastic limit.'],
      ['Why are two wires of the same material used?', 'Changes due to temperature and yielding of the support affect both equally, so they cancel.'],
      ['Does Young’s modulus change if the wire is made thicker?', 'No. It depends on the material and temperature, not on the size.'],
      ['State Hooke’s law.', 'Within the elastic limit, stress is directly proportional to strain.'],
      ['Which is more elastic, steel or rubber?', 'Steel, because it needs a much larger stress for the same strain.']
    ]
  },
  'Linear expansivity with Pullinger’s apparatus': {
    aim: 'To determine the linear expansivity of copper using Pullinger’s apparatus.',
    app: ['Pullinger’s apparatus with spherometer', 'Copper rod', 'Steam generator and rubber tubing', 'Thermometer', 'Metre scale', 'Battery and bulb or galvanometer as contact indicator'],
    steps: [
      'Measure the length l_1 of the rod at room temperature with the metre scale.',
      'Fix the rod in the steam jacket with its lower end resting on the base, and insert the thermometer.',
      'Note the initial temperature θ_1 after it becomes steady.',
      'Turn the spherometer screw down until it just touches the rod (the indicator shows contact) and note the reading.',
      'Raise the screw well above the rod and pass steam through the jacket.',
      'Wait until the temperature stays steady and note θ_2.',
      'Lower the screw until it just touches the rod again and note the reading.',
      'Find the expansion l_2 - l_1 from the difference of the readings and calculate α.'
    ],
    table: [['S.N.', 'θ_1 (°C)', 'θ_2 (°C)', 'First reading (mm)', 'Second reading (mm)', 'Expansion (mm)'], [
      ['1', '25.0', '99.0', '2.150', '2.780', '0.630'],
      ['2', '25.0', '99.0', '2.145', '2.770', '0.625'],
      ['3', '25.0', '99.0', '2.155', '2.790', '0.635']
    ]],
    calc: [
      'Length of rod l_1 = 50.0 cm = 500 mm.',
      ['steps', ['Mean expansion = {0.630 + 0.625 + 0.635//3} = 0.630 mm.', 'Rise in temperature = 99.0 - 25.0 = 74.0 K.', 'α = {0.630//500 × 74.0} = 1.70 × 10^{-5} K^{-1}.']]
    ],
    result: 'The linear expansivity of copper was found to be 1.70 × 10^{-5} K^{-1} (standard value about 1.7 × 10^{-5} K^{-1}).',
    err: ['The whole rod, especially its ends, may not reach the temperature of the steam.', 'The frame of the apparatus may also expand a little.', 'It is hard to judge the exact point of contact of the spherometer screw.'],
    viva: [
      ['Define linear expansivity.', 'The increase in length per unit original length per kelvin rise in temperature.'],
      ['What is its unit?', 'K^{-1} (the same size as °C^{-1}).'],
      ['How is α related to the cubical expansivity γ?', 'γ = 3α.'],
      ['How do you find the least count of a spherometer?', 'Divide the pitch of the screw by the number of divisions on the circular scale.'],
      ['Why are gaps left between railway rails?', 'To allow expansion in hot weather without bending the rails.']
    ]
  },
  'Specific heat capacity of a solid by the method of mixtures': {
    aim: 'To determine the specific heat capacity of aluminium by the method of mixtures.',
    app: ['Copper calorimeter with stirrer and insulating box', 'Aluminium block with thread', 'Steam heater or boiling-water bath', 'Two thermometers', 'Physical balance', 'Water'],
    steps: [
      'Weigh the solid (m) and the empty calorimeter with stirrer (m_c).',
      'Half fill the calorimeter with water, weigh again and find the mass of water m_w.',
      'Heat the solid in the heater until its temperature θ_2 is steady.',
      'Note the initial temperature θ_1 of the water in the calorimeter.',
      'Quickly transfer the hot solid into the water.',
      'Stir and note the highest steady temperature θ of the mixture.',
      'Repeat the experiment twice more.',
      'Calculate s from ms(θ_2 - θ) = (m_ws_w + m_cs_c)(θ - θ_1).'
    ],
    table: [['S.N.', 'm (g)', 'm_w (g)', 'm_c (g)', 'θ_1 (°C)', 'θ_2 (°C)', 'θ (°C)', 's (J kg^{-1} K^{-1})'], [
      ['1', '100', '120', '80', '25.0', '99.0', '35.6', '894'],
      ['2', '100', '120', '80', '24.0', '99.0', '34.8', '900'],
      ['3', '100', '120', '80', '26.0', '99.0', '36.5', '898']
    ]],
    calc: [
      's_w = 4200 J kg^{-1} K^{-1} and s_c = 385 J kg^{-1} K^{-1}.',
      ['steps', ['m_ws_w + m_cs_c = 0.120 × 4200 + 0.080 × 385 = 534.8 J K^{-1}.', 'Set 1: 0.100 × s × (99.0 - 35.6) = 534.8 × (35.6 - 25.0).', 's = {534.8 × 10.6//0.100 × 63.4} = 894 J kg^{-1} K^{-1}.', 'Mean s = {894 + 900 + 898//3} = 897 J kg^{-1} K^{-1}.']]
    ],
    result: 'The specific heat capacity of aluminium was found to be 897 J kg^{-1} K^{-1} (standard value about 900 J kg^{-1} K^{-1}).',
    err: ['Some heat is lost while the solid is carried to the calorimeter.', 'Hot water drops or steam may be carried over with the solid.', 'The heat capacity of the thermometer is neglected.'],
    viva: [
      ['Define specific heat capacity.', 'The heat needed to raise the temperature of 1 kg of a substance by 1 K.'],
      ['What is thermal (heat) capacity?', 'The heat needed to raise the temperature of a whole body by 1 K. It equals ms, unit J K^{-1}.'],
      ['What is water equivalent?', 'The mass of water that needs the same heat as the body for the same temperature rise.'],
      ['Why is the calorimeter polished?', 'A polished surface is a poor radiator, so less heat is lost.'],
      ['How can the heat loss be reduced further?', 'Start with water a little below room temperature, so that the final temperature is about as much above it.']
    ]
  },
  'Thermal conductivity by Searle’s method': {
    aim: 'To determine the thermal conductivity of copper by Searle’s method.',
    app: ['Searle’s apparatus with lagged copper bar', 'Steam generator', 'Constant-head water supply', 'Four thermometers', 'Measuring cylinder or beaker and balance', 'Stopwatch', 'Vernier callipers'],
    steps: [
      'Measure the diameter of the bar and the distance d between the two thermometer holes in it.',
      'Pass steam through the chamber at one end of the bar.',
      'Let water flow at a slow constant rate through the tube coiled round the other end.',
      'Wait until all four thermometers show constant readings.',
      'Note θ_1 and θ_2 on the bar, and the water outlet θ_3 and inlet θ_4 temperatures.',
      'Collect the outflowing water for a measured time t and find its mass m.',
      'Repeat the collection twice more while the readings stay steady.',
      'Calculate k for each set and find the mean.'
    ],
    table: [['S.N.', 'θ_1 (°C)', 'θ_2 (°C)', 'θ_3 (°C)', 'θ_4 (°C)', 'm (kg)', 't (s)', 'k (W m^{-1} K^{-1})'], [
      ['1', '72.0', '56.0', '30.0', '20.0', '0.553', '300', '385'],
      ['2', '72.0', '56.0', '30.0', '20.0', '0.550', '300', '383'],
      ['3', '72.0', '56.0', '30.0', '20.0', '0.556', '300', '387']
    ]],
    calc: [
      'Diameter = 4.00 cm, so A = π(0.0200)^2 = 1.257 × 10^{-3} m^2. d = 0.100 m and s_w = 4200 J kg^{-1} K^{-1}.',
      ['steps', ['Set 1: heat rate = {0.553 × 4200 × 10.0//300} = 77.4 W.', 'Temperature gradient = {72.0 - 56.0//0.100} = 160 K m^{-1}.', 'k = {77.4//1.257 × 10^{-3} × 160} = 385 W m^{-1} K^{-1}.', 'Mean k = {385 + 383 + 387//3} = 385 W m^{-1} K^{-1}.']]
    ],
    result: 'The thermal conductivity of copper was found to be 385 W m^{-1} K^{-1} (standard value about 385 to 400 W m^{-1} K^{-1}).',
    err: ['Some heat still escapes through the sides of the bar.', 'The thermometers may not be at exactly the same temperature as the bar.', 'The rate of water flow may change if the water head changes.'],
    viva: [
      ['Define thermal conductivity.', 'The rate of heat flow per unit area per unit temperature gradient in the steady state.'],
      ['What is temperature gradient?', 'The fall in temperature per unit length along the direction of heat flow. Unit: K m^{-1}.'],
      ['Why is a thick bar used?', 'It carries a large rate of heat flow, and the side losses are small in comparison.'],
      ['Why does the water enter at the end farther from the steam?', 'It flows against the heat flow and takes up the heat steadily, so the outlet temperature is well defined.'],
      ['Why is a metal a good conductor of heat?', 'Its free electrons carry energy quickly through it.']
    ]
  },
  'Thickness of a glass slab from lateral shift': {
    aim: 'To determine the thickness of a rectangular glass slab by measuring the lateral shift of a ray of light.',
    app: ['Rectangular glass slab', 'Drawing board and white paper', 'Four pins', 'Protractor', 'Half-metre scale', 'Sharp pencil'],
    steps: [
      'Fix the paper on the board, place the slab on it and trace its outline.',
      'Draw a normal on one face and an incident ray at angle i = 30°.',
      'Fix two pins P and Q upright on the incident ray.',
      'Look through the opposite face and fix pins R and S in line with the images of P and Q.',
      'Remove the slab, draw the emergent ray through R and S and the refracted ray inside the outline.',
      'Produce the incident ray forward and measure the perpendicular distance d between it and the emergent ray.',
      'Measure the angle of refraction r.',
      'Repeat for i = 40°, 45° and 60°, then calculate t = {d cos r//sin(i - r)}.'
    ],
    table: [['S.N.', 'i (degrees)', 'r (degrees)', 'd (cm)', 't (cm)'], [
      ['1', '30', '19.5', '1.15', '5.95'],
      ['2', '40', '25.5', '1.65', '5.95'],
      ['3', '45', '28.0', '2.00', '6.04'],
      ['4', '60', '35.5', '3.05', '5.99']
    ]],
    calc: [
      ['steps', ['Set 1: t = {1.15 × cos 19.5°//sin(30° - 19.5°)} = {1.15 × 0.9426//0.1822} = 5.95 cm.', 'Mean t = {5.95 + 5.95 + 6.04 + 5.99//4} = 5.98 cm.']]
    ],
    result: 'The thickness of the glass slab was found to be 5.98 cm (value measured directly with the scale: 6.00 cm).',
    err: ['The outline of the slab may be drawn slightly outside its true faces.', 'The faces of the slab may not be exactly parallel.', 'A small error in measuring r changes sin(i - r) noticeably at small angles.'],
    viva: [
      ['State Snell’s law.', 'For two given media and one colour of light, {sin i//sin r} is constant.'],
      ['What is the lateral shift at normal incidence?', 'Zero, because the ray passes straight through.'],
      ['On what does lateral shift depend?', 'On the thickness of the slab, its refractive index, the angle of incidence and the colour of light.'],
      ['Which colour suffers the larger shift, red or violet?', 'Violet, because glass has a larger refractive index for it.'],
      ['Does the frequency of light change inside glass?', 'No. The speed and wavelength decrease, but the frequency stays the same.']
    ]
  },
  'Refractive index of glass with a travelling microscope': {
    aim: 'To determine the refractive index of glass using a travelling microscope.',
    app: ['Travelling microscope', 'Glass slabs of different thickness', 'White paper with an ink mark', 'Chalk powder', 'Reading lens'],
    steps: [
      'Find the least count of the vertical scale of the microscope.',
      'Focus the eyepiece on the cross-wires.',
      'Focus the microscope on the ink mark and note the reading R_1.',
      'Place the slab over the mark, raise the microscope to focus the image of the mark and note R_2.',
      'Sprinkle a little chalk powder on the top of the slab, focus on it and note R_3.',
      'Find real depth = R_3 - R_1 and apparent depth = R_3 - R_2.',
      'Repeat with slabs of other thicknesses.',
      'Calculate μ for each slab and find the mean.'
    ],
    table: [['S.N.', 'R_1 (cm)', 'R_2 (cm)', 'R_3 (cm)', 'Real depth (cm)', 'Apparent depth (cm)', 'μ'], [
      ['1', '1.254', '1.585', '2.262', '1.008', '0.677', '1.49'],
      ['2', '1.254', '1.924', '3.256', '2.002', '1.332', '1.50'],
      ['3', '1.254', '2.262', '4.262', '3.008', '2.000', '1.50']
    ]],
    calc: [
      ['steps', ['Slab 2: real depth = 3.256 - 1.254 = 2.002 cm; apparent depth = 3.256 - 1.924 = 1.332 cm.', 'μ = {2.002//1.332} = 1.50.', 'Mean μ = {1.49 + 1.50 + 1.50//3} = 1.50.']]
    ],
    result: 'The refractive index of glass was found to be 1.50 (standard value for crown glass about 1.5).',
    err: ['The eye can focus over a small range of positions, so the exact focus is uncertain.', 'The chalk grains have a finite size.', 'A scratched or dirty slab gives a poor image.'],
    viva: [
      ['What is apparent depth?', 'The depth at which an object in a denser medium appears to be when seen from a rarer medium.'],
      ['How is the normal shift related to μ?', 'Shift = t(1 - {1//μ}), where t is the thickness.'],
      ['Has refractive index a unit?', 'No. It is a ratio.'],
      ['On what does refractive index depend?', 'On the medium, the colour of light and the temperature.'],
      ['Why should the microscope view be along the normal?', 'The relation μ = real depth ÷ apparent depth holds only for near-normal viewing.']
    ]
  },
  'Focal length of a concave mirror': {
    aim: 'To determine the focal length of a concave mirror by the u-v method.',
    app: ['Optical bench with uprights', 'Concave mirror', 'Object pin and image pin', 'Index rod', 'Metre scale'],
    steps: [
      'Find a rough focal length using a distant object.',
      'Mount the mirror and the two pins on the bench at the same height.',
      'Find the index correction with the index rod.',
      'Place the object pin at a distance greater than f from the pole.',
      'Move the image pin until it has no parallax with the inverted image of the object pin.',
      'Note the positions and find u and v from the pole.',
      'Repeat for several object distances on both sides of 2f.',
      'Calculate f = {uv//u + v} for each set and find the mean.'
    ],
    table: [['S.N.', 'u (cm)', 'v (cm)', 'f = uv/(u + v) (cm)'], [
      ['1', '20.0', '60.5', '15.03'],
      ['2', '25.0', '37.3', '14.97'],
      ['3', '30.0', '30.1', '15.02'],
      ['4', '45.0', '22.4', '14.96']
    ]],
    calc: [
      'Real object and real image distances are taken as positive.',
      ['steps', ['Set 1: f = {20.0 × 60.5//20.0 + 60.5} = {1210//80.5} = 15.03 cm.', 'Mean f = {15.03 + 14.97 + 15.02 + 14.96//4} = 15.0 cm.']]
    ],
    result: 'The focal length of the concave mirror was found to be 15.0 cm (the value marked on the mirror, or R/2, is 15 cm).',
    err: ['The index correction may be wrong or left out.', 'The image is blurred by spherical aberration if the mirror has a wide aperture.', 'The uprights may not be exactly above their scale marks.'],
    viva: [
      ['What is the principal focus of a concave mirror?', 'The point on the principal axis where rays parallel and close to the axis meet after reflection.'],
      ['How are f and R related?', 'f = {R//2}.'],
      ['Where is the image when the object is at the centre of curvature?', 'At the centre of curvature: real, inverted and of the same size.'],
      ['When does a concave mirror form a virtual image?', 'When the object is between the pole and the focus.'],
      ['Give one use of a concave mirror.', 'As a shaving or dentist’s mirror, or as the reflector in a torch or telescope.']
    ]
  },
  'Ohm’s law and the resistance of a resistor': {
    aim: 'To verify Ohm’s law and determine the resistance of a given resistor.',
    app: ['Resistor', 'DC supply or battery', 'Ammeter (0 to 1 A)', 'Voltmeter (0 to 5 V)', 'Rheostat', 'Plug key', 'Connecting wires'],
    steps: [
      'Draw the circuit diagram and note the zero error and least count of both meters.',
      'Join the battery, key, rheostat, ammeter and resistor in series.',
      'Join the voltmeter across the resistor, with positive terminals towards the positive side of the battery.',
      'Close the key and set the rheostat for a small current.',
      'Read V and I.',
      'Change the rheostat to get at least four different pairs of readings.',
      'Calculate {V//I} for each pair and find the mean.',
      'Draw the I against V graph.'
    ],
    table: [['S.N.', 'V (V)', 'I (A)', 'R = V/I (Ω)'], [
      ['1', '1.00', '0.10', '10.0'],
      ['2', '2.00', '0.20', '10.0'],
      ['3', '3.00', '0.29', '10.3'],
      ['4', '4.00', '0.40', '10.0']
    ]],
    calc: [
      ['steps', ['Set 1: R = {1.00//0.10} = 10.0 Ω.', 'Mean R = {10.0 + 10.0 + 10.3 + 10.0//4} = 10.1 Ω.']]
    ],
    result: '{V//I} was constant within experimental error, so Ohm’s law is verified. The resistance was 10.1 Ω (marked value 10 Ω, tolerance 5%).',
    err: ['The resistance of loose or dirty contacts adds to the circuit.', 'The meters have a limited least count and may not be exactly calibrated.', 'The voltmeter draws a small current, so the ammeter does not read the resistor current exactly.'],
    viva: [
      ['State Ohm’s law.', 'At constant temperature and other physical conditions, the current through a conductor is proportional to the p.d. across it.'],
      ['Define one ohm.', 'The resistance of a conductor that carries 1 A when the p.d. across it is 1 V.'],
      ['What is the use of the rheostat?', 'To change the current in the circuit.'],
      ['Name a device that does not obey Ohm’s law.', 'A semiconductor diode (also a filament lamp).'],
      ['What is conductance?', 'The reciprocal of resistance. Its unit is siemens (S).']
    ]
  },
  'Resistivity of a metal wire': {
    aim: 'To determine the resistivity of the material of a constantan wire.',
    app: ['Constantan wire stretched along a metre scale', 'Jockey or crocodile clip', 'DC supply', 'Rheostat', 'Ammeter', 'Voltmeter', 'Plug key', 'Screw gauge'],
    steps: [
      'Find the least count and zero error of the screw gauge.',
      'Measure the diameter of the wire and find the mean radius r.',
      'Join the supply, key, rheostat, ammeter and wire in series.',
      'Connect the voltmeter across the length l of the wire being used.',
      'Take l = 40 cm, adjust the rheostat so that V = 0.50 V and read I.',
      'Repeat for l = 60, 80 and 100 cm, keeping V the same.',
      'Calculate R = {V//I} and {R//l} for each length.',
      'Calculate ρ = {R//l} × πr^2 using the mean value of {R//l}.'
    ],
    table: [['S.N.', 'l (m)', 'V (V)', 'I (A)', 'R = V/I (Ω)', 'R/l (Ω m^{-1})'], [
      ['1', '0.40', '0.50', '0.320', '1.56', '3.91'],
      ['2', '0.60', '0.50', '0.214', '2.34', '3.89'],
      ['3', '0.80', '0.50', '0.160', '3.13', '3.91'],
      ['4', '1.00', '0.50', '0.128', '3.91', '3.91']
    ]],
    calc: [
      'Mean diameter = 0.40 mm, so r = 0.20 × 10^{-3} m and πr^2 = 1.257 × 10^{-7} m^2.',
      ['steps', ['Mean {R//l} = {3.91 + 3.89 + 3.91 + 3.91//4} = 3.905 Ω m^{-1}.', 'ρ = 3.905 × 1.257 × 10^{-7} = 4.9 × 10^{-7} Ω m.']]
    ],
    result: 'The resistivity of constantan was found to be 4.9 × 10^{-7} Ω m (standard value about 4.9 × 10^{-7} Ω m).',
    err: ['The wire may not have a uniform cross-section.', 'Contact resistance at the clips adds to the resistance of the wire.', 'The length between the contacts may not be judged exactly.'],
    viva: [
      ['Define resistivity.', 'The resistance of a conductor of unit length and unit area of cross-section.'],
      ['What is the SI unit of resistivity?', 'Ohm metre (Ω m).'],
      ['What is conductivity?', 'The reciprocal of resistivity. Its unit is S m^{-1}.'],
      ['Why is constantan used for standard resistors?', 'It has a high resistivity and its resistance changes very little with temperature.'],
      ['If the wire is stretched to twice its length, what happens to its resistance and resistivity?', 'Resistance becomes four times (the volume is constant). Resistivity does not change.']
    ]
  },
  'I-V characteristics of a light bulb': {
    aim: 'To study the current-voltage characteristic of a filament bulb.',
    app: ['Torch bulb (6 V, 0.3 A) in a holder', 'Variable DC supply, or battery with a potential divider', 'Ammeter (0 to 0.5 A)', 'Voltmeter (0 to 10 V)', 'Plug key', 'Connecting wires'],
    steps: [
      'Note the rating of the bulb and the least count of the meters.',
      'Connect the supply across the ends of the potential divider through the key.',
      'Join the bulb and ammeter in series between one end and the sliding contact.',
      'Join the voltmeter across the bulb.',
      'Set the slider for zero voltage and close the key.',
      'Raise V to 0.5, 1.0, 2.0, 4.0 and 6.0 V and read I each time.',
      'Calculate R = {V//I} for each reading.',
      'Plot I against V and describe the shape of the curve.'
    ],
    table: [['S.N.', 'V (V)', 'I (A)', 'R = V/I (Ω)'], [
      ['1', '0.5', '0.09', '5.6'],
      ['2', '1.0', '0.12', '8.3'],
      ['3', '2.0', '0.17', '11.8'],
      ['4', '4.0', '0.24', '16.7'],
      ['5', '6.0', '0.30', '20.0']
    ]],
    calc: [
      ['steps', ['At 0.5 V: R = {0.5//0.09} = 5.6 Ω.', 'At 6.0 V: R = {6.0//0.30} = 20 Ω.', 'So R at 6 V is {20.0//5.6} = 3.6 times R at 0.5 V.']]
    ],
    result: 'The I-V graph is a curve that bends towards the V axis. The resistance rose from 5.6 Ω to 20 Ω (at the rating, {6 V//0.3 A} = 20 Ω), so the bulb is non-ohmic.',
    err: ['The meter readings are small at low voltage, so their percentage error is large.', 'The filament may still be warming or cooling when the reading is taken.', 'The voltmeter and connecting wires affect the readings slightly.'],
    viva: [
      ['What is a non-ohmic conductor?', 'One for which the current is not proportional to the p.d.'],
      ['Why does the resistance of a metal increase with temperature?', 'The ions vibrate more, so electrons collide with them more often.'],
      ['Why is a potential divider used?', 'It can vary the voltage across the bulb continuously from zero.'],
      ['How do you find the power of the bulb at any point?', 'Multiply the voltage and current: P = VI. At the rating it is 6 × 0.3 = 1.8 W.'],
      ['Why is the filament made of tungsten?', 'It has a very high melting point.']
    ]
  }
});
