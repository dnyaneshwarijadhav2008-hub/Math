/* ============================================================
   MATHVERSE – Complete Mathematical Adventure Universe
   Vanilla JS • LocalStorage • Adaptive Learning
   ============================================================ */

(() => {
  'use strict';

  // ===================== DATA =====================

  const WORLDS = {
    // Class 1–5
    numbers: {
      id: 'numbers', name: 'Number Kingdom', icon: '🔢',
      desc: 'Master counting, place value and number sense.',
      color: '#4ecbff', classes: [1,2,3,4,5], eng: false
    },
    arithmetic: {
      id: 'arithmetic', name: 'Arithmetic Arena', icon: '➕',
      desc: 'Addition, subtraction, multiplication & division.',
      color: '#4eff9b', classes: [1,2,3,4,5,6], eng: false
    },
    fractions: {
      id: 'fractions', name: 'Fraction Fortress', icon: '½',
      desc: 'Understand parts of a whole and operations on fractions.',
      color: '#ff9b4e', classes: [3,4,5,6,7,8], eng: false
    },
    shapes: {
      id: 'shapes', name: 'Geometry Garden', icon: '⬡',
      desc: 'Shapes, angles, perimeter and area basics.',
      color: '#9b5cff', classes: [1,2,3,4,5,6,7,8], eng: false
    },
    // Class 6–8
    integers: {
      id: 'integers', name: 'Integer Island', icon: '±',
      desc: 'Positive & negative numbers, operations.',
      color: '#ff4ecd', classes: [6,7,8], eng: false
    },
    algebra_basic: {
      id: 'algebra_basic', name: 'Algebra Island', icon: '𝑥',
      desc: 'Variables, expressions and simple equations.',
      color: '#4ecbff', classes: [6,7,8,9], eng: false
    },
    ratio: {
      id: 'ratio', name: 'Ratio Realm', icon: '⚖️',
      desc: 'Ratios, proportions and percentages.',
      color: '#ffd700', classes: [6,7,8,9,10], eng: false
    },
    // Class 9–10
    polynomials: {
      id: 'polynomials', name: 'Polynomial Peaks', icon: '📐',
      desc: 'Polynomials, factorisation and zeros.',
      color: '#9b5cff', classes: [9,10], eng: false
    },
    quadratic: {
      id: 'quadratic', name: 'Quadratic Castle', icon: '²',
      desc: 'Quadratic equations and their applications.',
      color: '#ff4e6a', classes: [10,11,12], eng: false
    },
    trigonometry: {
      id: 'trigonometry', name: 'Trigonometry Temple', icon: '△',
      desc: 'Trigonometric ratios, identities and equations.',
      color: '#4eff9b', classes: [9,10,11,12], eng: false
    },
    coordinate: {
      id: 'coordinate', name: 'Coordinate Galaxy', icon: '📍',
      desc: 'Cartesian plane, distance and section formula.',
      color: '#4ecbff', classes: [9,10,11], eng: false
    },
    statistics: {
      id: 'statistics', name: 'Statistics Station', icon: '📊',
      desc: 'Mean, median, mode, probability basics.',
      color: '#ff9b4e', classes: [9,10,11,12], eng: false
    },
    // Class 11–12
    calculus: {
      id: 'calculus', name: 'Calculus Castle', icon: '∫',
      desc: 'Limits, derivatives and applications.',
      color: '#ff4ecd', classes: [11,12], eng: true
    },
    integrals: {
      id: 'integrals', name: 'Integration Island', icon: '∫',
      desc: 'Indefinite & definite integrals, applications.',
      color: '#9b5cff', classes: [12], eng: true
    },
    matrices: {
      id: 'matrices', name: 'Matrix Kingdom', icon: '⊞',
      desc: 'Matrices, determinants and linear systems.',
      color: '#4ecbff', classes: [12], eng: true
    },
    vectors: {
      id: 'vectors', name: 'Vector Galaxy', icon: '➔',
      desc: 'Vectors, scalar & vector products, 3D geometry.',
      color: '#4eff9b', classes: [12], eng: true
    },
    probability: {
      id: 'probability', name: 'Probability Planet', icon: '🎲',
      desc: 'Conditional probability, Bayes theorem, distributions.',
      color: '#ffd700', classes: [11,12], eng: true
    },
    differential: {
      id: 'differential', name: 'Differential Dimension', icon: '𝑑𝑦/𝑑𝑥',
      desc: 'Differential equations and their solutions.',
      color: '#ff4e6a', classes: [12], eng: true
    },
    // Engineering extras
    linear_algebra: {
      id: 'linear_algebra', name: 'Linear Algebra Lab', icon: 'Σ',
      desc: 'Eigenvalues, eigenvectors, rank, systems of equations.',
      color: '#9b5cff', classes: [], eng: true
    },
    numerical: {
      id: 'numerical', name: 'Numerical Nexus', icon: '🔢',
      desc: 'Advanced numerical methods: roots, interpolation, integration, linear systems, ODEs & eigenvalues.',
      color: '#4ecbff', classes: [], eng: true
    },
    ode_numeric: {
      id: 'ode_numeric', name: 'ODE Orbit', icon: '🌀',
      desc: 'Numerical solution of ODEs: Euler, Runge–Kutta, multistep & stability.',
      color: '#ff9b4e', classes: [], eng: true
    },

    laplace: {
      id: 'laplace', name: 'Laplace Lands', icon: 'ℒ',
      desc: 'Laplace transforms and applications.',
      color: '#ff4ecd', classes: [], eng: true
    }
  };

  // Boss names
  const BOSSES = {
    numbers: { name: 'Count Overlord', icon: '👑' },
    arithmetic: { name: 'Operation Ogre', icon: '👹' },
    fractions: { name: 'Fraction Phantom', icon: '👻' },
    shapes: { name: 'Geometry Titan', icon: '🗿' },
    integers: { name: 'Negative Nemesis', icon: '😈' },
    algebra_basic: { name: 'Variable Villain', icon: '🧙' },
    ratio: { name: 'Proportion Pirate', icon: '🏴‍☠️' },
    polynomials: { name: 'Polynomial Hydra', icon: '🐉' },
    quadratic: { name: 'Parabola Phoenix', icon: '🔥' },
    trigonometry: { name: 'Sine Serpent', icon: '🐍' },
    coordinate: { name: 'Axis Assassin', icon: '⚔️' },
    statistics: { name: 'Data Demon', icon: '📈' },
    calculus: { name: 'Derivative Dragon', icon: '🐲' },
    integrals: { name: 'Integral Emperor', icon: '🏛️' },
    matrices: { name: 'Matrix Guardian', icon: '🛡️' },
    vectors: { name: 'Vector Vortex', icon: '🌀' },
    probability: { name: 'Probability Phantom', icon: '🎲' },
    differential: { name: 'Diff-EQ Destroyer', icon: '💥' },
    linear_algebra: { name: 'Eigen Emperor', icon: '👑' },
    numerical: { name: 'Iteration Inferno', icon: '🔥' },
    ode_numeric: { name: 'Stability Spectre', icon: '👻' },
    laplace: { name: 'Transform Terror', icon: '⚡' }
  };

  // ===================== FORMULAS =====================
  const FORMULAS = [
    // Class 1–5
    { id: 'f1', name: 'Area of Rectangle', expr: 'A = l × b', chapter: 'shapes', level: [1,2,3,4,5], desc: 'Length times breadth gives the area of a rectangle.', meaning: 'l = length, b = breadth' },
    { id: 'f2', name: 'Perimeter of Square', expr: 'P = 4 × s', chapter: 'shapes', level: [1,2,3,4,5], desc: 'Four times the side length.', meaning: 's = side' },
    { id: 'f3', name: 'Area of Triangle', expr: 'A = ½ × b × h', chapter: 'shapes', level: [4,5,6,7,8], desc: 'Half of base times height.', meaning: 'b = base, h = height' },
    { id: 'f4', name: 'Simple Interest', expr: 'SI = (P × R × T) / 100', chapter: 'ratio', level: [6,7,8,9,10], desc: 'Interest on principal for time at rate R%.', meaning: 'P = principal, R = rate %, T = time' },
    // Class 6–8
    { id: 'f5', name: 'Percentage', expr: 'Percentage = (Part / Whole) × 100', chapter: 'ratio', level: [6,7,8,9,10], desc: 'Express a number as parts per hundred.', meaning: '' },
    { id: 'f6', name: 'Average / Mean', expr: 'Mean = Sum of observations / Number of observations', chapter: 'statistics', level: [6,7,8,9,10,11,12], desc: 'Central tendency measure.', meaning: '' },
    // Class 9–10
    { id: 'f7', name: 'Quadratic Formula', expr: 'x = [-b ± √(b² − 4ac)] / (2a)', chapter: 'quadratic', level: [10,11,12], desc: 'Roots of ax² + bx + c = 0.', meaning: 'a ≠ 0, discriminant D = b² − 4ac' },
    { id: 'f8', name: 'Distance Formula', expr: 'd = √[(x₂−x₁)² + (y₂−y₁)²]', chapter: 'coordinate', level: [9,10,11], desc: 'Distance between two points in plane.', meaning: '' },
    { id: 'f9', name: 'Pythagoras Theorem', expr: 'a² + b² = c²', chapter: 'trigonometry', level: [8,9,10], desc: 'In a right triangle, sum of squares of legs equals square of hypotenuse.', meaning: 'c = hypotenuse' },
    { id: 'f10', name: 'sin²θ + cos²θ', expr: 'sin²θ + cos²θ = 1', chapter: 'trigonometry', level: [9,10,11,12], desc: 'Fundamental trigonometric identity.', meaning: '' },
    { id: 'f11', name: 'Area of Circle', expr: 'A = πr²', chapter: 'shapes', level: [6,7,8,9,10], desc: 'Area enclosed by a circle of radius r.', meaning: 'π ≈ 3.1416' },
    { id: 'f12', name: 'Circumference', expr: 'C = 2πr', chapter: 'shapes', level: [6,7,8,9,10], desc: 'Perimeter of a circle.', meaning: '' },
    // Class 11–12
    { id: 'f13', name: 'Derivative of xⁿ', expr: 'd/dx (xⁿ) = n xⁿ⁻¹', chapter: 'calculus', level: [11,12], desc: 'Power rule for differentiation.', meaning: 'n is real' },
    { id: 'f14', name: 'Integral of xⁿ', expr: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)', chapter: 'integrals', level: [12], desc: 'Power rule for integration.', meaning: 'C = constant of integration' },
    { id: 'f15', name: 'Product Rule', expr: '(uv)′ = u′v + uv′', chapter: 'calculus', level: [11,12], desc: 'Derivative of product of two functions.', meaning: '' },
    { id: 'f16', name: 'Chain Rule', expr: 'dy/dx = (dy/du) × (du/dx)', chapter: 'calculus', level: [11,12], desc: 'Derivative of composite function.', meaning: '' },
    { id: 'f17', name: 'Determinant 2×2', expr: '|a b; c d| = ad − bc', chapter: 'matrices', level: [12], desc: 'Determinant of a 2×2 matrix.', meaning: '' },
    { id: 'f18', name: 'Matrix Inverse 2×2', expr: 'A⁻¹ = (1/|A|) × adj(A)', chapter: 'matrices', level: [12], desc: 'Inverse exists when det ≠ 0.', meaning: '' },
    { id: 'f19', name: 'Dot Product', expr: 'a · b = |a||b| cosθ', chapter: 'vectors', level: [12], desc: 'Scalar product of two vectors.', meaning: 'θ = angle between vectors' },
    { id: 'f20', name: 'Cross Product Magnitude', expr: '|a × b| = |a||b| sinθ', chapter: 'vectors', level: [12], desc: 'Magnitude of vector product.', meaning: '' },
    { id: 'f21', name: 'Bayes Theorem', expr: 'P(A|B) = P(B|A)P(A) / P(B)', chapter: 'probability', level: [12], desc: 'Conditional probability relation.', meaning: '' },
    { id: 'f22', name: 'Binomial Theorem', expr: '(a+b)ⁿ = Σ C(n,k) aⁿ⁻ᵏ bᵏ', chapter: 'algebra_basic', level: [11,12], desc: 'Expansion of binomial raised to power n.', meaning: 'C(n,k) = n! / (k!(n−k)!)' },
    { id: 'f23', name: 'Arithmetic Progression', expr: 'aₙ = a + (n−1)d', chapter: 'algebra_basic', level: [10,11,12], desc: 'nth term of an AP.', meaning: 'a = first term, d = common difference' },
    { id: 'f24', name: 'Sum of AP', expr: 'Sₙ = n/2 [2a + (n−1)d]', chapter: 'algebra_basic', level: [10,11,12], desc: 'Sum of first n terms of an AP.', meaning: '' },
    { id: 'f25', name: 'Limit Definition of Derivative', expr: "f'(x) = limₕ→₀ [f(x+h) − f(x)] / h", chapter: 'calculus', level: [11,12], desc: 'Formal definition of derivative.', meaning: '' },
    // Engineering
    { id: 'f26', name: 'Eigenvalue Equation', expr: 'Av = λv', chapter: 'linear_algebra', level: [], eng: true, desc: 'v is eigenvector, λ eigenvalue of matrix A.', meaning: '' },
    { id: 'f27', name: 'Laplace of 1', expr: 'ℒ{1} = 1/s  (s > 0)', chapter: 'laplace', level: [], eng: true, desc: 'Laplace transform of constant 1.', meaning: '' },
    { id: 'f28', name: 'Newton-Raphson', expr: 'xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)', chapter: 'numerical', level: [], eng: true, desc: 'Quadratic convergence root-finding when f′(x*) ≠ 0 and start is close enough.', meaning: 'Requires analytic or numerical derivative' },
    { id: 'f29', name: 'Rank-Nullity', expr: 'rank(A) + nullity(A) = n', chapter: 'linear_algebra', level: [], eng: true, desc: 'For an m×n matrix.', meaning: 'n = number of columns' },
    { id: 'f30', name: 'Partial Derivative', expr: '∂f/∂x = limₕ→₀ [f(x+h,y) − f(x,y)] / h', chapter: 'calculus', level: [12], eng: true, desc: 'Derivative treating other variables constant.', meaning: '' },
    // Advanced Numerical Methods
    { id: 'f31', name: 'Secant Method', expr: 'xₙ₊₁ = xₙ − f(xₙ)(xₙ−xₙ₋₁)/(f(xₙ)−f(xₙ₋₁))', chapter: 'numerical', level: [], eng: true, desc: 'Derivative-free quasi-Newton method; superlinear convergence ≈ 1.618.', meaning: 'Needs two initial guesses' },
    { id: 'f32', name: 'Bisection Error Bound', expr: '|eₙ| ≤ (b−a)/2ⁿ⁺¹', chapter: 'numerical', level: [], eng: true, desc: 'After n iterations on [a,b] the root is within this tolerance.', meaning: 'Linear convergence, guaranteed if continuous and sign change' },
    { id: 'f33', name: 'Trapezoidal Rule', expr: '∫ₐᵇ f ≈ (h/2)[y₀ + 2Σ yᵢ + yₙ]', chapter: 'numerical', level: [], eng: true, desc: 'Composite trapezoidal rule with step h = (b−a)/n.', meaning: 'Error O(h²)' },
    { id: 'f34', name: 'Simpson 1/3 Rule', expr: '∫ₐᵇ f ≈ (h/3)[y₀ + 4Σ odd + 2Σ even + yₙ]', chapter: 'numerical', level: [], eng: true, desc: 'Composite Simpson’s rule; n must be even.', meaning: 'Error O(h⁴)' },
    { id: 'f35', name: 'Lagrange Basis', expr: 'ℓⱼ(x) = Πᵢ≠ⱼ (x−xᵢ)/(xⱼ−xᵢ)', chapter: 'numerical', level: [], eng: true, desc: 'Polynomial that is 1 at xⱼ and 0 at other nodes.', meaning: 'Used to build interpolant P(x)=Σ yⱼ ℓⱼ(x)' },
    { id: 'f36', name: 'Newton Divided Difference', expr: 'f[x₀,x₁] = (f(x₁)−f(x₀))/(x₁−x₀)', chapter: 'numerical', level: [], eng: true, desc: 'First divided difference; higher orders recurse similarly.', meaning: 'Basis of Newton interpolating polynomial' },
    { id: 'f37', name: 'Forward Difference', expr: 'Δyᵢ = yᵢ₊₁ − yᵢ', chapter: 'numerical', level: [], eng: true, desc: 'Newton forward difference table entry.', meaning: 'Useful for equally spaced data' },
    { id: 'f38', name: 'Gauss–Seidel Update', expr: 'xᵢ⁽ᵏ⁺¹⁾ = (bᵢ − Σⱼ<ᵢ aᵢⱼ xⱼ⁽ᵏ⁺¹⁾ − Σⱼ>ᵢ aᵢⱼ xⱼ⁽ᵏ⁾)/aᵢᵢ', chapter: 'numerical', level: [], eng: true, desc: 'Uses newest values as soon as available.', meaning: 'Often faster than Jacobi; needs diagonal dominance for guarantee' },
    { id: 'f39', name: 'Jacobi Iteration', expr: 'xᵢ⁽ᵏ⁺¹⁾ = (bᵢ − Σⱼ≠ᵢ aᵢⱼ xⱼ⁽ᵏ⁾)/aᵢᵢ', chapter: 'numerical', level: [], eng: true, desc: 'All components updated from previous iterate only.', meaning: 'Parallel-friendly; converges if strictly diagonally dominant' },
    { id: 'f40', name: 'Power Method', expr: 'vₖ₊₁ = A vₖ / ||A vₖ||', chapter: 'numerical', level: [], eng: true, desc: 'Iteratively approximates dominant eigenvector.', meaning: 'Rayleigh quotient gives eigenvalue estimate' },
    { id: 'f41', name: 'Euler Method', expr: 'yₙ₊₁ = yₙ + h f(xₙ, yₙ)', chapter: 'ode_numeric', level: [], eng: true, desc: 'First-order explicit one-step method for y′=f(x,y).', meaning: 'Local truncation error O(h²), global O(h)' },
    { id: 'f42', name: 'Heun / Improved Euler', expr: 'yₙ₊₁ = yₙ + (h/2)[f(xₙ,yₙ) + f(xₙ₊₁, yₙ+h fₙ)]', chapter: 'ode_numeric', level: [], eng: true, desc: 'Predictor–corrector; order 2.', meaning: 'Better accuracy than plain Euler' },
    { id: 'f43', name: 'Classical RK4', expr: 'yₙ₊₁ = yₙ + (h/6)(k₁+2k₂+2k₃+k₄)', chapter: 'ode_numeric', level: [], eng: true, desc: 'Fourth-order Runge–Kutta; four stages.', meaning: 'k₁=f(xₙ,yₙ), k₂=f(xₙ+h/2,yₙ+hk₁/2), …' },
    { id: 'f44', name: 'Central Difference (1st deriv)', expr: "f'(x) ≈ [f(x+h)−f(x−h)]/(2h)", chapter: 'numerical', level: [], eng: true, desc: 'Second-order accurate numerical differentiation.', meaning: 'Error O(h²)' },
    { id: 'f45', name: 'Central Difference (2nd deriv)', expr: "f''(x) ≈ [f(x+h)−2f(x)+f(x−h)]/h²", chapter: 'numerical', level: [], eng: true, desc: 'Second derivative approximation.', meaning: 'Error O(h²)' },
    { id: 'f46', name: 'Condition Number (2-norm)', expr: 'κ(A) = ||A|| · ||A⁻¹||', chapter: 'numerical', level: [], eng: true, desc: 'Measures sensitivity of Ax=b to perturbations.', meaning: 'Large κ → ill-conditioned system' },
    { id: 'f47', name: 'Relative Residual', expr: 'r = ||b − Ax|| / ||b||', chapter: 'numerical', level: [], eng: true, desc: 'Practical stopping criterion for iterative solvers.', meaning: '' },
    { id: 'f48', name: 'LU Decomposition', expr: 'A = LU  (or PA = LU with pivoting)', chapter: 'numerical', level: [], eng: true, desc: 'Factor into lower and upper triangular matrices.', meaning: 'Solve by forward/back substitution' },
    { id: 'f49', name: 'Regula Falsi', expr: 'c = (a f(b) − b f(a))/(f(b) − f(a))', chapter: 'numerical', level: [], eng: true, desc: 'False-position root finding; always brackets the root.', meaning: 'Linear convergence, can be slow if one end sticks' },
    { id: 'f50', name: 'Gaussian Quadrature (2-pt)', expr: '∫₋₁¹ f(x)dx ≈ f(−1/√3) + f(1/√3)', chapter: 'numerical', level: [], eng: true, desc: 'Exact for polynomials up to degree 3.', meaning: 'Nodes are roots of Legendre polynomial' }
  ];


  // ===================== QUESTIONS =====================
  // Organized by world/chapter. Each has difficulty: easy|medium|hard|boss
  const QUESTIONS = {
    numbers: [
      { q: 'What is 7 + 5?', options: ['10', '12', '13', '11'], ans: 1, exp: '7 + 5 = 12', diff: 'easy', topic: 'Addition' },
      { q: 'What is 15 − 8?', options: ['6', '7', '8', '5'], ans: 1, exp: '15 − 8 = 7', diff: 'easy', topic: 'Subtraction' },
      { q: 'Count the tens in 47.', options: ['4', '7', '40', '47'], ans: 0, exp: '47 has 4 tens and 7 ones.', diff: 'easy', topic: 'Place Value' },
      { q: 'Which is greater: 89 or 98?', options: ['89', '98', 'Equal', 'Cannot say'], ans: 1, exp: '98 > 89', diff: 'easy', topic: 'Comparison' },
      { q: 'What is the place value of 6 in 265?', options: ['6', '60', '600', '6000'], ans: 1, exp: '6 is in the tens place → 60', diff: 'medium', topic: 'Place Value' },
      { q: 'Round 47 to the nearest ten.', options: ['40', '50', '45', '47'], ans: 1, exp: '47 is closer to 50', diff: 'medium', topic: 'Rounding' },
      { q: 'What is 100 − 37?', options: ['63', '73', '67', '53'], ans: 0, exp: '100 − 37 = 63', diff: 'medium', topic: 'Subtraction' },
      { q: 'How many hundreds are in 350?', options: ['3', '5', '35', '50'], ans: 0, exp: '350 = 3 hundreds + 5 tens', diff: 'hard', topic: 'Place Value' },
      { q: 'What is the successor of 999?', options: ['998', '1000', '1001', '990'], ans: 1, exp: 'Successor of 999 is 1000', diff: 'hard', topic: 'Number Sense' },
      { q: 'BOSS: What is 25 + 37 + 18?', options: ['70', '80', '75', '85'], ans: 1, exp: '25+37=62; 62+18=80', diff: 'boss', topic: 'Multi-step' }
    ],
    arithmetic: [
      { q: 'What is 8 × 7?', options: ['54', '56', '64', '49'], ans: 1, exp: '8 × 7 = 56', diff: 'easy', topic: 'Multiplication' },
      { q: 'What is 48 ÷ 6?', options: ['6', '7', '8', '9'], ans: 2, exp: '48 ÷ 6 = 8', diff: 'easy', topic: 'Division' },
      { q: 'What is 13 + 29?', options: ['41', '42', '43', '40'], ans: 1, exp: '13 + 29 = 42', diff: 'easy', topic: 'Addition' },
      { q: 'What is 9 × 9?', options: ['72', '81', '99', '18'], ans: 1, exp: '9 × 9 = 81', diff: 'easy', topic: 'Multiplication' },
      { q: 'What is 144 ÷ 12?', options: ['10', '11', '12', '14'], ans: 2, exp: '144 ÷ 12 = 12', diff: 'medium', topic: 'Division' },
      { q: 'What is 25 × 4?', options: ['50', '100', '75', '125'], ans: 1, exp: '25 × 4 = 100', diff: 'medium', topic: 'Multiplication' },
      { q: 'What is 200 − 75?', options: ['125', '135', '115', '150'], ans: 0, exp: '200 − 75 = 125', diff: 'medium', topic: 'Subtraction' },
      { q: 'What is 15 × 12?', options: ['150', '180', '160', '170'], ans: 1, exp: '15 × 12 = 180', diff: 'hard', topic: 'Multiplication' },
      { q: 'What is 256 ÷ 16?', options: ['14', '15', '16', '18'], ans: 2, exp: '256 ÷ 16 = 16', diff: 'hard', topic: 'Division' },
      { q: 'BOSS: (24 × 5) − (18 × 3) = ?', options: ['66', '54', '72', '60'], ans: 0, exp: '120 − 54 = 66', diff: 'boss', topic: 'Combined Operations' }
    ],
    fractions: [
      { q: 'What is ½ of 10?', options: ['2', '5', '10', '20'], ans: 1, exp: 'Half of 10 is 5', diff: 'easy', topic: 'Fractions of Quantity' },
      { q: 'Which is larger: ¾ or ½?', options: ['½', '¾', 'Equal', 'Cannot say'], ans: 1, exp: '¾ = 0.75 > 0.5', diff: 'easy', topic: 'Comparing Fractions' },
      { q: 'What is 1/4 + 1/4?', options: ['1/8', '1/2', '2/4', '1'], ans: 1, exp: '1/4 + 1/4 = 2/4 = 1/2', diff: 'easy', topic: 'Adding Fractions' },
      { q: 'Simplify 6/8.', options: ['3/4', '2/3', '1/2', '6/8'], ans: 0, exp: 'Divide numerator and denominator by 2 → 3/4', diff: 'medium', topic: 'Simplifying' },
      { q: 'What is 2/3 × 3/4?', options: ['1/2', '6/12', '3/7', '2/4'], ans: 0, exp: '2/3 × 3/4 = 6/12 = 1/2', diff: 'medium', topic: 'Multiplying Fractions' },
      { q: 'What is 5/6 − 1/3?', options: ['1/2', '4/6', '1/3', '3/6'], ans: 0, exp: '1/3 = 2/6; 5/6 − 2/6 = 3/6 = 1/2', diff: 'medium', topic: 'Subtracting Fractions' },
      { q: 'Convert 0.75 to a fraction.', options: ['3/4', '7/5', '75/100', '1/4'], ans: 0, exp: '0.75 = 75/100 = 3/4', diff: 'hard', topic: 'Decimals to Fractions' },
      { q: 'What is 3/5 of 25?', options: ['10', '15', '12', '20'], ans: 1, exp: '3/5 × 25 = 15', diff: 'hard', topic: 'Fractions of Quantity' },
      { q: 'Which is equivalent to 2/5?', options: ['4/10', '3/5', '2/10', '5/2'], ans: 0, exp: '2/5 = 4/10', diff: 'hard', topic: 'Equivalent Fractions' },
      { q: 'BOSS: 2/3 + 1/4 − 1/6 = ?', options: ['3/4', '5/12', '1/2', '7/12'], ans: 0, exp: 'LCM 12: 8/12 + 3/12 − 2/12 = 9/12 = 3/4', diff: 'boss', topic: 'Mixed Operations' }
    ],
    shapes: [
      { q: 'How many sides does a triangle have?', options: ['2', '3', '4', '5'], ans: 1, exp: 'A triangle has 3 sides.', diff: 'easy', topic: 'Shapes' },
      { q: 'A square has all sides _____.', options: ['different', 'equal', 'curved', 'parallel only'], ans: 1, exp: 'All four sides of a square are equal.', diff: 'easy', topic: 'Properties' },
      { q: 'Area of a rectangle 5 cm by 3 cm is?', options: ['8 cm²', '15 cm²', '16 cm²', '10 cm²'], ans: 1, exp: 'A = l × b = 5 × 3 = 15 cm²', diff: 'easy', topic: 'Area' },
      { q: 'Perimeter of a square of side 6 cm is?', options: ['24 cm', '12 cm', '36 cm', '18 cm'], ans: 0, exp: 'P = 4 × 6 = 24 cm', diff: 'medium', topic: 'Perimeter' },
      { q: 'A right angle measures _____ degrees.', options: ['45', '90', '180', '60'], ans: 1, exp: 'A right angle is 90°.', diff: 'medium', topic: 'Angles' },
      { q: 'Area of a triangle with base 8 and height 5?', options: ['20', '40', '13', '25'], ans: 0, exp: 'A = ½ × 8 × 5 = 20', diff: 'medium', topic: 'Area of Triangle' },
      { q: 'Sum of angles in a triangle is?', options: ['90°', '180°', '270°', '360°'], ans: 1, exp: 'Sum of interior angles of a triangle is 180°.', diff: 'hard', topic: 'Angles' },
      { q: 'Circumference of a circle with radius 7 (π=22/7)?', options: ['22', '44', '14', '154'], ans: 1, exp: 'C = 2πr = 2 × 22/7 × 7 = 44', diff: 'hard', topic: 'Circle' },
      { q: 'A parallelogram has opposite sides _____.', options: ['unequal', 'equal and parallel', 'perpendicular', 'curved'], ans: 1, exp: 'Opposite sides are equal and parallel.', diff: 'hard', topic: 'Properties' },
      { q: 'BOSS: Area of circle radius 14 (π=22/7)?', options: ['616', '44', '88', '308'], ans: 0, exp: 'A = πr² = 22/7 × 196 = 616', diff: 'boss', topic: 'Circle Area' }
    ],
    integers: [
      { q: 'What is −5 + 8?', options: ['−13', '3', '−3', '13'], ans: 1, exp: '−5 + 8 = 3', diff: 'easy', topic: 'Integer Addition' },
      { q: 'What is −3 × −4?', options: ['−12', '12', '−7', '7'], ans: 1, exp: 'Negative × Negative = Positive → 12', diff: 'easy', topic: 'Integer Multiplication' },
      { q: 'What is 7 − (−2)?', options: ['5', '9', '−5', '−9'], ans: 1, exp: 'Subtracting a negative is adding → 7+2=9', diff: 'easy', topic: 'Integer Subtraction' },
      { q: 'What is −15 ÷ 3?', options: ['5', '−5', '3', '−3'], ans: 1, exp: '−15 ÷ 3 = −5', diff: 'medium', topic: 'Integer Division' },
      { q: 'What is (−6) + (−4)?', options: ['−10', '10', '−2', '2'], ans: 0, exp: '−6 + −4 = −10', diff: 'medium', topic: 'Integer Addition' },
      { q: 'Absolute value of −12 is?', options: ['−12', '12', '0', '1'], ans: 1, exp: '|−12| = 12', diff: 'medium', topic: 'Absolute Value' },
      { q: 'What is (−2)³?', options: ['−8', '8', '−6', '6'], ans: 0, exp: '−2 × −2 × −2 = −8', diff: 'hard', topic: 'Powers' },
      { q: 'What is 20 + (−35)?', options: ['15', '−15', '55', '−55'], ans: 1, exp: '20 − 35 = −15', diff: 'hard', topic: 'Integer Addition' },
      { q: '−8 is _____ than −3.', options: ['greater', 'smaller', 'equal', 'undefined'], ans: 1, exp: '−8 < −3 on the number line', diff: 'hard', topic: 'Ordering' },
      { q: 'BOSS: (−5) × (−3) − (−4) = ?', options: ['11', '19', '15', '−11'], ans: 1, exp: '15 − (−4) = 15 + 4 = 19', diff: 'boss', topic: 'Combined' }
    ],
    algebra_basic: [
      { q: 'If x = 5, what is 2x + 3?', options: ['10', '13', '8', '15'], ans: 1, exp: '2×5 + 3 = 13', diff: 'easy', topic: 'Substitution' },
      { q: 'Solve: x + 7 = 12', options: ['x=5', 'x=19', 'x=7', 'x=12'], ans: 0, exp: 'x = 12 − 7 = 5', diff: 'easy', topic: 'Linear Equations' },
      { q: 'Simplify: 3x + 2x', options: ['5x', '6x', 'x', '5'], ans: 0, exp: '3x + 2x = 5x', diff: 'easy', topic: 'Like Terms' },
      { q: 'Solve: 2x − 4 = 10', options: ['x=3', 'x=7', 'x=6', 'x=14'], ans: 1, exp: '2x = 14 → x = 7', diff: 'medium', topic: 'Linear Equations' },
      { q: 'What is the coefficient of x in 5x − 3?', options: ['5', '−3', '3', 'x'], ans: 0, exp: 'Coefficient of x is 5', diff: 'medium', topic: 'Terms' },
      { q: 'Solve: 3(x − 2) = 15', options: ['x=7', 'x=5', 'x=3', 'x=9'], ans: 0, exp: 'x − 2 = 5 → x = 7', diff: 'medium', topic: 'Equations' },
      { q: 'Expand: 2(x + 4)', options: ['2x + 4', '2x + 8', 'x + 8', '2x − 8'], ans: 1, exp: '2×x + 2×4 = 2x + 8', diff: 'hard', topic: 'Expansion' },
      { q: 'If 4x = 20, x = ?', options: ['4', '5', '16', '80'], ans: 1, exp: 'x = 20/4 = 5', diff: 'hard', topic: 'Equations' },
      { q: 'Simplify: 7y − 3y + 2', options: ['4y + 2', '10y + 2', '4y − 2', '7y'], ans: 0, exp: '7y − 3y = 4y; +2 remains', diff: 'hard', topic: 'Simplifying' },
      { q: 'BOSS: Solve 5x − 3 = 2x + 9', options: ['x=4', 'x=3', 'x=2', 'x=6'], ans: 0, exp: '5x − 2x = 9 + 3 → 3x = 12 → x = 4', diff: 'boss', topic: 'Linear Equations' }
    ],
    ratio: [
      { q: 'Simplify the ratio 10:15', options: ['2:3', '3:2', '5:5', '10:15'], ans: 0, exp: 'Divide both by 5 → 2:3', diff: 'easy', topic: 'Simplifying Ratios' },
      { q: 'What is 20% of 50?', options: ['5', '10', '15', '20'], ans: 1, exp: '20/100 × 50 = 10', diff: 'easy', topic: 'Percentage' },
      { q: 'If a:b = 2:3 and a = 8, b = ?', options: ['10', '12', '16', '6'], ans: 1, exp: '8/2 = 4; b = 3×4 = 12', diff: 'easy', topic: 'Proportion' },
      { q: 'Convert 3/5 to percentage.', options: ['30%', '60%', '50%', '35%'], ans: 1, exp: '3/5 × 100 = 60%', diff: 'medium', topic: 'Percentage' },
      { q: 'Simple Interest on ₹1000 at 5% for 2 years?', options: ['₹50', '₹100', '₹150', '₹200'], ans: 1, exp: 'SI = (1000×5×2)/100 = 100', diff: 'medium', topic: 'Simple Interest' },
      { q: 'If 3:4 = x:20, x = ?', options: ['12', '15', '16', '18'], ans: 1, exp: '3/4 = x/20 → x = 15', diff: 'medium', topic: 'Proportion' },
      { q: 'A number increased by 20% becomes 60. Original number?', options: ['48', '50', '45', '40'], ans: 1, exp: '1.2x = 60 → x = 50', diff: 'hard', topic: 'Percentage' },
      { q: 'Ratio of 50 cm to 2 m is?', options: ['1:4', '1:2', '25:1', '1:40'], ans: 0, exp: '2 m = 200 cm; 50:200 = 1:4', diff: 'hard', topic: 'Unit Conversion' },
      { q: 'What is 15% of 200?', options: ['20', '25', '30', '35'], ans: 2, exp: '15/100 × 200 = 30', diff: 'hard', topic: 'Percentage' },
      { q: 'BOSS: SI on ₹5000 at 8% p.a. for 3 years?', options: ['₹1000', '₹1200', '₹800', '₹1500'], ans: 1, exp: 'SI = (5000×8×3)/100 = 1200', diff: 'boss', topic: 'Simple Interest' }
    ],
    polynomials: [
      { q: 'Degree of polynomial 3x² + 5x − 1 is?', options: ['1', '2', '3', '0'], ans: 1, exp: 'Highest power is 2', diff: 'easy', topic: 'Degree' },
      { q: 'What is the zero of x − 5?', options: ['5', '−5', '0', '1'], ans: 0, exp: 'x − 5 = 0 → x = 5', diff: 'easy', topic: 'Zeros' },
      { q: 'Sum of zeros of x² − 5x + 6 is?', options: ['5', '6', '−5', '1'], ans: 0, exp: 'Sum = −b/a = 5', diff: 'medium', topic: 'Quadratic' },
      { q: 'Product of zeros of x² − 5x + 6 is?', options: ['5', '6', '−6', '1'], ans: 1, exp: 'Product = c/a = 6', diff: 'medium', topic: 'Quadratic' },
      { q: 'Factorise: x² − 9', options: ['(x−3)(x+3)', '(x−9)(x+1)', '(x−3)²', 'x(x−9)'], ans: 0, exp: 'Difference of squares: a²−b²=(a−b)(a+b)', diff: 'medium', topic: 'Factorisation' },
      { q: 'Value of p(2) if p(x)=x²−3x+2?', options: ['0', '2', '4', '−2'], ans: 0, exp: '4 − 6 + 2 = 0', diff: 'hard', topic: 'Evaluation' },
      { q: 'Remainder when x³−1 is divided by x−1?', options: ['0', '1', '−1', '2'], ans: 0, exp: 'By remainder theorem, p(1)=0', diff: 'hard', topic: 'Remainder Theorem' },
      { q: 'Zeros of x² − 4x + 3 are?', options: ['1 and 3', '1 and 4', '2 and 2', '−1 and −3'], ans: 0, exp: '(x−1)(x−3)=0', diff: 'hard', topic: 'Zeros' },
      { q: 'Leading coefficient of 4x³ − 2x + 1 is?', options: ['4', '−2', '1', '3'], ans: 0, exp: 'Coefficient of highest degree term is 4', diff: 'easy', topic: 'Coefficients' },
      { q: 'BOSS: Factorise x² + 5x + 6', options: ['(x+2)(x+3)', '(x+1)(x+6)', '(x−2)(x−3)', '(x+2)(x−3)'], ans: 0, exp: 'Numbers that multiply to 6 and add to 5: 2 and 3', diff: 'boss', topic: 'Factorisation' }
    ],
    quadratic: [
      { q: 'Roots of x² − 5x + 6 = 0 are?', options: ['2, 3', '1, 6', '−2, −3', '5, 1'], ans: 0, exp: '(x−2)(x−3)=0', diff: 'easy', topic: 'Roots' },
      { q: 'Discriminant of x² − 4x + 4 is?', options: ['0', '16', '−16', '8'], ans: 0, exp: 'D = 16 − 16 = 0', diff: 'easy', topic: 'Discriminant' },
      { q: 'Nature of roots when D > 0?', options: ['Real and distinct', 'Equal', 'Imaginary', 'None'], ans: 0, exp: 'D > 0 → two distinct real roots', diff: 'easy', topic: 'Nature of Roots' },
      { q: 'Sum of roots of 2x² − 6x + 3 = 0?', options: ['3', '−3', '3/2', '−3/2'], ans: 0, exp: 'Sum = −b/a = 6/2 = 3', diff: 'medium', topic: 'Sum of Roots' },
      { q: 'Product of roots of x² + 7x + 12 = 0?', options: ['12', '−12', '7', '−7'], ans: 0, exp: 'Product = c/a = 12', diff: 'medium', topic: 'Product of Roots' },
      { q: 'Solve x² = 49', options: ['±7', '7', '−7', '±49'], ans: 0, exp: 'x = ±√49 = ±7', diff: 'medium', topic: 'Solving' },
      { q: 'If one root of x² − kx + 6 = 0 is 2, k = ?', options: ['5', '4', '3', '6'], ans: 0, exp: '2 is root → 4 − 2k + 6 = 0 → k = 5', diff: 'hard', topic: 'Finding Coefficient' },
      { q: 'Quadratic formula for ax²+bx+c=0 is?', options: ['[-b±√(b²−4ac)]/2a', '[b±√(b²−4ac)]/2a', '[-b±√(b²+4ac)]/2a', '[-b±√D]/a'], ans: 0, exp: 'Standard quadratic formula', diff: 'hard', topic: 'Formula' },
      { q: 'Roots are equal when D is?', options: ['0', 'positive', 'negative', '1'], ans: 0, exp: 'D = 0 → equal roots', diff: 'hard', topic: 'Nature of Roots' },
      { q: 'BOSS: Solve 2x² − 7x + 3 = 0', options: ['x=3, 1/2', 'x=3, 2', 'x=1, 3', 'x=−3, −1/2'], ans: 0, exp: 'D=49−24=25; x=(7±5)/4 → 3 and 1/2', diff: 'boss', topic: 'Solving Quadratic' }
    ],
    trigonometry: [
      { q: 'sin 90° = ?', options: ['0', '1', '½', '√3/2'], ans: 1, exp: 'sin 90° = 1', diff: 'easy', topic: 'Standard Angles' },
      { q: 'cos 0° = ?', options: ['0', '1', '½', '√3/2'], ans: 1, exp: 'cos 0° = 1', diff: 'easy', topic: 'Standard Angles' },
      { q: 'tan 45° = ?', options: ['0', '1', '√3', '1/√3'], ans: 1, exp: 'tan 45° = 1', diff: 'easy', topic: 'Standard Angles' },
      { q: 'sin²θ + cos²θ = ?', options: ['0', '1', '2', 'tanθ'], ans: 1, exp: 'Fundamental identity', diff: 'medium', topic: 'Identities' },
      { q: 'In a right triangle, opposite/hypotenuse = ?', options: ['sin', 'cos', 'tan', 'cot'], ans: 0, exp: 'Definition of sine', diff: 'medium', topic: 'Definitions' },
      { q: 'cos 60° = ?', options: ['½', '1', '√3/2', '0'], ans: 0, exp: 'cos 60° = 1/2', diff: 'medium', topic: 'Standard Angles' },
      { q: '1 + tan²θ = ?', options: ['sec²θ', 'cosec²θ', 'cot²θ', 'sin²θ'], ans: 0, exp: '1 + tan²θ = sec²θ', diff: 'hard', topic: 'Identities' },
      { q: 'sin(90° − θ) = ?', options: ['cos θ', 'sin θ', 'tan θ', 'sec θ'], ans: 0, exp: 'Co-function identity', diff: 'hard', topic: 'Identities' },
      { q: 'If sin θ = 3/5, cos θ = ? (acute)', options: ['4/5', '3/5', '5/3', '5/4'], ans: 0, exp: 'cos = √(1−sin²) = 4/5', diff: 'hard', topic: 'Finding Values' },
      { q: 'BOSS: Evaluate sin²30° + cos²60°', options: ['1/2', '1', '3/4', '1/4'], ans: 0, exp: '(1/2)² + (1/2)² = 1/4 + 1/4 = 1/2', diff: 'boss', topic: 'Evaluation' }
    ],
    coordinate: [
      { q: 'Distance between (0,0) and (3,4)?', options: ['5', '7', '1', '12'], ans: 0, exp: '√(9+16)=5', diff: 'easy', topic: 'Distance' },
      { q: 'Midpoint of (2,4) and (6,8)?', options: ['(4,6)', '(3,5)', '(8,12)', '(2,2)'], ans: 0, exp: '((2+6)/2, (4+8)/2) = (4,6)', diff: 'easy', topic: 'Midpoint' },
      { q: 'Which quadrant is (−3, 5) in?', options: ['I', 'II', 'III', 'IV'], ans: 1, exp: 'x negative, y positive → Quadrant II', diff: 'easy', topic: 'Quadrants' },
      { q: 'Distance between (1,1) and (4,5)?', options: ['5', '4', '3', '7'], ans: 0, exp: '√(9+16)=5', diff: 'medium', topic: 'Distance' },
      { q: 'Section formula divides join of A and B in ratio m:n. The x-coordinate is?', options: ['(mx₂+nx₁)/(m+n)', '(mx₁+nx₂)/(m+n)', '(x₁+x₂)/2', 'm x₁ + n x₂'], ans: 0, exp: 'Standard section formula', diff: 'medium', topic: 'Section Formula' },
      { q: 'Point on x-axis has y-coordinate = ?', options: ['0', '1', 'x', 'undefined'], ans: 0, exp: 'Any point on x-axis has y = 0', diff: 'medium', topic: 'Axes' },
      { q: 'Centroid of triangle with vertices (0,0),(6,0),(0,6)?', options: ['(2,2)', '(3,3)', '(0,0)', '(6,6)'], ans: 0, exp: '((0+6+0)/3, (0+0+6)/3)=(2,2)', diff: 'hard', topic: 'Centroid' },
      { q: 'Slope of line through (1,2) and (3,6)?', options: ['2', '1', '3', '4'], ans: 0, exp: 'm = (6−2)/(3−1) = 4/2 = 2', diff: 'hard', topic: 'Slope' },
      { q: 'Distance of point (3,4) from origin?', options: ['5', '7', '1', '25'], ans: 0, exp: '√(9+16)=5', diff: 'hard', topic: 'Distance' },
      { q: 'BOSS: Area of triangle with vertices (0,0),(4,0),(0,3)?', options: ['6', '12', '7', '5'], ans: 0, exp: 'Area = ½ × base × height = ½ × 4 × 3 = 6', diff: 'boss', topic: 'Area' }
    ],
    statistics: [
      { q: 'Mean of 2, 4, 6, 8, 10?', options: ['6', '5', '7', '8'], ans: 0, exp: 'Sum=30, n=5 → mean=6', diff: 'easy', topic: 'Mean' },
      { q: 'Median of 3, 1, 7, 5, 9?', options: ['5', '3', '7', '1'], ans: 0, exp: 'Ordered: 1,3,5,7,9 → median=5', diff: 'easy', topic: 'Median' },
      { q: 'Mode of 2, 3, 3, 4, 5, 3?', options: ['3', '2', '4', '5'], ans: 0, exp: '3 appears most frequently', diff: 'easy', topic: 'Mode' },
      { q: 'Probability of getting a head in a fair coin toss?', options: ['0', '1', '1/2', '2'], ans: 2, exp: 'One favourable out of two equally likely outcomes', diff: 'medium', topic: 'Probability' },
      { q: 'Mean of first 5 natural numbers?', options: ['3', '2.5', '5', '15'], ans: 0, exp: '(1+2+3+4+5)/5 = 3', diff: 'medium', topic: 'Mean' },
      { q: 'A die is rolled. P(getting an even number)?', options: ['1/2', '1/3', '1/6', '2/3'], ans: 0, exp: 'Even: 2,4,6 → 3/6 = 1/2', diff: 'medium', topic: 'Probability' },
      { q: 'Range of 12, 5, 18, 7, 20?', options: ['15', '8', '13', '20'], ans: 0, exp: 'Max−Min = 20−5 = 15', diff: 'hard', topic: 'Range' },
      { q: 'P(impossible event) = ?', options: ['0', '1', '1/2', '−1'], ans: 0, exp: 'Probability of impossible event is 0', diff: 'hard', topic: 'Probability' },
      { q: 'Median of 1, 3, 5, 7?', options: ['4', '3', '5', '3.5'], ans: 0, exp: 'Even n: average of 2 middle = (3+5)/2 = 4', diff: 'hard', topic: 'Median' },
      { q: 'BOSS: Mean of 10, 20, 30, x is 25. Find x.', options: ['40', '30', '35', '25'], ans: 0, exp: '(60+x)/4 = 25 → 60+x = 100 → x=40', diff: 'boss', topic: 'Mean' }
    ],
    calculus: [
      { q: 'd/dx (x³) = ?', options: ['3x²', 'x²', '3x', 'x³'], ans: 0, exp: 'Power rule: n xⁿ⁻¹', diff: 'easy', topic: 'Differentiation' },
      { q: 'd/dx (5) = ?', options: ['0', '5', '1', 'x'], ans: 0, exp: 'Derivative of a constant is 0', diff: 'easy', topic: 'Differentiation' },
      { q: 'd/dx (sin x) = ?', options: ['cos x', '−cos x', 'sin x', '−sin x'], ans: 0, exp: 'Standard derivative', diff: 'easy', topic: 'Trig Derivatives' },
      { q: 'd/dx (eˣ) = ?', options: ['eˣ', 'x eˣ', 'eˣ⁻¹', '1'], ans: 0, exp: 'Derivative of eˣ is eˣ', diff: 'medium', topic: 'Exponential' },
      { q: 'd/dx (x² + 3x) = ?', options: ['2x + 3', '2x', 'x + 3', '2x² + 3'], ans: 0, exp: '2x + 3', diff: 'medium', topic: 'Differentiation' },
      { q: 'limₓ→₀ (sin x)/x = ?', options: ['1', '0', '∞', '−1'], ans: 0, exp: 'Standard limit', diff: 'medium', topic: 'Limits' },
      { q: 'd/dx (ln x) = ?', options: ['1/x', 'x', 'ln x', 'eˣ'], ans: 0, exp: 'Derivative of ln x is 1/x', diff: 'hard', topic: 'Logarithmic' },
      { q: 'Product rule: (uv)′ = ?', options: ['u′v + uv′', 'u′v′', 'u′ + v′', 'uv'], ans: 0, exp: 'Standard product rule', diff: 'hard', topic: 'Rules' },
      { q: 'd/dx (cos x) = ?', options: ['−sin x', 'sin x', '−cos x', 'cos x'], ans: 0, exp: 'Standard derivative', diff: 'hard', topic: 'Trig Derivatives' },
      { q: 'BOSS: d/dx (x³ − 3x² + 2) at x=1?', options: ['−3', '0', '3', '−1'], ans: 0, exp: "f'=3x²−6x; f'(1)=3−6=−3", diff: 'boss', topic: 'Evaluation' }
    ],
    integrals: [
      { q: '∫ x dx = ?', options: ['x²/2 + C', 'x + C', 'x² + C', '2x + C'], ans: 0, exp: 'Power rule for integration', diff: 'easy', topic: 'Indefinite Integral' },
      { q: '∫ 1 dx = ?', options: ['x + C', '1 + C', '0', 'ln x'], ans: 0, exp: '∫1 dx = x + C', diff: 'easy', topic: 'Indefinite Integral' },
      { q: '∫ cos x dx = ?', options: ['sin x + C', '−sin x + C', 'cos x + C', '−cos x + C'], ans: 0, exp: 'Standard integral', diff: 'easy', topic: 'Trig Integrals' },
      { q: '∫ eˣ dx = ?', options: ['eˣ + C', 'x eˣ + C', 'eˣ / x + C', 'ln x + C'], ans: 0, exp: 'Integral of eˣ is eˣ', diff: 'medium', topic: 'Exponential' },
      { q: '∫₀¹ x dx = ?', options: ['1/2', '1', '0', '2'], ans: 0, exp: '[x²/2]₀¹ = 1/2', diff: 'medium', topic: 'Definite Integral' },
      { q: '∫ sin x dx = ?', options: ['−cos x + C', 'cos x + C', 'sin x + C', '−sin x + C'], ans: 0, exp: 'Standard integral', diff: 'medium', topic: 'Trig Integrals' },
      { q: '∫ (2x + 3) dx = ?', options: ['x² + 3x + C', '2x + C', 'x² + 3 + C', '2x² + 3x'], ans: 0, exp: 'x² + 3x + C', diff: 'hard', topic: 'Polynomial' },
      { q: '∫ 1/x dx = ?', options: ['ln|x| + C', 'x + C', '1/x² + C', 'x²/2'], ans: 0, exp: 'Standard logarithmic integral', diff: 'hard', topic: 'Logarithmic' },
      { q: '∫₀^π sin x dx = ?', options: ['2', '0', '1', 'π'], ans: 0, exp: '[−cos x]₀^π = −(−1) − (−1) = 2', diff: 'hard', topic: 'Definite Integral' },
      { q: 'BOSS: ∫₀² (3x²) dx = ?', options: ['8', '4', '16', '6'], ans: 0, exp: '[x³]₀² = 8', diff: 'boss', topic: 'Definite Integral' }
    ],
    matrices: [
      { q: 'Order of matrix [[1,2],[3,4],[5,6]] is?', options: ['3×2', '2×3', '3×3', '2×2'], ans: 0, exp: '3 rows, 2 columns', diff: 'easy', topic: 'Order' },
      { q: 'Determinant of [[2,3],[1,4]] is?', options: ['5', '8', '11', '−1'], ans: 0, exp: '2×4 − 3×1 = 8 − 3 = 5', diff: 'easy', topic: 'Determinant' },
      { q: 'A matrix with all elements zero is called?', options: ['Zero matrix', 'Identity', 'Scalar', 'Unit'], ans: 0, exp: 'Zero (or null) matrix', diff: 'easy', topic: 'Types' },
      { q: 'Identity matrix of order 2 is?', options: ['[[1,0],[0,1]]', '[[1,1],[1,1]]', '[[0,1],[1,0]]', '[[1,0],[1,0]]'], ans: 0, exp: 'Diagonal elements 1, rest 0', diff: 'medium', topic: 'Identity' },
      { q: 'If A is 2×3 and B is 3×4, AB is of order?', options: ['2×4', '3×3', '2×3', '4×2'], ans: 0, exp: 'Rows of A × columns of B', diff: 'medium', topic: 'Multiplication' },
      { q: 'det(I) for identity matrix is?', options: ['1', '0', '−1', 'n'], ans: 0, exp: 'Determinant of identity is 1', diff: 'medium', topic: 'Determinant' },
      { q: 'A square matrix A with det(A)=0 is?', options: ['Singular', 'Non-singular', 'Identity', 'Symmetric'], ans: 0, exp: 'Singular matrices have zero determinant', diff: 'hard', topic: 'Singular' },
      { q: 'Transpose of [[1,2],[3,4]] is?', options: ['[[1,3],[2,4]]', '[[1,2],[3,4]]', '[[4,3],[2,1]]', '[[2,1],[4,3]]'], ans: 0, exp: 'Rows become columns', diff: 'hard', topic: 'Transpose' },
      { q: 'If A = [[a,b],[c,d]], det(A) = ?', options: ['ad−bc', 'ab−cd', 'ac−bd', 'a+d'], ans: 0, exp: 'Standard 2×2 determinant', diff: 'hard', topic: 'Determinant' },
      { q: 'BOSS: Inverse of [[1,2],[3,4]] exists? det=?', options: ['Yes, det=−2', 'No, det=0', 'Yes, det=2', 'Yes, det=10'], ans: 0, exp: 'det = 4−6 = −2 ≠ 0 → inverse exists', diff: 'boss', topic: 'Inverse' }
    ],
    vectors: [
      { q: 'Magnitude of vector <3,4> is?', options: ['5', '7', '12', '1'], ans: 0, exp: '√(9+16)=5', diff: 'easy', topic: 'Magnitude' },
      { q: 'Dot product of <1,0> and <0,1> is?', options: ['0', '1', '−1', '2'], ans: 0, exp: '1×0 + 0×1 = 0 (perpendicular)', diff: 'easy', topic: 'Dot Product' },
      { q: 'Unit vector in direction of <3,0> is?', options: ['<1,0>', '<3,0>', '<0,1>', '<1,1>'], ans: 0, exp: 'Divide by magnitude 3 → <1,0>', diff: 'easy', topic: 'Unit Vector' },
      { q: 'a · b = |a||b| cosθ. If θ=90°, a·b = ?', options: ['0', '1', '|a||b|', '−1'], ans: 0, exp: 'cos 90° = 0', diff: 'medium', topic: 'Dot Product' },
      { q: 'If a and b are parallel, a × b = ?', options: ['0 vector', 'a·b', '|a||b|', 'unit vector'], ans: 0, exp: 'Cross product of parallel vectors is zero', diff: 'medium', topic: 'Cross Product' },
      { q: 'i · j = ?', options: ['0', '1', '−1', 'k'], ans: 0, exp: 'Standard basis vectors are orthonormal', diff: 'medium', topic: 'Basis' },
      { q: 'i × j = ?', options: ['k', '−k', '0', 'i'], ans: 0, exp: 'Right-hand rule: i × j = k', diff: 'hard', topic: 'Cross Product' },
      { q: 'Projection of a on b is?', options: ['(a·b)/|b|', 'a·b', '|a||b|', 'a×b'], ans: 0, exp: 'Scalar projection formula', diff: 'hard', topic: 'Projection' },
      { q: 'If |a|=3, |b|=4, θ=60°, a·b = ?', options: ['6', '12', '0', '7'], ans: 0, exp: '3×4×cos60° = 12×0.5 = 6', diff: 'hard', topic: 'Dot Product' },
      { q: 'BOSS: |a×b| if |a|=2, |b|=3, θ=90°?', options: ['6', '0', '5', '1'], ans: 0, exp: '|a||b|sin90° = 6×1 = 6', diff: 'boss', topic: 'Cross Product' }
    ],
    probability: [
      { q: 'P(A) + P(A′) = ?', options: ['1', '0', '0.5', '2'], ans: 0, exp: 'Complementary events sum to 1', diff: 'easy', topic: 'Complement' },
      { q: 'A fair die: P(getting 6)?', options: ['1/6', '1/2', '1', '0'], ans: 0, exp: 'One favourable out of six', diff: 'easy', topic: 'Classical Probability' },
      { q: 'P(certain event) = ?', options: ['1', '0', '0.5', '∞'], ans: 0, exp: 'Certain event has probability 1', diff: 'easy', topic: 'Basics' },
      { q: 'Two coins tossed. P(exactly one head)?', options: ['1/2', '1/4', '3/4', '1'], ans: 0, exp: 'HT, TH → 2/4 = 1/2', diff: 'medium', topic: 'Coins' },
      { q: 'If P(A)=0.3, P(B)=0.4, A and B independent, P(A∩B)?', options: ['0.12', '0.7', '0.1', '0'], ans: 0, exp: 'Independent → P(A)P(B)=0.12', diff: 'medium', topic: 'Independence' },
      { q: 'P(A∪B) = P(A)+P(B)−?', options: ['P(A∩B)', 'P(A)P(B)', '0', '1'], ans: 0, exp: 'Addition theorem', diff: 'medium', topic: 'Addition Rule' },
      { q: 'Bayes theorem relates?', options: ['Conditional probabilities', 'Means', 'Variances', 'Medians'], ans: 0, exp: 'Updates probabilities based on evidence', diff: 'hard', topic: 'Bayes' },
      { q: 'A bag has 3 red, 2 blue. P(red)?', options: ['3/5', '2/5', '1/2', '3/2'], ans: 0, exp: '3 favourable out of 5', diff: 'hard', topic: 'Classical' },
      { q: 'Mutually exclusive events cannot?', options: ['Occur together', 'Be independent', 'Have P>0', 'Be complementary'], ans: 0, exp: 'P(A∩B)=0 for mutually exclusive', diff: 'hard', topic: 'Mutually Exclusive' },
      { q: 'BOSS: Two dice. P(sum = 7)?', options: ['1/6', '1/12', '1/4', '1/8'], ans: 0, exp: '6 outcomes (1+6…6+1) out of 36 → 6/36=1/6', diff: 'boss', topic: 'Dice' }
    ],
    differential: [
      { q: 'Order of dy/dx + y = 0 is?', options: ['1', '2', '0', '3'], ans: 0, exp: 'Highest derivative is first order', diff: 'easy', topic: 'Order' },
      { q: 'Degree of (y″)² + y′ = 0 is?', options: ['2', '1', '0', '3'], ans: 0, exp: 'Power of highest derivative is 2', diff: 'easy', topic: 'Degree' },
      { q: 'Solution of dy/dx = 0 is?', options: ['y = constant', 'y = x', 'y = 0 only', 'y = eˣ'], ans: 0, exp: 'Integral of 0 is constant', diff: 'easy', topic: 'Simple DE' },
      { q: 'dy/dx = ky represents?', options: ['Exponential growth/decay', 'Linear', 'Quadratic', 'Periodic'], ans: 0, exp: 'Solution is y = Ceᵏˣ', diff: 'medium', topic: 'Applications' },
      { q: 'Integrating factor of dy/dx + Py = Q is?', options: ['e^∫P dx', 'e^∫Q dx', '∫P dx', 'P'], ans: 0, exp: 'Standard IF for linear first-order DE', diff: 'medium', topic: 'Linear DE' },
      { q: 'General solution contains how many arbitrary constants (order n)?', options: ['n', '1', '0', 'n+1'], ans: 0, exp: 'Number of arbitrary constants equals order', diff: 'medium', topic: 'General Solution' },
      { q: 'Variable separable form is?', options: ['f(y) dy = g(x) dx', 'y′ = f(x)+g(y)', 'y″ = 0', 'None'], ans: 0, exp: 'Variables can be separated', diff: 'hard', topic: 'Types' },
      { q: 'Solution of dy/dx = 2x is?', options: ['y = x² + C', 'y = 2x + C', 'y = x + C', 'y = 2'], ans: 0, exp: '∫2x dx = x² + C', diff: 'hard', topic: 'Solving' },
      { q: 'Homogeneous DE can be solved by?', options: ['Substitution v = y/x', 'Laplace', 'Fourier', 'None'], ans: 0, exp: 'Standard method for homogeneous equations', diff: 'hard', topic: 'Homogeneous' },
      { q: 'BOSS: Solve dy/dx = y (y≠0)', options: ['y = Ceˣ', 'y = Cx', 'y = C', 'y = eˣ + C'], ans: 0, exp: 'dy/y = dx → ln|y| = x + K → y = Ceˣ', diff: 'boss', topic: 'Solving' }
    ],
    linear_algebra: [
      { q: 'Eigenvalues satisfy det(A − λI) = 0. This is the _____ equation.', options: ['Characteristic', 'Linear', 'Quadratic', 'Differential'], ans: 0, exp: 'Characteristic equation', diff: 'easy', topic: 'Eigenvalues' },
      { q: 'Rank of identity matrix of order n is?', options: ['n', '0', '1', 'n−1'], ans: 0, exp: 'Full rank', diff: 'easy', topic: 'Rank' },
      { q: 'A system Ax=b has unique solution when A is?', options: ['Non-singular', 'Singular', 'Zero', 'Rectangular'], ans: 0, exp: 'Invertible matrices give unique solution', diff: 'medium', topic: 'Systems' },
      { q: 'Nullity of a full-rank n×n matrix is?', options: ['0', 'n', '1', 'n−1'], ans: 0, exp: 'rank + nullity = n → nullity = 0', diff: 'medium', topic: 'Rank-Nullity' },
      { q: 'Trace of a matrix is sum of?', options: ['Diagonal elements', 'All elements', 'Eigenvectors', 'Rows'], ans: 0, exp: 'Definition of trace', diff: 'medium', topic: 'Trace' },
      { q: 'If λ is eigenvalue of A, eigenvalue of A² is?', options: ['λ²', 'λ', '2λ', '1/λ'], ans: 0, exp: 'A²v = λ(Av) = λ²v', diff: 'hard', topic: 'Eigenvalues' },
      { q: 'Symmetric matrix equals its?', options: ['Transpose', 'Inverse', 'Adjoint', 'Negative'], ans: 0, exp: 'A = Aᵀ', diff: 'hard', topic: 'Types' },
      { q: 'Rank of zero matrix is?', options: ['0', '1', 'n', 'undefined'], ans: 0, exp: 'All zeros → rank 0', diff: 'hard', topic: 'Rank' },
      { q: 'For orthogonal matrix, AᵀA = ?', options: ['I', 'A', '0', 'Aᵀ'], ans: 0, exp: 'Definition of orthogonal matrix', diff: 'hard', topic: 'Orthogonal' },
      { q: 'BOSS: Eigenvalues of [[2,0],[0,3]] are?', options: ['2 and 3', '0 and 1', '5 and 1', '2 and 0'], ans: 0, exp: 'Diagonal matrix → eigenvalues are diagonal entries', diff: 'boss', topic: 'Eigenvalues' }
    ],
    numerical: [
      // Easy
      { q: 'Newton-Raphson formula is xₙ₊₁ = ?', options: ['xₙ − f(xₙ)/f′(xₙ)', 'xₙ + f(xₙ)/f′(xₙ)', 'xₙ − f′(xₙ)/f(xₙ)', 'f(xₙ)/f′(xₙ)'], ans: 0, exp: 'Standard Newton update using the tangent line.', diff: 'easy', topic: 'Root Finding' },
      { q: 'Bisection requires f(a) and f(b) to have _____ signs.', options: ['Opposite', 'Same', 'Zero', 'Complex'], ans: 0, exp: 'Intermediate Value Theorem guarantees a root in (a,b).', diff: 'easy', topic: 'Bisection' },
      { q: 'Trapezoidal rule approximates the integral by _____ under the curve.', options: ['Trapezoids', 'Rectangles', 'Parabolas', 'Circles'], ans: 0, exp: 'Straight-line segments between consecutive points.', diff: 'easy', topic: 'Integration' },
      { q: 'Order of convergence of the bisection method is?', options: ['1 (linear)', '2 (quadratic)', '1.618', '0'], ans: 0, exp: 'Error is roughly halved each iteration → linear.', diff: 'easy', topic: 'Convergence' },
      { q: 'Gauss elimination transforms a system into _____ form.', options: ['Upper triangular', 'Diagonal only', 'Lower triangular only', 'Symmetric'], ans: 0, exp: 'Forward elimination produces U; back-substitution solves.', diff: 'easy', topic: 'Linear Systems' },
      // Medium
      { q: 'Approximate order of convergence of the secant method is?', options: ['≈1.618 (golden ratio)', '1', '2', '3'], ans: 0, exp: 'Superlinear; rate is the golden ratio φ ≈ 1.618.', diff: 'medium', topic: 'Secant' },
      { q: 'Simpson’s 1/3 rule needs the number of subintervals n to be?', options: ['Even', 'Odd', 'Any positive', 'Prime'], ans: 0, exp: 'Pairs of intervals are fitted with parabolas.', diff: 'medium', topic: 'Integration' },
      { q: 'In Lagrange interpolation with n+1 distinct nodes, the polynomial degree is at most?', options: ['n', 'n+1', 'n−1', '2n'], ans: 0, exp: 'Unique polynomial of degree ≤ n through n+1 points.', diff: 'medium', topic: 'Interpolation' },
      { q: 'A sufficient condition for Jacobi/Gauss–Seidel convergence is that A is?', options: ['Strictly diagonally dominant', 'Symmetric only', 'Orthogonal', 'Singular'], ans: 0, exp: '|aᵢᵢ| > Σⱼ≠ᵢ |aᵢⱼ| for every row guarantees convergence.', diff: 'medium', topic: 'Iterative Solvers' },
      { q: 'Central difference [f(x+h)−f(x−h)]/(2h) has truncation error of order?', options: ['O(h²)', 'O(h)', 'O(h³)', 'O(h⁴)'], ans: 0, exp: 'Taylor expansion cancels the odd terms → O(h²).', diff: 'medium', topic: 'Differentiation' },
      { q: 'Condition number κ(A) = ||A||·||A⁻¹|| measures?', options: ['Sensitivity of Ax=b to perturbations', 'Determinant size', 'Rank only', 'Sparsity'], ans: 0, exp: 'Large κ means small changes in data can cause large changes in x.', diff: 'medium', topic: 'Conditioning' },
      { q: 'Power method primarily finds the _____ eigenvalue.', options: ['Dominant (largest magnitude)', 'Smallest', 'All', 'Zero'], ans: 0, exp: 'Repeated multiplication amplifies the component of the dominant eigenpair.', diff: 'medium', topic: 'Eigenvalues' },
      // Hard
      { q: 'Secant method does NOT require evaluation of?', options: ['The derivative f′', 'Two initial guesses', 'Function values', 'Continuity'], ans: 0, exp: 'It approximates the derivative by a finite difference of previous iterates.', diff: 'hard', topic: 'Root Finding' },
      { q: 'Composite trapezoidal rule error is proportional to?', options: ['h²', 'h', 'h⁴', 'h³'], ans: 0, exp: 'Global error is O(h²) for the composite rule.', diff: 'hard', topic: 'Integration' },
      { q: 'LU decomposition without pivoting fails when a pivot is?', options: ['Zero (or very small)', 'Negative', 'Complex', 'Integer'], ans: 0, exp: 'Partial pivoting (PA=LU) is used to avoid zero/small pivots.', diff: 'hard', topic: 'Linear Systems' },
      { q: 'Newton–Raphson converges quadratically only if at the root f′(x*) is?', options: ['Non-zero', 'Zero', 'Infinite', 'Negative'], ans: 0, exp: 'Simple root required; multiple roots reduce the order.', diff: 'hard', topic: 'Newton-Raphson' },
      { q: 'Fixed-point iteration x=g(x) converges (locally) when |g′(x*)| is?', options: ['< 1', '> 1', '= 1', '= 0 only'], ans: 0, exp: 'Contraction mapping principle near the fixed point.', diff: 'hard', topic: 'Iteration' },
      { q: 'Gaussian 2-point quadrature on [−1,1] is exact for polynomials of degree up to?', options: ['3', '1', '2', '5'], ans: 0, exp: 'n-point Gauss–Legendre is exact for degree ≤ 2n−1.', diff: 'hard', topic: 'Quadrature' },
      { q: 'Gauss–Seidel typically converges _____ than Jacobi for the same diagonally dominant matrix.', options: ['Faster', 'Slower', 'Identically', 'Never'], ans: 0, exp: 'It uses the newest values immediately, often roughly twice as fast.', diff: 'hard', topic: 'Iterative Solvers' },
      { q: 'Regula Falsi always keeps the root _____ in an interval.', options: ['Bracketed', 'Outside', 'At an endpoint only', 'Complex'], ans: 0, exp: 'It retains the sign-change property like bisection.', diff: 'hard', topic: 'Root Finding' },
      // Boss
      { q: 'BOSS: If f′(xₙ)=0 in Newton–Raphson, the iteration?', options: ['Breaks (division by zero)', 'Converges faster', 'Becomes the secant method', 'Gives the exact root'], ans: 0, exp: 'The formula is undefined; a different method or perturbation is needed.', diff: 'boss', topic: 'Newton-Raphson' },
      { q: 'BOSS: For Simpson’s rule the leading error term involves which derivative?', options: ['Fourth derivative f⁽⁴⁾', 'Second derivative', 'First derivative', 'Third derivative'], ans: 0, exp: 'Error involves −(b−a)h⁴/180 · f⁽⁴⁾(ξ).', diff: 'boss', topic: 'Integration' },
      { q: 'BOSS: The spectral radius of the iteration matrix must be _____ for convergence of a linear iterative method.', options: ['< 1', '> 1', '= 1', '≤ 0'], ans: 0, exp: 'Necessary and sufficient condition: ρ(G) < 1.', diff: 'boss', topic: 'Iterative Solvers' }
    ],
    ode_numeric: [
      { q: 'Classical Euler method has global error of order?', options: ['O(h)', 'O(h²)', 'O(h³)', 'O(1)'], ans: 0, exp: 'Local truncation O(h²) accumulates to global O(h).', diff: 'easy', topic: 'Euler' },
      { q: 'Euler step for y′=f(x,y) is yₙ₊₁ = ?', options: ['yₙ + h f(xₙ,yₙ)', 'yₙ − h f', 'yₙ + f', 'h f only'], ans: 0, exp: 'Forward Euler: explicit first-order method.', diff: 'easy', topic: 'Euler' },
      { q: 'Classical RK4 uses how many stages (function evaluations) per step?', options: ['4', '2', '1', '3'], ans: 0, exp: 'Four slopes k₁…k₄ are combined.', diff: 'easy', topic: 'Runge–Kutta' },
      { q: 'Heun’s method is also known as?', options: ['Improved Euler / predictor–corrector', 'Backward Euler', 'Leapfrog', 'Adams–Bashforth'], ans: 0, exp: 'Predictor Euler + corrector trapezoidal average.', diff: 'medium', topic: 'Heun' },
      { q: 'An explicit method can become unstable for stiff ODEs when the step size is?', options: ['Too large', 'Too small', 'Exactly h=1', 'Complex'], ans: 0, exp: 'Stability region is limited; stiff problems need small h or implicit methods.', diff: 'medium', topic: 'Stability' },
      { q: 'Backward Euler is an _____ method.', options: ['Implicit', 'Explicit', 'Multistep only', 'Spectral'], ans: 0, exp: 'yₙ₊₁ = yₙ + h f(xₙ₊₁,yₙ₊₁) requires solving an equation each step.', diff: 'medium', topic: 'Implicit Methods' },
      { q: 'Local truncation error of classical RK4 is of order?', options: ['O(h⁵)', 'O(h⁴)', 'O(h²)', 'O(h)'], ans: 0, exp: 'Fourth-order method → local error O(h⁵), global O(h⁴).', diff: 'hard', topic: 'Runge–Kutta' },
      { q: 'A method is A-stable if its stability region includes the whole _____ half-plane.', options: ['Left', 'Right', 'Upper', 'Lower'], ans: 0, exp: 'Important for stiff systems (Dahlquist).', diff: 'hard', topic: 'Stability' },
      { q: 'Adams–Bashforth methods are _____ multistep methods.', options: ['Explicit', 'Implicit', 'One-step only', 'Spectral'], ans: 0, exp: 'They use only previous f values; Adams–Moulton are implicit.', diff: 'hard', topic: 'Multistep' },
      { q: 'BOSS: For the test equation y′=λy (Re λ<0), forward Euler is stable when |1+hλ| < ?', options: ['1', '0', '2', 'h'], ans: 0, exp: 'Stability region is the disk |1+z|<1 in the complex z=hλ plane.', diff: 'boss', topic: 'Stability' }
    ],
    laplace: [

      { q: 'ℒ{1} = ?', options: ['1/s', 's', '1', '0'], ans: 0, exp: 'Standard transform for s > 0', diff: 'easy', topic: 'Basic Transforms' },
      { q: 'ℒ{eᵃᵗ} = ?', options: ['1/(s−a)', '1/(s+a)', 's/(s−a)', 'a/s'], ans: 0, exp: 'Standard transform for s > a', diff: 'easy', topic: 'Exponential' },
      { q: 'Laplace transform is useful for solving?', options: ['Linear ODEs with constant coefficients', 'Non-linear PDEs only', 'Algebra only', 'Geometry'], ans: 0, exp: 'Converts DE to algebraic equation', diff: 'medium', topic: 'Applications' },
      { q: 'ℒ{sin(at)} = ?', options: ['a/(s²+a²)', 's/(s²+a²)', '1/(s²+a²)', 'a/s'], ans: 0, exp: 'Standard transform', diff: 'medium', topic: 'Trig' },
      { q: 'ℒ{cos(at)} = ?', options: ['s/(s²+a²)', 'a/(s²+a²)', '1/(s²+a²)', 's/a'], ans: 0, exp: 'Standard transform', diff: 'medium', topic: 'Trig' },
      { q: 'Inverse Laplace of 1/s is?', options: ['1', 't', 'eᵗ', '0'], ans: 0, exp: 'ℒ⁻¹{1/s} = 1', diff: 'hard', topic: 'Inverse' },
      { q: 'First shifting theorem: ℒ{eᵃᵗ f(t)} = ?', options: ['F(s−a)', 'F(s+a)', 'eᵃ F(s)', 'F(s)/a'], ans: 0, exp: 'Frequency-domain shift', diff: 'hard', topic: 'Theorems' },
      { q: 'ℒ{t} = ?', options: ['1/s²', '1/s', 's', '1/s³'], ans: 0, exp: 'Standard transform', diff: 'hard', topic: 'Basic' },
      { q: 'Unit step function u(t−a) has Laplace?', options: ['e⁻ᵃˢ / s', '1/s', 'eᵃˢ / s', 's e⁻ᵃˢ'], ans: 0, exp: 'Standard transform of delayed step', diff: 'hard', topic: 'Step Function' },
      { q: 'BOSS: ℒ{t eᵃᵗ} = ?', options: ['1/(s−a)²', '1/(s−a)', 's/(s−a)²', 'a/(s−a)'], ans: 0, exp: 'From differentiation or known pairs', diff: 'boss', topic: 'Advanced' }
    ]
  };

  // Achievements
  const ACHIEVEMENTS = [
    { id: 'first_level', name: 'First Steps', desc: 'Complete your first level', icon: '🌱' },
    { id: 'first_world', name: 'World Conqueror', desc: 'Complete an entire world', icon: '🌍' },
    { id: 'boss_slayer', name: 'Boss Slayer', desc: 'Defeat your first boss', icon: '⚔️' },
    { id: 'formula_collector', name: 'Formula Collector', desc: 'Collect 10 formulas', icon: '📘' },
    { id: 'perfect_level', name: 'Perfect Score', desc: 'Get 5/5 on a level', icon: '⭐' },
    { id: 'daily_done', name: 'Daily Devotee', desc: 'Complete a daily challenge', icon: '📅' },
    { id: 'hundred_xp', name: 'Century', desc: 'Reach 100 XP', icon: '💯' },
    { id: 'level_5', name: 'Rising Star', desc: 'Reach player level 5', icon: '🌟' },
    { id: 'mistake_learner', name: 'Mistake Learner', desc: 'Review 5 mistakes', icon: '📝' },
    { id: 'math_master', name: 'Math Master', desc: 'Complete 50 levels', icon: '🏆' }
  ];

  // ===================== STATE =====================
  let state = {
    name: '',
    category: 'school', // school | engineering
    classNum: 12,
    board: 'cbse',
    year: 1,
    branch: 'cse',
    semester: 1,
    xp: 0,
    coins: 100,
    stars: 0,
    level: 1,
    unlockedWorlds: [],
    completedLevels: {}, // worldId -> { levelNum: stars }
    collectedFormulas: [],
    bookmarks: [],
    mistakes: [],
    achievements: [],
    notebook: '',
    settings: { sfx: true, music: false, timer: false, adaptive: true },
    dailyDate: '',
    dailyDone: false,
    performance: {}, // worldId -> { correct, total }
    adaptiveBonus: 0 // -1 easier, 0 normal, +1 harder
  };

  // Runtime
  let currentWorld = null;
  let currentLevel = null;
  let currentQuestions = [];
  let qIndex = 0;
  let correctCount = 0;
  let isBoss = false;
  let bossHP = 100;
  let timerInterval = null;
  let timeLeft = 30;
  let audioCtx = null;
  let playMode = 'level'; // 'level' | 'daily' | 'revision'
  let currentShuffledAns = 0; // remapped correct index after option shuffle
  let hintUsedThisQ = false;
  let answeringLocked = false;

  // ===================== UTILS =====================
  function localDateStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return document.querySelectorAll(sel); }

  function save() {
    try {
      localStorage.setItem('mathverse_save', JSON.stringify(state));
    } catch (e) { console.warn('Save failed', e); }
  }

  function load() {
    try {
      const raw = localStorage.getItem('mathverse_save');
      if (raw) {
        const data = JSON.parse(raw);
        state = { ...state, ...data };
        if (!state.settings) state.settings = { sfx: true, music: false, timer: false, adaptive: true };
        if (!state.completedLevels) state.completedLevels = {};
        if (!state.performance) state.performance = {};
        if (!state.mistakes) state.mistakes = [];
        if (!state.achievements) state.achievements = [];
        if (!state.collectedFormulas) state.collectedFormulas = [];
        if (!state.bookmarks) state.bookmarks = [];
      }
    } catch (e) {
      console.warn('Load failed, starting fresh', e);
    }
  }

  function showConfirm(message, onYes) {
    const modalBody = $('#modal-body');
    modalBody.innerHTML = `
      <h2>Confirm</h2>
      <p>${message}</p>
      <div style="display:flex;gap:12px;margin-top:20px;justify-content:center;">
        <button class="btn btn-secondary" id="btn-confirm-no">Cancel</button>
        <button class="btn btn-danger" id="btn-confirm-yes">Yes</button>
      </div>
    `;
    $('#modal-overlay').classList.add('show');
    $('#btn-confirm-no').onclick = () => $('#modal-overlay').classList.remove('show');
    $('#btn-confirm-yes').onclick = () => {
      $('#modal-overlay').classList.remove('show');
      if (onYes) onYes();
    };
  }

  function toast(msg, duration = 2500) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), duration);
  }

  function playTone(freq, dur = 0.15, type = 'sine') {
    if (!state.settings.sfx) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  let ambientNodes = [];
  let ambientRunning = false;
  let ambientTimer = null;

  async function ensureAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') {
      try { await audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function startAmbientMusic() {
    if (ambientRunning || !state.settings.music) return;
    ensureAudio().then(ctx => {
      if (ambientRunning || !state.settings.music) return;
      ambientRunning = true;
      try {
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 1.2);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 620;
        filter.Q.value = 0.7;

        // Soft stereo-ish feel via slight detune layers is overkill; keep one filtered path
        master.connect(filter);
        filter.connect(ctx.destination);

        // Gentle C-major pentatonic pad + slow arpeggio
        const padFreqs = [130.81, 164.81, 196.00, 246.94]; // C3 E3 G3 B3 soft
        padFreqs.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          g.gain.value = 0.012 + i * 0.002;
          osc.connect(g);
          g.connect(master);
          osc.start();
          ambientNodes.push({ osc, gain: g });
        });

        // Soft arpeggio voice
        const arp = ctx.createOscillator();
        const arpGain = ctx.createGain();
        arp.type = 'triangle';
        arp.frequency.value = 261.63;
        arpGain.gain.value = 0.0;
        arp.connect(arpGain);
        arpGain.connect(master);
        arp.start();
        ambientNodes.push({ osc: arp, gain: arpGain });

        const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66];
        let step = 0;
        ambientTimer = setInterval(() => {
          if (!ambientRunning || !audioCtx) return;
          const now = audioCtx.currentTime;
          const f = scale[step % scale.length];
          step++;
          try {
            arp.frequency.setValueAtTime(f, now);
            arpGain.gain.cancelScheduledValues(now);
            arpGain.gain.setValueAtTime(0.0, now);
            arpGain.gain.linearRampToValueAtTime(0.018, now + 0.08);
            arpGain.gain.linearRampToValueAtTime(0.0, now + 0.85);
            // slow filter breath
            filter.frequency.cancelScheduledValues(now);
            filter.frequency.setValueAtTime(filter.frequency.value, now);
            filter.frequency.linearRampToValueAtTime(480 + (step % 5) * 40, now + 1.5);
          } catch (e) {}
        }, 1600);

        ambientNodes.push({ master, filter });
      } catch (e) {
        ambientRunning = false;
      }
    });
  }

  function stopAmbientMusic() {
    ambientRunning = false;
    if (ambientTimer) {
      clearInterval(ambientTimer);
      ambientTimer = null;
    }
    ambientNodes.forEach(n => {
      try {
        if (n.gain && n.gain.gain && audioCtx) {
          const now = audioCtx.currentTime;
          n.gain.gain.cancelScheduledValues(now);
          n.gain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
        }
        if (n.osc) setTimeout(() => { try { n.osc.stop(); } catch (e) {} }, 500);
        if (n.master && audioCtx) {
          try { n.master.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4); } catch (e) {}
        }
      } catch (e) {}
    });
    setTimeout(() => { ambientNodes = []; }, 600);
  }

  function xpForLevel(lv) {
    return lv * 100;
  }

  function addXP(amount) {
    state.xp += amount;
    while (state.xp >= xpForLevel(state.level)) {
      state.xp -= xpForLevel(state.level);
      state.level++;
      toast(`🎉 Level Up! You are now Lv. ${state.level}`);
      playTone(880, 0.3);
      checkAchievement('level_5', state.level >= 5);
    }
    checkAchievement('hundred_xp', state.xp + xpForLevel(state.level - 1) * (state.level - 1) >= 100 || state.level > 1);
    updateHUD();
    save();
  }

  function addCoins(n) {
    state.coins += n;
    updateHUD();
    save();
  }

  function addStars(n) {
    state.stars += n;
    updateHUD();
    save();
  }

  function checkAchievement(id, condition) {
    if (condition && !state.achievements.includes(id)) {
      state.achievements.push(id);
      const a = ACHIEVEMENTS.find(x => x.id === id);
      if (a) toast(`🎖️ Achievement: ${a.name}`);
      save();
    }
  }

  function getAvailableWorlds() {
    const list = [];
    for (const w of Object.values(WORLDS)) {
      if (state.category === 'engineering') {
        if (w.eng || w.classes.includes(12)) list.push(w);
      } else {
        if (w.classes.includes(state.classNum)) list.push(w);
      }
    }
    return list;
  }

  function isWorldUnlocked(worldId) {
    if (state.unlockedWorlds.includes(worldId)) return true;
    const worlds = getAvailableWorlds();
    if (worlds.length && worlds[0].id === worldId) return true;
    // Unlock next after previous completed
    const idx = worlds.findIndex(w => w.id === worldId);
    if (idx <= 0) return true;
    const prev = worlds[idx - 1];
    const completed = state.completedLevels[prev.id] || {};
    return Object.keys(completed).length >= 10;
  }

  function getLevelStars(worldId, levelNum) {
    return (state.completedLevels[worldId] || {})[levelNum] || 0;
  }

  function isLevelUnlocked(worldId, levelNum) {
    if (levelNum === 1) return true;
    return getLevelStars(worldId, levelNum - 1) > 0;
  }

  function getQuestionsForLevel(worldId, levelNum) {
    const pool = QUESTIONS[worldId] || QUESTIONS.numbers;
    let diffs;
    if (levelNum <= 3) diffs = ['easy'];
    else if (levelNum <= 6) diffs = ['medium'];
    else if (levelNum <= 9) diffs = ['hard'];
    else diffs = ['boss'];

    // Adaptive adjustment
    if (state.settings.adaptive) {
      if (state.adaptiveBonus < 0 && levelNum > 1) diffs = ['easy', 'medium'];
      if (state.adaptiveBonus > 0 && levelNum < 10) diffs = ['medium', 'hard'];
    }

    let filtered = pool.filter(q => diffs.includes(q.diff));
    if (filtered.length < 5) filtered = pool.slice(0, 10);
    // Shuffle and take 5
    filtered = filtered.sort(() => Math.random() - 0.5).slice(0, 5);
    if (levelNum === 10) {
      // Boss: use the boss question + 4 hard
      const bossQ = pool.find(q => q.diff === 'boss') || pool[pool.length - 1];
      const others = pool.filter(q => q.diff === 'hard' || q.diff === 'medium').sort(() => Math.random() - 0.5).slice(0, 4);
      filtered = [...others, bossQ];
    }
    return filtered;
  }

  // ===================== UI UPDATES =====================
  function updateHUD() {
    $('#display-name').textContent = state.name || 'Player';
    $('#display-level').textContent = state.level;
    const need = xpForLevel(state.level);
    $('#xp-current').textContent = state.xp;
    $('#xp-next').textContent = need;
    $('#xp-fill').style.width = Math.min(100, (state.xp / need) * 100) + '%';
    $('#coin-count').textContent = state.coins;
    $('#star-count').textContent = state.stars;
    $('#avatar').textContent = (state.name || 'M')[0].toUpperCase();
    $('#hero-name').textContent = state.name || 'Explorer';
    $('#hero-avatar').textContent = state.category === 'engineering' ? '👨‍🔬' : '🧙‍♀️';

    const worlds = getAvailableWorlds();
    let completedWorlds = 0;
    let totalLevels = 0;
    let doneLevels = 0;
    worlds.forEach(w => {
      const cl = state.completedLevels[w.id] || {};
      const cnt = Object.keys(cl).length;
      doneLevels += cnt;
      totalLevels += 10;
      if (cnt >= 10) completedWorlds++;
    });
    $('#stat-worlds').textContent = `${completedWorlds} / ${worlds.length}`;
    $('#stat-levels').textContent = `${doneLevels} / ${totalLevels}`;
    $('#stat-formulas').textContent = state.collectedFormulas.length;
    const pct = totalLevels ? Math.round((doneLevels / totalLevels) * 100) : 0;
    $('#ring-text').textContent = pct + '%';
    $('#ring-fill').setAttribute('stroke-dasharray', `${pct}, 100`);
  }

  function showView(viewId) {
    $$('.view').forEach(v => v.classList.remove('active'));
    const el = $(`#view-${viewId}`);
    if (el) el.classList.add('active');
    $$('.nav-item').forEach(n => {
      n.classList.toggle('active', n.dataset.view === viewId);
    });
    // Render specific views
    if (viewId === 'worldmap') renderWorldMap();
    if (viewId === 'formulas') renderFormulas();
    if (viewId === 'notebook') renderNotebook();
    if (viewId === 'daily') renderDaily();
    if (viewId === 'revision') renderRevision();
    if (viewId === 'leaderboard') renderLeaderboard();
    if (viewId === 'achievements') renderAchievements();
    if (viewId === 'performance') renderPerformance();
    if (viewId === 'mistakes') renderMistakes();
    if (viewId === 'settings') renderSettings();
    if (viewId === 'home') updateHUD();
  }

  // ===================== RENDERERS =====================
  function renderWorldMap() {
    const map = $('#world-map');
    const worlds = getAvailableWorlds();
    $('#map-subtitle').textContent = state.category === 'engineering'
      ? `Engineering Year ${state.year} • ${state.branch.toUpperCase()} • Semester ${state.semester}`
      : `Class ${state.classNum} • ${state.board.toUpperCase()}`;

    map.innerHTML = worlds.map(w => {
      const unlocked = isWorldUnlocked(w.id);
      const cl = state.completedLevels[w.id] || {};
      const done = Object.keys(cl).length;
      const pct = Math.round((done / 10) * 100);
      const totalStars = Object.values(cl).reduce((a, b) => a + b, 0);
      return `
        <div class="world-card ${unlocked ? '' : 'locked'}" data-world="${w.id}" style="--wcolor:${w.color}">
          ${!unlocked ? '<span class="lock-badge">🔒</span>' : ''}
          <div class="world-icon">${w.icon}</div>
          <div class="world-name">${w.name}</div>
          <div class="world-desc">${w.desc}</div>
          <div class="world-progress">
            <div class="wp-bar"><div class="wp-fill" style="width:${pct}%;background:${w.color}"></div></div>
            <span class="wp-text">${done}/10</span>
          </div>
          <div class="world-stars">${'⭐'.repeat(Math.min(3, Math.floor(totalStars / 10)))}${totalStars ? ` ${totalStars}★` : ''}</div>
        </div>
      `;
    }).join('');

    map.querySelectorAll('.world-card:not(.locked)').forEach(card => {
      card.addEventListener('click', () => openWorld(card.dataset.world));
    });
  }

  function openWorld(worldId) {
    currentWorld = WORLDS[worldId];
    if (!currentWorld) return;
    showView('worlddetail');
    $('#world-title').textContent = `${currentWorld.icon} ${currentWorld.name}`;
    $('#world-desc').textContent = currentWorld.desc;
    const cl = state.completedLevels[worldId] || {};
    const done = Object.keys(cl).length;
    $('#world-progress-fill').style.width = (done * 10) + '%';
    $('#world-progress-text').textContent = `${done} / 10 levels`;

    const grid = $('#levels-grid');
    grid.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
      const unlocked = isLevelUnlocked(worldId, i);
      const stars = getLevelStars(worldId, i);
      const isBossLevel = i === 10;
      let diff = i <= 3 ? 'easy' : i <= 6 ? 'medium' : i <= 9 ? 'hard' : 'boss';
      const card = document.createElement('div');
      card.className = `level-card ${unlocked ? '' : 'locked'} ${stars ? 'completed' : ''} ${isBossLevel ? 'boss' : ''}`;
      card.innerHTML = `
        <div class="level-num">${isBossLevel ? '🐉' : i}</div>
        <div class="level-diff ${diff}">${isBossLevel ? 'BOSS' : diff}</div>
        <div class="level-stars">${stars ? '⭐'.repeat(stars) : (unlocked ? '▶' : '🔒')}</div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => startLevel(worldId, i));
      }
      grid.appendChild(card);
    }
  }

  function startLevel(worldId, levelNum) {
    currentWorld = WORLDS[worldId];
    currentLevel = levelNum;
    isBoss = levelNum === 10;
    playMode = 'level';
    currentQuestions = getQuestionsForLevel(worldId, levelNum);
    qIndex = 0;
    correctCount = 0;

    if (isBoss) {
      const boss = BOSSES[worldId] || { name: 'Boss', icon: '🐉' };
      showView('boss');
      $('#boss-intro').style.display = 'block';
      $('#boss-quiz').style.display = 'none';
      $('#boss-victory').style.display = 'none';
      $('#boss-avatar').textContent = boss.icon;
      $('#boss-name').textContent = boss.name;
      $('#boss-desc').textContent = `Defeat the ${boss.name} by answering 5 challenging questions!`;
      bossHP = 100;
      $('#boss-health').style.width = '100%';
      $('#boss-hp').textContent = '100';
      $('#btn-start-boss').onclick = () => {
        $('#boss-intro').style.display = 'none';
        $('#boss-quiz').style.display = 'block';
        $('#boss-quiz').innerHTML = `
          <div class="quiz-top">
            <button class="btn btn-back" id="boss-btn-pause">⏸ Exit Battle</button>
            <div class="quiz-meta">${boss.name}</div>
            <div class="quiz-progress"><span id="boss-q-current">1</span>/<span id="boss-q-total">5</span></div>
          </div>
          <div class="boss-health-bar" style="margin-bottom:16px">
            <div class="bh-fill" id="boss-health-live" style="width:100%"></div>
          </div>
          <div class="question-card" id="question-card-boss">
            <div class="q-difficulty" id="boss-q-difficulty">Boss</div>
            <div class="q-topic" id="boss-q-topic">Topic</div>
            <h3 class="q-text" id="boss-q-text">Question</h3>
            <div class="options" id="boss-options"></div>
            <div class="hint-area" id="boss-hint-area" style="display:none"><p id="boss-hint-text"></p></div>
            <div class="quiz-actions">
              <button class="btn btn-secondary" id="boss-btn-hint">💡 Hint (10 🪙)</button>
              <button class="btn btn-secondary" id="boss-btn-skip">Skip</button>
            </div>
          </div>
        `;
        const bossSkip = document.getElementById('boss-btn-skip');
        if (bossSkip) bossSkip.onclick = () => { if (!answeringLocked) selectAnswer(-1); };
        const bossPause = document.getElementById('boss-btn-pause');
        if (bossPause) bossPause.onclick = () => {
          clearInterval(timerInterval);
          if (currentWorld) openWorld(currentWorld.id);
          else showView('worldmap');
        };
        showQuestion();
      };
    } else {
      showView('quiz');
      $('#quiz-world-name').textContent = currentWorld.name;
      $('#quiz-level-num').textContent = levelNum;
      $('#q-total').textContent = currentQuestions.length;
      showQuestion();
    }
  }

  function showQuestion() {
    if (qIndex >= currentQuestions.length) {
      finishLevel();
      return;
    }
    const q = currentQuestions[qIndex];
    hintUsedThisQ = false;
    answeringLocked = false;
    const skipA0 = document.getElementById('btn-skip');
    const skipB0 = document.getElementById('boss-btn-skip');
    if (skipA0) skipA0.disabled = false;
    if (skipB0) skipB0.disabled = false;

    // Shuffle options so correct answer is not always A
    const indices = q.options.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const shuffledOptions = indices.map(i => q.options[i]);
    currentShuffledAns = indices.indexOf(q.ans);

    const d = document.getElementById(isBoss ? 'boss-q-difficulty' : 'q-difficulty');
    const topic = document.getElementById(isBoss ? 'boss-q-topic' : 'q-topic');
    const tx = document.getElementById(isBoss ? 'boss-q-text' : 'q-text');
    const op = document.getElementById(isBoss ? 'boss-options' : 'options');
    const qc = document.getElementById(isBoss ? 'boss-q-current' : 'q-current');
    const qt = document.getElementById(isBoss ? 'boss-q-total' : 'q-total');
    const ha = document.getElementById(isBoss ? 'boss-hint-area' : 'hint-area');

    if (d) d.textContent = q.diff;
    if (topic) topic.textContent = q.topic || (currentWorld && currentWorld.name) || 'Topic';
    if (tx) tx.textContent = q.q;
    if (qc) qc.textContent = qIndex + 1;
    if (qt) qt.textContent = currentQuestions.length;
    if (ha) ha.style.display = 'none';

    if (op) {
      op.innerHTML = shuffledOptions.map((opt, i) =>
        `<button class="option-btn" data-idx="${i}">${String.fromCharCode(65 + i)}. ${opt}</button>`
      ).join('');
      op.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => selectAnswer(+btn.dataset.idx));
      });
    }

    if (state.settings.timer && !isBoss) {
      const tw = $('#quiz-timer-wrap');
      if (tw) tw.style.display = 'block';
      timeLeft = 30;
      const tt = $('#timer-text');
      const tf = $('#timer-fill');
      if (tt) tt.textContent = timeLeft + 's';
      if (tf) tf.style.width = '100%';
      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        timeLeft--;
        if (tt) tt.textContent = timeLeft + 's';
        if (tf) tf.style.width = (timeLeft / 30 * 100) + '%';
        if (timeLeft <= 0) {
          clearInterval(timerInterval);
          selectAnswer(-1);
        }
      }, 1000);
    } else {
      const tw = $('#quiz-timer-wrap');
      if (tw) tw.style.display = 'none';
    }

    const hintBtn = document.getElementById(isBoss ? 'boss-btn-hint' : 'btn-hint');
    if (hintBtn) {
      hintBtn.onclick = useHint;
      hintBtn.disabled = false;
    }
  }

  function useHint() {
    if (hintUsedThisQ) {
      toast('Hint already used for this question');
      return;
    }
    if (state.coins < 10) {
      toast('Not enough coins!');
      return;
    }
    state.coins -= 10;
    updateHUD();
    save();
    hintUsedThisQ = true;
    const q = currentQuestions[qIndex];
    const ha = document.getElementById(isBoss ? 'boss-hint-area' : 'hint-area');
    const ht = document.getElementById(isBoss ? 'boss-hint-text' : 'hint-text');
    if (ha && ht) {
      ha.style.display = 'block';
      ht.textContent = `Hint: Think about ${q.topic || 'the concept'}. One wrong option has been dimmed.`;
      const op = document.getElementById(isBoss ? 'boss-options' : 'options');
      if (op) {
        const wrongs = [...op.querySelectorAll('.option-btn')].filter(b => +b.dataset.idx !== currentShuffledAns);
        if (wrongs.length) {
          wrongs[0].style.opacity = '0.35';
          wrongs[0].disabled = true;
        }
      }
    }
    const hintBtn = document.getElementById(isBoss ? 'boss-btn-hint' : 'btn-hint');
    if (hintBtn) hintBtn.disabled = true;
    playTone(440, 0.1);
  }

  function selectAnswer(idx) {
    if (answeringLocked) return;
    answeringLocked = true;
    clearInterval(timerInterval);
    // Disable skip during feedback window
    const skipA = document.getElementById('btn-skip');
    const skipB = document.getElementById('boss-btn-skip');
    if (skipA) skipA.disabled = true;
    if (skipB) skipB.disabled = true;
    const hintA = document.getElementById('btn-hint');
    const hintB = document.getElementById('boss-btn-hint');
    if (hintA) hintA.disabled = true;
    if (hintB) hintB.disabled = true;
    const q = currentQuestions[qIndex];
    const op = document.getElementById(isBoss ? 'boss-options' : 'options');
    if (!op) { answeringLocked = false; return; }
    const buttons = op.querySelectorAll('.option-btn');
    buttons.forEach(b => b.disabled = true);

    const correct = idx === currentShuffledAns;
    if (correct) {
      correctCount++;
      playTone(660, 0.2);
      if (idx >= 0 && buttons[idx]) buttons[idx].classList.add('correct');
      if (isBoss) {
        bossHP = Math.max(0, bossHP - 20);
        const bh = document.getElementById('boss-health-live');
        if (bh) bh.style.width = bossHP + '%';
      }
    } else {
      playTone(220, 0.3, 'square');
      if (idx >= 0 && buttons[idx]) buttons[idx].classList.add('wrong');
      if (buttons[currentShuffledAns]) buttons[currentShuffledAns].classList.add('correct');
      const yourText = idx >= 0 && buttons[idx] ? buttons[idx].textContent.replace(/^[A-D]\.\s*/, '') : 'Timeout / Skipped';
      state.mistakes.push({
        q: q.q,
        correct: q.options[q.ans],
        yours: yourText,
        exp: q.exp,
        world: currentWorld ? currentWorld.id : '',
        topic: q.topic
      });
      if (state.mistakes.length > 50) state.mistakes.shift();
      save();
    }

    if (currentWorld) {
      if (!state.performance[currentWorld.id]) state.performance[currentWorld.id] = { correct: 0, total: 0 };
      state.performance[currentWorld.id].total++;
      if (correct) state.performance[currentWorld.id].correct++;
    }

    showAnswerFeedback(correct, q);

    setTimeout(() => {
      qIndex++;
      answeringLocked = false;
      const skipA2 = document.getElementById('btn-skip');
      const skipB2 = document.getElementById('boss-btn-skip');
      if (skipA2) skipA2.disabled = false;
      if (skipB2) skipB2.disabled = false;
      // Always complete all questions; HP is visual only
      showQuestion();
    }, 1100);
  }

  function showAnswerFeedback(correct, q) {
    let fo = document.getElementById('feedback-overlay');
    if (fo && fo.parentElement !== document.body) {
      document.body.appendChild(fo);
    }
    if (!fo) {
      fo = document.createElement('div');
      fo.id = 'feedback-overlay';
      fo.className = 'feedback-overlay';
      fo.innerHTML = '<div class="feedback-content" id="feedback-content"></div>';
      document.body.appendChild(fo);
    }
    const fc = document.getElementById('feedback-content') || fo.querySelector('.feedback-content');
    if (!fc) return;
    fc.className = 'feedback-content ' + (correct ? 'correct' : 'wrong');
    fc.innerHTML = correct
      ? `<h2 style="color:var(--success)">✓ Correct!</h2><p>${q.exp || ''}</p>`
      : `<h2 style="color:var(--error)">✗ Incorrect</h2><p>${q.exp || ''}</p><p style="color:var(--success)">Answer: ${q.options[q.ans]}</p>`;
    fo.classList.add('show');
    setTimeout(() => fo.classList.remove('show'), 1000);
  }

  function finishLevel() {
    clearInterval(timerInterval);
    const total = currentQuestions.length || 1;
    const mode = playMode || 'level';

    if (mode === 'daily') {
      playMode = 'level';
      const xpGain = 200;
      const coinGain = 50;
      addXP(xpGain);
      addCoins(coinGain);
      state.dailyDone = true;
      state.dailyDate = localDateStr();
      checkAchievement('daily_done', true);
      save();
      const modalBody = $('#modal-body');
      modalBody.innerHTML = `
        <h2>📅 Daily Challenge Complete!</h2>
        <p>You got <strong>${correctCount}/${total}</strong> correct</p>
        <div class="reward-row"><span>+${xpGain} XP</span><span>+${coinGain} 🪙</span></div>
        <button class="btn btn-primary btn-large" id="btn-modal-continue">Continue</button>
      `;
      $('#modal-overlay').classList.add('show');
      $('#btn-modal-continue').onclick = () => {
        $('#modal-overlay').classList.remove('show');
        showView('home');
      };
      return;
    }

    if (mode === 'revision') {
      playMode = 'level';
      addXP(correctCount * 5);
      toast(`Revision complete! ${correctCount}/${total} correct`);
      showView('revision');
      return;
    }

    if (!currentWorld) {
      toast('No world selected');
      showView('worldmap');
      return;
    }

    const stars = correctCount >= 5 ? 3 : correctCount >= 4 ? 2 : correctCount >= 3 ? 1 : 0;
    const firstTime = !getLevelStars(currentWorld.id, currentLevel);

    if (!state.completedLevels[currentWorld.id]) state.completedLevels[currentWorld.id] = {};
    const prev = state.completedLevels[currentWorld.id][currentLevel] || 0;
    state.completedLevels[currentWorld.id][currentLevel] = Math.max(prev, stars);

    if (!state.unlockedWorlds.includes(currentWorld.id)) {
      state.unlockedWorlds.push(currentWorld.id);
    }

    let xpGain = correctCount * 15 + (isBoss ? 50 : 0);
    let coinGain = correctCount * 5 + (isBoss ? 30 : 0);
    if (firstTime) { xpGain += 20; coinGain += 10; }
    if (stars === 3) xpGain += 25;

    addXP(xpGain);
    addCoins(coinGain);
    if (stars > prev) addStars(stars - prev);

    if (state.settings.adaptive) {
      if (correctCount >= 4) state.adaptiveBonus = Math.min(1, state.adaptiveBonus + 1);
      else if (correctCount <= 2) state.adaptiveBonus = Math.max(-1, state.adaptiveBonus - 1);
    }

    const formulasForWorld = FORMULAS.filter(f => f.chapter === currentWorld.id);
    if (formulasForWorld.length && Math.random() > 0.4) {
      const f = formulasForWorld[Math.floor(Math.random() * formulasForWorld.length)];
      if (!state.collectedFormulas.includes(f.id)) {
        state.collectedFormulas.push(f.id);
        toast(`✨ Formula collected: ${f.name}`);
        checkAchievement('formula_collector', state.collectedFormulas.length >= 10);
      }
    }

    checkAchievement('first_level', true);
    checkAchievement('perfect_level', correctCount === 5);
    checkAchievement('boss_slayer', isBoss && correctCount >= 3);
    const worldDone = Object.keys(state.completedLevels[currentWorld.id] || {}).length >= 10;
    checkAchievement('first_world', worldDone);
    const totalDone = Object.values(state.completedLevels).reduce((s, o) => s + Object.keys(o).length, 0);
    checkAchievement('math_master', totalDone >= 50);

    save();

    const modalBody = $('#modal-body');
    modalBody.innerHTML = `
      <h2>${isBoss ? (correctCount >= 3 ? '🏆 Boss Defeated!' : '⚔️ Boss Survived...') : 'Level Complete!'}</h2>
      <div class="stars-earned">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <p>You got <strong>${correctCount}/${total}</strong> correct</p>
      <div class="reward-row">
        <span>+${xpGain} XP</span>
        <span>+${coinGain} 🪙</span>
      </div>
      ${correctCount < 3 ? '<p style="color:var(--text-muted);font-size:0.9rem">Score at least 3/5 to earn stars and unlock the next level.</p>' : ''}
      <button class="btn btn-primary btn-large" id="btn-modal-continue">Continue</button>
    `;
    $('#modal-overlay').classList.add('show');
    $('#btn-modal-continue').onclick = () => {
      $('#modal-overlay').classList.remove('show');
      if (isBoss) {
        showView('boss');
        $('#boss-intro').style.display = 'none';
        $('#boss-quiz').style.display = 'none';
        $('#boss-victory').style.display = 'block';
        $('#victory-text').textContent = `You defeated the ${BOSSES[currentWorld.id]?.name || 'Boss'}!`;
        $('#victory-rewards').innerHTML = `+${xpGain} XP · +${coinGain} 🪙 · ${stars}⭐`;
        $('#btn-boss-continue').onclick = () => openWorld(currentWorld.id);
      } else {
        openWorld(currentWorld.id);
      }
    };
  }

  function renderFormulas() {
    const list = $('#formula-list');
    const search = ($('#formula-search').value || '').toLowerCase();
    const chapFilter = $('#formula-chapter-filter').value;
    const bookmarksOnly = $('#btn-bookmarks-only').classList.contains('active');

    const sel = $('#formula-chapter-filter');
    if (sel && sel.options.length <= 1) {
      const chapters = [...new Set(FORMULAS.map(f => f.chapter))];
      chapters.forEach(c => {
        const w = WORLDS[c];
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = w ? w.name : c;
        sel.appendChild(opt);
      });
    }

    let formulas = FORMULAS.filter(f => {
      if (state.category === 'school') {
        if (f.eng && !f.level.length) return false;
        if (f.level.length && !f.level.includes(state.classNum)) return false;
      }
      if (search && !(f.name.toLowerCase().includes(search) || f.expr.toLowerCase().includes(search) || (f.desc || '').toLowerCase().includes(search))) return false;
      if (chapFilter !== 'all' && f.chapter !== chapFilter) return false;
      if (bookmarksOnly && !state.bookmarks.includes(f.id)) return false;
      return true;
    });

    list.innerHTML = formulas.map(f => {
      const bookmarked = state.bookmarks.includes(f.id);
      const collected = state.collectedFormulas.includes(f.id);
      return `
        <div class="formula-card">
          <div class="formula-header">
            <div>
              <div class="formula-name">${f.name} ${collected ? '✨' : ''}</div>
              <div class="formula-meta">${WORLDS[f.chapter]?.name || f.chapter}</div>
            </div>
            <button class="bookmark-btn ${bookmarked ? 'active' : ''}" data-id="${f.id}">${bookmarked ? '⭐' : '☆'}</button>
          </div>
          <div class="formula-expr">${f.expr}</div>
          <div class="formula-desc">${f.desc}${f.meaning ? ' · ' + f.meaning : ''}</div>
        </div>
      `;
    }).join('') || '<p class="text-center" style="color:var(--text-muted)">No formulas match your filters.</p>';

    list.querySelectorAll('.bookmark-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const idx = state.bookmarks.indexOf(id);
        if (idx >= 0) state.bookmarks.splice(idx, 1);
        else state.bookmarks.push(id);
        save();
        renderFormulas();
      });
    });
  }

  function renderNotebook() {
    $('#notebook-text').value = state.notebook || '';
    const sf = $('#saved-formulas-list');
    const bookmarked = FORMULAS.filter(f => state.bookmarks.includes(f.id));
    sf.innerHTML = bookmarked.length
      ? '<h3 style="margin:16px 0 10px">Bookmarked Formulas</h3>' + bookmarked.map(f =>
          `<div class="formula-card"><div class="formula-name">${f.name}</div><div class="formula-expr">${f.expr}</div></div>`
        ).join('')
      : '';
  }

  function renderDaily() {
    const today = localDateStr();
    if (state.dailyDate !== today) {
      state.dailyDone = false;
      state.dailyDate = today;
      save();
    }
    $('#daily-status').textContent = state.dailyDone ? 'Completed ✓' : 'Available';
    $('#btn-start-daily').disabled = state.dailyDone;
    $('#btn-start-daily').textContent = state.dailyDone ? 'Already Completed' : 'Start Challenge ▶';
  }

  function startDaily() {
    if (state.dailyDone) return;
    const worlds = getAvailableWorlds();
    let pool = [];
    worlds.forEach(w => {
      if (QUESTIONS[w.id]) pool = pool.concat(QUESTIONS[w.id].filter(q => q.diff !== 'boss'));
    });
    if (!pool.length) pool = QUESTIONS.numbers;
    currentQuestions = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    currentWorld = worlds[0] || WORLDS.numbers;
    currentLevel = 0;
    isBoss = false;
    qIndex = 0;
    correctCount = 0;
    playMode = 'daily';
    showView('quiz');
    $('#quiz-world-name').textContent = 'Daily Challenge';
    $('#quiz-level-num').textContent = '★';
    $('#q-total').textContent = 3;
    showQuestion();
  }

  function renderRevision() {
    const list = $('#revision-list');
    const worlds = getAvailableWorlds().filter(w => Object.keys(state.completedLevels[w.id] || {}).length > 0);
    list.innerHTML = worlds.length ? worlds.map(w => `
      <button class="qa-btn" data-rev="${w.id}" style="margin-bottom:10px;width:100%">
        ${w.icon} ${w.name} – Revise
      </button>
    `).join('') : '<p style="color:var(--text-muted)">Complete some levels first to unlock revision.</p>';
    list.querySelectorAll('[data-rev]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentWorld = WORLDS[btn.dataset.rev];
        currentLevel = 1;
        isBoss = false;
        currentQuestions = (QUESTIONS[currentWorld.id] || []).filter(q => q.diff !== 'boss').sort(() => Math.random() - 0.5).slice(0, 5);
        qIndex = 0;
        correctCount = 0;
        playMode = 'revision';
        showView('quiz');
        $('#quiz-world-name').textContent = currentWorld.name + ' (Revision)';
        $('#quiz-level-num').textContent = 'R';
        $('#q-total').textContent = currentQuestions.length;
        showQuestion();
      });
    });
  }

  function renderLeaderboard() {
    const scores = [
      { name: 'Arya', score: 2450 },
      { name: 'Kabir', score: 2100 },
      { name: 'Sneha', score: 1890 },
      { name: state.name || 'You', score: state.xp + state.level * 100, you: true },
      { name: 'Rohan', score: 1200 },
      { name: 'Priya', score: 980 }
    ].sort((a, b) => b.score - a.score);
    $('#leaderboard-list').innerHTML = scores.map((s, i) => `
      <div class="lb-row ${s.you ? 'you' : ''}">
        <span class="lb-rank">#${i + 1}</span>
        <span class="lb-name">${s.name}${s.you ? ' (You)' : ''}</span>
        <span class="lb-score">${s.score} XP</span>
      </div>
    `).join('');
  }

  function renderAchievements() {
    $('#achievements-grid').innerHTML = ACHIEVEMENTS.map(a => {
      const unlocked = state.achievements.includes(a.id);
      return `
        <div class="ach-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="ach-icon">${a.icon}</div>
          <div class="ach-name">${a.name}</div>
          <div class="ach-desc">${a.desc}</div>
        </div>
      `;
    }).join('');
  }

  function renderPerformance() {
    const worlds = getAvailableWorlds();
    let totalC = 0, totalT = 0;
    const rows = worlds.map(w => {
      const p = state.performance[w.id] || { correct: 0, total: 0 };
      totalC += p.correct;
      totalT += p.total;
      const pct = p.total ? Math.round((p.correct / p.total) * 100) : 0;
      return { name: w.name, icon: w.icon, pct, total: p.total };
    }).filter(r => r.total > 0);

    const overall = totalT ? Math.round((totalC / totalT) * 100) : 0;
    $('#perf-summary').innerHTML = `
      <div class="stat-card"><div class="stat-value">${overall}%</div><div class="stat-label">Overall Accuracy</div></div>
      <div class="stat-card"><div class="stat-value">${totalC}/${totalT}</div><div class="stat-label">Correct / Attempted</div></div>
    `;
    $('#perf-chapters').innerHTML = rows.length ? rows.map(r => `
      <div class="perf-row">
        <span>${r.icon}</span>
        <span class="perf-name">${r.name}</span>
        <div class="perf-bar"><div class="perf-fill" style="width:${r.pct}%"></div></div>
        <span class="perf-pct">${r.pct}%</span>
      </div>
    `).join('') : '<p style="color:var(--text-muted)">Play some levels to see analytics.</p>';
  }

  function renderMistakes() {
    const list = $('#mistakes-list');
    list.innerHTML = state.mistakes.length ? state.mistakes.slice().reverse().map(m => `
      <div class="mistake-card">
        <div class="mistake-q">${m.q}</div>
        <div class="mistake-yours">Your answer: ${m.yours}</div>
        <div class="mistake-ans">Correct: ${m.correct}</div>
        <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:4px">${m.exp || ''}</div>
      </div>
    `).join('') : '<p style="color:var(--text-muted)">No mistakes yet – great job!</p>';
  }

  function renderSettings() {
    $('#toggle-sfx').dataset.on = state.settings.sfx;
    $('#toggle-sfx').textContent = state.settings.sfx ? 'ON' : 'OFF';
    $('#toggle-music').dataset.on = state.settings.music;
    $('#toggle-music').textContent = state.settings.music ? 'ON' : 'OFF';
    $('#toggle-timer').dataset.on = state.settings.timer;
    $('#toggle-timer').textContent = state.settings.timer ? 'ON' : 'OFF';
    $('#toggle-adaptive').dataset.on = state.settings.adaptive;
    $('#toggle-adaptive').textContent = state.settings.adaptive ? 'ON' : 'OFF';
  }

  // ===================== STARFIELD =====================
  function initStars() {
    const canvas = $('#starCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, stars = [];
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random(),
        s: Math.random() * 0.02 + 0.005
      }));
    }
    resize();
    window.addEventListener('resize', resize);
    function draw() {
      ctx.clearRect(0, 0, w, h);
      stars.forEach(st => {
        st.a += st.s;
        if (st.a > 1 || st.a < 0) st.s *= -1;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,180,255,${0.3 + st.a * 0.7})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ===================== EVENTS =====================
  function bindEvents() {
    $$('#edu-category .toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('#edu-category .toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        $('#school-options').style.display = cat === 'school' ? 'block' : 'none';
        $('#eng-options').style.display = cat === 'engineering' ? 'block' : 'none';
      });
    });

    $('#onboard-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#player-name').value.trim();
      if (!name) return;
      state.name = name;
      const catBtn = $('#edu-category .toggle-btn.active');
      state.category = catBtn ? catBtn.dataset.cat : 'school';
      if (state.category === 'school') {
        state.classNum = +$('#class-select').value;
        state.board = $('#board-select').value;
      } else {
        state.year = +$('#year-select').value;
        state.branch = $('#branch-select').value;
        state.semester = +$('#sem-select').value;
        state.classNum = 12;
      }
      const worlds = getAvailableWorlds();
      if (worlds.length && !state.unlockedWorlds.includes(worlds[0].id)) {
        state.unlockedWorlds.push(worlds[0].id);
      }
      save();
      $('#screen-onboarding').classList.remove('active');
      $('#screen-main').classList.add('active');
      updateHUD();
      showView('home');
      toast(`Welcome, ${state.name}! Your adventure begins.`);
      playTone(523, 0.2);
    });

    $$('.nav-item').forEach(item => {
      item.addEventListener('click', () => showView(item.dataset.view));
    });

    $$('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const a = btn.dataset.action;
        if (a === 'worldmap') showView('worldmap');
        else if (a === 'daily') showView('daily');
        else if (a === 'formulas') showView('formulas');
        else if (a === 'revision') showView('revision');
      });
    });

    $$('[data-view]').forEach(btn => {
      if (btn.classList.contains('feature-card')) {
        btn.addEventListener('click', () => {
          const v = btn.dataset.view;
          if (v === 'boss') {
            const worlds = getAvailableWorlds();
            let target = null;
            for (const w of worlds) {
              if (isLevelUnlocked(w.id, 10)) { target = w; break; }
            }
            if (!target) {
              for (const w of worlds) {
                if (isWorldUnlocked(w.id)) { target = w; break; }
              }
            }
            if (!target && worlds.length) target = worlds[0];
            if (!target) {
              toast('No worlds available yet');
              return;
            }
            if (isLevelUnlocked(target.id, 10)) {
              startLevel(target.id, 10);
            } else {
              toast('Complete more levels to unlock the boss!');
              openWorld(target.id);
            }
            return;
          }
          showView(v);
        });
      }
    });

    const backMap = $('#btn-back-map');
    if (backMap) backMap.addEventListener('click', () => showView('worldmap'));

    const pauseBtn = $('#btn-pause');
    if (pauseBtn) pauseBtn.addEventListener('click', () => {
      clearInterval(timerInterval);
      showView('worlddetail');
      if (currentWorld) openWorld(currentWorld.id);
    });

    const skipBtn = $('#btn-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        if (!answeringLocked) selectAnswer(-1);
      });
    }

    const playDaily = $('#btn-play-daily');
    if (playDaily) playDaily.addEventListener('click', () => showView('daily'));
    const startDailyBtn = $('#btn-start-daily');
    if (startDailyBtn) startDailyBtn.addEventListener('click', startDaily);

    const fSearch = $('#formula-search');
    if (fSearch) fSearch.addEventListener('input', () => renderFormulas());
    const fFilter = $('#formula-chapter-filter');
    if (fFilter) fFilter.addEventListener('change', () => renderFormulas());
    const clearSearch = $('#btn-clear-search');
    if (clearSearch) clearSearch.addEventListener('click', () => {
      $('#formula-search').value = '';
      renderFormulas();
    });
    const bmOnly = $('#btn-bookmarks-only');
    if (bmOnly) bmOnly.addEventListener('click', function () {
      this.classList.toggle('active');
      renderFormulas();
    });

    const saveNb = $('#btn-save-notebook');
    if (saveNb) saveNb.addEventListener('click', () => {
      state.notebook = $('#notebook-text').value;
      save();
      toast('Notes saved!');
    });

    const clearMistakes = $('#btn-clear-mistakes');
    if (clearMistakes) clearMistakes.addEventListener('click', () => {
      showConfirm('Clear all saved mistakes?', () => {
        state.mistakes = [];
        save();
        renderMistakes();
        toast('Mistakes cleared');
      });
    });

    ['sfx', 'music', 'timer', 'adaptive'].forEach(key => {
      const el = $(`#toggle-${key}`);
      if (!el) return;
      el.addEventListener('click', () => {
        state.settings[key] = !state.settings[key];
        el.dataset.on = state.settings[key];
        el.textContent = state.settings[key] ? 'ON' : 'OFF';
        save();
        if (key === 'sfx') {
          const ab = $('#btn-audio');
          if (ab) {
            ab.classList.toggle('muted', !state.settings.sfx);
            ab.textContent = state.settings.sfx ? '🔊' : '🔇';
          }
        }
        if (key === 'music') {
          $('#btn-music').classList.toggle('muted', !state.settings.music);
          if (state.settings.music) startAmbientMusic();
          else stopAmbientMusic();
        }
      });
    });

    const audioBtn = $('#btn-audio');
    if (audioBtn) audioBtn.addEventListener('click', () => {
      state.settings.sfx = !state.settings.sfx;
      $('#btn-audio').classList.toggle('muted', !state.settings.sfx);
      $('#btn-audio').textContent = state.settings.sfx ? '🔊' : '🔇';
      save();
    });

    const musicBtn = $('#btn-music');
    if (musicBtn) musicBtn.addEventListener('click', () => {
      state.settings.music = !state.settings.music;
      $('#btn-music').classList.toggle('muted', !state.settings.music);
      if (state.settings.music) startAmbientMusic();
      else stopAmbientMusic();
      save();
      toast(state.settings.music ? 'Music ON (ambient)' : 'Music OFF');
    });

    const resetBtn = $('#btn-reset-progress');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      showConfirm('Reset ALL progress? This cannot be undone.', () => {
        localStorage.removeItem('mathverse_save');
        location.reload();
      });
    });

    const modalClose = $('#modal-close');
    if (modalClose) modalClose.addEventListener('click', () => {
      $('#modal-overlay').classList.remove('show');
    });
  }

  // ===================== INIT =====================
  function init() {
    load();
    initStars();
    bindEvents();

    if (state.name) {
      $('#screen-onboarding').classList.remove('active');
      $('#screen-main').classList.add('active');
      updateHUD();
      showView('home');
      $('#btn-audio').textContent = state.settings.sfx ? '🔊' : '🔇';
      $('#btn-audio').classList.toggle('muted', !state.settings.sfx);
      const musicBtn = $('#btn-music');
      if (musicBtn) musicBtn.classList.toggle('muted', !state.settings.music);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
