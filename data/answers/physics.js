/* Model answers: what a full-mark answer could look like on paper, written for this site. One entry per exam question,
   one list of lines per part, in the same order as the parts. They cover every marking point, in the CDC/NEB style. */
Object.assign(window.ANSWERS = window.ANSWERS || {}, {
  b1: [
    ['The gradient (slope) of a displacement-time graph gives the velocity of the body.'],
    ['No. A line parallel to the displacement axis would mean the displacement changes while no time passes.', 'Then velocity = {Δs//Δt} = {Δs//0} would be infinite, which is impossible for a real body.'],
    ['Velocity = gradient = {change in displacement//change in time}', 'v = {40 − 10//5 − 0} = {30//5}', 'v = 6 m/s, along the positive direction of the road.']
  ],
  b2: [
    ['Draw time (s) on the x-axis and velocity (m/s) on the y-axis with an even scale.', 'Join (0, 0) to (5, 15) with a straight line (uniform acceleration), then a flat line to (15, 15) (constant velocity), then a straight line down to (20, 0) (uniform retardation).'],
    ['Displacement = area under the v-t graph. The shape is a trapezium with parallel sides 20 s and 10 s and height 15 m/s.', 's = ½ × (20 + 10) × 15', 's = 225 m'],
    ['Average velocity = {total displacement//total time} = {225//20} = 11.25 m/s']
  ],
  b3: [
    ['a = {v − u//t} = {−10 − 10//8} = −2.5 m/s^2', 'The negative sign shows the acceleration is opposite to the starting velocity.'],
    ['It changes direction when v = 0: 10 − 2.5t = 0, so t = 4 s.'],
    ['From 0 to 4 s the area above the axis is ½ × 4 × 10 = 20 m; from 4 to 8 s the area below is 20 m.', 'Displacement = 20 + (−20) = 0', 'Distance = 20 + 20 = 40 m'],
    ['The trolley goes 20 m forward and then 20 m back to where it started.', 'Displacement is a vector, so the two areas cancel; distance is a scalar and counts the whole path, so they add.']
  ],
  c1x: [
    ['a = gradient = {18 − 0//6 − 0} = 3 m/s^2', 'Resultant force F = ma = 1200 × 3 = 3600 N, in the direction of motion.'],
    ['Zero.', 'Between 6 s and 16 s the graph is flat, so the velocity is constant and a = 0. By F = ma, the resultant force is zero (the driving force just balances friction and air resistance).'],
    ['Displacement = area under the v-t graph:', '0–6 s: ½ × 6 × 18 = 54 m; 6–16 s: 10 × 18 = 180 m; 16–22 s: ½ × 6 × 18 = 54 m', 'Total s = 54 + 180 + 54 = 288 m'],
    ['0 to 6 s: a curve that gets steeper (velocity increasing), reaching 54 m.', '6 to 16 s: a straight sloping line (constant velocity) from 54 m to 234 m.', '16 to 22 s: a curve that gets flatter and becomes horizontal at 288 m (the jeep stops).']
  ],
  c2x: [
    ['Axes: time (s) on x, velocity (m/s) on y, with labels, units and an even scale.', 'Bus: a horizontal line at 12 m/s from 0 to 15 s.', 'Motorbike: a straight line from (0, 0) to (10, 20), then a horizontal line at 20 m/s to 15 s.'],
    ['Distance of the bus in 10 s = 12 × 10 = 120 m.', 'Distance of the motorbike = area of triangle = ½ × 10 × 20 = 100 m.', 'So the bus is 120 − 100 = 20 m ahead at 10 s.'],
    ['After 10 s the motorbike gains on the bus at 20 − 12 = 8 m/s.', 'Time to close the 20 m gap = {20//8} = 2.5 s, so it catches the bus at t = 10 + 2.5 = 12.5 s.', 'Position = distance of the bus = 12 × 12.5 = 150 m from the starting point.']
  ],
  'physical-quantities-e0': [
    ['Principle of homogeneity: a physical equation is correct only if every term on both sides has the same dimensions.'],
    ['[v^2] = [u^2] = [LT^{−1}]^2 = [L^2T^{−2}]', '[2as] = [LT^{−2}][L] = [L^2T^{−2}] (2 is a number with no dimensions)', 'Every term has the same dimensions, so the equation is dimensionally correct.'],
    ['It cannot find the value of dimensionless constants such as ½ or 2π.', 'It cannot derive equations that have more than one term added, or that contain trigonometric, logarithmic or exponential functions.']
  ],
  'vectors-e0': [
    ['If two vectors acting at a point are represented in size and direction by the two adjacent sides of a parallelogram drawn from that point,', 'then their resultant is represented in size and direction by the diagonal of the parallelogram drawn from the same point.'],
    ['Let P = OA and Q = OB act at O with angle θ between them. Complete the parallelogram OACB; the diagonal OC = R. Drop a perpendicular CD from C to OA produced.', 'In triangle ACD: AD = Q cos θ and CD = Q sin θ.', 'In right triangle OCD: OC^2 = OD^2 + CD^2 = (P + Q cos θ)^2 + (Q sin θ)^2', '= P^2 + 2PQ cos θ + Q^2(cos^2 θ + sin^2 θ)', 'R = √{P^2 + Q^2 + 2PQ cos θ}']
  ],
  'equations-e0': [
    ['A projectile is a body thrown into the air with some initial velocity, which then moves under gravity alone (air resistance neglected).'],
    ['T = {2u sin θ//g} = {2 × 20 × sin 30°//10} = {2 × 20 × 0.5//10} = 2 s', 'Horizontal velocity = u cos θ = 20 × cos 30° = 17.3 m/s', 'R = u cos θ × T = 17.3 × 2 = 34.6 m'],
    ['At 60°. R = {u^2 sin 2θ//g} and sin(2 × 30°) = sin 60° = sin 120° = sin(2 × 60°): complementary angles θ and 90° − θ give the same range.']
  ],
  'equations-e1': [
    ['Horizontal: no acceleration, so x = ut, giving t = {x//u}.', 'Vertical: starts from rest, so y = ½gt^2 = ½g({x//u})^2', 'y = ({g//2u^2})x^2. This has the form y = kx^2 (k constant), which is a parabola.'],
    ['Vertical motion: 80 = ½ × 10 × t^2, so t^2 = 16 and t = 4 s.', 'Horizontal distance = ut = 15 × 4 = 60 m from the foot of the cliff.'],
    ['Horizontal velocity v_x = 15 m/s; vertical velocity v_y = gt = 10 × 4 = 40 m/s.', 'v = √{15^2 + 40^2} = √{1825} = 42.7 m/s', 'tan β = {40//15} = 2.67, so β = 69.4° below the horizontal.'],
    ['Both land at the same time (after 4 s). The time of fall depends only on the vertical motion, which is the same for both (starting vertical velocity zero, acceleration g); horizontal velocity does not affect it.']
  ],
  'dynamics-e0': [
    ['The total linear momentum of a system remains constant if no external force acts on it.'],
    ['Momentum before = momentum after: 1200 × 15 + 1800 × 0 = (1200 + 1800)v', '18 000 = 3000v, so v = 6 m/s in the direction in which the car was moving.'],
    ['No. Friction from the road is an external force on the vehicles, so the law does not apply to the vehicles alone. Their momentum is passed to the Earth, and the momentum of vehicles + Earth stays constant.']
  ],
  'dynamics-e1': [
    ['The limiting friction is directly proportional to the normal reaction (F = μR).', 'For a given normal reaction, it does not depend on the area of the surfaces in contact.'],
    ['When the block just begins to slide at the angle of repose θ, the forces along and perpendicular to the plane balance (draw the block with mg, R and F).', 'Along the plane: F = mg sin θ; perpendicular: R = mg cos θ.', 'μ = {F//R} = {mg sin θ//mg cos θ} = tan θ'],
    ['μ_s = tan 35° = 0.70'],
    ['Along the plane: ma = mg sin 45° − μ_k mg cos 45°', 'a = g(sin 45° − 0.60 cos 45°) = 10 × 0.707 × (1 − 0.60)', 'a = 2.8 m/s^2 down the plane.']
  ],
  'work-energy-e0': [
    ['The work done by the resultant force on a body is equal to the change in its kinetic energy: W = ½mv^2 − ½mu^2.'],
    ['Energy changed to other forms = loss of potential energy between the heights = mg(20 − 12.8) = 0.50 × 10 × 7.2 = 36 J (heat and sound).', 'Just after the bounce, its KE becomes PE at 12.8 m: ½mv^2 = mg × 12.8', 'v = √{2 × 10 × 12.8} = √{256} = 16 m/s'],
    ['No, it is inelastic, because kinetic energy is not conserved: the ball does not return to its original height.']
  ],
  'work-energy-e1': [
    ['In an elastic collision, both momentum and kinetic energy are conserved; in an inelastic collision, only momentum is conserved.', 'In an inelastic collision some kinetic energy changes to heat, sound or deformation; in an elastic collision none is lost.'],
    ['Momentum: m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2, so m_1(u_1 − v_1) = m_2(v_2 − u_2) … (1)', 'Kinetic energy: m_1(u_1^2 − v_1^2) = m_2(v_2^2 − u_2^2), so m_1(u_1 − v_1)(u_1 + v_1) = m_2(v_2 − u_2)(v_2 + u_2) … (2)', 'Dividing (2) by (1): u_1 + v_1 = v_2 + u_2, so u_1 − u_2 = v_2 − v_1: speed of approach = speed of separation.'],
    ['v_1 = {(m_1 − m_2)u_1//m_1 + m_2} = {(2 − 4) × 6//6} = −2 m/s (it rebounds)', 'v_2 = {2m_1u_1//m_1 + m_2} = {2 × 2 × 6//6} = 4 m/s forward'],
    ['Common velocity v = {2 × 6//2 + 4} = 2 m/s', 'KE before = ½ × 2 × 6^2 = 36 J; KE after = ½ × 6 × 2^2 = 12 J', 'Loss of KE = 36 − 12 = 24 J']
  ],
  'circular-motion-e0': [
    ['On a banked road, the horizontal component of the normal reaction (R sin θ) provides the centripetal force {mv^2//r},', 'so vehicles can turn safely without depending on friction alone, which reduces skidding and wear of tyres.'],
    ['tan θ = {v^2//rg} = {20^2//80 × 10} = {400//800} = 0.5', 'θ = tan^{−1} 0.5 = 26.6°'],
    ['No. tan θ = {v^2//rg} does not contain mass, so the same angle suits a heavy truck moving at the same speed.']
  ],
  'circular-motion-e1': [
    ['A body moves with speed v in a circle of radius r. In a small time Δt it turns through angle Δθ, and its velocity vector turns by the same angle (draw the triangle of velocities).', 'The triangles of position and velocity are similar: {Δv//v} = {Δs//r} = {vΔt//r}', 'a = {Δv//Δt} = {v^2//r}, directed towards the centre of the circle.'],
    ['On a horizontal table the tension alone gives the centripetal force: T = {mv^2//r}', '30 = {0.50 × v^2//1.0}, so v^2 = 60', 'v = 7.7 m/s'],
    ['At the lowest point, because there the tension must support the weight as well as give the centripetal force: T = {mv^2//r} + mg.', '30 = 0.50 × v^2 + 0.50 × 10, so 0.50v^2 = 25', 'v = √{50} = 7.1 m/s']
  ],
  'gravitation-e0': [
    ['Escape velocity is the least velocity with which a body must be projected from the surface of a planet so that it escapes the planet’s gravity and never returns.'],
    ['To escape, its kinetic energy must equal the work needed to take it from the surface to infinity: ½mv_e^2 = {GMm//R}', 'v_e = √{{2GM//R}}; and since GM = gR^2, v_e = √{2gR}'],
    ['v_e = √{2 × 1.62 × 1.74 × 10^6} = √{5.64 × 10^6}', 'v_e = 2.37 × 10^3 m/s (about 2.4 km/s)']
  ],
  'gravitation-e1': [
    ['The gravitational force on the satellite gives the centripetal force: {GMm//r^2} = {mv^2//r}', 'v = √{{GM//r}}, where r = R + h'],
    ['r = 6.4 × 10^6 + 0.6 × 10^6 = 7.0 × 10^6 m', 'v = √{{6.67 × 10^{−11} × 6.0 × 10^{24}//7.0 × 10^6}} = 7.56 × 10^3 m/s', 'T = {2πr//v} = {2π × 7.0 × 10^6//7.56 × 10^3} = 5.8 × 10^3 s (about 97 minutes)'],
    ['A geostationary satellite moves above the equator from west to east with a period of 24 hours, so it stays above the same place on the Earth.', 'This one cannot be geostationary, because its period is only about 97 minutes, not 24 hours (it is far too low).'],
    ['The astronauts and the satellite fall towards the Earth with the same acceleration, so the floor pushes nothing on them: there is no normal reaction, and they feel weightless.']
  ],
  'elasticity-e0': [
    ['Within the elastic limit, the extension (strain) is directly proportional to the applied force (stress).'],
    ['Y = {Fl//Ae} = {80 × 1.5//5.0 × 10^{−7} × 1.2 × 10^{−3}}', 'Y = 2.0 × 10^{11} N/m^2'],
    ['Rubber shows elastic hysteresis: as the tyre is loaded and unloaded on each turn, the unloading curve differs from the loading curve, and the energy equal to the area of the loop changes into heat, so the tyres warm up.']
  ],
  'heat-temperature-e0': [
    ['Heat is energy in transit from a hotter to a colder body; temperature is a measure of the average kinetic energy of the molecules (how hot a body is).', 'Heat is measured in joules (J); temperature in kelvin (K) or °C. Temperature decides the direction in which heat flows.'],
    ['If two bodies A and B are each in thermal equilibrium with a third body C, then A and B are in thermal equilibrium with each other.'],
    ['When the thermometer is placed in contact with the body, heat flows into the mercury until both are at the same temperature.', 'We must wait until thermal equilibrium is reached (the mercury stops rising); only then does the reading equal the body’s temperature (zeroth law).']
  ],
  'thermal-expansion-e0': [
    ['Linear expansivity α is the increase in length per unit original length per kelvin rise in temperature: α = {Δl//lΔθ}.', 'A square plate of side l becomes l(1 + αΔθ), so its area becomes A_2 = l^2(1 + αΔθ)^2 = A_1(1 + 2αΔθ + α^2Δθ^2).', 'α is very small, so α^2 can be neglected: A_2 = A_1(1 + 2αΔθ). Comparing with A_2 = A_1(1 + βΔθ) gives β = 2α.'],
    ['The rod is not allowed to expand, so thermal stress = Y × strain = Y α Δθ and F = YAαΔθ.', 'F = 2.0 × 10^{11} × 2.0 × 10^{−4} × 1.2 × 10^{−5} × 30 = 1.44 × 10^4 N']
  ],
  'thermal-expansion-e1': [
    ['Apparent expansion is the expansion of the liquid we observe in the vessel; it ignores the expansion of the vessel itself.', 'Real expansion is the true expansion of the liquid, and γ_r = γ_a + γ_g, where γ_g is the cubical expansivity of the vessel.'],
    ['γ_g = 3α = 3 × 9 × 10^{−6} = 2.7 × 10^{−5} K^{−1}, so γ_a = γ_r − γ_g = 1.8 × 10^{−4} − 0.27 × 10^{−4} = 1.53 × 10^{−4} K^{−1}', 'Volume spilled = V γ_a Δθ = 500 × 1.53 × 10^{−4} × 60', '= 4.6 cm^3']
  ],
  'quantity-of-heat-e0': [
    ['It means 2.26 × 10^6 J of heat is needed to change 1 kg of water at 100°C into steam at 100°C, without any change of temperature.'],
    ['Heat needed Q = mL = 0.60 × 2.26 × 10^6 = 1.356 × 10^6 J', 'Time t = {Q//P} = {1.356 × 10^6//800}', 't = 1695 s (about 28 minutes)'],
    ['Some heat is lost to the kettle body and to the surroundings, so not all 800 W goes into the water.']
  ],
  'quantity-of-heat-e1': [
    ['The rate of loss of heat of a body is directly proportional to the difference in temperature between the body and its surroundings.', 'Condition: the temperature difference must be small (about 30 to 40°C at most), and heat is lost mainly by convection in still air.'],
    ['Heat lost by water = 0.200 × 4200 × (30 − θ) = 840(30 − θ)', 'Heat gained by ice = mL + msθ = 0.020 × 3.36 × 10^5 + 0.020 × 4200 × θ = 6720 + 84θ', '25 200 − 840θ = 6720 + 84θ, so 924θ = 18 480 and θ = 20°C']
  ],
  'heat-flow-e0': [
    ['Temperature gradient is the fall in temperature per unit length in the direction of heat flow: {Δθ//l} (unit K/m).'],
    ['Temperature gradient = {180 − 30//0.030} = {150//0.030} = 5000 K/m', '{Q//t} = kA{Δθ//l} = 0.040 × 1.2 × 5000', '= 240 W'],
    ['The rate of heat flow increases, because water conducts heat much better than the air trapped in the dry insulation, so k becomes larger.']
  ],
  'heat-flow-e1': [
    ['A perfectly black body is one that absorbs all the radiation falling on it, of every wavelength.', 'Stefan’s law: the total energy radiated per second per unit area of a black body is directly proportional to the fourth power of its absolute temperature: E = σT^4.'],
    ['T = 127 + 273 = 400 K and T_0 = 27 + 273 = 300 K', 'Net rate of loss P = σA(T^4 − T_0^4) = 5.67 × 10^{−8} × 0.050 × (400^4 − 300^4)', '= 5.67 × 10^{−8} × 0.050 × 1.75 × 10^{10} = 49.6 W']
  ],
  'ideal-gas-e0': [
    ['A gas contains a very large number of identical molecules moving at random in all directions.', 'The volume of the molecules themselves is negligible compared with the volume of the gas.', 'Collisions between molecules and with the walls are perfectly elastic, and there is no force between molecules except during collisions.'],
    ['At low pressure and high temperature.', 'Then the molecules are far apart and move fast, so their own volume and the attraction between them become negligible, as the kinetic theory assumes.']
  ],
  'ideal-gas-e1': [
    ['For one mole, P = {1//3}ρc̄^2 gives PV = {1//3}Mc̄^2 = {1//3}N_A mc̄^2. Also PV = RT.', 'So {1//3}N_A mc̄^2 = RT, giving ½mc̄^2 = {3//2}({R//N_A})T = {3//2}kT.', 'k is a constant, so the average kinetic energy of a molecule is proportional to the absolute temperature T.'],
    ['T = 47 + 273 = 320 K', 'c_{rms} = √{{3RT//M}} = √{{3 × 8.31 × 320//0.032}}', 'c_{rms} = 499 m/s']
  ],
  'mirrors-e0': [
    ['A real image is formed where reflected rays actually meet; a virtual image is where they only appear to meet.', 'A real image can be caught on a screen and is inverted; a virtual image cannot be caught on a screen and is erect.'],
    ['The image is on a screen, so it is real: v = 6.0 m and magnification m = {v//u} = 4, so u = {6.0//4} = 1.5 m.', '{1//f} = {1//u} + {1//v} = {1//1.5} + {1//6.0} = {4 + 1//6.0} = {5//6.0}', 'f = 1.2 m (concave mirror)']
  ],
  'refraction-e0': [
    ['Lateral shift is the perpendicular distance between the direction of the incident ray and the emergent ray when light passes through a parallel-sided slab.', 'Draw a slab of thickness t with incident ray at angle i, refracted ray OB at angle r; in triangle with OB as hypotenuse, OB = {t//cos r}.', 'The deviation inside is (i − r), so d = OB sin(i − r) = {t sin(i − r)//cos r}'],
    ['Light goes from glass (denser) to water: sin C = {μ_water//μ_glass} = {1.33//1.50} = 0.887', 'C = 62.5°']
  ],
  'prisms-e0': [
    ['For a small angle prism and small angle of incidence, sin i ≈ i, so i = μr_1 and e = μr_2.', 'Deviation δ = i + e − A = μ(r_1 + r_2) − A = μA − A = A(μ − 1).', 'This contains only A and μ and not i, so δ does not depend on the angle of incidence.'],
    ['μ = {sin {A + D_m//2}//sin {A//2}}, so sin {60 + D_m//2} = 1.60 × sin 30° = 0.80', '{60 + D_m//2} = 53.1°, so D_m = 106.3 − 60 = 46.3°', 'At minimum deviation i = {A + D_m//2} = 53.1°']
  ],
  'lenses-e0': [
    ['Consider a ray parallel to the axis at height h striking a thin lens; it is deviated through δ and passes through the focus, so δ = {h//f} (draw the lens as a small-angle prism at that height).', 'The lens there acts as a thin prism of angle A, so δ = A(μ − 1), and the angle between the tangents at that height is A = {h//R_1} + {h//R_2}.', '{h//f} = (μ − 1)h({1//R_1} + {1//R_2}), so {1//f} = (μ − 1)({1//R_1} + {1//R_2})'],
    ['{1//f} = (1.5 − 1)({1//20} + {1//30}) = 0.5 × {5//60} = {1//24}, so f = 24 cm', 'P = {1//f(in m)} = {1//0.24} = +4.2 D']
  ],
  'dispersion-e0': [
    ['Chromatic aberration is the failure of a lens to bring light of all colours to a focus at one point, because μ (and so f) is different for different colours.', 'For two thin lenses in contact, {1//F} = {1//f_1} + {1//f_2}. For no chromatic aberration, F must be the same for violet and red: the change in {1//F} must be zero.', 'Since change in {1//f} = {ω//f}, the condition is {ω_1//f_1} + {ω_2//f_2} = 0'],
    ['{0.02//f_1} + {0.03//f_2} = 0 gives f_2 = −1.5f_1.', '{1//30} = {1//f_1} − {1//1.5f_1} = {1//3f_1}, so f_1 = 10 cm and f_2 = −15 cm (convex of 10 cm with concave of 15 cm).']
  ],
  'electric-charges-e0': [
    ['The force between two point charges is directly proportional to the product of the charges', 'and inversely proportional to the square of the distance between them: F = {1//4πε_0} {q_1q_2//r^2}.'],
    ['Force on B from A (both positive, repulsive): F_A = {9 × 10^9 × 2.0 × 10^{−6} × 3.0 × 10^{−6}//0.30^2} = 0.60 N, pushing B towards C.', 'Force on B from C (opposite charges, attractive): F_C = {9 × 10^9 × 3.0 × 10^{−6} × 4.0 × 10^{−6}//0.30^2} = 1.2 N, pulling B towards C.', 'Both act in the same direction, so net force = 0.60 + 1.2 = 1.8 N towards C.']
  ],
  'electric-field-e0': [
    ['Lines start on each positive charge and spread outwards; they never cross.', 'Between the charges the lines bend away from each other, leaving a neutral point (no field) exactly at the middle.'],
    ['Field at X from the nearer charge (distance r): E_1 = {Q//4πε_0r^2}', 'From the farther charge (distance 3r): E_2 = {Q//4πε_0(3r)^2} = {Q//36πε_0r^2}', 'Both point away from the charges, so E = E_1 + E_2 = {Q//4πε_0r^2}(1 + {1//9}) = {10//9} × {Q//4πε_0r^2}']
  ],
  'electric-potential-e0': [
    ['Electric potential at a point is the work done in bringing a unit positive charge from infinity to that point.', 'Work to move the unit charge a small distance dx towards Q against the field: dW = −E dx = −{Q//4πε_0x^2}dx', 'V = −∫_{∞}^{r} {Q//4πε_0x^2}dx = {Q//4πε_0r}'],
    ['Energy gained = 4.8 × 10^{−18} J = {4.8 × 10^{−18}//1.6 × 10^{−19}} eV = 30 eV, so the p.d. needed is V = 30 V.', 'Distance = {V//potential gradient} = {30//150} = 0.20 cm']
  ],
  'capacitor-e0': [
    ['Two parallel plates of area A, distance d apart, carry +Q and −Q. Surface density σ = {Q//A}, and by Gauss’s law the field between them is E = {σ//ε_0} = {Q//ε_0A}.', 'Potential difference V = Ed = {Qd//ε_0A}, so C = {Q//V} = {ε_0A//d}'],
    ['2 μF and 4 μF in parallel: C_p = 2 + 4 = 6 μF', 'In series with 3 μF: {1//C} = {1//6} + {1//3} = {1//2}, so C = 2 μF', 'Q = CV = 2 × 9 = 18 μC']
  ],
  'capacitor-e1': [
    ['C = {ε_0A//d} = {8.85 × 10^{−12} × 0.020//0.0010} = 1.77 × 10^{−10} F', 'Energy E = ½CV^2 = ½ × 1.77 × 10^{−10} × 500^2', 'E = 2.2 × 10^{−5} J'],
    ['The battery is removed, so Q stays constant; C becomes 4 times, so V = {Q//C} falls to {500//4} = 125 V.', 'Energy = {Q^2//2C} falls to one quarter (5.5 × 10^{−6} J). The lost energy is the work done in pulling the dielectric into the gap.']
  ],
  'dc-circuits-e0': [
    ['The heater changes 1500 J of electrical energy into heat every second when used at its rated voltage.'],
    ['R = {V^2//P} = {220^2//1500} = 32.3 Ω', 'I = {P//V} = {1500//220} = 6.8 A'],
    ['Use a shorter or thicker heating wire, which has a smaller resistance,', 'because at fixed V, P = {V^2//R}, so smaller R gives more power and more heat.']
  ],
  'dc-circuits-e1': [
    ['EMF is the total energy given by the source to each coulomb of charge passing through it; terminal p.d. is the energy per coulomb given to the external circuit. V = E − Ir, so terminal p.d. is less than emf when current flows.'],
    ['6.0 Ω and 3.0 Ω in parallel: {6 × 3//6 + 3} = 2.0 Ω; total = 4.0 + 2.0 + 1.0 (internal) = 7.0 Ω', 'I = {E//R_{total}} = {12//7.0} = 1.7 A'],
    ['Terminal voltage V = E − Ir = 12 − 1.71 × 1.0 = 10.3 V', 'P.d. across the parallel pair = 1.71 × 2.0 = 3.43 V, so the current in 6.0 Ω = {3.43//6.0} = 0.57 A']
  ],
  'nuclear-physics-e0': [
    ['Most alpha particles passed straight through the gold foil, so most of the atom is empty space and the nucleus is very small.', 'A few were deflected through large angles; this needs a strong repulsion, so the nucleus is positively charged.', 'Very few (about 1 in 8000) bounced straight back, so nearly all the mass of the atom is in a tiny, very dense region.'],
    ['E = 5.0 MeV = 5.0 × 10^6 × 1.6 × 10^{−19} = 8.0 × 10^{−13} J', 'At the closest distance d, all KE becomes potential energy: E = {1//4πε_0} {(2e)(79e)//d}', 'd = {9 × 10^9 × 2 × 79 × (1.6 × 10^{−19})^2//8.0 × 10^{−13}} = 4.6 × 10^{−14} m'],
    ['The alpha particle is stopped by repulsion and turns back before it touches the nucleus, so the nucleus must be smaller than this distance.', 'Alpha particles with more energy come closer, so this is only an upper limit of the radius.']
  ],
  'nuclear-physics-e1': [
    ['Mass defect is the difference between the total mass of the separate nucleons and the mass of the nucleus.', 'Binding energy is the energy needed to separate a nucleus completely into its protons and neutrons (it equals Δm c^2).'],
    ['Mass of nucleons = 26 × 1.00728 + 30 × 1.00867 = 26.18928 + 30.26010 = 56.44938 u', 'Δm = 56.44938 − 55.92068 = 0.52870 u, so BE = 0.52870 × 931.5 = 492.5 MeV', 'BE per nucleon = {492.5//56} = 8.79 MeV'],
    ['The curve rises steeply for light nuclei, reaches a peak of about 8.8 MeV near A = 56 (iron) and falls slowly for heavy nuclei.', 'Fission: a heavy nucleus (A ≈ 235) splits into two middle nuclei with higher binding energy per nucleon, so energy is released.', 'Fusion: light nuclei join to form a nucleus with higher binding energy per nucleon, so energy is released.']
  ],
  'solids-e0': [
    ['Conductor: the valence and conduction bands overlap, so many free electrons are available.', 'Semiconductor: a small forbidden gap (about 1 eV; 1.1 eV in Si) which some electrons can cross at room temperature.', 'Insulator: a large forbidden gap (more than about 5 eV), so electrons cannot reach the conduction band.'],
    ['A small amount of a trivalent impurity such as boron or aluminium is added to pure silicon.', 'The impurity atom has only three valence electrons, so one bond with silicon is incomplete; this vacancy is a hole, which acts as a positive charge carrier.']
  ],
  'recent-trends-e0': [
    ['Elementary particles are particles not known to be made of smaller particles, such as the electron (or a quark).', 'An antiparticle has the same mass as its particle but opposite charge (and other opposite properties), such as the positron, the antiparticle of the electron.'],
    ['Baryons are made of three quarks; mesons are made of one quark and one antiquark.', 'Proton = uud (or neutron = udd).', 'π^+ meson = u d̄ (an up quark and an anti-down quark).'],
    ['Hubble’s law: the speed of recession of a distant galaxy is directly proportional to its distance from us: v = H_0d.', 'This shows that all distant galaxies are moving away from each other, so the Universe is expanding.', 'Going back in time, the Universe must have been smaller, hotter and denser, which supports its beginning in a Big Bang.']
  ]
});
