/**
 * Symbol glossary for the Taxonomy of Ontology & Physics section.
 *
 * Storm Theory definitions are taken from the Notation Tables at the
 * beginning of Kyle R. Hudson’s two books:
 *   - Storm Theory: σ, Coherence, and the End of Singularities
 *   - Storm Theory: Further Derivations
 * (combined source PDF, tables on pp. 9–14 and 793–800).
 * Those entries are quoted or faithfully condensed, with a `source`
 * citation naming the book and table section. Where the two books
 * differ, both wordings are given. Shared physics symbols that the
 * tables do not cover keep conservative standard meanings.
 *
 * Used by scripts/build-ontology-pages.js.
 *
 * Each entry:
 *   id        stable permalink fragment on /ontology/glossary/#id
 *   tex       optional KaTeX for the heading glyph
 *   heading   visible name (and qualifier)
 *   senses[]  definition, optional label, optional source, nodeIds
 */
const GLOSSARY = [
  // ——— Storm Theory (Domain II / Kingdom 7) ———
  {
    group: "Storm Theory",
    id: "sigma-storm",
    tex: "\\sigma",
    heading: "σ (Storm Theory)",
    senses: [{
      definition: "“Ontic indeterminacy of Being; the infinite, unbounded fluctuation that is the generative ground and default activity of reality (“the Storm”). Not noise, not epistemic uncertainty, not disorder. σ → ∞ everywhere Being is.” Further Derivations gives the same core meaning in slightly shorter form: “Ontic indeterminacy of Being; unbounded, non-differentiable generative-dissolutive activity.” The first book notes that σ > 0 wherever anything exists; the Seven Axioms node states that σ > 0 everywhere. The same letter has other standard meanings in Domain I; see σ in the shared list below.",
      source: "Storm Theory, Notation Table / Key of Symbol Usage; Further Derivations, Notation Table, Core Primitives (Carried Forward).",
      nodeIds: ["domain-indeterminism","kingdom-7","phylum-7a","fw-7a-1","fw-7a-2","phylum-7b","fw-7b-1","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "coherence-C",
    tex: "C",
    heading: "C (coherence)",
    senses: [{
      definition: "“Coherence: the capacity of a system to preserve its identity through ongoing self-repair against σ. Dynamic, not static. C > 0 ⇔ persistence.” Further Derivations condenses this as “Coherence: dynamic capacity of a system to preserve identity through ongoing self-repair against σ.” Both tables give the coherence–freedom relation C ∝ Ω. This is not the same as the speed of light c.",
      source: "Storm Theory, Notation Table / Key of Symbol Usage; Further Derivations, Notation Table, Core Primitives (Carried Forward).",
      nodeIds: ["kingdom-7","phylum-7a","fw-7a-1","fw-7a-2","phylum-7b","fw-7b-1","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Omega",
    tex: "\\Omega",
    heading: "Ω",
    senses: [
      {
        label: "Internal degrees of freedom",
        definition: "“Internal degrees of freedom: the set of microstate configurations compatible with a system’s identity (its internal phase space).” Coherence is proportional to these degrees of freedom (C ∝ Ω), and dissolution occurs when Ω → 0. Further Derivations gives the same definition in slightly shorter form: “Internal degrees of freedom: set of microstate configurations compatible with a system’s identity,” likewise with C ∝ Ω.",
        source: "Storm Theory, Notation Table / Key of Symbol Usage; Further Derivations, Notation Table, Core Primitives (Carried Forward).",
        nodeIds: ["kingdom-7","fw-7a-2"]
      },
      {
        label: "Related use in Appendix M",
        definition: "The first book’s appendix list also records Ω(C) as a “Scale-relative conformal factor for internal freedom” (Appendix M). This is a related use, still about internal freedom, not a second unrelated meaning.",
        source: "Storm Theory, Notation Table, Appendix Symbols (A–M)."
      },
      {
        label: "Solid angle (Domain I)",
        definition: "In the FLRW line element, dΩ² is the standard solid-angle element on the two-sphere. This is not Storm Theory’s Ω.",
        nodeIds: ["fw-2b-2"]
      }
    ]
  },
  {
    group: "Storm Theory",
    id: "sigma-local",
    tex: "\\sigma_{\\mathrm{local}}",
    heading: "σ_local",
    senses: [{
      definition: "“Realized perturbation amplitude in X’s configuration-space region.” It is the local value of σ in the persistence ratio τ(X_t) = C(X_t) / σ_local.",
      source: "Storm Theory, Notation Table, Coherence Components & Subscripts.",
      nodeIds: ["phylum-7a","fw-7a-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "tau-storm",
    tex: "\\tau",
    heading: "τ (Storm Theory)",
    senses: [{
      definition: "“Persistence (condition/lifetime): ratio of coherence to local indeterminacy. Measures how long identity can be maintained.” Written τ(X_t) = C(X_t) / σ_local. Further Derivations calls τ “Persistence: finite, contingent lifetime of identity,” with the same formula. In Domain I, τ is also used for proper time and for a collapse timescale.",
      source: "Storm Theory, Notation Table / Key of Symbol Usage; Further Derivations, Notation Table, Core Primitives (Carried Forward).",
      nodeIds: ["phylum-7a","fw-7a-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "X-storm",
    tex: "X_t",
    heading: "X_t (Storm Theory)",
    senses: [{
      definition: "“Dynamical variable: any coherent entity or persisting system.” Further Derivations: “Any coherent entity or persisting system (dynamical variable).” dX_t is the “Infinitesimal change in X_t.”",
      source: "Storm Theory, Notation Table, Storm Equation Symbols (Chapter 0); Further Derivations, Notation Table, Core Primitives (Carried Forward).",
      nodeIds: ["domain-indeterminism","phylum-7a"]
    }]
  },
  {
    group: "Storm Theory",
    id: "dW-storm",
    tex: "dW_t",
    heading: "dW_t (Storm Theory)",
    senses: [{
      definition: "“Wiener increment: formal generator of unbounded, non-differentiable ontic fluctuation (not interpreted probabilistically).” Further Derivations: “Wiener increment: formal generator of unbounded ontic fluctuation,” the stochastic ground term (multiplicative in X_t).",
      source: "Storm Theory, Notation Table, Storm Equation Symbols (Chapter 0); Further Derivations, Notation Table, Core Primitives (Carried Forward).",
      nodeIds: ["domain-indeterminism","phylum-7a"]
    }]
  },
  {
    group: "Storm Theory",
    id: "gamma-i",
    tex: "\\gamma_i",
    heading: "γ_i",
    senses: [{
      definition: "“Higher-order structure coefficients (∑ γ_i X_t^i). Encode memory, morphology, and identity patterning.” Further Derivations lists α, β, and γ_i together as “Coefficients in Storm Equation drift term.”",
      source: "Storm Theory, Notation Table, Storm Equation Symbols (Chapter 0); Further Derivations, Notation Table, Core Primitives (Carried Forward).",
      nodeIds: ["domain-indeterminism","phylum-7a"]
    }]
  },
  {
    group: "Storm Theory",
    id: "rho-C",
    tex: "\\rho_C",
    heading: "ρ_C",
    senses: [{
      definition: "“Coherence inertia.” It is the kinetic-term coefficient in the coherence Lagrangian, written ρ_C(σ, Ω) and multiplying (∂_t C)².",
      source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "rho-F",
    tex: "\\rho_F",
    heading: "ρ_F",
    senses: [{
      definition: "“Filament density.” Both books use this definition. In the Lagrangian it appears in the filament coupling term λ(σ, Ω) ρ_F C.",
      source: "Storm Theory, Notation Table, Part III Symbols (Coherence Lagrangian & Filament Ontology); Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "L-coh",
    tex: "\\mathcal{L}_{\\mathrm{coh}}",
    heading: "ℒ_coh",
    senses: [{
      definition: "In the first book: “Coherence Lagrangian: action functional governing coherence networks and filament dynamics.” Further Derivations calls the same symbol a “Coherence Lagrangian density (fundamental variational principle).” The two wordings differ slightly on whether ℒ_coh is an action functional or a density.",
      source: "Storm Theory, Notation Table, Part III Symbols (Coherence Lagrangian & Filament Ontology); Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
      nodeIds: ["kingdom-7","fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "I-functional",
    tex: "\\mathcal{I}[C,\\rho_F]",
    heading: "ℐ[C, ρ_F]",
    senses: [{
      definition: "“Interaction term (short-range saturation).” This is a script I, and is not the same symbol as 𝒥.",
      source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
      nodeIds: ["kingdom-7"]
    }]
  },
  {
    group: "Storm Theory",
    id: "J-term",
    tex: "\\mathcal{J}",
    heading: "𝒥",
    senses: [{
      definition: "A term in the shorter form of the coherence Lagrangian on the Filament Dynamics node. This is a script J, and is not the same symbol as ℐ. Neither book’s Notation Table lists 𝒥.",
      nodeIds: ["fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "kappa",
    tex: "\\kappa(\\sigma)",
    heading: "κ(σ)",
    senses: [
      {
        label: "Coherence stiffness",
        definition: "“Coherence stiffness.” In the coherence Lagrangian it is the coefficient of the gradient term, written (κ(σ)/2) |∇C|². It is how much coherence C resists being stretched—literally a system’s boundary mechanics.",
        source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
        nodeIds: ["kingdom-7","fw-7a-2"]
      },
      {
        label: "Earlier wording (first book)",
        definition: "The first book’s earlier wording defines κ as a “Coherence-sensitivity constant (persistence failure when C_self < κ).” Its additional relations also write persistence failure as C_self < κ |∇C_env|.",
        source: "Storm Theory, Notation Table, Coherence Components & Subscripts; Additional Relations Used Throughout the Book."
      }
    ]
  },
  {
    group: "Storm Theory",
    id: "V-potential",
    tex: "V(C;\\sigma,\\Omega)",
    heading: "V(C; σ, Ω)",
    senses: [{
      definition: "“Landau-like local potential,” written V(C) = −(α(σ, Ω)/2) C² + (β/4) C⁴ + μ(σ) C. The Filament Dynamics node writes this as V(C; σ, Ω), matching the energy-functional form V(C; σ, Ω) in the same table.",
      source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
      nodeIds: ["fw-7a-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "C-env",
    tex: "C_{\\mathrm{env}}",
    heading: "C_env",
    senses: [{
      definition: "Further Derivations: “Environmental / local coherence density at point p.” The first book has a closely related wording, “Environmental coherence influence.” It appears in the suppression factor Φ = C_env / (C_env + σ).",
      source: "Further Derivations, Notation Table, σ-Dependent Metric & Geometry; Storm Theory, Notation Table, Coherence Components & Subscripts.",
      nodeIds: ["phylum-7b","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Phi-storm",
    tex: "\\Phi",
    heading: "Φ (Storm Theory)",
    senses: [{
      definition: "“Suppression factor (central scalar of the theory),” written Φ = C_env / (C_env + σ). In the high-coherence limit (C_env ≫ σ), Φ → 1 and classical geometry is recovered; in the low-coherence / collapse limit, Φ → 0 and the metric vanishes smoothly. The same letter denotes a state map in Domain I. The first book also defines a different symbol, Φ_C, as a coherence field / imbalance; that symbol does not appear in the taxonomy equations.",
      source: "Further Derivations, Notation Table, σ-Dependent Metric & Geometry.",
      nodeIds: ["phylum-7b","fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Phi-coh",
    tex: "\\Phi_{\\mathrm{coh}}",
    heading: "Φ_coh",
    senses: [{
      definition: "“Coherence-modified Newtonian potential,” written Φ_coh(x) = Φ_N(x) · Φ(C_env(x), σ(x)).",
      source: "Further Derivations, Notation Table, Coherence-Gradient Force Law & Post-Newtonian.",
      nodeIds: ["fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "Phi-N",
    tex: "\\Phi_{\\mathrm{N}}",
    heading: "Φ_N",
    senses: [{
      definition: "“Classical Newtonian potential,” written Φ_N = −GM/r.",
      source: "Further Derivations, Notation Table, Coherence-Gradient Force Law & Post-Newtonian.",
      nodeIds: ["fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "F-stoch",
    tex: "F_{\\mathrm{stoch}}",
    heading: "F_stoch",
    senses: [{
      definition: "“Stochastic fluctuating force,” written F_stoch = −m (σ/C) dW/dt. Over long times it averages to 0, but it “produces measurable short-timescale jitter.”",
      source: "Further Derivations, Notation Table, Coherence-Gradient Force Law & Post-Newtonian; Limits & Key Relations.",
      nodeIds: ["fw-7b-2"]
    }]
  },
  {
    group: "Storm Theory",
    id: "g-sigma",
    tex: "g^{(\\sigma)}",
    heading: "g^{(σ)}",
    senses: [{
      definition: "“σ-dependent metric tensor (emergent geometry),” written g_{μν}^{(σ)}(p) = g_{μν}^{(0)}(p) · Φ(C_env(p), σ(p)). The first book lists the same object as g_σ, “σ-dependent metric tensor (Ch4).”",
      source: "Further Derivations, Notation Table, σ-Dependent Metric & Geometry; Storm Theory, Notation Table, Part II Symbols (Singularities & σ-Metric).",
      nodeIds: ["phylum-7b","fw-7b-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "dW-munu",
    tex: "dW_{\\mu\\nu}",
    heading: "dW_μν",
    senses: [{
      definition: "The combination σ dW_{μν} / C is the “Stochastic source term (direct projection of Storm Equation noise).” It is “Traceless & divergence-free.”",
      source: "Further Derivations, Notation Table, σ-Einstein Field Equation & Dynamics.",
      nodeIds: ["phylum-7b","fw-7b-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "O-corrections",
    tex: "\\mathcal{O}(\\sigma^2/C^2)",
    heading: "𝒪(σ²/C²)",
    senses: [{
      definition: "“Higher-order corrections.” They “Vanish when C ≫ σ.”",
      source: "Further Derivations, Notation Table, σ-Einstein Field Equation & Dynamics.",
      nodeIds: ["phylum-7b","fw-7b-1"]
    }]
  },
  {
    group: "Storm Theory",
    id: "K-limit",
    tex: "K",
    heading: "K",
    senses: [
      {
        label: "Kretschmann scalar",
        definition: "“Kretschmann scalar,” written K = R_{μνρσ} R^{μνρσ}. In the low-coherence limit, lim_{C→0} K = 0 (“annihilation, not divergence”). This is the K that appears on the σ-Einstein node.",
        source: "Further Derivations, Notation Table, Curvature Tensors & Invariants (σ-Metric Regularity).",
        nodeIds: ["fw-7b-1"]
      },
      {
        label: "Coherence density (first book)",
        definition: "In the first book, K(X) is defined as “Coherence density = C_self / scale(X).” That is a different quantity from the Kretschmann scalar used on the σ-Einstein node.",
        source: "Storm Theory, Notation Table, Coherence Components & Subscripts."
      }
    ]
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
      { label: "Filament coupling (Storm Theory)", definition: "In the coherence Lagrangian, λ(σ, Ω) ρ_F C is the “Filament coupling term.”", source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.", nodeIds: ["kingdom-7","fw-7a-2"] }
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
      { label: "Local storm tax", definition: "In the coherence Lagrangian, μ(σ) is the “Local storm tax,” the coefficient of the linear C term.", source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.", nodeIds: ["kingdom-7"] },
      { label: "Index", definition: "As a subscript or superscript (often paired with ν), μ is a spacetime index.", nodeIds: ["phylum-7b","fw-7b-1","fw-3c-1","fw-6b-3"] }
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
      { label: "Storm Equation constraint", definition: "In the Storm Equation, β is the “Nonlinear constraint coefficient (cubic term −β X_t³). Prevents uncontrolled divergence; encodes boundary regulation.”", source: "Storm Theory, Notation Table, Storm Equation Symbols (Chapter 0).", nodeIds: ["domain-indeterminism","phylum-7a"] },
      { label: "Saturation governor", definition: "In the coherence Lagrangian, β is the “Saturation governor,” the coefficient of the C⁴ term.", source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.", nodeIds: ["kingdom-7"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "alpha",
    tex: "\\alpha",
    heading: "α",
    senses: [
      { label: "Storm Equation drift", definition: "In the Storm Equation, α is the “Linear self-amplification coefficient (drift term),” and “Supports persistence.”", source: "Storm Theory, Notation Table, Storm Equation Symbols (Chapter 0).", nodeIds: ["domain-indeterminism","phylum-7a"] },
      { label: "Nonlinear self-reinforcement", definition: "In the coherence Lagrangian, α(σ, Ω) is “Nonlinear self-reinforcement (“cheerleader”).”", source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.", nodeIds: ["kingdom-7"] },
      { label: "Index", definition: "As a tensor index, α is an abstract spacetime or form index.", nodeIds: ["phylum-1c","fw-2a-1","fw-2b-1"] }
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
      { label: "State space", definition: "In Domain I, S_0 and S_t denote the state at the initial time and at time t.", nodeIds: ["domain-determinism"] },
      { label: "Scale (Storm Theory)", definition: "“Scale: the characteristic magnitude of a system’s spatial, temporal, and energetic extent. Coherence and stability are evaluated relative to S.” This sense does not appear as a standalone symbol in the taxonomy equations, but it is how the first book defines S.", source: "Storm Theory, Notation Table / Key of Symbol Usage." }
    ]
  },
  {
    group: "Shared symbols",
    id: "T-symbol",
    tex: "T",
    heading: "T",
    senses: [
      { label: "Temperature", definition: "In thermodynamic identities, T is temperature.", nodeIds: ["fw-1c-2","kingdom-6","fw-6b-2"] },
      { label: "Stress–energy", definition: "T_μν (or T_{u v}) is the stress–energy tensor in Einstein’s equation.", nodeIds: ["kingdom-2","phylum-2b","fw-6b-2"] },
      { label: "Stress–energy (Storm Theory)", definition: "“Classical matter stress-energy tensor,” as it appears in the σ-Einstein field equation.", source: "Further Derivations, Notation Table, σ-Einstein Field Equation & Dynamics.", nodeIds: ["phylum-7b","fw-7b-1"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "F-symbol",
    tex: "F",
    heading: "F",
    senses: [
      { label: "Force", definition: "In Newton’s second law, F is a force.", nodeIds: ["fw-1a-1"] },
      { label: "Effective gravitational 3-force", definition: "On the Storm gravitation node, F is the “Effective gravitational 3-force,” written F = −m ∇Φ_coh + F_stoch.", source: "Further Derivations, Notation Table, Coherence-Gradient Force Law & Post-Newtonian.", nodeIds: ["fw-7b-2"] },
      { label: "Coherent filament (first book)", definition: "The first book defines F as “Coherent filament: fundamental persistent structure in the Storm (growth/decay/reinforcement).” That sense is not the F used on the gravitation node. Filament density in the Lagrangian is written ρ_F, not bare F.", source: "Storm Theory, Notation Table, Part III Symbols (Coherence Lagrangian & Filament Ontology)." },
      { label: "Field strength", definition: "F^{μν} is the electromagnetic or Yang–Mills field-strength tensor.", nodeIds: ["phylum-1c","fw-3c-1"] },
      { label: "Free energy", definition: "In the fluctuation relation, ΔF is a free-energy difference.", nodeIds: ["phylum-5b"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "mass-m",
    tex: "m",
    heading: "m",
    senses: [
      { label: "Mass", definition: "In Newton’s second law, and in several quantum and stochastic nodes, m is mass.", nodeIds: ["fw-1a-1","fw-3b-1","fw-6b-1"] },
      { label: "Test mass (Storm Theory)", definition: "“Test mass,” as in the coherence-gradient force F = −m ∇Φ_coh + F_stoch.", source: "Further Derivations, Notation Table, Coherence-Gradient Force Law & Post-Newtonian.", nodeIds: ["fw-7b-2"] }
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
      { label: "Einstein tensor", definition: "G_μν (or G_{u v}) is the Einstein tensor in the field equation.", nodeIds: ["kingdom-2"] },
      { label: "Einstein tensor (Storm Theory)", definition: "“Einstein tensor built from σ-dependent metric,” written G_{μν}(g^{(σ)}) in the σ-Einstein field equation.", source: "Further Derivations, Notation Table, σ-Einstein Field Equation & Dynamics.", nodeIds: ["phylum-7b","fw-7b-1"] },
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
      definition: "The metric tensor, as in Λ g_μν. For the σ-dependent metric g^{(σ)} of Storm Theory, see that entry above.",
      nodeIds: ["kingdom-2","phylum-2b","fw-6b-3"]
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
    senses: [
      { label: "Christoffel symbols", definition: "The Christoffel symbols (Levi-Civita connection) in the geodesic equation. Further Derivations also lists Γ^ρ_{μν} as “Christoffel symbols of σ-dependent metric,” finite for all C > 0. That Storm use does not appear as a standalone symbol in the taxonomy equations.", source: "Further Derivations, Notation Table, Curvature Tensors & Invariants (σ-Metric Regularity).", nodeIds: ["fw-2b-1"] },
      { label: "Collective entity (first book)", definition: "The first book’s appendix list defines Γ as a “Collective entity (abstract boundary; agency does not scale)” (Appendix G). That is a different meaning from the Christoffel symbol, and it does not appear in the taxonomy equations.", source: "Storm Theory, Notation Table, Appendix Symbols (A–M)." }
    ]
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
      { label: "Wiener process", definition: "W_t (or W_s) is a Wiener process (standard Brownian motion). dW_t is its increment.", nodeIds: ["phylum-4b","kingdom-5","phylum-5a","fw-5a-1","fw-6b-1"] },
      { label: "Work", definition: "In the fluctuation relation, W is work.", nodeIds: ["phylum-5b"] }
    ]
  },
  {
    group: "Shared symbols",
    id: "X-process",
    tex: "X_t",
    heading: "X_t",
    senses: [{
      definition: "A stochastic process, as in a stochastic differential equation dX_t = … dt + … dW_t. For the Storm Theory sense — “any coherent entity or persisting system” — see X_t (Storm Theory) above.",
      nodeIds: ["kingdom-5","phylum-5a","fw-5a-1","fw-6b-1"]
    }]
  },
  {
    group: "Shared symbols",
    id: "nabla",
    tex: "\\nabla",
    heading: "∇",
    senses: [{
      definition: "The gradient, or, with · or ×, the divergence or curl. |∇C| is listed in Further Derivations as the “Magnitude of spatial coherence gradient.”",
      source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
      nodeIds: ["phylum-1b","fw-1b-1","fw-1c-1","phylum-3b","fw-3b-1","kingdom-7","fw-7a-2","fw-7b-2"]
    }]
  },
  {
    group: "Shared symbols",
    id: "partial",
    tex: "\\partial",
    heading: "∂",
    senses: [{
      definition: "A partial derivative, as in ∂/∂t, ∂_t, or a spacetime derivative ∂_μ. Further Derivations lists ∂_t C as the “Time derivative of coherence field.”",
      source: "Further Derivations, Notation Table, Coherence Lagrangian & Variational Structure.",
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
    tex: "L, \\mathcal{L}",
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
      { label: "Minkowski metric", definition: "η_{μν} (written with Latin u, v in the Domain I node) is the Minkowski metric. Further Derivations lists η_{μν} as “Minkowski metric diag(−1,1,1,1).” That Storm use is in the metric construction, not as a standalone symbol in the taxonomy equations.", source: "Further Derivations, Notation Table, σ-Dependent Metric & Geometry.", nodeIds: ["fw-2a-1"] },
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
