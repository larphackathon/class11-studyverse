/* Full practical write-ups for Mathematics: aim, apparatus, procedure, sample readings, calculation, result, errors and more viva. */
LABX('maths', {
  'Infinite shading of a square': {
    aim: 'To show by paper shading that the sum of the infinite series {1//4} + {1//16} + {1//64} + … is {1//3}.',
    app: ['Chart paper or graph paper', 'Ruler and pencil', 'Two or three colour pens'],
    steps: ['Draw a square of side 16 cm and take its area as 1 unit.', 'Divide it into four equal small squares.', 'Shade one small square.', 'Choose one of the unshaded small squares and divide it into four equal parts.', 'Shade one of these four parts.', 'Repeat on an unshaded part of the last divided square, at least four times in all.', 'Write the area shaded at each step as a fraction of the whole square.', 'Add the areas and compare the total with {1//3}.'],
    table: [['Step', 'Area shaded at this step (cm²)', 'Fraction of the square', 'Total fraction shaded'], [['1', '64', '1/4', '0.250000'], ['2', '16', '1/16', '0.312500'], ['3', '4', '1/64', '0.328125'], ['4', '1', '1/256', '0.332031']]],
    calc: ['Area of the whole square = 16 × 16 = 256 cm².', ['steps', ['Total shaded after 4 steps = 64 + 16 + 4 + 1 = 85 cm²', 'Fraction = {85//256} = 0.332031', 'Here a = {1//4} and r = {1//4}', 'Sum of n terms S_n = {a(1 - r^n)//1 - r} = {1//3}(1 - {1//4^n})', 'As n becomes very large, {1//4^n} tends to 0, so S tends to {1//3} = 0.333333']]],
    result: 'The shaded area came closer and closer to {1//3} of the square (0.332031 after four steps, limit 0.333333).',
    err: ['The sides are not divided exactly into halves.', 'The very small squares are hard to draw and shade accurately.', 'Only a few steps can be drawn, so the total stays a little less than {1//3}.'],
    viva: [['What is a geometric progression?', 'A sequence in which each term is the previous term multiplied by a fixed ratio.'], ['Write the sum of an infinite GP.', 'S = {a//1 - r}, when |r| < 1.'], ['What is the first term in this activity?', '{1//4}.'], ['What is the fifth term of this series?', '{1//1024}.'], ['Does the shaded area ever become more than {1//3}?', 'No. It only comes closer to {1//3}.']]
  },
  'Truth values with logic gate circuits': {
    aim: 'To verify the truth tables of conjunction (p ∧ q) and disjunction (p ∨ q) with switch circuits.',
    app: ['Battery of 3 V', 'A small bulb with holder', 'Two on-off switches', 'Connecting wires'],
    steps: ['Join the battery, switch p, switch q and the bulb in series.', 'Keep both switches off and note whether the bulb glows.', 'Try the other three positions: on-on, on-off and off-on.', 'Write T for a closed switch and for a glowing bulb, and F otherwise.', 'Now join the two switches in parallel, with the battery and the bulb.', 'Repeat the four positions and record them.', 'Compare the results with the truth tables of p ∧ q and p ∨ q.'],
    table: [['p', 'q', 'Bulb in series', 'p ∧ q', 'Bulb in parallel', 'p ∨ q'], [['T', 'T', 'On', 'T', 'On', 'T'], ['T', 'F', 'Off', 'F', 'On', 'T'], ['F', 'T', 'Off', 'F', 'On', 'T'], ['F', 'F', 'Off', 'F', 'Off', 'F']]],
    result: 'The series circuit obeyed the truth table of conjunction and the parallel circuit obeyed the truth table of disjunction.',
    err: ['A loose connection keeps the bulb off when it should glow.', 'A weak battery makes the glow too faint to see.', 'The bulb is fused.'],
    viva: [['What is a statement in logic?', 'A sentence that is either true or false, but not both.'], ['When is p ∧ q true?', 'Only when both p and q are true.'], ['When is p ∨ q false?', 'Only when both p and q are false.'], ['What does a closed switch stand for?', 'A true statement.'], ['What is the negation of p?', 'The statement ¬p, which is false when p is true and true when p is false.']]
  },
  'Model of sin<sup>-1</sup> x on a unit circle': {
    aim: 'To make a model of the principal value of sin<sup>-1</sup> x on a unit circle.',
    app: ['Graph paper', 'Compasses', 'Protractor', 'Ruler and pencil'],
    steps: ['Draw the x-axis and y-axis and mark the origin O.', 'With centre O draw a circle of radius 10 cm and take 10 cm as 1 unit.', 'Mark x = -1, -0.5, 0, 0.5 and 1 on the vertical axis.', 'Through each mark draw a horizontal line to meet the right half of the circle.', 'Join each meeting point to O.', 'Measure the angle of each radius from the positive x-axis, taking angles below the axis as negative.', 'Change the angles to radians and compare them with the known values.'],
    table: [['x', 'Height on the graph (cm)', 'Measured angle', 'sin<sup>-1</sup> x in radians'], [['-1', '-10', '-90°', '-π/2'], ['-0.5', '-5', '-30°', '-π/6'], ['0', '0', '0°', '0'], ['0.5', '5', '30°', 'π/6'], ['1', '10', '90°', 'π/2']]],
    calc: ['For x = 0.5 the point on the circle is at height 5 cm on a radius of 10 cm.', ['steps', ['sin θ = {5//10} = 0.5', 'θ = 30° = 30 × {π//180} = {π//6} radian']]],
    result: 'For each x from -1 to 1 there is exactly one angle from {-π//2} to {π//2}, which is the principal value of sin<sup>-1</sup> x.',
    err: ['The horizontal line is not exactly parallel to the x-axis.', 'The protractor is not centred at O.', 'A thick pencil line changes the measured angle by a degree or two.'],
    viva: [['What is the domain of sin<sup>-1</sup> x?', 'From -1 to 1.'], ['What is sin<sup>-1</sup>(-0.5)?', '{-π//6}.'], ['Is sin<sup>-1</sup> x the same as {1//sin x}?', 'No. It is the inverse function. {1//sin x} is cosec x.'], ['What is a unit circle?', 'A circle of radius 1 with its centre at the origin.'], ['What is sin<sup>-1</sup>(sin 150°)?', '30°, because the principal value lies between -90° and 90°.']]
  },
  'Graph of cos<sup>-1</sup> x as a mirror image': {
    aim: 'To draw the graph of y = cos<sup>-1</sup> x as the mirror image of y = cos x in the line y = x.',
    app: ['Graph paper', 'Ruler and pencil', 'Calculator or trigonometric table', 'Two colour pens'],
    steps: ['Draw the two axes and use the same scale on both, such as 3 cm = 1 unit.', 'Make a table of cos x for x from 0 to π in steps of π/6.', 'Plot the points and join them with a smooth curve.', 'Draw the line y = x.', 'Interchange the coordinates of each point, so that (a, b) becomes (b, a).', 'Plot the new points and join them with a smooth curve.', 'Fold the paper along y = x and check that the two curves fall on each other.'],
    table: [['x (radian)', 'cos x', 'Point on y = cos x', 'Mirror point'], [['0', '1.00', '(0, 1.00)', '(1.00, 0)'], ['0.52', '0.87', '(0.52, 0.87)', '(0.87, 0.52)'], ['1.05', '0.50', '(1.05, 0.50)', '(0.50, 1.05)'], ['1.57', '0.00', '(1.57, 0)', '(0, 1.57)'], ['2.09', '-0.50', '(2.09, -0.50)', '(-0.50, 2.09)'], ['2.62', '-0.87', '(2.62, -0.87)', '(-0.87, 2.62)'], ['3.14', '-1.00', '(3.14, -1.00)', '(-1.00, 3.14)']]],
    calc: ['For x = {π//3}: cos x = 0.5, so ({π//3}, 0.5) is on y = cos x and (0.5, {π//3}) is on y = cos<sup>-1</sup> x.'],
    result: 'The mirror image of y = cos x (0 to π) in the line y = x is the graph of y = cos<sup>-1</sup> x, with x from -1 to 1 and y from 0 to π.',
    err: ['The line y = x is not drawn at 45°.', 'The points are joined by straight pieces in place of a smooth curve.', 'The values of π/6 and its multiples are rounded too roughly.'],
    viva: [['What is the range of cos<sup>-1</sup> x?', 'From 0 to π.'], ['Is cos<sup>-1</sup> x increasing or decreasing?', 'Decreasing.'], ['What is cos<sup>-1</sup>(0)?', '{π//2}.'], ['Why is the graph of an inverse function a mirror image in y = x?', 'The inverse interchanges x and y.'], ['What is sin<sup>-1</sup> x + cos<sup>-1</sup> x?', '{π//2}.']]
  },
  'Length of the perpendicular from a point': {
    aim: 'To find the length of the perpendicular from a point to a straight line by drawing and by the formula.',
    app: ['Graph paper', 'Ruler', 'Set square', 'Pencil'],
    steps: ['Draw the axes and take 1 cm = 1 unit on both.', 'Find two points on 3x + 4y - 12 = 0, namely (4, 0) and (0, 3), and draw the line.', 'Plot the point P(4, 3).', 'Place the set square on the line and draw the perpendicular from P to it.', 'Mark the foot M of the perpendicular and measure PM.', 'Calculate the length by the formula.', 'Repeat for two more points and compare.'],
    table: [['Point', '|3x + 4y - 12|', 'Length by formula', 'Measured length (cm)'], [['(4, 3)', '12', '2.4', '2.4'], ['(0, 0)', '12', '2.4', '2.4'], ['(2, 4)', '10', '2.0', '2.0'], ['(6, 1)', '10', '2.0', '2.1']]],
    calc: ['Here a = 3, b = 4, c = -12, and √{a^2 + b^2} = √{9 + 16} = 5.', ['steps', ['For P(4, 3): d = {|3 × 4 + 4 × 3 - 12|//5} = {12//5} = 2.4', 'For (0, 0): d = {|-12|//5} = 2.4', 'For (2, 4): d = {|6 + 16 - 12|//5} = 2.0', 'For (6, 1): d = {|18 + 4 - 12|//5} = 2.0', 'The foot of the perpendicular from (4, 3) is (2.56, 1.08)']]],
    result: 'The length of the perpendicular from (4, 3) to 3x + 4y - 12 = 0 is 2.4 units, both by measurement and by the formula.',
    err: ['The line is drawn through wrongly plotted points.', 'The measurement cannot be read finer than about 0.1 cm.', 'The foot of the perpendicular is marked slightly off the line.'],
    viva: [['Write the formula for the perpendicular distance.', 'd = {|ax_1 + by_1 + c|//√{a^2 + b^2}}.'], ['What is the distance of the origin from ax + by + c = 0?', '{|c|//√{a^2 + b^2}}.'], ['What is the distance of a point on the line from the line?', 'Zero.'], ['What is the slope of a line perpendicular to 3x + 4y - 12 = 0?', '{4//3}.'], ['Are (0, 0) and (4, 3) on the same side of this line?', 'No. 3x + 4y - 12 is -12 at (0, 0) and +12 at (4, 3).']]
  },
  'Angle in a semicircle by vectors': {
    aim: 'To verify with vectors and a protractor that the angle in a semicircle is a right angle.',
    app: ['Graph paper or plain paper', 'Compasses', 'Ruler', 'Protractor'],
    steps: ['Draw a circle of radius 5 cm with centre O.', 'Draw a diameter AB through O.', 'Mark three points P on the circle so that angle BOP is 60°, 90° and 120°.', 'Join each P to A and to B.', 'Measure angle APB with the protractor.', 'Measure AP and BP and find AP² + BP².', 'Write OA = -a, OB = a, OP = r and express AP and BP in terms of a and r.'],
    table: [['Angle BOP', 'AP (cm)', 'BP (cm)', 'AP² + BP² (cm²)', 'Angle APB'], [['60°', '8.7', '5.0', '100.7', '90°'], ['90°', '7.1', '7.1', '100.8', '90°'], ['120°', '5.0', '8.7', '100.7', '90°']]],
    calc: ['AB = 10 cm, so AB² = 100 cm². The measured sums differ from 100 only because of rounding.', 'Check with components, taking O as origin, A(-5, 0), B(5, 0) and P(3, 4):', ['steps', ['<b>AP</b> = <b>r</b> + <b>a</b> = (8, 4) and <b>BP</b> = <b>r</b> - <b>a</b> = (-2, 4)', '|<b>AP</b>|^2 = 64 + 16 = 80', '|<b>BP</b>|^2 = 4 + 16 = 20', '|<b>AP</b>|^2 + |<b>BP</b>|^2 = 100 = |<b>AB</b>|^2, so the angle at P is 90°']]],
    result: 'The angle APB was 90° at every point P, so the angle in a semicircle is a right angle.',
    err: ['The point P is marked slightly inside or outside the circle.', 'The diameter does not pass exactly through O.', 'The protractor cannot be read finer than about 1°.'],
    viva: [['What is a position vector?', 'The vector from the origin to a point.'], ['Write <b>AB</b> in terms of position vectors.', 'Position vector of B - position vector of A.'], ['What is <b>AB</b> in this activity?', '2<b>a</b>.'], ['What is the magnitude of the vector (8, 4)?', '√{80} = 4√{5}.'], ['Where is O on the diameter AB?', 'At its mid-point.']]
  },
  'Which subject is more consistent?': {
    aim: 'To compare the consistency of marks in mathematics and English of 20 students by the coefficient of variation.',
    app: ['Marks of 20 students of Grade 10 (by roll number)', 'Calculator', 'Paper and ruler'],
    steps: ['Collect the marks in mathematics and English of the same 20 students.', 'Make classes of width 10 from 40 to 90.', 'Use tally marks to find the frequency of each class for both subjects.', 'Write the mid-value x of each class.', 'Find Σfx and Σfx² for each subject.', 'Calculate the mean and the standard deviation.', 'Calculate C.V. = {σ//x̄} × 100% for each subject.', 'The subject with the smaller C.V. is the more consistent one.'],
    table: [['Class', 'Mid-value x', 'f (Maths)', 'f (English)'], [['40-50', '45', '2', '1'], ['50-60', '55', '4', '5'], ['60-70', '65', '7', '9'], ['70-80', '75', '5', '4'], ['80-90', '85', '2', '1']]],
    calc: ['For both subjects N = 20, x̄ = {Σfx//N} and σ = √{{Σfx^2//N} - x̄^2}.', ['table', ['Subject', 'Σfx', 'Σfx²', 'Mean', 'σ', 'C.V.'], [['Maths', '1310', '88300', '65.50', '11.17', '17.05%'], ['English', '1290', '84900', '64.50', '9.21', '14.27%']]], ['steps', ['Maths: σ = √{4415 - 4290.25} = √{124.75} = 11.17, C.V. = {11.17//65.5} × 100 = 17.05%', 'English: σ = √{4245 - 4160.25} = √{84.75} = 9.21, C.V. = {9.21//64.5} × 100 = 14.27%']]],
    result: 'The C.V. of English (14.27%) is smaller than that of mathematics (17.05%), so the marks in English are more consistent, although the mean in mathematics is a little higher.',
    err: ['A mark is put in the wrong class while tallying.', 'Using mid-values in place of the actual marks gives only an approximate mean and σ.', 'A group of 20 students is too small to judge a whole school.'],
    viva: [['In which class is a mark of 60 counted?', 'In 60-70, because the upper limit is not included.'], ['What is variance?', 'The square of the standard deviation.'], ['What happens to σ if 5 is added to every mark?', 'It does not change.'], ['Can the standard deviation be negative?', 'No. It is the positive square root of the variance.'], ['Which has more variation here?', 'Mathematics, as its C.V. is larger.']]
  },
  'Two dice, twenty throws': {
    aim: 'To compare the experimental and theoretical probability of getting an even sum and an odd sum with two dice.',
    app: ['Two fair dice', 'A cup or a flat box', 'Paper and pencil'],
    steps: ['Put both dice in the cup, shake well and throw.', 'Add the two numbers and write the sum.', 'Make 20 throws in the same way.', 'Count the even sums and the odd sums.', 'Find the experimental probability of each by dividing the count by 20.', 'Write all 36 outcomes in a 6 × 6 table of sums.', 'Count the even and odd sums in the table and compare the two probabilities.'],
    table: [['Throws', 'Sums obtained', 'Even sums', 'Odd sums'], [['1 to 5', '7, 4, 9, 6, 11', '2', '3'], ['6 to 10', '8, 5, 7, 10, 3', '2', '3'], ['11 to 15', '12, 6, 9, 8, 7', '3', '2'], ['16 to 20', '5, 10, 4, 6, 2', '4', '1']]],
    calc: ['Experiment: even sums = 2 + 2 + 3 + 4 = 11 and odd sums = 9.', ['steps', ['P(even) = {11//20} = 0.55', 'P(odd) = {9//20} = 0.45']], 'Theory, from the 36 equally likely outcomes:', ['table', ['Sum', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], [['Ways', '1', '2', '3', '4', '5', '6', '5', '4', '3', '2', '1']]], ['steps', ['Even sums: 1 + 3 + 5 + 5 + 3 + 1 = 18, so P(even) = {18//36} = 0.5', 'Odd sums: 2 + 4 + 6 + 4 + 2 = 18, so P(odd) = 0.5']]],
    result: 'The experimental probabilities were 0.55 (even) and 0.45 (odd), close to the theoretical value 0.5 for each.',
    err: ['A die may be unfair or damaged.', 'Twenty throws are too few, so chance has a large effect.', 'A sum is added or counted wrongly.'],
    viva: [['What is the sample space?', 'The set of all possible outcomes of an experiment.'], ['Which sum is most likely with two dice?', '7, with probability {6//36} = {1//6}.'], ['What is the probability of a sum of 13?', '0, because it is an impossible event.'], ['What is the probability of a doublet?', '{6//36} = {1//6}.'], ['What happens to the experimental probability when the number of throws is very large?', 'It comes close to the theoretical probability.']]
  },
  'Largest frame from a fixed wire': {
    aim: 'To find the rectangle of largest area that can be made from a wire of 40 cm, by trial and by calculus.',
    app: ['A thin wire 40 cm long', 'Ruler', 'Set square', 'Graph paper'],
    steps: ['Cut a wire exactly 40 cm long.', 'Bend it into a rectangle of width 4 cm and measure the length.', 'Repeat for widths 6, 8, 10, 12 and 14 cm.', 'Find the area of each rectangle.', 'Plot area against width and join the points with a smooth curve.', 'Read the width that gives the greatest area.', 'Verify it with A = x(20 - x) using derivatives.'],
    table: [['Width x (cm)', 'Length 20 - x (cm)', 'Area A (cm²)'], [['4', '16', '64'], ['6', '14', '84'], ['8', '12', '96'], ['10', '10', '100'], ['12', '8', '96'], ['14', '6', '84']]],
    calc: ['Perimeter 2(x + y) = 40 gives y = 20 - x, so A = x(20 - x) = 20x - x^2.', ['steps', ['{dA//dx} = 20 - 2x', 'For a stationary point 20 - 2x = 0, so x = 10 cm', '{d^2A//dx^2} = -2 < 0, so the area is maximum', 'Maximum A = 10 × 10 = 100 cm²']]],
    result: 'The area is greatest, 100 cm², when the frame is a square of side 10 cm.',
    err: ['The bends are rounded, so the sides are not exact.', 'Some length of wire is lost or left over at the joint.', 'The graph is drawn with a rough curve, so the highest point is misread.'],
    viva: [['What is a stationary point?', 'A point where {dy//dx} = 0.'], ['State the second derivative test for a maximum.', '{dy//dx} = 0 and {d^2y//dx^2} < 0.'], ['What is the area when x = 9 cm?', '9 × 11 = 99 cm².'], ['What shape is the graph of A against x?', 'A parabola opening downwards.'], ['For what values of x is there a rectangle?', 'For x greater than 0 and less than 20.']]
  },
  'Trapezoidal and Simpson’s rules': {
    aim: 'To find ∫_{0}^{1} {dx//1 + x^2} with four strips by the trapezoidal and Simpson’s rules and compare with the exact value.',
    app: ['Scientific calculator', 'Graph paper', 'Ruler and pencil'],
    steps: ['Take a = 0, b = 1 and n = 4, so that h = 0.25.', 'Write x_0 to x_4 as 0, 0.25, 0.5, 0.75 and 1.', 'Calculate y = {1//1 + x^2} at each point to six decimal places.', 'Plot the points and draw the curve on graph paper.', 'Apply the trapezoidal rule.', 'Apply Simpson’s one-third rule.', 'Find the error of each from {π//4} = 0.785398.'],
    table: [['i', 'x_i', 'y_i = 1/(1 + x²)'], [['0', '0', '1.000000'], ['1', '0.25', '0.941176'], ['2', '0.5', '0.800000'], ['3', '0.75', '0.640000'], ['4', '1', '0.500000']]],
    calc: [['formula', 'Trapezoidal rule', 'T = {h//2}[y_0 + y_4 + 2(y_1 + y_2 + y_3)]'], ['steps', ['T = {0.25//2}[1.5 + 2(0.941176 + 0.8 + 0.64)]', 'T = 0.125 × 6.262353 = 0.782794', 'Error = 0.785398 - 0.782794 = 0.002604']], ['formula', 'Simpson’s rule', 'S = {h//3}[y_0 + y_4 + 4(y_1 + y_3) + 2y_2]'], ['steps', ['S = {0.25//3}[1.5 + 4(1.581176) + 2(0.8)]', 'S = {0.25//3} × 9.424706 = 0.785392', 'Error = 0.785398 - 0.785392 = 0.000006']]],
    result: 'The trapezoidal rule gave 0.782794 and Simpson’s rule gave 0.785392, against the exact value 0.785398. Simpson’s rule is far more accurate.',
    err: ['The values of y are rounded to too few decimal places.', 'A wrong weight is given to one of the ordinates.', 'With only four strips the straight lines do not follow the curve exactly.'],
    viva: [['What is numerical integration?', 'Finding the approximate value of a definite integral from values of the function.'], ['Why is the exact value {π//4}?', 'The integral is tan<sup>-1</sup> x, and tan<sup>-1</sup> 1 - tan<sup>-1</sup> 0 = {π//4}.'], ['How can the error be made smaller?', 'By taking more strips, so that h is smaller.'], ['How many ordinates are there for n strips?', 'n + 1.'], ['Can Simpson’s one-third rule be used with 5 strips?', 'No. The number of strips must be even.']]
  }
});
