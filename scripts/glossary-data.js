/**
 * Symbol glossary for the Ontology of Physical Reality section.
 * These definitions are new editorial text (not Kyle's node prose).
 * Keep them standard and conservative. Used by scripts/build-ontology-pages.js.
 *
 * Each entry:
 *   id        stable permalink fragment on /ontology/glossary/#id
 *   tex       optional KaTeX for the heading glyph
 *   heading   visible name
 *   senses[]  one or more conservative meanings, each with nodeIds
 */
const GLOSSARY = [
  // ——— Storm Theory (Domain II / Kingdom 7) ———
  {
    group: "Storm Theory",
    id: "sigma-storm",
    tex: "\\sigma",
    heading: "σ (Storm Theory)",
    senses: [{
      definition: "In Storm Theory, σ denotes the ontic stochasticity of Being. The Seven Axioms node states that σ > 0 everywhere. The same letter has other standard meanings in Domain I; see σ in the shared list below.",
      nodeIds: ["domain-indeterminism","kingdom-7","phylum-7a","fw-7a-1","fw-7a-2","phylum-7b","fw-7b-1","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "coherence-C",
    tex: "C",
    heading: "C (coherence)",
    senses: [{
      definition: "In Storm Theory, C denotes coherence. The Kingdom 7 premise describes particular existence as contingent work of coherence C against ontic indeterminacy.",
      nodeIds: ["kingdom-7","phylum-7a","fw-7a-1","fw-7a-2","phylum-7b","fw-7b-1","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "sigma-local",
    tex: "\\sigma_{\\mathrm{local}}",
    heading: "σ_local",
    senses: [{
      definition: "A local value of σ, used in the ratio τ = C / σ_local.",
      nodeIds: ["phylum-7a","fw-7a-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "tau-storm",
    tex: "\\tau",
    heading: "τ (Storm Theory)",
    senses: [{
      definition: "The ratio of coherence to local σ, written τ = C / σ_local and τ(X) = C(X)/σ_local. In Domain I, τ is also used for proper time and for a collapse timescale.",
      nodeIds: ["phylum-7a","fw-7a-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "rho-C",
    tex: "\\rho_C",
    heading: "ρ_C",
    senses: [{
      definition: "A coefficient in the coherence Lagrangian, written ρ_C(σ, Ω) in the full form, multiplying the (∂_t C)² term.",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "rho-F",
    tex: "\\rho_F",
    heading: "ρ_F",
    senses: [{
      definition: "A quantity coupled to C in the coherence Lagrangian, appearing in the term λ(σ, Ω) ρ_F C (and λ ρ_F C in the shorter form).",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Omega",
    tex: "\\Omega",
    heading: "Ω",
    senses: [{
      definition: "A parameter on which several coherence-Lagrangian coefficients are written as depending, together with σ. The node text does not further define Ω.",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "L-coh",
    tex: "\\mathcal{L}_{\\mathrm{coh}}",
    heading: "ℒ_coh",
    senses: [{
      definition: "The coherence Lagrangian of Storm Theory.",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "I-functional",
    tex: "\\mathcal{I}[C,\\rho_F]",
    heading: "ℐ[C, ρ_F]",
    senses: [{
      definition: "A functional of C and ρ_F appearing in the Kingdom 7 coherence Lagrangian. This is a script I, and is not the same symbol as 𝒥.",
      nodeIds: ["kingdom-7"]
    }]
  },
  {
    group: "Storm Theory",
    id: "J-term",
    tex: "\\mathcal{J}",
    heading: "𝒥",
    senses: [{
      definition: "A term in the shorter form of the coherence Lagrangian on the Filament Dynamics node. This is a script J, and is not the same symbol as ℐ.",
      nodeIds: ["fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "kappa",
    tex: "\\kappa(\\sigma)",
    heading: "κ(σ)",
    senses: [{
      definition: "A coefficient, written as depending on σ, of the |∇C|² term in the coherence Lagrangian.",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "V-potential",
    tex: "V(C;\\sigma,\\Omega)",
    heading: "V(C; σ, Ω)",
    senses: [{
      definition: "A potential for C in the shorter form of the coherence Lagrangian, written as depending on σ and Ω.",
      nodeIds: ["fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "C-env",
    tex: "C_{\\mathrm{env}}",
    heading: "C_env",
    senses: [{
      definition: "Environmental coherence, written C_env, as used in Φ = C_env / (C_env + σ).",
      nodeIds: ["phylum-7b","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Phi-storm",
    tex: "\\Phi",
    heading: "Φ (Storm Theory)",
    senses: [{
      definition: "On the emergent-geometry node, the ratio Φ = C_env / (C_env + σ). On the gravitation node, Φ(C_env, σ) is a factor in Φ_coh. The same letter also denotes a state map in Domain I.",
      nodeIds: ["phylum-7b","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Phi-coh",
    tex: "\\Phi_{\\mathrm{coh}}",
    heading: "Φ_coh",
    senses: [{
      definition: "A coherence potential, written Φ_coh = Φ_N · Φ(C_env, σ).",
      nodeIds: ["fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Phi-N",
    tex: "\\Phi_{\\mathrm{N}}",
    heading: "Φ_N",
    senses: [{
      definition: "A Newtonian factor in the expression for Φ_coh.",
      nodeIds: ["fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "F-stoch",
    tex: "F_{\\mathrm{stoch}}",
    heading: "F_stoch",
    senses: [{
      definition: "A stochastic force term in the Storm expression for F.",
      nodeIds: ["fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "g-sigma",
    tex: "g^{(\\sigma)}",
    heading: "g^{(σ)}",
    senses: [{
      definition: "A metric written as depending on, or labeled by, σ.",
      nodeIds: ["phylum-7b","fw-7b-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "dW-munu",
    tex: "dW_{\\mu\\nu}",
    heading: "dW_μν",
    senses: [{
      definition: "A stochastic increment in the Storm form of the Einstein-like field equation.",
      nodeIds: ["phylum-7b","fw-7b-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "K-limit",
    tex: "K",
    heading: "K (as C → 0)",
    senses: [{
      definition: "The quantity K that the σ-Einstein node requires to vanish in the limit C → 0. The node writes only K; in this setting K is commonly a curvature invariant, but that identification is not stated in the equation itself.",
      nodeIds: ["fw-7b-1"]
    }]
  },

  // ——— Shared mathematical and physical symbols ———
  {
    group: "Shared symbols",
    id: "sigma-shared",
    tex: "\\sigma",
    heading: "σ (other uses)",
    senses: [
      { label: "Noise amplitude", definition: "In the stochastic-process nodes of Kingdom 5, σ(X_t, t) is the diffusion or noise coefficient in a stochastic differential equation.", nodeIds: ["kingdom-5","phylum-5a","fw-5a-1"] },
      { label: "Entropy production", definition: "On the irreversible-thermodynamics node, σ denotes an entropy-production rate, written σ = ∑ J_k X_k ≥ 0.", nodeIds: ["fw-5b-1"] },
      { label: "Lorenz parameter", definition: "In the Lorenz system, σ is the usual Prandtl-number parameter in ẋ = σ(y − x).", nodeIds: ["fw-5c-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "rho",
    tex: "\\rho",
    heading: "ρ",
    senses: [
      { label: "Mass or fluid density", definition: "In the Navier–Stokes nodes, ρ is mass density.", nodeIds: ["phylum-1b","fw-1b-1"] },
      { label: "Probability or field density", definition: "In the Bohmian continuity equation, ρ is a probability density. In the Poisson node, ρ is a mean density in ⟨N⟩ = ρV and in the Poisson formula.", nodeIds: ["fw-3b-1","kingdom-6","phylum-6a"] },
      { label: "Lorenz parameter", definition: "In the Lorenz system, ρ is the usual Rayleigh-number parameter.", nodeIds: ["fw-5c-1"] },
      { label: "Density operator", definition: "ρ̂ denotes a density operator in the measurement-update rule ρ̂ → ∑ P̂_i ρ̂ P̂_i.", nodeIds: ["fw-4a-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "lambda",
    tex: "\\lambda",
    heading: "λ",
    senses: [
      { label: "Lyapunov exponent", definition: "In the chaos nodes, λ is a Lyapunov exponent; λ > 0 indicates exponential divergence of nearby trajectories.", nodeIds: ["fw-1b-2","phylum-5c"] },
      { label: "Hidden variable", definition: "In the Bell-type expression P(λ | a, b) ≠ P(λ), λ is a hidden variable.", nodeIds: ["fw-3b-2"] },
      { label: "Collapse rate", definition: "In the GRW/CSL node, λ_macro and λ_micro are collapse-rate parameters, related by λ_macro ≈ N · λ_micro.", nodeIds: ["fw-4b-1"] },
      { label: "Coupling (Storm Theory)", definition: "In the coherence Lagrangian, λ(σ, Ω) (or λ) is the coupling in front of the ρ_F C term.", nodeIds: ["kingdom-7","fw-7a-2"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "mu",
    tex: "\\mu",
    heading: "μ",
    senses: [
      { label: "Viscosity", definition: "In the Navier–Stokes equation, μ is dynamic viscosity.", nodeIds: ["phylum-1b"] },
      { label: "Chemical potential", definition: "In the thermodynamic identity, μ_i is a chemical potential.", nodeIds: ["fw-1c-2"] },
      { label: "Drift", definition: "In the Kingdom 5 stochastic differential equation, μ(X_t, t) is the drift coefficient.", nodeIds: ["kingdom-5","phylum-5a","fw-5a-1","fw-5a-2"] },
      { label: "Vacuum permeability", definition: "μ₀ is the vacuum permeability, as in Maxwell’s equations and the Maxwell current.", nodeIds: ["phylum-1c","fw-1c-1"] },
      { label: "Linear term (Storm Theory)", definition: "In the coherence Lagrangian, μ(σ) is the coefficient of the linear C term.", nodeIds: ["kingdom-7"] },
      { label: "Index", definition: "As a subscript or superscript (often paired with ν), μ is a spacetime index.", nodeIds: ["phylum-7b","fw-7b-1","fw-3c-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "beta",
    tex: "\\beta",
    heading: "β",
    senses: [
      { label: "Inverse temperature", definition: "In the fluctuation-theorem node, β is inverse temperature in the usual combination βW or βΔF.", nodeIds: ["phylum-5b"] },
      { label: "Lorenz parameter", definition: "In the Lorenz system, β is the usual geometric parameter.", nodeIds: ["fw-5c-1"] },
      { label: "Landau coefficient", definition: "In the Domain II / Storm SDE, β is the coefficient of the cubic term −β X_t³. In the coherence Lagrangian, β is the coefficient of the C⁴ term.", nodeIds: ["domain-indeterminism","phylum-7a","kingdom-7"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "alpha",
    tex: "\\alpha",
    heading: "α",
    senses: [
      { label: "Linear coefficient or index", definition: "In the Domain II / Storm SDE, α is the linear coefficient of X_t. In the coherence Lagrangian, α(σ, Ω) is the coefficient of the C² term. As a tensor index, α is an abstract spacetime or form index.", nodeIds: ["domain-indeterminism","phylum-7a","kingdom-7","phylum-1c","fw-2a-1","fw-2b-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "S-symbol",
    tex: "S",
    heading: "S",
    senses: [
      { label: "Action", definition: "In the principle of stationary action, and in the path-integral exponent, S is the action. L is the Lagrangian; the variation is written δS = 0.", nodeIds: ["kingdom-1","phylum-3c"] },
      { label: "Entropy", definition: "In thermodynamic identities and fluctuation relations, S is entropy (dS, ΔS, d_i S, d_e S).", nodeIds: ["fw-1c-2","phylum-5b","fw-5b-2","kingdom-6","fw-6b-2"] },
      { label: "Hamilton–Jacobi function", definition: "In the Bohmian guidance equation, S is the phase function in v = ∇S/m.", nodeIds: ["fw-3b-1"] },
      { label: "State space", definition: "In Domain I, S_0 and S_t denote the state at the initial time and at time t.", nodeIds: ["domain-determinism"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "T-symbol",
    tex: "T",
    heading: "T",
    senses: [
      { label: "Temperature", definition: "In thermodynamic identities, T is temperature.", nodeIds: ["fw-1c-2","kingdom-6","fw-6b-2"] },
      { label: "Stress–energy", definition: "T_μν (or T_{u v}) is the stress–energy tensor in Einstein’s equation and in the Storm form of that equation.", nodeIds: ["kingdom-2","phylum-2b","fw-6b-2","phylum-7b","fw-7b-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "F-symbol",
    tex: "F",
    heading: "F",
    senses: [
      { label: "Force", definition: "In Newton’s second law, and in the Storm gravitation node, F is a force.", nodeIds: ["fw-1a-1","fw-7b-2"] },
      { label: "Field strength", definition: "F^{μν} (or F^{uv}) is the electromagnetic or Yang–Mills field-strength tensor.", nodeIds: ["phylum-1c","fw-3c-1"] },
      { label: "Free energy", definition: "In the fluctuation relation, ΔF is a free-energy difference.", nodeIds: ["phylum-5b"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "P-symbol",
    tex: "P",
    heading: "P",
    senses: [
      { label: "Probability", definition: "P(·) denotes a probability, as in Born’s rule, Bayes’s rule, the Poisson formula, and the fluctuation theorem.", nodeIds: ["fw-3b-2","phylum-4a","fw-4a-2","phylum-5b","fw-5b-2","phylum-6a","fw-5a-2"] },
      { label: "Pressure", definition: "In the thermodynamic identity, P is pressure.", nodeIds: ["fw-1c-2"] },
      { label: "Projection", definition: "P̂_i denotes a projection operator in the collapse or Lüders-type update.", nodeIds: ["kingdom-4","fw-4a-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "hbar",
    tex: "\\hbar",
    heading: "ℏ",
    senses: [{
      definition: "The reduced Planck constant, h/2π.",
      nodeIds: ["kingdom-3","phylum-3a","phylum-3b","phylum-3c","phylum-4b","fw-4b-2","fw-6b-1"]
    }]
  },
  {
    group: "Shared symbols",
    id: "Hamiltonian",
    tex: "\\hat{H}",
    heading: "Ĥ, H",
    senses: [
      { label: "Hamiltonian", definition: "H or Ĥ is the Hamiltonian (function or operator). Hamilton’s equations and the Schrödinger equation are written in terms of it.", nodeIds: ["phylum-1a","kingdom-3","phylum-3a","phylum-4b"] },
      { label: "Hypothesis", definition: "In the Bayes node, H_i is a hypothesis.", nodeIds: ["fw-4a-2"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "Psi",
    tex: "\\Psi",
    heading: "Ψ, ψ",
    senses: [{
      definition: "A wavefunction or state vector. Capital Ψ and lowercase ψ are both used in the quantum nodes.",
      nodeIds: ["kingdom-3","phylum-3a","fw-3a-1","phylum-3b","kingdom-4","phylum-4a","phylum-4b"]
    }]
  },
  {
    group: "Shared symbols",
    id: "G-symbol",
    tex: "G_{\\mu\\nu}",
    heading: "G, G_μν",
    senses: [
      { label: "Einstein tensor", definition: "G_μν (or G_{u v}) is the Einstein tensor in the field equation.", nodeIds: ["kingdom-2","phylum-7b","fw-7b-1"] },
      { label: "Newton’s constant", definition: "In the factor 8πG/c⁴, G is Newton’s gravitational constant.", nodeIds: ["kingdom-2","phylum-2b","fw-6b-2"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "c-light",
    tex: "c",
    heading: "c",
    senses: [{
      definition: "The speed of light, as in the Minkowski line element and in the Einstein constant 8πG/c⁴. This is not the same as Storm Theory’s coherence C.",
      nodeIds: ["kingdom-2","phylum-2a","phylum-2b","fw-6b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "Lambda-cosmo",
    tex: "\\Lambda",
    heading: "Λ",
    senses: [
      { label: "Cosmological constant", definition: "In Einstein’s equation, Λ is the cosmological constant.", nodeIds: ["kingdom-2","phylum-2b"] },
      { label: "Lorentz transformation", definition: "In the Minkowski node, Λ is a Lorentz transformation matrix.", nodeIds: ["fw-2a-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "g-metric",
    tex: "g_{\\mu\\nu}",
    heading: "g_μν",
    senses: [{
      definition: "The metric tensor, as in Λ g_μν or g^{(σ)}.",
      nodeIds: ["kingdom-2","phylum-2b","phylum-7b","fw-7b-1"]
    }]
  },
  {
    group: "Shared symbols",
    id: "R-tensor",
    tex: "R_{\\mu\\nu}",
    heading: "R_μν, R",
    senses: [{
      definition: "R_μν is the Ricci tensor and R is the Ricci scalar, as in the Einstein equation written out in terms of Ricci curvature.",
      nodeIds: ["phylum-2b"]
    }]
  },
  {
    group: "Shared symbols",
    id: "Gamma-chris",
    tex: "\\Gamma^{u}_{\\alpha\\beta}",
    heading: "Γ",
    senses: [{
      definition: "The Christoffel symbols (Levi-Civita connection) in the geodesic equation.",
      nodeIds: ["fw-2b-1"]
    }]
  },
  {
    group: "Shared symbols",
    id: "tau-proper",
    tex: "\\tau",
    heading: "τ (Domain I)",
    senses: [
      { label: "Proper time", definition: "In the geodesic equation, τ is proper time.", nodeIds: ["fw-2b-1"] },
      { label: "Collapse timescale", definition: "In the Penrose–Diósi node, τ is a collapse or reduction timescale, written τ ≈ ℏ / E_G. In the stochastic-spacetime node, τ is the evolution parameter of the Langevin-type equation for ϕ.", nodeIds: ["fw-4b-2","phylum-6b"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "W-symbol",
    tex: "W_t",
    heading: "W, W_t",
    senses: [
      { label: "Wiener process", definition: "W_t (or W_s) is a Wiener process (standard Brownian motion). dW_t is its increment.", nodeIds: ["phylum-4b","kingdom-5","phylum-5a","fw-5a-1","fw-6b-1","domain-indeterminism","phylum-7a"] },
      { label: "Work", definition: "In the fluctuation relation, W is work.", nodeIds: ["phylum-5b"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "X-process",
    tex: "X_t",
    heading: "X_t",
    senses: [{
      definition: "A stochastic process, as in a stochastic differential equation dX_t = … dt + … dW_t.",
      nodeIds: ["kingdom-5","phylum-5a","fw-5a-1","fw-6b-1","domain-indeterminism","phylum-7a"]
    }]
  },
  {
    group: "Shared symbols",
    id: "nabla",
    tex: "\\nabla",
    heading: "∇",
    senses: [{
      definition: "The gradient, or, with · or ×, the divergence or curl. |∇C| is the magnitude of the gradient of C.",
      nodeIds: ["phylum-1b","fw-1b-1","fw-1c-1","phylum-3b","fw-3b-1","kingdom-7","fw-7a-2","fw-7b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "partial",
    tex: "\\partial",
    heading: "∂",
    senses: [{
      definition: "A partial derivative, as in ∂/∂t, ∂_t, or a spacetime derivative ∂_μ.",
      nodeIds: ["phylum-1a","fw-1a-2","phylum-1b","phylum-1c","fw-1c-1","kingdom-3","fw-3b-1","fw-3c-1","phylum-5a","fw-5a-2","phylum-6b","kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "delta-var",
    tex: "\\delta",
    heading: "δ",
    senses: [
      { label: "Variation", definition: "In the action principle, δS is the variation of the action. In the stochastic-spacetime node, δS[ϕ]/δϕ is a functional derivative.", nodeIds: ["kingdom-1","phylum-6b"] },
      { label: "Perturbation or increment", definition: "δx is a small separation of trajectories in the chaos nodes. δQ is an inexact heat increment. δ is also the Feigenbaum constant on its node.", nodeIds: ["fw-1b-2","phylum-5c","fw-5c-2","kingdom-6"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "Delta",
    tex: "\\Delta",
    heading: "Δ",
    senses: [{
      definition: "A finite difference or change, as in ΔS, ΔF, or Δx. Not used here as the Laplacian.",
      nodeIds: ["phylum-5b","fw-5b-2","fw-6b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "k-B",
    tex: "k_{\\mathrm{B}}",
    heading: "k_B",
    senses: [{
      definition: "Boltzmann’s constant, as in the fluctuation theorem P(+ΔS)/P(−ΔS) = e^{ΔS/k_B}.",
      nodeIds: ["fw-5b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "E-G",
    tex: "E_G",
    heading: "E_G",
    senses: [{
      definition: "A gravitational self-energy (or gravitational energy) scale in the Penrose–Diósi relation τ ≈ ℏ / E_G.",
      nodeIds: ["fw-4b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "Lagrangian-L",
    tex: "L",
    heading: "L, ℒ",
    senses: [{
      definition: "L is a Lagrangian (as in L(q, q̇, t)). ℒ denotes a Lagrangian density, as in ℒ_YM (Yang–Mills) and ℒ_coh (coherence).",
      nodeIds: ["kingdom-1","fw-3c-1","kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "eta-minkowski",
    tex: "\\eta_{uv}",
    heading: "η",
    senses: [
      { label: "Minkowski metric", definition: "η_{μν} (written with Latin u, v in the node) is the Minkowski metric.", nodeIds: ["fw-2a-1"] },
      { label: "Noise field", definition: "In the stochastic-spacetime equation, η(x, τ) is a noise term.", nodeIds: ["phylum-6b"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "ds2",
    tex: "ds^2",
    heading: "ds²",
    senses: [{
      definition: "The spacetime line element (metric interval).",
      nodeIds: ["phylum-2a","fw-2b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "scale-factor",
    tex: "a(t)",
    heading: "a(t), k",
    senses: [{
      definition: "In the FLRW line element, a(t) is the scale factor and k is the spatial-curvature parameter.",
      nodeIds: ["fw-2b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "ket",
    tex: "|\\psi\\rangle",
    heading: "|ψ⟩, ⟨ |",
    senses: [{
      definition: "Dirac kets and bras for quantum state vectors.",
      nodeIds: ["kingdom-3","phylum-3a","fw-3a-1","kingdom-4","phylum-4a","phylum-4b"]
    }]
  },
  {
    group: "Shared symbols",
    id: "expectation",
    tex: "\\langle N \\rangle",
    heading: "⟨ ⟩",
    senses: [{
      definition: "Angle brackets denote an expectation value or an average, as in ⟨N⟩, ⟨e^{−βW}⟩, or ⟨Â⟩.",
      nodeIds: ["kingdom-6","phylum-5b","phylum-4b"]
    }]
  },
  {
    group: "Shared symbols",
    id: "hbar-path",
    tex: "\\mathcal{D}\\phi",
    heading: "Z, 𝒟ϕ",
    senses: [{
      definition: "Z is a path-integral partition or generating amplitude. 𝒟ϕ denotes the path-integral measure over a field ϕ.",
      nodeIds: ["phylum-3c"]
    }]
  },
  {
    group: "Shared symbols",
    id: "poisson-bracket",
    tex: "\\{f,g\\}",
    heading: "{f, g}",
    senses: [{
      definition: "The Poisson bracket of phase-space functions f and g.",
      nodeIds: ["fw-1a-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "maxwell",
    tex: "\\mathbf{E},\\,\\mathbf{B}",
    heading: "E, B, J, ε₀",
    senses: [{
      definition: "E and B are the electric and magnetic fields, J is current density, and ε₀ is the vacuum permittivity, as in Maxwell’s equations. (E is also used for energy, an environment state, or evidence in other nodes.)",
      nodeIds: ["fw-1c-1","phylum-1c"]
    }]
  },
  {
    group: "Shared symbols",
    id: "Phi-map",
    tex: "\\Phi_t",
    heading: "Φ_t (Domain I)",
    senses: [{
      definition: "In Domain I, Φ_t is a deterministic state-evolution map, written Φ_t : S_0 → S_t.",
      nodeIds: ["domain-determinism"]
    }]
  }
];

module.exports = { GLOSSARY };
