/* Model answers for Chemistry: full-mark answers as they could be written on paper. One list of lines per part. */
Object.assign(window.ANSWERS = window.ANSWERS || {}, {
  'foundation-e0': [
    ['The empirical formula of a compound is the formula that shows the simplest whole-number ratio of the atoms of each element present in it.'],
    ['Molar mass of urea, ~CO(NH2)2~ = 12 + 16 + 2 × (14 + 2) = 60; it contains 2 × 14 = 28 g of N.', '% N in urea = {28//60} × 100 = 46.7%', 'Molar mass of ~NH4NO3~ = 14 + 4 + 14 + 48 = 80; % N = {28//80} × 100 = 35%'],
    ['Urea, because its percentage of nitrogen is higher: a 50 kg bag gives 50 × 0.467 = 23.3 kg of N, against 50 × 0.35 = 17.5 kg from ammonium nitrate.']
  ],
  'stoichiometry-e0': [
    ['Mass of pure ~CaCO3~ = 80% of 10 g = 8 g; moles = {8//100} = 0.08 mol.', 'Moles of HCl = {5.11//36.5} = 0.14 mol. By the equation 2 mol HCl react with 1 mol ~CaCO3~, so 0.14 mol HCl can use only 0.07 mol ~CaCO3~.', '0.07 mol is less than the 0.08 mol present, so HCl is used up first: HCl is the limiting reactant.'],
    ['From the equation, 2 mol HCl give 1 mol ~CO2~, so moles of ~CO2~ = {0.14//2} = 0.07 mol.', 'Volume at NTP = 0.07 × 22.4 = 1.568 litre'],
    ['~CaCO3~ left = 0.08 − 0.07 = 0.01 mol = 0.01 × 100 = 1 g'],
    ['Percentage yield = {experimental yield//theoretical yield} × 100 = {1.2//1.568} × 100', '= 76.5%']
  ],
  'stoichiometry-e1': [
    ['Divide each percentage by the atomic mass: C = {26.7//12} = 2.225, H = {2.2//1} = 2.2, O = {71.1//16} = 4.44', 'Divide by the smallest (2.2): C : H : O = 1 : 1 : 2, so the empirical formula is ~CHO2~ (empirical formula mass = 45).'],
    ['Molecular mass = 2 × vapour density = 2 × 45 = 90', 'n = {90//45} = 2, so the molecular formula = (~CHO2~)_2 = ~C2H2O4~ (oxalic acid).'],
    ['Moles in 9 g = {9//90} = 0.1 mol; molecules = 0.1 × 6.022 × 10^{23} = 6.022 × 10^{22}']
  ],
  'stoichiometry-e2': [
    ['Avogadro’s law: equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules.', 'Vapour density = {mass of a volume of gas//mass of the same volume of ~H2~} = {mass of n molecules of gas//mass of n molecules of ~H2~} (by Avogadro’s law) = {mass of 1 molecule of gas//mass of 1 molecule of ~H2~}', 'One ~H2~ molecule = 2 H atoms, so VD = {mass of 1 molecule//2 × mass of 1 H atom} = {M//2}; hence M = 2 × VD.'],
    ['~CH4 + 2O2 → CO2 + 2H2O~: 1 volume of methane needs 2 volumes of oxygen (Gay-Lussac’s law).', 'Volume of ~O2~ = 2 × 11.2 = 22.4 litre at NTP']
  ],
  'atomic-structure-e0': [
    ['Total electrons = 2 + 8 + 14 + 2 = 26, so Z = 26 and X is iron (Fe).', '1s^2 2s^2 2p^6 3s^2 3p^6 3d^6 4s^2, or [Ar] 3d^6 4s^2'],
    ['~Fe^3+~: [Ar] 3d^5 (the two 4s electrons and one 3d electron are removed).', '~Fe^3+~ is more stable than ~Fe^2+~ ([Ar] 3d^6) because its d subshell is exactly half-filled, which is a symmetrical and extra-stable arrangement.'],
    ['For a 4s electron: n = 4, l = 0, m = 0, s = +½ (the other 4s electron has s = −½).']
  ],
  'atomic-structure-e1': [
    ['Electrons revolve round the nucleus only in certain fixed circular orbits (stationary states), in which they do not lose energy.', 'Energy is absorbed or given out only when an electron jumps from one orbit to another; the energy of the photon is hν = E_2 − E_1.'],
    ['When hydrogen is excited, electrons are raised to higher levels (n = 3, 4, 5 …).', 'When they fall back to the second level (n = 2), they give out photons of fixed energies, which form the lines of the Balmer series in the visible region.'],
    ['It fails to explain the spectra of atoms with more than one electron (it also cannot explain the Zeeman and Stark effects, or the fine structure of lines).']
  ],
  'atomic-structure-e2': [
    ['Pauli’s exclusion principle: no two electrons in an atom can have the same set of all four quantum numbers (so an orbital holds at most two electrons, with opposite spins).', 'Hund’s rule: orbitals of the same energy (a subshell) are first filled singly with electrons of parallel spin; pairing starts only when every orbital has one electron.'],
    ['Nitrogen (Z = 7): 1s^2 2s^2 2p^3, the three 2p electrons occupy 2p_x, 2p_y and 2p_z singly: 3 unpaired electrons.', 'Oxygen (Z = 8): 1s^2 2s^2 2p^4, one 2p orbital is paired and two are single: 2 unpaired electrons.'],
    ['{1//λ} = R({1//n_1^2} − {1//n_2^2}) = 1.097 × 10^7 × ({1//4} − {1//16}) = 1.097 × 10^7 × {3//16}', 'λ = 4.86 × 10^{−7} m (486 nm)'],
    ['It lies in the visible region (blue-green line of the Balmer series).', 'A sample of hydrogen has a very large number of atoms; in different atoms the electrons are excited to different levels and fall back by different routes, so many lines are produced at the same time.']
  ],
  'periodic-table-e0': [
    ['First ionization energy is the least energy needed to remove the most loosely bound electron from an isolated gaseous atom in its ground state: X(g) → X^+(g) + e^−.'],
    ['Neon (2081 kJ/mol).', 'It has a stable completely filled outer shell (2s^2 2p^6) and the highest effective nuclear charge in the period with the smallest radius, so its electrons are held most strongly.'],
    ['Nitrogen has a half-filled 2p^3 subshell, which is extra stable, so more energy is needed to remove an electron.', 'In oxygen (2p^4) one 2p orbital has a pair of electrons; repulsion between the paired electrons makes one of them easier to remove, so IE falls from N to O.']
  ],
  'periodic-table-e1': [
    ['A (Z = 11): 2, 8, 1, so period 3, group 1. B (Z = 17): 2, 8, 7, so period 3, group 17.', 'C (Z = 19): 2, 8, 8, 1, so period 4, group 1.'],
    ['C (potassium) has the largest radius, because it has four shells while A and B have only three.'],
    ['An ionic bond: A (sodium) gives one electron to B (chlorine), forming ~Na^+~ and ~Cl^-~ (NaCl).', '~A^+~ is smaller than A, because the whole outer shell is lost and the remaining electrons are pulled in more strongly by the same nuclear charge.']
  ],
  'bonding-e0': [
    ['VSEPR theory: the electron pairs (bond pairs and lone pairs) round the central atom repel each other and arrange themselves as far apart as possible, which decides the shape of the molecule.'],
    ['In ~CH4~ all four pairs are bond pairs, so the shape is tetrahedral with 109.5°; in ~NH3~ there are three bond pairs and one lone pair.', 'Lone pair–bond pair repulsion is stronger than bond pair–bond pair repulsion, so the N–H bonds are pushed closer and the angle falls to about 107° (trigonal pyramidal).'],
    ['~BF3~: three bond pairs and no lone pair on B, so trigonal planar (120°).', '~H2S~: two bond pairs and two lone pairs on S, so bent or V-shaped (about 92°).']
  ],
  'bonding-e1': [
    ['Hydrogen bonding is the weak electrostatic attraction between a hydrogen atom bonded to a highly electronegative atom (F, O or N) and a lone pair on another F, O or N atom.'],
    ['Water molecules are joined to one another by strong intermolecular hydrogen bonds, so much energy is needed to separate them and water is a liquid.', 'Sulphur is larger and less electronegative, so ~H2S~ cannot form hydrogen bonds; its molecules are held only by weak van der Waals’ forces, so it is a gas.'],
    ['In ice each water molecule is hydrogen-bonded to four others in an open cage-like (tetrahedral) structure with empty spaces.', 'So ice occupies a larger volume than the same mass of water: its density is lower and it floats.']
  ],
  'bonding-e2': [
    ['Hybridization is the mixing of atomic orbitals of nearly equal energy of an atom to form the same number of new, identical (hybrid) orbitals.', 'In carbon (excited state 2s^1 2p^3), one 2s and three 2p orbitals mix to give four equivalent sp^3 hybrid orbitals.', 'Each sp^3 orbital overlaps with the 1s orbital of a hydrogen atom to form four C–H σ bonds directed to the corners of a tetrahedron at 109.5°.'],
    ['Structure: [H–N(H)(H)→H]^+ Cl^−, that is, ~[NH4]^+~ with four N–H bonds (one of them formed by the lone pair of N given to ~H^+~) and a separate ~Cl^-~ ion.', 'Bonds present: ionic (between ~NH4^+~ and ~Cl^-~), covalent (three N–H) and coordinate (one N→H).'],
    ['Two resonance structures: O=O^+–O^− and ^−O–O^+=O, with the double bond on different sides of the central O.', 'Resonance shows that both O–O bonds are identical, with a length between a single and a double bond (128 pm).'],
    ['~CO2~ is linear (O=C=O). The two C=O bond dipoles are equal and point in opposite directions, so they cancel and the dipole moment is zero.']
  ],
  'redox-e0': [
    ['The mass of a substance deposited or liberated at an electrode is directly proportional to the quantity of electricity passed through the electrolyte: m = ZQ = ZIt.'],
    ['Q = It = 2 × 40 × 60 = 4800 C', '~Cu^2+ + 2e^- → Cu~, so 2 × 96 500 C deposit 63.5 g; the equivalent mass is {63.5//2} = 31.75.', 'm = {31.75 × 4800//96 500} = 1.58 g'],
    ['The blue colour fades, because ~Cu^2+~ ions, which give the blue colour, are removed from the solution as copper is deposited (with platinum electrodes they are not replaced).']
  ],
  'redox-e1': [
    ['Oxidizing agent: ~K2Cr2O7~, because Cr is reduced from +6 to +3.', 'Reducing agent: HCl, because Cl is oxidized from −1 to 0 (in ~Cl2~).'],
    ['Decrease in oxidation number of Cr: 2 Cr × (6 − 3) = 6 per ~K2Cr2O7~; increase for Cl: 1 per Cl atom, so 6 Cl atoms must be oxidized.', 'So 2 ~CrCl3~ and 3 ~Cl2~ are formed; then balance K (2 KCl), Cl (14 HCl) and H and O (7 ~H2O~).', '~K2Cr2O7 + 14HCl → 2KCl + 2CrCl3 + 3Cl2 + 7H2O~']
  ],
  'states-of-matter-e0': [
    ['Boyle’s law: V ∝ {1//P} (T, n constant). Charles’ law: V ∝ T (P, n constant).', 'Avogadro’s law: V ∝ n (P, T constant).', 'Combining: V ∝ {nT//P}, so V = R{nT//P}, where R is the gas constant. Hence PV = nRT.'],
    ['At low pressure: the molecules are far apart, so the volume of the molecules themselves becomes negligible compared with the volume of the gas.', 'At high temperature: the molecules move fast, so the attractive forces between them become negligible.']
  ],
  'states-of-matter-e1': [
    ['Dalton’s law: the total pressure of a mixture of gases that do not react is equal to the sum of their partial pressures: P = p_1 + p_2 + p_3 + …'],
    ['Pressure of dry nitrogen = total pressure − aqueous tension = 747 − 27 = 720 mm Hg'],
    ['{P_1V_1//T_1} = {P_2V_2//T_2}: {720 × 250//300} = {760 × V_2//273}', 'V_2 = {720 × 250 × 273//300 × 760} = 215.5 mL at NTP', 'Mass = {215.5//22 400} × 28 = 0.27 g']
  ],
  'states-of-matter-e2': [
    ['Graham’s law: at the same temperature and pressure, the rate of diffusion of a gas is inversely proportional to the square root of its density (or molecular mass): r ∝ {1//√{M}}.'],
    ['Rate = {volume//time}; equal volumes, so {r_{gas}//r_{O₂}} = {t_{O₂}//t_{gas}} = {80//100} = 0.8', '{r_{gas}//r_{O₂}} = √{{M_{O₂}//M_{gas}}}, so 0.64 = {32//M}, giving M = 50'],
    ['A crystalline solid has a regular, repeating arrangement of particles over long distances; an amorphous solid has no long-range order (for example, NaCl and glass).', 'A crystalline solid has a sharp melting point; an amorphous solid softens gradually over a range of temperature.']
  ],
  'equilibrium-e0': [
    ['For aA + bB ⇌ cC + dD: K_c = {[C]^c[D]^d//[A]^a[B]^b} and K_p = {p_C^c p_D^d//p_A^a p_B^b}', 'For an ideal gas p = {n//V}RT = cRT, where c is the molar concentration.', 'Substituting: K_p = {[C]^c[D]^d//[A]^a[B]^b} × (RT)^{(c + d) − (a + b)}', 'K_p = K_c(RT)^{Δn}, where Δn = moles of gaseous products − moles of gaseous reactants.'],
    ['~PCl5 ⇌ PCl3 + Cl2~: Δn = 2 − 1 = +1, so K_p = K_c RT, which is greater than K_c.']
  ],
  'equilibrium-e1': [
    ['Le Chatelier’s principle: if a system at equilibrium is disturbed by a change in concentration, pressure or temperature, the equilibrium shifts in the direction that tends to undo the change.'],
    ['Increasing pressure: 3 molecules of gas (2 ~SO2~ + 1 ~O2~) give 2 molecules of ~SO3~, so the equilibrium shifts to the right and the yield of ~SO3~ increases.', 'Increasing temperature: the forward reaction is exothermic (ΔH = −196 kJ/mol), so the equilibrium shifts backward and the yield of ~SO3~ decreases.'],
    ['K_p = {(p_{SO₃})^2//(p_{SO₂})^2 × p_{O₂}}', 'It is dynamic because the forward and backward reactions do not stop at equilibrium; they continue at equal rates, so the amounts stay constant.']
  ],
  'non-metals-e0': [
    ['Acidic oxide: ~CO2~ (it reacts with bases to form salt and water).', 'Basic oxide: ~Na2O~ (it reacts with acids).', 'Neutral oxide: NO (it reacts with neither acids nor bases).', 'Mixed oxide: ~Pb3O4~ (= 2PbO·~PbO2~).'],
    ['With an acid: ~ZnO + 2HCl → ZnCl2 + H2O~', 'With a base: ~ZnO + 2NaOH → Na2ZnO2 + H2O~ (sodium zincate). It reacts with both, so it is amphoteric.'],
    ['Hydrogen peroxide is formed (and barium sulphate is precipitated): ~BaO2 + H2SO4 → BaSO4 + H2O2~'],
    ['Oxygen is given to patients with breathing difficulty (oxygen therapy); it is also used with nitrous oxide in anaesthesia.']
  ],
  'non-metals-e1': [
    ['Acidic oxide: ~SO2 + 2NaOH → Na2SO3 + H2O~', 'Reducing agent: it decolourizes acidified ~KMnO4~: ~2KMnO4 + 5SO2 + 2H2O → K2SO4 + 2MnSO4 + 2H2SO4~', 'Oxidizing agent: ~SO2 + 2H2S → 3S + 2H2O~'],
    ['~SO2~ bleaches by reduction (in the presence of moisture it gives nascent hydrogen); in air the reduced colourless matter is slowly oxidized back, so the colour returns.', 'Chlorine bleaches by oxidation (nascent oxygen from ~HOCl~); the oxidized matter is not changed back by air, so the bleaching is permanent.'],
    ['In Kipp’s apparatus, ~H2S~ is made from iron(II) sulphide and dilute sulphuric acid: ~FeS + H2SO4 → FeSO4 + H2S~', 'The acid reaches the solid FeS only when the tap is open; when the tap is closed, the gas pressure pushes the acid away from the solid and the reaction stops, so the gas is available whenever needed.', 'Use in analysis: it precipitates metal ions as coloured sulphides, for example black CuS from ~Cu^2+~ in acid solution (group II).']
  ],
  'non-metals-e2': [
    ['HI is a strong reducing agent.', 'Conc. ~H2SO4~ is an oxidizing agent, so it oxidizes HI to iodine: ~2HI + H2SO4 → I2 + SO2 + 2H2O~, and pure HI cannot be obtained.'],
    ['Pass chlorine gas into potassium iodide solution containing starch: the solution turns blue, because iodine is set free.', '~Cl2 + 2KI → 2KCl + I2~: chlorine takes electrons from ~I^-~, so it is the stronger oxidizing agent.'],
    ['Tincture of iodine is used as an antiseptic (or: iodized salt prevents goitre).']
  ],
  'non-metals-e3': [
    ['Cause: CFCs release chlorine atoms in the stratosphere which destroy ozone in a chain reaction (~Cl + O3 → ClO + O2~).', 'Effects: more ultraviolet light reaches the Earth, causing skin cancer, cataract and damage to crops and marine life.', 'Control: stop the use of CFCs and use safer substitutes (Montreal Protocol).'],
    ['When a little ammonia is added, a pale blue precipitate of copper(II) hydroxide forms: ~CuSO4 + 2NH4OH → Cu(OH)2 + (NH4)2SO4~', 'In excess ammonia the precipitate dissolves to give a deep blue solution of the tetraammine copper(II) complex, ~[Cu(NH3)4]SO4~.']
  ],
  'metals-e0': [
    ['Froth flotation.', 'Zinc blende is a sulphide ore: its particles are wetted by the pine oil and carried up by the froth, while the gangue particles are wetted by water and sink.'],
    ['Roasting (heating in excess air) is needed because a sulphide must react with oxygen to change into the oxide; calcination (heating without air) only removes water and ~CO2~.', '~2ZnS + 3O2 → 2ZnO + 2SO2~'],
    ['The oxide is reduced by heating with coke (carbon) at about 1400°C: ~ZnO + C → Zn + CO~, and the zinc vapour is condensed.']
  ],
  'metals-e1': [
    ['Sodium is made by the electrolysis of fused NaCl mixed with ~CaCl2~ (which lowers the melting point to about 600°C), in Down’s cell with a graphite anode and an iron cathode.', 'At the cathode: ~Na^+ + e^- → Na~', 'At the anode: ~2Cl^- → Cl2 + 2e^-~'],
    ['Sodium heated with ammonia gives sodamide and hydrogen: ~2Na + 2NH3 → 2NaNH2 + H2~', 'Sodium hydroxide heated with carbon monoxide under pressure gives sodium formate: ~NaOH + CO → HCOONa~']
  ],
  'metals-e2': [
    ['Metallurgy: the process of extracting a metal from its ore and refining it.', 'Gangue (matrix): the earthy and sandy impurities present in an ore.', 'Flux: a substance added during smelting that combines with the gangue to form a fusible slag that can be removed.'],
    ['Impure copper is made the anode, a thin sheet of pure copper the cathode, and acidified copper sulphate solution the electrolyte.', 'At the anode copper dissolves: ~Cu → Cu^2+ + 2e^-~; at the cathode pure copper is deposited: ~Cu^2+ + 2e^- → Cu~. Impurities fall as anode mud.'],
    ['Increasing thermal stability: ~MgCO3 < CaCO3 < BaCO3~', 'Down the group the cation becomes larger, so it distorts (polarizes) the carbonate ion less; smaller cations like ~Mg^2+~ weaken the C–O bonds most, so their carbonates decompose most easily.'],
    ['Plaster of Paris is used for setting broken bones (plaster casts), and for making statues and moulds.']
  ],
  'bio-inorganic-e0': [
    ['The sodium-potassium pump is a carrier protein in the cell membrane that moves ~Na^+~ and ~K^+~ ions against their concentration gradients, using energy from ATP (active transport).', 'For each ATP used, it pumps 3 ~Na^+~ ions out of the cell and 2 ~K^+~ ions into the cell.', 'When a phosphate from ATP joins the protein, it changes shape and releases ~Na^+~ outside; when the phosphate leaves, it returns to its first shape and releases ~K^+~ inside.'],
    ['Arsenic: skin lesions (dark spots, keratosis) and cancer of the skin, lungs or bladder.', 'Lead: damage to the brain and nervous system (especially in children), anaemia and kidney damage.']
  ],
  'organic-basics-e0': [
    ['A homologous series is a group of organic compounds with the same functional group and similar chemical properties, in which each member differs from the next by a ~CH2~ group.'],
    ['X, Y and Z are HCOOH, ~CH3COOH~ and ~CH3CH2COOH~, so the fourth member is butanoic acid, ~CH3CH2CH2COOH~.', 'M = ~C4H8O2~ = 4 × 12 + 8 × 1 + 2 × 16 = 88'],
    ['Boiling point increases, because the molecules become larger and the van der Waals’ forces between them increase.', 'Solubility in water decreases, because the water-repelling hydrocarbon part becomes longer while only the –COOH group forms hydrogen bonds with water.']
  ],
  'organic-basics-e1': [
    ['They are very large in number (millions), because carbon shows catenation and forms long chains, branches and rings.', 'Their properties differ from inorganic compounds: they are mostly covalent, have low melting and boiling points, burn, react slowly, and show isomerism.'],
    ['Octane number is the percentage by volume of iso-octane in a mixture of iso-octane and n-heptane that has the same knocking as the fuel being tested.'],
    ['Tetraethyl lead releases lead compounds into the air through exhaust, which are poisonous, and it damages catalytic converters.', 'It has been replaced by MTBE (methyl tertiary butyl ether), or ethanol.']
  ],
  'organic-principles-e0': [
    ['Sodium extract (Lassaigne’s extract) is made by fusing the organic compound with a small piece of sodium in an ignition tube, plunging the hot tube into water, boiling and filtering.', 'Sodium changes covalently bonded N and Cl into ionic compounds (NaCN and NaCl), which dissolve in water and can be tested with ordinary reagents.'],
    ['Boil part of the extract with freshly prepared ferrous sulphate solution, cool, then add a few drops of ferric chloride and acidify with dilute ~H2SO4~.', 'A Prussian blue colour or precipitate shows nitrogen (~Fe4[Fe(CN)6]3~).'],
    ['To decompose and remove ~CN^-~ (and ~S^2-~) ions as gases, because NaCN would also give a white precipitate (AgCN) with ~AgNO3~ and give a false result for chlorine.']
  ],
  'organic-principles-e1': [
    ['~CH3CH(OH)CH3~: propan-2-ol', '~CH3CH2CHO~: propanal'],
    ['~CH3COCH3~, propanone (a ketone with the same formula ~C3H6O~ as the aldehyde).'],
    ['An electrophile is an electron-deficient species that accepts an electron pair, for example ~NO2^+~ (or ~H^+~).', 'A nucleophile is an electron-rich species that donates an electron pair, for example ~OH^-~ (or ~NH3~).']
  ],
  'organic-principles-e2': [
    ['Isomerism is the existence of two or more compounds with the same molecular formula but different structures or different arrangements of atoms in space.'],
    ['~CH3CH2CH2CH2OH~: butan-1-ol', '~CH3CH(OH)CH2CH3~: butan-2-ol (a position isomer of butan-1-ol)', '~(CH3)2CHCH2OH~: 2-methylpropan-1-ol (a chain isomer of butan-1-ol)'],
    ['~CH3OCH2CH2CH3~: methoxypropane (methyl propyl ether)', '~CH3CH2OCH2CH3~: ethoxyethane (diethyl ether); they differ in the alkyl groups on the two sides of the O atom, so they are metamers.'],
    ['Butan-2-ol.', 'Its carbon 2 is a chiral carbon, joined to four different groups: H, OH, ~CH3~ and ~C2H5~, so it has two non-superimposable mirror-image forms.']
  ],
  'hydrocarbons-e0': [
    ['A gives only one product, so it is symmetrical: A is but-2-ene, ~CH3CH=CHCH3~.', 'B is ethanal (acetaldehyde), ~CH3CHO~.', '~CH3CH=CHCH3 + O3~ → ozonide; ozonide + Zn + ~H2O~ → ~2CH3CHO~ + ZnO'],
    ['cis-but-2-ene: both ~CH3~ groups on the same side of the C=C bond.', 'trans-but-2-ene: the two ~CH3~ groups on opposite sides of the C=C bond.'],
    ['~CH3CH=CHCH3 + HBr → CH3CH2CHBrCH3~ (2-bromobutane).', 'A is symmetrical, so H and Br give the same product whichever carbon they add to; Markovnikov and anti-Markovnikov (peroxide) addition give the same 2-bromobutane.'],
    ['Shake A with bromine water: the red-brown colour disappears (or it decolourizes pink alkaline ~KMnO4~, Baeyer’s reagent), showing a C=C double bond.']
  ],
  'hydrocarbons-e1': [
    ['P is 1-bromopropane, ~CH3CH2CH2Br~.', 'Q is propene, ~CH3CH=CH2~ (formed by dehydrobromination with alcoholic KOH).', 'R is 2-bromopropane, ~CH3CHBrCH3~ (an isomer of P).'],
    ['Markovnikov’s rule: when HBr adds to an unsymmetrical alkene, the negative part (Br) goes to the carbon atom that has fewer hydrogen atoms.'],
    ['Add HBr to propene in the presence of an organic peroxide (peroxide effect, anti-Markovnikov addition): ~CH3CH=CH2 + HBr → CH3CH2CH2Br~']
  ],
  'hydrocarbons-e2': [
    ['From 1,2-dibromoethane, by heating with alcoholic KOH: ~CH2BrCH2Br + 2KOH → C2H2 + 2KBr + 2H2O~', 'From iodoform, by heating with silver powder: ~2CHI3 + 6Ag → C2H2 + 6AgI~'],
    ['In ethyne the carbon atoms are sp hybridized, with 50% s character, so they are more electronegative than the sp^3 carbons (25% s) of ethane.', 'They pull the C–H bond electrons strongly towards themselves, so ~H^+~ can leave (for example, ethyne reacts with sodium); ethane cannot lose ~H^+~.'],
    ['Ammoniacal silver nitrate (Tollens’ reagent) gives a white precipitate of silver acetylide with ethyne but no precipitate with ethene (ammoniacal ~Cu2Cl2~ gives a red precipitate with ethyne).']
  ],
  'aromatic-e0': [
    ['A is benzene, ~C6H6~.', 'Its six π electrons are delocalized over the ring, which gives it extra stability (resonance energy); addition would destroy this, so it does not decolourize bromine water and prefers substitution.'],
    ['From sodium benzoate: heat with soda lime: ~C6H5COONa + NaOH → C6H6 + Na2CO3~ (CaO, heat)', 'From ethyne: pass through a red-hot iron tube: ~3C2H2 → C6H6~ (cyclic polymerization)'],
    ['Formation of the electrophile: ~HNO3 + 2H2SO4 → NO2^+ + H3O^+ + 2HSO4^-~', 'The nitronium ion attacks the ring to form a resonance-stabilized carbocation (σ complex).', 'The ion loses ~H^+~ (to ~HSO4^-~) to give back the aromatic ring: nitrobenzene, ~C6H5NO2~.'],
    ['m-dinitrobenzene, because the ~-NO2~ group already present withdraws electrons and is meta directing.']
  ],
  'aromatic-e1': [
    ['Hückel’s rule: a cyclic, planar, fully conjugated compound with (4n + 2) π electrons, where n = 0, 1, 2 …, is aromatic.', 'Benzene is cyclic, planar and conjugated with 6 π electrons: 4n + 2 = 6 gives n = 1, a whole number, so benzene is aromatic.'],
    ['Friedel-Crafts acylation: ~C6H6 + CH3COCl → C6H5COCH3 + HCl~ (acetophenone), with anhydrous ~AlCl3~', 'Hydrogenation: ~C6H6 + 3H2 → C6H12~ (cyclohexane), with Ni at about 200°C'],
    ['The O atom of –OH has lone pairs which it donates into the ring by resonance (+R effect); this increases the electron density mostly at the ortho and para positions, so electrophiles attack there.']
  ],
  'applied-basics-e0': [
    ['Idea and market study (is the medicine needed, will it sell?), then laboratory research and testing.', 'Pilot plant (small-scale trial), then full-scale plant, then quality control, packaging and selling.'],
    ['A batch process, because the medicine is needed in small amounts, it is costly, and the method or product may change; each batch can be checked separately.'],
    ['Challenge: costly transport and lack of raw materials, capital and skilled workers in Nepal.', 'Solution: use local raw materials (herbs) and cheap hydroelectricity, and train local people.']
  ],
  'manufactures-e0': [
    ['~N2~ (from air) and ~H2~ in the ratio 1 : 3 are purified and compressed to 200 atm or more.', 'The gases pass into a catalyst chamber with finely divided iron (with molybdenum as promoter) at 450–500°C: ~N2 + 3H2 ⇌ 2NH3~, ΔH = −92 kJ.', 'The gas mixture is cooled in a condenser; ammonia liquefies and is removed, and unreacted ~N2~ and ~H2~ are sent back to the compressor (draw boxes with arrows in this order).'],
    ['The reaction is reversible, so only part (about 15%) of the gases changes into ammonia in one pass; recycling them saves raw materials and increases the yield.'],
    ['Making urea and other fertilizers (or nitric acid by Ostwald’s process, or as a refrigerant).']
  ],
  'manufactures-e1': [
    ['~NH3 + CO2 + H2O → NH4HCO3~', '~NH4HCO3 + NaCl → NaHCO3 + NH4Cl~ (sodium bicarbonate is less soluble and is precipitated)', '~2NaHCO3 → Na2CO3 + CO2 + H2O~ (on heating; ~CO2~ is used again)'],
    ['Ammonium chloride solution is heated with slaked lime: ~2NH4Cl + Ca(OH)2 → CaCl2 + 2NH3 + 2H2O~, and the ammonia is used again.'],
    ['Potassium bicarbonate, ~KHCO3~, is very soluble in water, so it is not precipitated and cannot be separated like ~NaHCO3~.']
  ]
});
