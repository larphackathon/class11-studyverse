/* Unit order and hours: CDC Secondary Education Curriculum 2076, Physics, Grade 11. */
window.PHYSICS = [
  ['Mechanics', [['Physical quantities', 3, 'physical-quantities', 'Anything that can be measured and written as a number with a unit.'], ['Vectors and scalars', 4, 'vectors', 'Quantities that need both a size and a direction.'], ['Kinematics', 5, 'kinematics', 'The study of motion without asking what causes it.'], ['Dynamics', 6, 'dynamics', 'The study of forces and how they change motion.'], ['Work, energy and power', 6, 'work-energy', 'How forces transfer energy, and how quickly.'], ['Circular motion', 6, 'circular-motion', 'Motion along a circle, where the direction of velocity always changes.'], ['Gravitation', 10, 'gravitation', 'The attraction between all masses, from falling apples to satellites.'], ['Elasticity', 5, 'elasticity', 'How solids stretch and return to their shape.']]],
  ['Heat and thermodynamics', [['Heat and temperature', 3, 'heat-temperature', 'What temperature measures and which way heat flows.'], ['Thermal expansion', 4, 'thermal-expansion', 'How size changes when temperature changes.'], ['Quantity of heat', 6, 'quantity-of-heat', 'How much heat is needed to change temperature or state.'], ['Rate of heat flow', 5, 'heat-flow', 'How quickly heat moves by conduction, convection and radiation.'], ['Ideal gas', 8, 'ideal-gas', 'How pressure, volume and temperature of a gas are linked, and why.']]],
  ['Waves and optics', [['Reflection at curved mirrors', 2, 'mirrors', 'How concave and convex mirrors form images.'], ['Refraction at plane surface', 4, 'refraction', 'How light bends when it passes between materials.'], ['Refraction through prism', 3, 'prisms', 'How a prism deviates light.'], ['Lenses', 3, 'lenses', 'How curved glass forms images.'], ['Dispersion of light', 3, 'dispersion', 'How white light separates into colours.']]],
  ['Electricity and magnetism', [['Electric charge', 3, 'electric-charges', 'Positive and negative charge, and the force between them.'], ['Electric field', 3, 'electric-field', 'The region around a charge where another charge feels a force.'], ['Electric potential', 4, 'electric-potential', 'The energy side of electric fields.'], ['Capacitors', 7, 'capacitor', 'A device that stores charge and energy.'], ['Direct current circuits', 10, 'dc-circuits', 'Steady currents, resistance, emf and power.']]],
  ['Modern physics', [['Nuclear physics', 6, 'nuclear-physics', 'The tiny, dense centre of the atom and its energy.'], ['Solids and semiconductors', 3, 'solids', 'Why some solids conduct and others do not.'], ['Recent trends in physics', 6, 'recent-trends', 'Elementary particles and the story of the Universe.']]]
];
const MG = '#/physics/kinematics/motion-graphs/';
/* The branch for Motion graphs. Other branches are built from the chapter files. */
window.GRAPHTREE = { t: 'Motion graphs', d: 'Pictures of motion. Read velocity, acceleration and displacement straight from a graph.', go: MG + 'learn', c: [
    { t: 'Displacement-time graph', d: 'Shows where an object is at each time. Its gradient is velocity.', go: MG + 'learn/st', c: [
      { t: 'Flat line', d: 'Position is not changing, so the object is at rest.' },
      { t: 'Straight sloping line', d: 'Equal displacement in equal times, so velocity is constant.' },
      { t: 'Curve', d: 'The gradient keeps changing, so velocity is changing. Use a tangent for velocity at one instant.' }] },
    { t: 'Velocity-time graph', d: 'Shows how fast, and which way, an object moves at each time.', go: MG + 'learn/vt', c: [
      { t: 'Gradient', d: 'Gives acceleration.' },
      { t: 'Area under the graph', d: 'Gives displacement.' },
      { t: 'Below the time axis', d: 'The object is moving in the negative direction.', go: MG + 'learn/negative' }] },
    { t: 'Drawing a graph for full marks', d: 'Axes, units, scale, points and line.', go: MG + 'learn/draw' }] };
/* A course: areas with their units, marks of each area, and how many questions each area gets in a full paper (from the CDC grid). */
window.COURSES = [{
  id: 'physics', name: 'Physics', sym: 'F', color: '#4d8dff', full: 75, areas: PHYSICS, grid: [26, 15, 9, 16, 9], sheet: 'Formulas', ask: 'velocity negative hunchha ra?',
  plan: { A: [5, 0, 4, 1, 1], B: [1, 3, 1, 3, 0], C: [2, 0, 0, 0, 1] }, quick: [3, 2, 2, 2, 1],
  labNote: 'Internal assessment is 25 marks: 16 for practical work, 6 for trimester exams and 3 for participation. You do 10 experiments in a year. These are the ones listed by CDC.'
}];
