/* Model answers for Mathematics: full working as it could be written on paper. One list of lines per part. */
Object.assign(window.ANSWERS = window.ANSWERS || {}, {
  'm-logic-e0': [
    ['A statement is a sentence that is either true or false but not both, for example “7 is a prime number” (true).', 'Truth table, p, q = TT, TF, FT, FF:', 'p → q: T, F, T, T; q → p: T, T, F, T', '(p → q) ∧ (q → p): T, F, F, T', 'p ↔ q: T, F, F, T. The last two columns are identical, so (p → q) ∧ (q → p) ≡ p ↔ q.']
  ],
  'm-logic-e1': [
    ['For p, q = TT, TF, FT, FF: p ∨ q = T, T, T, F, so ∼(p ∨ q) = F, F, F, T.', '∼p = F, F, T, T; ∼q = F, T, F, T; ∼p ∧ ∼q = F, F, F, T.', 'The columns of ∼(p ∨ q) and ∼p ∧ ∼q are the same, so ∼(p ∨ q) ≡ ∼p ∧ ∼q (De Morgan’s law).'],
    ['Converse (q → p): If a number is even, then it is divisible by 4. (Not always true: 6 is even but not divisible by 4.)', 'Contrapositive (∼q → ∼p): If a number is not even, then it is not divisible by 4. (True, like the original.)']
  ],
  'm-sets-e0': [
    ['Let x ∈ A ∪ (B ∩ C). Then x ∈ A or x ∈ B ∩ C.', 'If x ∈ A, then x ∈ A ∪ B and x ∈ A ∪ C. If x ∈ B ∩ C, then x ∈ B and x ∈ C, so again x ∈ A ∪ B and x ∈ A ∪ C. So x ∈ (A ∪ B) ∩ (A ∪ C).', 'Hence A ∪ (B ∩ C) ⊆ (A ∪ B) ∩ (A ∪ C).', 'Conversely, let x ∈ (A ∪ B) ∩ (A ∪ C). If x ∈ A, then x ∈ A ∪ (B ∩ C). If x ∉ A, then x ∈ B and x ∈ C, so x ∈ B ∩ C. Either way x ∈ A ∪ (B ∩ C), so (A ∪ B) ∩ (A ∪ C) ⊆ A ∪ (B ∩ C).', 'Each set is a subset of the other, so A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).']
  ],
  'm-sets-e1': [
    ['n(M ∪ C ∪ B) = n(M) + n(C) + n(B) − n(M ∩ C) − n(M ∩ B) − n(C ∩ B) + n(M ∩ C ∩ B)', '= 50 + 40 + 30 − 15 − 10 − 8 + 4 = 91 study at least one subject.', 'Study none = 100 − 91 = 9.'],
    ['|3x − 2| < 7 means −7 < 3x − 2 < 7.', 'Adding 2: −5 < 3x < 9.', 'Dividing by 3: −{5//3} < x < 3, so x ∈ (−{5//3}, 3).']
  ],
  'm-functions-e0': [
    ['f(x) = x² is an algebraic function: a quadratic (polynomial of degree 2).', 'Its graph is a parabola, opening upwards and symmetric about the y-axis.'],
    ['Vertex: (0, 0).', 'Domain: ℝ (all real numbers).', 'Range: [0, ∞), since x² ≥ 0.']
  ],
  'm-functions-e1': [
    ['If g: A → B and f: B → C, the composite function f∘g: A → C is defined by (f∘g)(x) = f(g(x)): first g, then f.', '(f∘g)(x) = f(x² − 1) = 2(x² − 1) + 1 = 2x² − 1', '(g∘f)(2) = g(f(2)) = g(2 × 2 + 1) = g(5) = 5² − 1 = 24'],
    ['Let y = {x − 1//x + 2}. Then y(x + 2) = x − 1, so xy + 2y = x − 1, giving x(y − 1) = −1 − 2y.', 'x = {1 + 2y//1 − y}, so f⁻¹(x) = {1 + 2x//1 − x}, x ≠ 1.']
  ],
  'm-curves-e0': [
    ['f is even if f(−x) = f(x) for all x, for example x² or cos x; f is odd if f(−x) = −f(x), for example x³ or sin x.', 'For f(x) = x sin x: f(−x) = (−x) sin(−x) = (−x)(−sin x) = x sin x = f(x), so f is an even function.'],
    ['Table: x = 0, {π//2}, π, {3π//2}, 2π gives y = 2, 0, −2, 0, 2. Plot and join with a smooth wave starting at (0, 2), down to (π, −2) and back to (2π, 2).', 'Period = 2π; range = [−2, 2].']
  ],
  'm-series-e0': [
    ['S = 1 + 2a + 3a² + … + na^{n−1}. Multiply by a and write it one place to the right: aS = a + 2a² + … + (n − 1)a^{n−1} + na^n.', 'Subtract: S − aS = 1 + a + a² + … + a^{n−1} − na^n.', 'The first n terms form a GP, so (1 − a)S = {1 − a^n//1 − a} − na^n.', 'S = {1 − a^n//(1 − a)²} − {na^n//1 − a}'],
    ['a + 2a + 3a + … + na = a(1 + 2 + … + n) = {an(n + 1)//2}']
  ],
  'm-series-e1': [
    ['For positive numbers a and b: A = {a + b//2}, G = √{ab}, H = {2ab//a + b}.', 'AH = {a + b//2} × {2ab//a + b} = ab = G², so G² = AH.', 'A − G = {a + b//2} − √{ab} = {a − 2√{ab} + b//2} = {(√a − √b)²//2} ≥ 0, so A ≥ G.', 'From G² = AH and A ≥ G: {G//H} = {A//G} ≥ 1, so G ≥ H. Hence A ≥ G ≥ H (equality when a = b).'],
    ['A = {a + b//2} = 10 gives a + b = 20; G = √{ab} = 8 gives ab = 64.', 'a and b are roots of t² − 20t + 64 = 0, (t − 16)(t − 4) = 0, so the numbers are 16 and 4.']
  ],
  'm-matrix-e0': [
    ['|A| = 1(1 × 1 − 2 × 0) − 2(0 × 1 − 2 × 1) + 1(0 × 0 − 1 × 1) = 1 + 4 − 1 = 4', 'Cofactors of row 1: C₁₁ = 1, C₁₂ = −(0 − 2) = 2, C₁₃ = (0 − 1) = −1', 'Row 2: C₂₁ = −(2 − 0) = −2, C₂₂ = (1 − 1) = 0, C₂₃ = −(0 − 2) = 2', 'Row 3: C₃₁ = (4 − 1) = 3, C₃₂ = −(2 − 0) = −2, C₃₃ = (1 − 0) = 1'],
    ['adj A = transpose of the cofactor matrix = [M 1 -2 3; 2 0 -2; -1 2 1]', 'A⁻¹ = {1//|A|} adj A = {1//4} [M 1 -2 3; 2 0 -2; -1 2 1]', 'Check: row 1 of A × column 1 of adj A = 1 × 1 + 2 × 2 + 1 × (−1) = 4, and {4//4} = 1, the first element of I.', 'So AA⁻¹ = I, and A⁻¹ is correct.']
  ],
  'm-matrix-e1': [
    ['Apply C₃ → C₃ + C₂: the third column becomes a + b + c, b + c + a, c + a + b, all equal to a + b + c.', 'Take (a + b + c) common from C₃: the third column becomes 1, 1, 1, which is the same as the first column.', 'A determinant with two identical columns is zero, so the value is 0.']
  ],
  'm-quadratic-e0': [
    ['For 2x² − 4x + 1 = 0: α + β = −{−4//2} = 2 and αβ = {1//2}.', 'Sum of new roots = {α//β} + {β//α} = {α² + β²//αβ} = {(α + β)² − 2αβ//αβ} = {4 − 1//1/2} = 6', 'Product of new roots = {α//β} × {β//α} = 1', 'Required equation: x² − (sum)x + product = 0, that is x² − 6x + 1 = 0.']
  ],
  'm-complex-e0': [
    ['Let √{−15 − 8i} = x + iy. Squaring: x² − y² + 2ixy = −15 − 8i, so x² − y² = −15 and 2xy = −8.', 'x² + y² = √{(x² − y²)² + (2xy)²} = √{225 + 64} = 17', 'Adding and subtracting: 2x² = 2, x² = 1; 2y² = 32, y² = 16.', 'xy = −4 is negative, so x and y have opposite signs: √{−15 − 8i} = ±(1 − 4i).'],
    ['z = 2 + 3i, z̄ = 2 − 3i: z z̄ = 4 − 9i² = 4 + 9 = 13; |z|² = 2² + 3² = 13. So z z̄ = |z|².']
  ],
  'm-complex-e1': [
    ['z₁z₂ = (3 + 4i)(1 − i) = 3 − 3i + 4i − 4i² = 7 + i', '{z₁//z₂} = {(3 + 4i)(1 + i)//(1 − i)(1 + i)} = {3 + 3i + 4i − 4//2} = −{1//2} + {7//2}i', 'Argand plane: plot z₁ = (3, 4), z₂ = (1, −1) and z₁ + z₂ = 4 + 3i = (4, 3); z₁ + z₂ is the fourth corner of the parallelogram with sides Oz₁ and Oz₂.'],
    ['|z₁z₂| = |7 + i| = √{49 + 1} = √{50}; |z₁||z₂| = 5 × √2 = √{50}. So |z₁z₂| = |z₁||z₂|.', '|z₁ + z₂| = |4 + 3i| = 5 and |z₁| + |z₂| = 5 + √2, and 5 ≤ 5 + √2, so |z₁ + z₂| ≤ |z₁| + |z₂|.']
  ],
  'm-inverse-e0': [
    ['LHS = tan⁻¹ {{1//4} + {2//9}//1 − {1//4} × {2//9}} = tan⁻¹ {{17//36}//{34//36}} = tan⁻¹ {1//2}', 'Let cos⁻¹ {3//5} = θ, so cos θ = {3//5}, sin θ = {4//5} and tan θ = {4//3}.', 'tan {θ//2} = {sin θ//1 + cos θ} = {4/5//8/5} = {1//2}', 'So {1//2} cos⁻¹ {3//5} = {θ//2} = tan⁻¹ {1//2} = LHS. Proved.']
  ],
  'm-inverse-e1': [
    ['The principal value of sin⁻¹ x is the value of the angle that lies in [−{π//2}, {π//2}].', 'sin⁻¹({√3//2}) = {π//3}', 'cos⁻¹(−{1//√2}) = π − cos⁻¹({1//√2}) = π − {π//4} = {3π//4}'],
    ['Let sin⁻¹ x = θ, θ ∈ [−{π//2}, {π//2}]. Then x = sin θ = cos({π//2} − θ).', 'Since {π//2} − θ ∈ [0, π], the principal range of cos⁻¹, cos⁻¹ x = {π//2} − θ. So sin⁻¹ x + cos⁻¹ x = {π//2}.']
  ],
  'm-trig-eq-e0': [
    ['Use sin² x = 1 − cos² x: 2(1 − cos² x) + √3 cos x + 1 = 0', '2 cos² x − √3 cos x − 3 = 0', '(2 cos x + √3)(cos x − √3) = 0. cos x = √3 is impossible, since |cos x| ≤ 1.', 'cos x = −{√3//2} = cos {5π//6}', 'General solution: x = 2nπ ± {5π//6}, n ∈ ℤ']
  ],
  'm-trig-eq-e1': [
    ['Divide by √2: {1//√2} sin x + {1//√2} cos x = {1//√2}, that is sin(x + {π//4}) = sin {π//4}.', 'x + {π//4} = nπ + (−1)ⁿ {π//4}', 'x = nπ + (−1)ⁿ {π//4} − {π//4}, n ∈ ℤ (this gives x = 2nπ and x = 2nπ + {π//2})'],
    ['tan 2θ = √3 = tan 60°, so 2θ = n × 180° + 60° and θ = n × 90° + 30°.', 'For 0° < θ < 180°: n = 0 gives θ = 30°, n = 1 gives θ = 120°.']
  ],
  'm-vectors-e0': [
    ['Vectors are collinear if they lie along the same line or parallel lines, that is, one is a scalar multiple of the other.', 'AB = (2i + 3j + 4k) − (i + 2j + 3k) = i + j + k', 'AC = (4i + 5j + 6k) − (i + 2j + 3k) = 3i + 3j + 3k = 3 AB. AB and AC are parallel with the common point A, so A, B and C are collinear.'],
    ['Let r = xa + yb: (3, 2) = x(1, 1) + y(1, −1), so x + y = 3 and x − y = 2.', 'x = {5//2}, y = {1//2}: r = {5//2}a + {1//2}b']
  ],
  'm-vectors-e1': [
    ['Vectors a, b, c are linearly dependent if xa + yb + zc = 0 for some scalars x, y, z not all zero (one is a combination of the others).', 'Try c = xa + yb: (3, 5, 7) = x(1, 2, 3) + y(2, 3, 4), so x + 2y = 3 and 2x + 3y = 5.', 'Solving: x = 1, y = 1.', 'Third component: 3x + 4y = 3 + 4 = 7 ✓, which agrees.', 'So c = a + b: the vectors are linearly dependent (coplanar).']
  ],
  'm-lines-e0': [
    ['Let P(h, k) and the line ax + by + c = 0; draw PM perpendicular to the line [figure].', 'Normal form method: write the line as x cos α + y sin α = p, with cos α = {a//±√{a² + b²}}, sin α = {b//±√{a² + b²}}, p = {−c//±√{a² + b²}}. The line through P parallel to it is x cos α + y sin α = p′ with p′ = h cos α + k sin α.', 'Perpendicular distance = |p′ − p| = |h cos α + k sin α − p|.', 'PM = {|ah + bk + c|//√{a² + b²}}'],
    ['4x − 2y − 4 = 0 is 2x − y − 2 = 0, parallel to 2x − y + 3 = 0.', 'Distance = {|c₁ − c₂|//√{a² + b²}} = {|3 − (−2)|//√{4 + 1}} = {5//√5} = √5 units']
  ],
  'm-lines-e1': [
    ['Bisectors: {4x + 3y − 6//√{16 + 9}} = ±{5x + 12y + 9//√{25 + 144}}, that is 13(4x + 3y − 6) = ±5(5x + 12y + 9).', '+ sign: 52x + 39y − 78 = 25x + 60y + 45, so 27x − 21y − 123 = 0, or 9x − 7y − 41 = 0.', '− sign: 52x + 39y − 78 = −25x − 60y − 45, so 77x + 99y − 33 = 0, or 7x + 9y − 3 = 0.'],
    ['Write both lines with positive constant terms: −4x − 3y + 6 = 0 and 5x + 12y + 9 = 0.', 'The bisector of the angle containing the origin is {−4x − 3y + 6//5} = +{5x + 12y + 9//13}: 13(−4x − 3y + 6) = 5(5x + 12y + 9), giving 7x + 9y − 3 = 0.']
  ],
  'm-pair-e0': [
    ['Second-degree terms: 2x² + 3xy + y² = (2x + y)(x + y).', 'So let 2x² + 3xy + y² + 5x + 2y − 3 = (2x + y + l)(x + y + m).', 'Comparing x: 2m + l = 5; y: m + l = 2; constant: lm = −3. Solving: m = 3, l = −1 (check: lm = −3 ✓).', 'The lines are 2x + y − 1 = 0 and x + y + 3 = 0.'],
    ['No: putting (0, 0) in the equation gives −3 ≠ 0.', 'Solve 2x + y = 1 and x + y = −3: subtracting, x = 4.', 'y = −3 − 4 = −7, so they meet at (4, −7).'],
    ['Slopes: m₁ = −2, m₂ = −1. tan θ = |{m₁ − m₂//1 + m₁m₂}| = |{−2 + 1//1 + 2}| = {1//3}, so θ = tan⁻¹ {1//3}.']
  ],
  'm-pair-e1': [
    ['Let the lines be y = m₁x and y = m₂x. Then by² + 2hxy + ax² = b(y − m₁x)(y − m₂x), so m₁ + m₂ = −{2h//b} and m₁m₂ = {a//b}.', 'tan θ = {m₁ − m₂//1 + m₁m₂}', '(m₁ − m₂)² = (m₁ + m₂)² − 4m₁m₂ = {4h²//b²} − {4a//b} = {4h² − 4ab//b²}, so m₁ − m₂ = {2√{h² − ab}//b}', '1 + m₁m₂ = 1 + {a//b} = {a + b//b}', 'tan θ = {2√{h² − ab}/b//(a + b)/b} = {2√{h² − ab}//a + b}']
  ],
  'm-space-e0': [
    ['A(0, 7, −10), B(1, 6, −6), C(4, 9, −6). AB = √{(1 − 0)² + (6 − 7)² + (−6 + 10)²} = √{1 + 1 + 16} = √{18}', 'BC = √{(4 − 1)² + (9 − 6)² + 0²} = √{9 + 9} = √{18}', 'AB = BC, so the triangle is isosceles.'],
    ['Direction ratios = (3 − 2, 5 − 3, 1 + 1) = (1, 2, 2), and √{1² + 2² + 2²} = 3.', 'Direction cosines = {1//3}, {2//3}, {2//3}']
  ],
  'm-limits-e0': [
    ['Removable discontinuity: the limit exists but is not equal to f(a), or f(a) is not defined [graph with a hole].', 'Jump discontinuity (first kind): the left and right limits exist but are not equal [graph with a step].', 'Infinite discontinuity (second kind): at least one one-sided limit does not exist or is infinite [graph going to ±∞].'],
    ['lim_{x→1} {x² − 1//x − 1} = lim_{x→1} (x + 1) = 2, but f(1) = 3.', 'The limit is not equal to f(1), so f is not continuous at x = 1; it is a removable discontinuity (redefine f(1) = 2).']
  ],
  'm-limits-e1': [
    ['Multiply the top and bottom by √{1 + x} + 1:', 'lim_{x→0} {(1 + x) − 1//x(√{1 + x} + 1)} = lim_{x→0} {x//x(√{1 + x} + 1)} = lim_{x→0} {1//√{1 + x} + 1}', '= {1//1 + 1} = {1//2}'],
    ['lim_{x→0} {e^{2x} − 1//x} = 2 × lim_{2x→0} {e^{2x} − 1//2x}', '= 2 × 1 = 2']
  ],
  'm-derivative-e0': [
    ['f(x) = √x: f′(x) = lim_{h→0} {√{x + h} − √x//h}', 'Multiply top and bottom by √{x + h} + √x: = lim_{h→0} {(x + h) − x//h(√{x + h} + √x)} = lim_{h→0} {1//√{x + h} + √x}', '= {1//2√x}']
  ],
  'm-derivative-e1': [
    ['The derivative of a function is its rate of change, the slope of the tangent to its graph: f′(x) = lim_{h→0} {f(x + h) − f(x)//h}.', 'An anti-derivative of f is a function F whose derivative is f (F′ = f): the reverse process of differentiation.', 'Example: from the distance travelled we get the speed (derivative); from the speed we get the distance (anti-derivative).'],
    ['{d//dx}(log sin x) = {1//sin x} × {d//dx}(sin x) = {cos x//sin x}', '= cot x'],
    ['y = a cos(ln x) + b sin(ln x). Differentiating: y′ = {−a sin(ln x) + b cos(ln x)//x}, so xy′ = −a sin(ln x) + b cos(ln x).', 'Differentiating again: xy″ + y′ = −{1//x}[a cos(ln x) + b sin(ln x)] = −{y//x}.', 'Multiply by x: x²y″ + xy′ = −y, so x²y″ + xy′ + y = 0. Proved.']
  ],
  'm-apply-e0': [
    ['f′(x) = 6x² − 18x + 12 = 6(x² − 3x + 2) = 6(x − 1)(x − 2).', 'f′(x) > 0 for x < 1 and for x > 2, so f is increasing on (−∞, 1) and (2, ∞); f′(x) < 0 for 1 < x < 2, so f is decreasing on (1, 2).'],
    ['f″(x) = 12x − 18. At x = 1, f″(1) = −6 < 0, so maximum: f(1) = 2 − 9 + 12 + 5 = 10.', 'At x = 2, f″(2) = 6 > 0, so minimum: f(2) = 16 − 36 + 24 + 5 = 9.', 'f″(x) = 0 gives x = {3//2}, and f″ changes sign there, so the point of inflection is at x = {3//2} (f({3//2}) = 9.5).']
  ],
  'm-integral-e0': [
    ['Take u = x², dv = eˣ dx (by parts, ILATE): ∫x² eˣ dx = x² eˣ − ∫2x eˣ dx', '∫2x eˣ dx = 2(x eˣ − ∫eˣ dx) = 2(x eˣ − eˣ)', '∫x² eˣ dx = x² eˣ − 2x eˣ + 2eˣ + C = eˣ(x² − 2x + 2) + C']
  ],
  'm-integral-e1': [
    ['{x²//1 + x²} = {(1 + x²) − 1//1 + x²} = 1 − {1//1 + x²}', '∫{x² dx//1 + x²} = x − tan⁻¹ x + C'],
    ['Put u = ln x, so du = {dx//x}.', '∫{(ln x)²//x} dx = ∫u² du = {u³//3}', '= {(ln x)³//3} + C']
  ],
  'm-area-e0': [
    ['y = 4 − x² meets the x-axis where 4 − x² = 0, at x = ±2; between them the curve is above the axis.', 'Area = ∫_{−2}^{2} (4 − x²) dx', '= [4x − {x³//3}]_{−2}^{2} = (8 − {8//3}) − (−8 + {8//3}) = 2(8 − {8//3})', '= {32//3} square units']
  ],
  'm-dispersion-e0': [
    ['The highest frequency (50) is in the last class, so the mode cannot be found properly; use Karl Pearson’s second formula Sk = {3(Mean − Median)//σ}.', 'Mid-values x = 5, 15, 25, 35, 45, 55; N = 172, Σfx = 6630. Mean = {6630//172} = 38.55', 'Cumulative frequencies: 10, 22, 47, 82, 122, 172. {N//2} = 86 lies in 40–50: Median = 40 + {86 − 82//40} × 10 = 41', 'Σfx² = 293 700: σ = √{{293 700//172} − 38.547²} = √{1707.56 − 1485.87} = 14.89', 'Sk = {3(38.55 − 41)//14.89} = −0.49: the distribution is negatively skewed (to the left).']
  ],
  'm-dispersion-e1': [
    ['C.V. of A = {σ//x̄} × 100 = {8//64} × 100 = 12.5%', 'C.V. of B = {9.8//56} × 100 = 17.5%', 'Section A is more consistent, because its coefficient of variation is smaller.'],
    ['Variance is the mean of the squared deviations from the mean: σ² = {Σ(x − x̄)²//N}.', 'C.V. is used to compare the variability (consistency) of two sets of data with different means or different units.']
  ],
  'm-probability-e0': [
    ['Number of outcomes = 6 × 6 = 36.', 'Sum 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2), so P = {5//36}.', 'Even sum: 18 of the 36 outcomes, so P = {18//36} = {1//2}.'],
    ['Mutually exclusive: yes, because no sum can be both even and odd, so they cannot happen together.', 'Exhaustive: yes, because every sum is either even or odd; together they cover the whole sample space.']
  ],
  'm-roots-e0': [
    ['f(x) = x³ − x − 1: f(1) = −1 < 0 and f(2) = 5 > 0, so a root lies in (1, 2).', 'c = 1.5: f = 0.875 > 0, root in (1, 1.5); c = 1.25: f = −0.297 < 0, root in (1.25, 1.5); c = 1.375: f = 0.225 > 0, root in (1.25, 1.375); c = 1.3125: f = −0.052, root in (1.3125, 1.375).', 'Continuing: 1.34375 (f > 0), 1.328125 (f > 0), 1.3203125 (f < 0), 1.32421875 (f < 0); the interval (1.3242, 1.3281) has width below 0.01.', 'Root ≈ 1.32 (correct to two decimal places).']
  ],
  'm-roots-e1': [
    ['Draw the tangent to y = f(x) at x_n; it meets the x-axis at x_{n+1}. Slope f′(x_n) = {f(x_n)//x_n − x_{n+1}}, so x_{n+1} = x_n − {f(x_n)//f′(x_n)}.', 'For √10, f(x) = x² − 10, f′(x) = 2x: x₁ = 3 − {9 − 10//6} = 3 + {1//6} = 3.1667', 'x₂ = 3.1667 − {3.1667² − 10//2 × 3.1667} = 3.1623', 'x₃ = 3.1623 (no change in four decimal places), so √10 ≈ 3.1623']
  ],
  'm-numint-e0': [
    ['Trapezoidal rule: ∫_{a}^{b} y dx ≈ {h//2}[y₀ + yₙ + 2(y₁ + y₂ + … + y_{n−1})], where h = {b − a//n}.', 'h = {1 − 0//4} = 0.25; y = {1//1 + x²} at x = 0, 0.25, 0.5, 0.75, 1 gives y = 1, 0.941176, 0.8, 0.64, 0.5', 'I ≈ {0.25//2}[1 + 0.5 + 2(0.941176 + 0.8 + 0.64)] = 0.125[1.5 + 4.762352]', '= 0.782794', 'Exact value = tan⁻¹ 1 = {π//4} = 0.785398, so the error is about 0.0026.']
  ],
  'm-statics-e0': [
    ['Parallelogram law: if two forces acting at a point are represented in magnitude and direction by two adjacent sides of a parallelogram, their resultant is represented by the diagonal through that point [figure].', 'R² = P² + Q² + 2PQ cos α = 3² + 5² + 2 × 3 × 5 × cos 60° = 9 + 25 + 15 = 49', 'R = 7 N', 'tan θ = {Q sin α//P + Q cos α} = {5 sin 60°//3 + 5 cos 60°} = {4.33//5.5} = 0.787', 'θ ≈ 38.2° with the 3 N force.']
  ],
  'm-statics-e1': [
    ['Take the four sides in order along 0°, 90°, 180° and 270°: forces 1, 2, 3, 4 N.', 'X = 1 cos 0° + 3 cos 180° = 1 − 3 = −2 N', 'Y = 2 sin 90° + 4 sin 270° = 2 − 4 = −2 N', 'R = √{(−2)² + (−2)²} = 2√2 N', 'X and Y are both negative, so R points into the third quadrant: at 225° to the direction of the 1 N force (tan θ = 1).']
  ],
  'm-dynamics-e0': [
    ['Distance in the nth second: sₙ = u + {a//2}(2n − 1).', '3rd second: u + {5a//2} = 24; 5th second: u + {9a//2} = 44', 'Subtracting: 2a = 20, so a = 10 m/s².', 'u = 24 − {5 × 10//2} = 24 − 25 = −1 m/s', 'Initial velocity −1 m/s (opposite to the acceleration), acceleration 10 m/s².']
  ],
  'm-dynamics-e1': [
    ['On a smooth plane a = g sin θ = 9.8 × sin 30° = 9.8 × {1//2} = 4.9 m/s²', 'v² = u² + 2as = 0 + 2 × 4.9 × 40 = 392', 'v = 19.8 m/s'],
    ['v = u + at: t = {v − u//a} = {19.8//4.9}', 't ≈ 4.04 s']
  ]
});
