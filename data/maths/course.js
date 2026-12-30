/* Contents, hours and project works: CDC Secondary Education Curriculum 2078, Mathematics, Grade 11 (Mat. 401).
   Paper: 11 questions of 1 mark, 8 of 5 marks and 3 of 8 marks in 3 hours (CDC question format plan). The marks of each area follow the
   CDC model question: algebra 2 + 10 + 8, trigonometry and vectors 3 + 5, analytic geometry 1 + 8, statistics and probability 1 + 5,
   calculus 2 + 10 + 8, computational methods 1 + 5, mechanics 1 + 5. */
COURSE({
  id: 'maths', name: 'Mathematics', short: 'Maths', sym: '📐', color: '#ffb86b', full: 75, hours: 3, grid: [20, 8, 9, 6, 20, 6, 6], sheet: 'Formula sheet', ask: 'derivative ko first principle kasari garne?',
  plan: { A: [2, 3, 1, 1, 2, 1, 1], B: [2, 1, 0, 1, 2, 1, 1], C: [1, 0, 1, 0, 1, 0, 0] }, quick: [3, 2, 1, 1, 3, 1, 1],
  intro: 'All of the CDC 2078 contents of Grade 11 Mathematics (75 marks, 3 hours). Every page has endless practice questions: a new question comes each time, and the answer is checked at once.',
  mockNote: 'Eleven questions of 1 mark, eight of 5 marks and three of 8 marks, in 3 hours, as in the CDC question format. CDC lists computational methods and mechanics as a choice. The model question has questions from both, so both are here.',
  /* task 267: chapters in the order of the textbook's contents; areas only share out the marks */
  chapters: [['Logic, sets and real numbers', ['m-logic', 'm-sets']], ['Functions', ['m-functions']], ['Curve sketching', ['m-curves']], ['Sequence and series', ['m-series']], ['Matrices and determinants', ['m-matrix']], ['Quadratic equations', ['m-quadratic']], ['Complex numbers', ['m-complex']], ['Inverse circular functions and trigonometric equations', ['m-inverse', 'm-trig-eq']], ['Straight lines', ['m-lines']], ['Pair of straight lines', ['m-pair']], ['Coordinates in space', ['m-space']], ['Vectors', ['m-vectors']], ['Measures of dispersion', ['m-dispersion']], ['Probability', ['m-probability']], ['Limits and continuity', ['m-limits']], ['Derivatives', ['m-derivative']], ['Applications of derivatives', ['m-apply']], ['Antiderivatives and area', ['m-integral', 'm-area']], ['Numerical computation: roots', ['m-roots']], ['Numerical integration', ['m-numint']], ['Statics', ['m-statics']], ['Dynamics', ['m-dynamics']]],
  flatChapters: 1,
  areas: [
    ['Algebra', [
      ['Logic', 6, 'm-logic', 'Statements, connectives and truth tables.'],
      ['Sets and real numbers', 6, 'm-sets', 'Set laws, intervals and absolute value.'],
      ['Functions', 6, 'm-functions', 'Domain, range, inverse and composite functions.'],
      ['Curve sketching', 5, 'm-curves', 'Even and odd, period, symmetry and the shapes of graphs.'],
      ['Sequence and series', 6, 'm-series', 'AP, GP, HP, the three means, and sums without end.'],
      ['Matrices and determinants', 6, 'm-matrix', 'Transpose, minors, cofactors, adjoint and inverse.'],
      ['Quadratic equations', 4, 'm-quadratic', 'Nature of roots, sum and product, and new equations.'],
      ['Complex numbers', 5, 'm-complex', 'i, the Argand plane, modulus, conjugate and square roots.']]],
    ['Trigonometry and vectors', [
      ['Inverse circular functions', 6, 'm-inverse', 'Angles from ratios: principal values and their rules.'],
      ['Trigonometric equations', 6, 'm-trig-eq', 'Every angle that makes an equation true.'],
      ['Vectors', 12, 'm-vectors', 'Collinear and coplanar vectors, combinations and dependence.']]],
    ['Analytic geometry', [
      ['Straight lines', 7, 'm-lines', 'Distance from a point to a line, and the bisectors of angles.'],
      ['Pair of straight lines', 8, 'm-pair', 'One equation of second degree for two lines.'],
      ['Coordinates in space', 5, 'm-space', 'Points in three dimensions, distance and direction cosines.']]],
    ['Statistics and probability', [
      ['Dispersion and skewness', 6, 'm-dispersion', 'Standard deviation, variance, coefficient of variation and skewness.'],
      ['Probability', 6, 'm-probability', 'Sample space, events and the two laws of probability.']]],
    ['Calculus', [
      ['Limits and continuity', 12, 'm-limits', 'What a function comes near to, and where its graph breaks.'],
      ['Derivatives', 14, 'm-derivative', 'The slope at a point, by definition and by rules.'],
      ['Applications of derivatives', 8, 'm-apply', 'Increasing and decreasing, maxima, minima and concavity.'],
      ['Integration', 9, 'm-integral', 'Reverse of differentiation: substitution and by parts.'],
      ['Definite integral and area', 5, 'm-area', 'Area under a curve and between two curves.']]],
    ['Computational methods', [
      ['Roots of equations', 6, 'm-roots', 'Bisection and Newton-Raphson methods.'],
      ['Numerical integration', 6, 'm-numint', 'Trapezoidal rule and Simpson’s rule.']]],
    ['Mechanics', [
      ['Statics: forces', 6, 'm-statics', 'Resultant, parallelogram law and resolution of forces.'],
      ['Dynamics: motion', 6, 'm-dynamics', 'Uniform acceleration, gravity and the smooth inclined plane.']]]
  ],
  words: {
    statement: ['कथन', 'A sentence that is either true or false, not both.'], negation: ['निषेध', 'The opposite of a statement.'], conjunction: ['संयोजन (र)', 'Two statements joined by “and”.'], disjunction: ['वियोजन (वा)', 'Two statements joined by “or”.'], tautology: ['पुनरुक्ति (सधैँ सत्य)', 'A compound statement that is true in every case.'],
    set: ['समूह', 'A well-defined collection of objects.'], interval: ['अन्तराल', 'All real numbers between two numbers.'], domain: ['क्षेत्र', 'The set of inputs for which a function is defined.'], range: ['विस्तार', 'The set of outputs of a function.'], function: ['फलन', 'A rule that gives exactly one output for each input.'],
    inverse: ['विपरीत', 'The one that undoes another.'], composite: ['संयुक्त', 'Made by putting one function into another.'], periodic: ['आवधिक', 'Repeating after a fixed gap.'], symmetry: ['सममिति', 'Being the same on both sides of a line or a point.'], sequence: ['अनुक्रम', 'Numbers written in order by a rule.'],
    series: ['श्रेणी', 'The sum of the terms of a sequence.'], ratio: ['अनुपात', 'How many times one number is of another.'], matrix: ['म्याट्रिक्स (आव्यूह)', 'Numbers arranged in rows and columns.'], determinant: ['डिटर्मिनेन्ट (सारणिक)', 'A number found from a square matrix.'], root: ['मूल', 'A value that makes an equation true.'],
    coefficient: ['गुणाङ्क', 'The number that multiplies a variable.'], imaginary: ['काल्पनिक', 'Of the number i, whose square is -1.'], modulus: ['मापांक', 'The size of a number without its sign or direction.'], conjugate: ['संयुग्मी', 'The complex number with the sign of the imaginary part changed.'], vector: ['भेक्टर (सदिश)', 'A quantity with size and direction.'],
    parallel: ['समानान्तर', 'Never meeting, keeping the same direction.'], perpendicular: ['लम्ब', 'At a right angle.'], bisector: ['समद्विभाजक', 'A line that cuts an angle into two equal parts.'], dispersion: ['फैलावट (विचलनशीलता)', 'How much the data spreads around the average.'], deviation: ['विचलन', 'Difference of a value from the mean.'],
    probability: ['सम्भाव्यता', 'A number from 0 to 1 that tells how likely an event is.'], event: ['घटना', 'A set of outcomes of an experiment.'], limit: ['सीमा', 'The value a function comes near to.'], continuous: ['निरन्तर', 'Without a break.'], derivative: ['अवकलज', 'The rate of change of a function; the slope of its graph.'],
    slope: ['ढलान', 'Rise divided by run.'], tangent: ['स्पर्शरेखा', 'A line that touches a curve at a point.'], maximum: ['अधिकतम', 'The largest value.'], minimum: ['न्यूनतम', 'The smallest value.'], integral: ['समाकलन', 'The reverse of a derivative; the area under a graph.'],
    resultant: ['परिणामी', 'The single force that has the same effect as several forces.'], acceleration: ['प्रवेग', 'Rate of change of velocity.'], approximate: ['अनुमानित', 'Close to the exact value.'],
    /* task 165: words from the newest notes */
    'disjoint': ['असंयुक्त', 'Sets with no common element: A ∩ B = ∅.'],
    'sum to infinity': ['अनन्तसम्मको योगफल', 'The value the sum of an infinite geometric series approaches when |r| < 1: a/(1 − r).'],
    'differentiable': ['अवकलनीय', 'Having one clear derivative at a point: the left and right derivatives are equal.'],
    'false roots': ['नक्कली मूलहरू (बाह्य मूल)', 'Answers brought in by squaring both sides that do not satisfy the original equation.']
  },
  labNote: 'CDC gives project and practical work inside the 160 hours, and schools give separate classes for it. These are the project works from the CDC list. Each one ends with questions that a teacher may ask.',
  labHead: ['How to do it', 'What you should find'],
  lab: [
    ['Infinite shading of a square', '<p>Take a square of area 1. Shade one of its four equal parts. Take one unshaded small square, and shade one fourth of it. Repeat many times.</p>', 'Shaded area = {1//4} + {1//16} + {1//64} + … = {{1//4}//{1 - {1//4}}} = {1//3}. The sum of a series without end can be a finite number.', ['Draw the square large, at least 16 cm.', 'Each time, shade one fourth of one small unshaded square only, not of all the white part.'], [['What is the common ratio?', '{1//4}.'], ['When does a GP without end have a sum?', 'When the common ratio r is between -1 and 1.']]],
    ['Truth values with logic gate circuits', '<p>Make a circuit with a battery, a bulb and two switches. Put the switches in series for AND (conjunction) and side by side (in parallel) for OR (disjunction). Try all four positions.</p>', 'In series the bulb is on only when both switches are on: p ∧ q. In parallel it is on when one or both are on: p ∨ q.', ['Use a low-voltage battery.', 'Write each row of the truth table before you change a switch.'], [['Which connective is like switches in parallel?', 'Disjunction (or).'], ['How many rows has the truth table of two statements?', 'Four.']]],
    ['Model of sin<sup>-1</sup> x on a unit circle', '<p>Draw a circle of radius 1. For a value x on the vertical axis, mark the angle on the right half of the circle whose sine is x. Repeat for x from -1 to 1.</p>', 'Each x from -1 to 1 gives exactly one angle from {-π//2} to {π//2}. These are the principal values.', ['Use the same scale on both axes.', 'Measure angles from the positive x-axis.'], [['Why is the range of sin<sup>-1</sup> x only from -π/2 to π/2?', 'There sine takes each value once, so the inverse is a function.'], ['What is sin<sup>-1</sup>(1)?', '{π//2}.']]],
    ['Graph of cos<sup>-1</sup> x as a mirror image', '<p>Draw y = cos x from 0 to π on graph paper. Draw the line y = x. Fold the paper on this line, or reflect each point (a, b) to (b, a).</p>', 'The image is the graph of y = cos<sup>-1</sup> x, from x = -1 to 1 and y from π down to 0.', ['Use the same scale on both axes, or the mirror image is not true.', 'Take at least seven points.'], [['Why do we use only 0 to π for cos x?', 'There cos x takes each value once.'], ['What is the domain of cos<sup>-1</sup> x?', 'From -1 to 1.']]],
    ['Length of the perpendicular from a point', '<p>Draw the line 3x + 4y - 12 = 0 and the point (4, 3) on graph paper. Draw the perpendicular with a set square and measure it. Then use the formula.</p>', 'Measured length about 2.4 units. Formula: {|3 × 4 + 4 × 3 - 12|//5} = {12//5} = 2.4.', ['Use 1 cm for 1 unit on both axes.', 'Keep the set square on the line while drawing.'], [['Why is there a modulus sign in the formula?', 'A length cannot be negative.'], ['What does the sign of ax + by + c tell us?', 'Which side of the line the point is on.']]],
    ['Angle in a semicircle by vectors', '<p>Draw a circle with centre O, diameter AB and a point P on the circle. Take <b>OA</b> = -<b>a</b>, <b>OB</b> = <b>a</b>, <b>OP</b> = <b>r</b>. Write <b>AP</b> and <b>BP</b>.</p>', '<b>AP</b> = <b>r</b> + <b>a</b> and <b>BP</b> = <b>r</b> - <b>a</b>. The protractor shows 90° at every point P. The full proof uses the scalar product, which comes in Grade 12.', ['Measure the angle at three different points P.', 'Keep the diameter through the centre.'], [['What is |<b>r</b>| in terms of |<b>a</b>|?', 'Both are equal to the radius.'], ['What angle is at P?', '90°.']]],
    ['Which subject is more consistent?', '<p>Collect the marks of 20 students of Grade 10 in mathematics and English. Make frequency tables with class size 10. Find the mean, standard deviation and coefficient of variation of each.</p>', 'The subject with the smaller coefficient of variation has more uniform marks.', ['Use the same students for both subjects.', 'Keep names private: use roll numbers.'], [['Why use the coefficient of variation and not σ alone?', 'It compares spread with the mean, so data with different means can be compared.'], ['Write the formula of C.V.', '{σ//x̄} × 100%.']]],
    ['Two dice, twenty throws', '<p>Throw two dice together 20 times and write each sum. Count the even sums and the odd sums. Then list all 36 outcomes.</p>', 'In theory P(even sum) = P(odd sum) = {18//36} = {1//2}. In 20 throws the counts are near 10, not always exactly 10.', ['Throw both dice in the same way each time.', 'Write the result at once.'], [['Are the events “even sum” and “odd sum” mutually exclusive?', 'Yes. They cannot happen together.'], ['Are they exhaustive?', 'Yes. Every sum is even or odd.']]],
    ['Largest frame from a fixed wire', '<p>Take a wire of 40 cm. Bend it into rectangles of width 4, 6, 8, 10, 12 and 14 cm. Find each area. Then use calculus: A = x(20 - x).</p>', 'The area is largest, 100 cm², when the rectangle is a square of side 10 cm. dA/dx = 20 - 2x = 0 gives x = 10.', ['Keep all four corners at right angles.', 'Use the whole wire each time.'], [['How do you know that x = 10 gives a maximum?', 'd²A/dx² = -2 is negative.'], ['What is the shape of the best frame?', 'A square.']]],
    ['Trapezoidal and Simpson’s rules', '<p>Find ∫_{0}^{1} {dx//1 + x^2} with n = 4 by both rules. Compare with the exact value {π//4} = 0.785398.</p>', 'Trapezoidal 0.782794, Simpson 0.785392. Simpson’s rule is much closer.', ['Make the strips equal: h = {b - a//n}.', 'Simpson’s rule needs an even number of strips.'], [['Why is Simpson’s rule better?', 'It joins the points by parabolas, not by straight lines.'], ['What are the weights in Simpson’s rule?', '1, 4, 2, 4, …, 2, 4, 1.']]]
  ]
});
