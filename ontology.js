/* Storm Theory — Taxonomy of Ontology & Physics
   TAXONOMY_DATA is Kyle's original node text (titles, premises, equations, figures).
   It is not edited. Classification labels are applied in the app by node id.
*/

const TAXONOMY_DATA = {
      id: "root",
      rank: "PRE-PHYSICS ROOT",
      domainGroup: "root",
      title: "Taxonomy of Ontology & Physics",
      figures: "Foundational Metaphysics of Nature",
      equation: "State Evolution: Deterministic Map vs. Irreducible Stochasticity",
      premise: "Before equations or physical regimes can be formulated, physics rests on a primary ontological dichotomy: does the present state uniquely fix a single future trajectory, or is fundamental indeterminism built into the fabric of reality?",
      children: [
        {
          id: "domain-determinism",
          rank: "DOMAIN I",
          domainGroup: "determinism",
          title: "Determinism",
          figures: "Laplace, Newton, Lagrange, Hamilton, Maxwell, Einstein, Everett, Bohm, Bohr, Heisenberg, GRW, Sorkin, Nelson, Verlinde",
          equation: "Φₜ : S₀ → Sₜ (Unique Bijective Evolution)",
          premise: "Exact initial and boundary conditions uniquely fix all future and past states. Any apparent randomness or probability is strictly epistemic—reflecting observer ignorance of microstates rather than ontological chance.",
          children: [
            {
              id: "kingdom-1",
              rank: "KINGDOM 1",
              domainGroup: "determinism",
              title: "Classical Deterministic Mechanics & Fields",
              figures: "Isaac Newton, Joseph-Louis Lagrange, William Rowan Hamilton, James Clerk Maxwell",
              equation: "δS = δ∫ L(q, q̇, t) dt = 0",
              premise: "Continuous macroscopic systems evolving deterministically through phase space or field configurations under differential equations of motion.",
              children: [
                {
                  id: "phylum-1a",
                  rank: "PHYLUM 1A",
                  domainGroup: "determinism",
                  title: "Analytical & Newtonian Particle Mechanics",
                  figures: "Newton, Euler, Lagrange, Hamilton, Jacobi",
                  equation: "q̇ᵢ = ∂H/∂pᵢ ,  ṗᵢ = −∂H/∂qᵢ",
                  premise: "Point-mass and rigid-body dynamics governed by symplectic phase-space flows and least-action principles.",
                  children: [
                    {
                      id: "fw-1a-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Newtonian Vectorial Mechanics",
                      figures: "Isaac Newton (Principia, 1687)",
                      equation: "F = dp/dt = m(d²r/dt²)",
                      premise: "Force-based inertial trajectories in absolute Euclidean space and universal time.",
                      children: []
                    },
                    {
                      id: "fw-1a-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Lagrangian & Hamiltonian Mechanics",
                      figures: "Joseph-Louis Lagrange, William Rowan Hamilton, Carl Jacobi",
                      equation: "{f, g} = ∑ (∂f/∂qᵢ ∂g/∂pᵢ − ∂f/∂pᵢ ∂g/∂qᵢ)",
                      premise: "Variational action principles and canonical transformations on cotangent bundles and symplectic manifolds.",
                      children: []
                    },
                    {
                      id: "fw-1a-3",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Laplacean Celestial Mechanics & the Deterministic Ideal",
                      figures: "Pierre-Simon Laplace (Mécanique Céleste, 1799–1825; Philosophical Essay on Probabilities, 1814)",
                      equation: "An intelligence knowing all forces and positions at one instant could compute the entire past and future",
                      premise: "Systematic analytical treatment of the solar system demonstrating the predictive power of Newtonian–Lagrangian mechanics, together with the explicit philosophical statement that the present state uniquely fixes all future and past states.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-1b",
                  rank: "PHYLUM 1B",
                  domainGroup: "determinism",
                  title: "Continuum, Fluid & Deterministic Chaos",
                  figures: "Leonhard Euler, Claude-Louis Navier, George Gabriel Stokes, Henri Poincaré, Edward Lorenz",
                  equation: "ρ(∂u/∂t + u·∇u) = −∇p + μ∇²u + f",
                  premise: "Deterministic PDEs governing continuous media, where nonlinear coupling produces extreme sensitivity to initial conditions without breaking ontological determinism.",
                  children: [
                    {
                      id: "fw-1b-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Navier–Stokes Fluid Dynamics",
                      figures: "Euler, Navier, Stokes, Ludwig Prandtl",
                      equation: "∇·u = 0 ,  Du/Dt = −(1/ρ)∇p + ν∇²u",
                      premise: "Conservation of mass and momentum in continuous viscous and inviscid fluids.",
                      children: []
                    },
                    {
                      id: "fw-1b-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Deterministic Chaos & Nonlinear Dynamical Systems",
                      figures: "Henri Poincaré, Edward Lorenz, Mitchell Feigenbaum",
                      equation: "|δx(t)| ≈ |δx(0)| e^(λt)  (λ > 0)",
                      premise: "Aperiodic, unpredictable long-term behavior arising from strictly deterministic nonlinear equations via positive Lyapunov exponents.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-1c",
                  rank: "PHYLUM 1C",
                  domainGroup: "determinism",
                  title: "Classical Field Theory & Macroscopic Thermodynamics",
                  figures: "James Clerk Maxwell, Michael Faraday, Hendrik Lorentz, Sadi Carnot, Rudolf Clausius",
                  equation: "∂_μF^{μν} = μ₀J^ν ,  ∂_[α F_βγ] = 0",
                  premise: "Continuous local fields propagating at finite speed and deterministic macroscopic state-variable relations.",
                  children: [
                    {
                      id: "fw-1c-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Maxwellian Classical Electromagnetism",
                      figures: "Michael Faraday, James Clerk Maxwell, Oliver Heaviside",
                      equation: "∇×E = −∂B/∂t ,  ∇×B = μ₀J + μ₀ε₀∂E/∂t",
                      premise: "Unified electric and magnetic vector fields governed by local gauge-invariant wave equations.",
                      children: []
                    },
                    {
                      id: "fw-1c-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Classical Equilibrium Thermodynamics",
                      figures: "Sadi Carnot, Rudolf Clausius, Lord Kelvin, J. Willard Gibbs",
                      equation: "dU = T dS − P dV + ∑ μᵢ dNᵢ",
                      premise: "Deterministic phenomenological relations among macroscopic state variables (energy, entropy, temperature, pressure).",
                      children: []
                    }
                  ]
                }
              ]
            },
            {
              id: "kingdom-2",
              rank: "KINGDOM 2",
              domainGroup: "determinism",
              title: "Relativistic Spacetime & Block-Universe Geometry",
              figures: "Albert Einstein, Hermann Minkowski, Karl Schwarzschild, Roy Kerr, Roger Penrose",
              equation: "G_μν + Λg_μν = (8πG / c⁴) T_μν",
              premise: "Reality modeled as a four-dimensional geometric manifold where past, present, and future events coexist in an invariant causal structure.",
              children: [
                {
                  id: "phylum-2a",
                  rank: "PHYLUM 2A",
                  domainGroup: "determinism",
                  title: "Special Relativity & Flat Causal Geometry",
                  figures: "Albert Einstein (1905), Hermann Minkowski, Hendrik Lorentz, Henri Poincaré",
                  equation: "ds² = −c²dt² + dx² + dy² + dz²",
                  premise: "Invariance of the speed of light and physical laws across inertial frames in flat Minkowski spacetime.",
                  children: [
                    {
                      id: "fw-2a-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Minkowski Spacetime & Lorentz Covariance",
                      figures: "Hermann Minkowski, Albert Einstein",
                      equation: "x′^μ = Λ^μ_ν x^ν ,  η_μν Λ^μ_α Λ^ν_β = η_αβ",
                      premise: "Unification of space and time into a pseudo-Euclidean 4-manifold with strict light-cone causality.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-2b",
                  rank: "PHYLUM 2B",
                  domainGroup: "determinism",
                  title: "General Relativity & Dynamical Metric Geometry",
                  figures: "Albert Einstein (1915), David Hilbert, Karl Schwarzschild, Alexander Friedmann",
                  equation: "R_μν − ½Rg_μν + Λg_μν = (8πG/c⁴)T_μν",
                  premise: "Gravitation realized as spacetime curvature determined by stress-energy, evolving deterministically via Cauchy initial-value formulations.",
                  children: [
                    {
                      id: "fw-2b-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Einstein Field Equations & Geodesic Motion",
                      figures: "Albert Einstein, Tullio Levi-Civita, Marcel Grossmann",
                      equation: "d²x^μ/dτ² + Γ^μ_αβ (dxᵅ/dτ)(dxᵝ/dτ) = 0",
                      premise: "Free-falling matter follows extremal geodesics through curved pseudo-Riemannian spacetime.",
                      children: []
                    },
                    {
                      id: "fw-2b-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Relativistic Cosmology & Exact Black Hole Metrics",
                      figures: "Karl Schwarzschild, Roy Kerr, Alexander Friedmann, Georges Lemaître",
                      equation: "ds² = −dt² + a(t)²[dr²/(1−kr²) + r²dΩ²]",
                      premise: "Deterministic global solutions describing expanding cosmological spacetimes and stationary black hole horizons.",
                      children: []
                    }
                  ]
                }
              ]
            },
            {
              id: "kingdom-3",
              rank: "KINGDOM 3",
              domainGroup: "determinism",
              title: "Deterministic Quantum & Field Formulations",
              figures: "Erwin Schrödinger, Hugh Everett III, Louis de Broglie, David Bohm, Gerard ’t Hooft",
              equation: "iℏ ∂ₜ|Ψ⟩ = Ĥ|Ψ⟩",
              premise: "Interpretations and formulations of quantum theory that preserve strict mathematical determinism by rejecting fundamental wavefunction collapse.",
              children: [
                {
                  id: "phylum-3a",
                  rank: "PHYLUM 3A",
                  domainGroup: "determinism",
                  title: "Pure Unitary Wavefunction Realism",
                  figures: "Hugh Everett III (1957), Bryce DeWitt, David Deutsch, Sean Carroll",
                  equation: "|Ψ(t)⟩ = e^(−iĤt/ℏ)|Ψ(0)⟩",
                  premise: "The universal state vector evolves deterministically and unitarily at all times; apparent randomness is subjective self-location uncertainty across decohered branches.",
                  children: [
                    {
                      id: "fw-3a-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Everettian / Many-Worlds Interpretation (MWI)",
                      figures: "Hugh Everett III, Bryce DeWitt, David Wallace",
                      equation: "Û_total |ψ⟩_sys ⊗ |E₀⟩_env = ∑ cᵢ |ψᵢ⟩_sys ⊗ |Eᵢ⟩_env",
                      premise: "No collapse postulate exists; environmental decoherence branches the universal wavefunction into non-interfering classical worlds.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-3b",
                  rank: "PHYLUM 3B",
                  domainGroup: "determinism",
                  title: "Deterministic Hidden-Variable Theories",
                  figures: "Louis de Broglie (1927), David Bohm (1952), John Stewart Bell, Gerard ’t Hooft",
                  equation: "dqₖ/dt = (ℏ/mₖ) Im(∇ₖΨ / Ψ)",
                  premise: "Particles or fundamental degrees of freedom possess definite trajectories or states at all times, guided non-locally or superdeterministically.",
                  children: [
                    {
                      id: "fw-3b-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "de Broglie–Bohm Pilot-Wave Mechanics",
                      figures: "Louis de Broglie, David Bohm, Detlef Dürr, Sheldon Goldstein",
                      equation: "∂ρ/∂t + ∇·(ρv) = 0 ,  v = ∇S/m",
                      premise: "Actual point particles move along deterministic trajectories steered by the Schrödinger wavefunction via a non-local quantum potential.",
                      children: []
                    },
                    {
                      id: "fw-3b-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Superdeterminism & Cellular Automaton Models",
                      figures: "Gerard ’t Hooft, Sabine Hossenfelder, Tim Palmer",
                      equation: "P(λ | a, b) ≠ P(λ)",
                      premise: "Violates statistical independence so measurement settings and hidden variables share a deterministic cosmic past.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-3c",
                  rank: "PHYLUM 3C",
                  domainGroup: "determinism",
                  title: "Unitary Quantum Field Theory & Standard Model",
                  figures: "Paul Dirac, Richard Feynman, Julian Schwinger, Sin-Itiro Tomonaga, Steven Weinberg",
                  equation: "Z = ∫ 𝒟ϕ exp((i/ℏ) S[ϕ])",
                  premise: "Relativistic operator-valued fields and gauge symmetries governing fundamental interactions prior to measurement projection.",
                  children: [
                    {
                      id: "fw-3c-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Gauge Field Theories (QED, QCD & Electroweak)",
                      figures: "Chen-Ning Yang, Robert Mills, Richard Feynman, Murray Gell-Mann",
                      equation: "ℒ_YM = −¼ F^{μν}_a F^a_μν + ψ̄(iγ^μ D_μ − m)ψ",
                      premise: "Local SU(3) × SU(2) × U(1) gauge symmetries dictating strong, weak, and electromagnetic interactions.",
                      children: []
                    }
                  ]
                }
              ]
            },
            {
              id: "kingdom-4",
              rank: "KINGDOM 4",
              domainGroup: "determinism",
              title: "Fundamental Quantum Indeterminism",
              figures: "Max Born, Werner Heisenberg, Niels Bohr, John von Neumann, Ghirardi–Rimini–Weber",
              equation: "|ψ⟩ → P̂ᵢ|ψ⟩ / √⟨ψ|P̂ᵢ|ψ⟩",
              premise: "Deterministic unitary evolution with added collapse or stochastic terms. Particular existence remains given rather than contingent work against an ontic stochastic ground. The indeterminism is localized at measurement or inserted as an extra noise term; the background dynamics stay uniquely determined, so the openness is not a feature of the ground of Being.",
              children: [
                {
                  id: "phylum-4a",
                  rank: "PHYLUM 4A",
                  domainGroup: "determinism",
                  title: "Orthodox & Operational Collapse Formulations",
                  figures: "Niels Bohr, Werner Heisenberg, Max Born, John von Neumann",
                  equation: "P(aᵢ) = |⟨aᵢ|ψ⟩|²",
                  premise: "Wavefunctions encode probabilistic dispositions that actualize irreversibly into single classical outcomes upon measurement.",
                  children: [
                    {
                      id: "fw-4a-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Copenhagen & Von Neumann Projection Postulate",
                      figures: "Niels Bohr, Werner Heisenberg, Max Born, John von Neumann",
                      equation: "ρ̂ → ∑ P̂ᵢ ρ̂ P̂ᵢ",
                      premise: "Separates deterministic unitary evolution (Process 2) from non-deterministic measurement collapse (Process 1).",
                      children: []
                    },
                    {
                      id: "fw-4a-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "QBism & Relational Quantum Mechanics",
                      figures: "Christopher Fuchs, Rüdiger Schack, Carlo Rovelli",
                      equation: "P(Eⱼ) = ∑ P(Hᵢ) P(Eⱼ | Hᵢ)",
                      premise: "Treats quantum states as observer-relative degrees of belief or relational interaction events rather than objective global waves.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-4b",
                  rank: "PHYLUM 4B",
                  domainGroup: "determinism",
                  title: "Objective Collapse & Dynamical Reduction",
                  figures: "Giancarlo Ghirardi, Alberto Rimini, Tullio Weber, Philip Pearle, Roger Penrose, Lajos Diósi",
                  equation: "d|ψₜ⟩ = [−(i/ℏ)Ĥ dt + √γ (Â − ⟨Â⟩) dWₜ − ½γ(Â − ⟨Â⟩)² dt]|ψₜ⟩",
                  premise: "Modifies the Schrödinger equation directly with nonlinear stochastic noise terms that spontaneously localize macroscopic superpositions.",
                  children: [
                    {
                      id: "fw-4b-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "GRW & Continuous Spontaneous Localization (CSL)",
                      figures: "Ghirardi, Rimini, Weber (1986), Philip Pearle",
                      equation: "λ_macro ≈ N · λ_micro",
                      premise: "Individual particles undergo rare random spatial collapses, triggering rapid localization in macroscopic aggregates.",
                      children: []
                    },
                    {
                      id: "fw-4b-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Penrose–Diósi Gravitational Objective Reduction",
                      figures: "Roger Penrose, Lajos Diósi",
                      equation: "τ ≈ ℏ / E_G",
                      premise: "Quantum superpositions of distinct spacetime geometries become unstable and collapse non-deterministically at a gravitational self-energy threshold.",
                      children: []
                    }
                  ]
                }
              ]
            },
            {
              id: "kingdom-5",
              rank: "KINGDOM 5",
              domainGroup: "determinism",
              title: "Stochastic Processes & Non-Equilibrium Dynamics",
              figures: "Albert Einstein (1905 Brownian), Marian Smoluchowski, Paul Langevin, Norbert Wiener, Kiyosi Itô, Ilya Prigogine",
              equation: "dXₜ = μ(Xₜ, t) dt + σ(Xₜ, t) dWₜ",
              premise: "Frameworks modeling physical evolution via continuous or discrete random walks, Brownian motion, stochastic differential equations, and irreversible dissipation. Apparent randomness arises from unresolved degrees of freedom or from sensitive dependence; the underlying evolution remains uniquely fixed by initial data, so the indeterminism is epistemic rather than ontic. Particular entities remain passive or given once the microstate is specified.",
              children: [
                {
                  id: "phylum-5a",
                  rank: "PHYLUM 5A",
                  domainGroup: "determinism",
                  title: "Stochastic Calculus & Diffusion Dynamics",
                  figures: "Norbert Wiener, Kiyosi Itô, Ruslan Stratonovich, Paul Langevin",
                  equation: "(dWₜ)² = dt ,  df(Xₜ) = (∂ₜf + μ∂ₓf + ½σ²∂ₓ²f)dt + σ∂ₓf dWₜ",
                  premise: "Rigorous mathematical formulation of trajectories driven by non-differentiable white noise and martingale fluctuations.",
                  children: [
                    {
                      id: "fw-5a-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Itô & Stratonovich Stochastic Differential Equations",
                      figures: "Kiyosi Itô (1944), Ruslan Stratonovich, Bernt Øksendal",
                      equation: "Xₜ = X₀ + ∫₀ᵗ μ ds + ∫₀ᵗ σ dWₛ",
                      premise: "Models systems with intrinsic continuous random forcing where future paths form probability measures over path space.",
                      children: []
                    },
                    {
                      id: "fw-5a-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Langevin & Fokker–Planck Transport",
                      figures: "Paul Langevin, Adriaan Fokker, Max Planck, Marian Smoluchowski",
                      equation: "∂P/∂t = −∂ₓ(μP) + ∂ₓ²(DP)",
                      premise: "Connects single-particle stochastic trajectories with the deterministic evolution of probability density ensembles.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-5b",
                  rank: "PHYLUM 5B",
                  domainGroup: "determinism",
                  title: "Non-Equilibrium Statistical Physics & Irreversibility",
                  figures: "Ludwig Boltzmann, Ilya Prigogine, Christopher Jarzynski, Gavin Crooks",
                  equation: "⟨e^(−βW)⟩ = e^(−βΔF) ,  dS = dᵢS + dₑS (dᵢS ≥ 0)",
                  premise: "Far-from-equilibrium thermodynamics, dissipative self-organization, and stochastic entropy production breaking time-reversal symmetry.",
                  children: [
                    {
                      id: "fw-5b-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Dissipative Structures & Prigogine Irreversibility",
                      figures: "Ilya Prigogine, Lars Onsager",
                      equation: "σ = ∑ Jₖ Xₖ ≥ 0",
                      premise: "Treats microscopic indeterminism and entropy production as fundamental drivers of emergent order and the arrow of time.",
                      children: []
                    },
                    {
                      id: "fw-5b-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Stochastic Thermodynamics & Fluctuation Theorems",
                      figures: "Christopher Jarzynski, Gavin Crooks, Udo Seifert",
                      equation: "P(+ΔS) / P(−ΔS) = e^(ΔS/k_B)",
                      premise: "Extends thermodynamic laws to microscopic fluctuating trajectories where transient second-law violations occur probabilistically.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-5c",
                  rank: "PHYLUM 5C",
                  domainGroup: "determinism",
                  title: "Deterministic Chaos & Sensitive Dependence",
                  figures: "Edward Lorenz, Mitchell Feigenbaum, Henri Poincaré, Stephen Smale",
                  equation: "δx(t) ≈ δx(0) e^(λt)  (λ > 0)",
                  premise: "Fully deterministic nonlinear flows whose trajectories diverge exponentially from arbitrarily close initial conditions, producing complex, unpredictable behavior that remains ontologically fixed by the equations.",
                  children: [
                    {
                      id: "fw-5c-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Lorenz Systems & Strange Attractors",
                      figures: "Edward Lorenz (1963), David Ruelle, Floris Takens",
                      equation: "ẋ = σ(y − x),  ẏ = x(ρ − z) − y,  ż = xy − βz",
                      premise: "Low-dimensional deterministic ODEs that generate bounded but aperiodic trajectories on fractal attractors, illustrating the butterfly effect.",
                      children: []
                    },
                    {
                      id: "fw-5c-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Universality & Period-Doubling Routes to Chaos",
                      figures: "Mitchell Feigenbaum, Robert May",
                      equation: "δ ≈ 4.669…  (Feigenbaum constant)",
                      premise: "Deterministic discrete maps (logistic, etc.) that undergo successive period doublings and converge to chaotic regimes with universal scaling independent of microscopic details.",
                      children: []
                    }
                  ]
                }
              ]
            },
            {
              id: "kingdom-6",
              rank: "KINGDOM 6",
              domainGroup: "determinism",
              title: "Emergent & Stochastic Spacetime / Unification Programs",
              figures: "Rafael Sorkin, Edward Nelson, Erik Verlinde, Ted Jacobson, Wojciech Zurek",
              equation: "⟨N⟩ = ρ V ,  δQ = T dS",
              premise: "Spacetime, gravity, or quantum statistics emerge from discrete events, information, or diffusion, yet the being of particular entities (e.g., a star) remains passive or given by the underlying structure rather than contingent work against an ontic storm. The stochasticity governs the growth of the discrete substrate or the statistics of the micro-degrees of freedom; once that structure is fixed, particular existence is simply what the structure contains.",
              children: [
                {
                  id: "phylum-6a",
                  rank: "PHYLUM 6A",
                  domainGroup: "determinism",
                  title: "Discrete Stochastic Spacetime",
                  figures: "Rafael Sorkin, Luca Bombelli, Fay Dowker",
                  equation: "P(n) = (ρV)ⁿ e^(−ρV) / n!",
                  premise: "Replaces smooth continuous manifolds with fundamentally discrete, partially ordered events generated via a Lorentz-invariant Poisson stochastic process.",
                  children: [
                    {
                      id: "fw-6a-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Causal Set Theory",
                      figures: "Rafael Sorkin, Fay Dowker, David Rideout",
                      equation: "Order + Number = Geometry",
                      premise: "Spacetime grows sequentially through a stochastic birth process (classical sequential growth) preserving discrete causal order.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-6b",
                  rank: "PHYLUM 6B",
                  domainGroup: "determinism",
                  title: "Stochastic Quantization & Emergent Gravity",
                  figures: "Edward Nelson (1966), Giorgio Parisi, Yongshi Wu, Ted Jacobson, Erik Verlinde",
                  equation: "∂ϕ(x, τ)/∂τ = −δS[ϕ]/δϕ(x, τ) + η(x, τ)",
                  premise: "Derives quantum mechanics or gravitational field equations from underlying Brownian diffusion, stochastic processes, or thermodynamic entanglement.",
                  children: [
                    {
                      id: "fw-6b-1",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Nelson Stochastic Mechanics & Parisi–Wu Quantization",
                      figures: "Edward Nelson, Giorgio Parisi, Yongshi Wu",
                      equation: "dXₜ = b(Xₜ, t) dt + √(ℏ/m) dWₜ",
                      premise: "Recovers Schrödinger dynamics from conservative Markovian diffusion processes in configuration space.",
                      children: []
                    },
                    {
                      id: "fw-6b-3",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Liouville Quantum Gravity",
                      figures: "Alexander Polyakov (1981), Knizhnik–Polyakov–Zamolodchikov, Bertrand Duplantier, Scott Sheffield",
                      equation: "g_μν(x) = e^(2γϕ(x)) ĝ_μν(x)",
                      premise: "Generates a random two-dimensional metric by conformally rescaling a smooth reference metric with the fluctuating Liouville field, so that area and distance measures emerge as a fractal random geometry (Gaussian multiplicative chaos) with KPZ scaling. Its randomness is an equilibrium Euclidean probability measure over a fixed space of field configurations, not the ontic indeterminacy σ of Storm Theory; it presupposes a stable space of metrics yet supplies no coherence C or persistence τ = C/σ_local to maintain one, and so remains counterfeit indeterminism: functional integrals over an eternal metric manifold, with the storm itself excluded.",
                      children: []
                    },
                    {
                      id: "fw-6b-2",
                      rank: "FRAMEWORK",
                      domainGroup: "determinism",
                      title: "Thermodynamic & Entropic Gravity",
                      figures: "Ted Jacobson (1995), Erik Verlinde (2011), Thanu Padmanabhan",
                      equation: "F Δx = T ΔS  ⇒  G_μν = (8πG/c⁴)T_μν",
                      premise: "Interprets Einstein's equations as an emergent equation of state arising from horizon entropy and microscopic statistical degrees of freedom.",
                      children: []
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "domain-indeterminism",
          rank: "DOMAIN II",
          domainGroup: "indeterminism",
          title: "Indeterminism",
          figures: "Kyle R. Hudson (Storm Theory)",
          equation: "dX_t = (α X_t − β X_t³ + ∑ γ_i X_t^i) dt + σ X_t dW_t",
          premise: "The ground of Being is ontically stochastic (σ > 0 everywhere). Particular existence is contingent work of coherence against unbounded indeterminacy, not a passive given.",
          children: [
            {
              id: "kingdom-7",
              rank: "KINGDOM 7",
              domainGroup: "indeterminism",
              title: "Storm Ontology & Coherence Dynamics",
              figures: "Kyle R. Hudson (Storm Theory, 2026)",
              equation: "ℒ_coh = ½ ρ_C(σ, Ω) (∂_t C)² − [ (κ(σ)/2) |∇C|² − (α(σ, Ω)/2) C² + (β/4) C⁴ + μ(σ) C − λ(σ, Ω) ρ_F C + ℐ[C, ρ_F] ]",
              premise: "Being is ontically stochastic (σ > 0 everywhere). Particular existence is contingent work of coherence C against unbounded ontic indeterminacy; geometry, forces, and particles are emergent from coherence gradients and filament networks. No zero-noise universe exists.",
              children: [
                {
                  id: "phylum-7a",
                  rank: "PHYLUM 7A",
                  domainGroup: "indeterminism",
                  title: "Core Ontic Indeterminacy & the Storm Equation",
                  figures: "Kyle R. Hudson",
                  equation: "dX_t = (α X_t − β X_t³ + ∑ γ_i X_t^i) dt + σ X_t dW_t ; τ = C / σ_local",
                  premise: "The Storm Equation is the fundamental dynamical form. The stochastic term is the ground of Being; the drift term is local, contingent achievement of coherence. Persistence is an achievement, not a law. No perfectly deterministic system exists.",
                  children: [
                    {
                      id: "fw-7a-1",
                      rank: "FRAMEWORK",
                      domainGroup: "indeterminism",
                      title: "The Seven Axioms of Storm Theory",
                      figures: "Kyle R. Hudson",
                      equation: "σ > 0 everywhere ; C(X) > 0 ⇔ local self-maintenance ; τ(X) = C(X)/σ_local",
                      premise: "Axiom 1: Being is ontically stochastic. Axiom 2: Coherence is local and contingent. Axiom 3: Persistence is an achievement. Axiom 4: Collapse is loss of boundary regulation. Axiom 5: Stability generates attraction (∇C). Axiom 6: Extreme turbulence erases identity. Axiom 7: Agency belongs only to persons.",
                      children: []
                    },
                    {
                      id: "fw-7a-2",
                      rank: "FRAMEWORK",
                      domainGroup: "indeterminism",
                      title: "Coherence Lagrangian & Filament Dynamics",
                      figures: "Kyle R. Hudson",
                      equation: "ℒ_coh = ½ ρ_C (∂_t C)² − [κ(σ)/2 |∇C|² + V(C;σ,Ω) − λ ρ_F C + 𝒥]",
                      premise: "Variational principle governing coherence networks. Filaments are fundamental persistent structures (paths of least σ-shear); particles are scale-local knots or traffic jams in the filament web. Wavefunctions are geometric projections of coherence distributions.",
                      children: []
                    }
                  ]
                },
                {
                  id: "phylum-7b",
                  rank: "PHYLUM 7B",
                  domainGroup: "indeterminism",
                  title: "Emergent Geometry, Soft Cores & the End of Singularities",
                  figures: "Kyle R. Hudson",
                  equation: "G_μν(g^(σ)) + (σ / C) dW_μν = 8π T_μν + 𝒪(σ²/C²) ; Φ = C_env / (C_env + σ)",
                  premise: "Geometry is a fourth-order emergent category. The σ-dependent metric is weighted by the suppression factor Φ. High-coherence limit recovers classical GR exactly. Low-coherence limit: curvature invariants annihilate to zero (soft cores) rather than diverge. Singularities are impossible.",
                  children: [
                    {
                      id: "fw-7b-1",
                      rank: "FRAMEWORK",
                      domainGroup: "indeterminism",
                      title: "σ-Einstein Field Equation & Metric Regularity",
                      figures: "Kyle R. Hudson",
                      equation: "G_μν(g^(σ)) + σ dW_μν / C = 8π T_μν + 𝒪(σ²/C²) ; lim_{C→0} K = 0",
                      premise: "Direct variational projection of the Storm Equation and Coherence Lagrangian onto the gravitational sector. All curvature invariants remain finite for C > 0 and annihilate as C → 0. Replaces GR singularities with soft-core dissolution regions.",
                      children: []
                    },
                    {
                      id: "fw-7b-2",
                      rank: "FRAMEWORK",
                      domainGroup: "indeterminism",
                      title: "Coherence-Gradient Gravitation & Cosmology",
                      figures: "Kyle R. Hudson",
                      equation: "F = −m ∇Φ_coh + F_stoch ; Φ_coh = Φ_N · Φ(C_env, σ)",
                      premise: "Gravity is migration of identity toward higher coherence density, not spacetime curvature. Coherence-dependent Friedmann dynamics resolve vacuum energy and fine-tuning without ad-hoc Λ. Redshift as loss of persistence through σ-gradients.",
                      children: []
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    };

    /**
     * =========================================================================
     * 2. APPLICATION STATE & DOM REFERENCES
     * =========================================================================
     */

/* Taxonomy interaction: layout, pan/zoom, inspector, outline, keyboard.
   Node titles, premises, equations, and figures are Kyle's and are not edited here.
   Kingdoms 4–6 are marked as counterfeit indeterminism by id only. */

const EQUATION_TEX = {
  "fw-1b-2": "|\\delta x(t)| \\approx |\\delta x(0)|\\, e^{\\lambda t} \\quad (\\lambda > 0)",
  "phylum-1c": "\\partial_\\mu F^{\\mu\\nu} = \\mu_0 J^\\nu,\\quad \\partial_{[\\alpha} F_{\\beta\\gamma]} = 0",
  "fw-2a-1": "x^{\\prime\\mu} = \\Lambda^\\mu_{\\,\\nu} x^\\nu,\\quad \\eta_{\\mu\\nu}\\Lambda^\\mu_{\\alpha}\\Lambda^\\nu_{\\beta} = \\eta_{\\alpha\\beta}",
  "fw-2b-1": "d^2 x^\\mu/d\\tau^2 + \\Gamma^\\mu_{\\alpha\\beta}\\,(dx^\\alpha/d\\tau)(dx^\\beta/d\\tau) = 0",
  "phylum-3a": "|\\Psi(t)\\rangle = e^{-i\\hat{H}t/\\hbar}\\,|\\Psi(0)\\rangle",
  "fw-3a-1": "\\begin{aligned}&\\hat{U}_{\\mathrm{total}}|\\psi\\rangle_{\\mathrm{sys}}\\otimes|E_0\\rangle_{\\mathrm{env}} \\\\&\\quad = \\sum c_i |\\psi_i\\rangle_{\\mathrm{sys}}\\otimes|E_i\\rangle_{\\mathrm{env}}\\end{aligned}",
  "fw-3c-1": "\\mathcal{L}_{\\mathrm{YM}} = -\\tfrac{1}{4} F^{\\mu\\nu}_a F^a_{\\mu\\nu} + \\bar{\\psi}(i\\gamma^\\mu D_\\mu - m)\\psi",
  "fw-4b-1": "\\lambda_{\\mathrm{macro}} \\approx N \\cdot \\lambda_{\\mathrm{micro}}",
  "fw-4b-2": "\\tau \\approx \\hbar / E_G",
  "phylum-5b": "\\begin{aligned}\\langle e^{-\\beta W}\\rangle &= e^{-\\beta\\Delta F}, \\\\dS &= d_i S + d_e S \\quad (d_i S \\ge 0)\\end{aligned}",
  "fw-5b-2": "P(+\\Delta S)/P(-\\Delta S) = e^{\\Delta S/k_{\\mathrm{B}}}",
  "phylum-5c": "\\delta x(t) \\approx \\delta x(0)\\, e^{\\lambda t} \\quad (\\lambda > 0)",
  "phylum-6a": "P(n) = (\\rho V)^n e^{-\\rho V}/n!",
  "domain-indeterminism": "dX_{t}=\\left(\\alpha X_{t}-\\beta X_{t}^{3}+\\sum_{i=1}^{n}\\gamma_{i}X_{t}^{i}\\right)dt+\\sigma X_{t}\\,dW_{t}",
  "kingdom-7": "\\begin{aligned}\\mathcal{L}_{\\mathrm{coh}} &= \\tfrac{1}{2} \\rho_C(\\sigma,\\Omega)\\,(\\partial_t C)^{2} \\\\&\\quad -\\bigl[(\\kappa(\\sigma)/2)\\,|\\nabla C|^{2} \\\\&\\qquad - (\\alpha(\\sigma,\\Omega)/2)\\,C^{2} \\\\&\\qquad + (\\beta/4)\\,C^{4} + \\mu(\\sigma)\\,C \\\\&\\qquad - \\lambda(\\sigma,\\Omega)\\,\\rho_F C \\\\&\\qquad + \\mathcal{I}[C,\\rho_F]\\bigr]\\end{aligned}",
  "phylum-7a": "dX_{t}=\\left(\\alpha X_{t}-\\beta X_{t}^{3}+\\sum_{i=1}^{n}\\gamma_{i}X_{t}^{i}\\right)dt+\\sigma X_{t}\\,dW_{t};\\quad \\tau = C/\\sigma_{\\mathrm{local}}",
  "fw-7a-1": "\\begin{aligned}&\\sigma > 0\\text{ everywhere}; \\\\&C(X) > 0 \\iff \\\\&\\quad\\text{local self-maintenance}; \\\\&\\tau(X) = C(X)/\\sigma_{\\mathrm{local}}\\end{aligned}",
  "fw-7a-2": "\\begin{aligned}\\mathcal{L}_{\\mathrm{coh}} &= \\tfrac{1}{2} \\rho_C (\\partial_t C)^{2} \\\\&\\quad -\\bigl[\\kappa(\\sigma)/2\\,|\\nabla C|^{2} + V(C;\\sigma,\\Omega) \\\\&\\qquad - \\lambda \\rho_F C + \\mathcal{J}\\bigr]\\end{aligned}",
  "phylum-7b": "\\begin{aligned}&G_{\\mu\\nu}(g^{(\\sigma)}) + (\\sigma/C)\\,dW_{\\mu\\nu} \\\\&\\quad = 8\\pi T_{\\mu\\nu} + \\mathcal{O}(\\sigma^2/C^2); \\\\&\\Phi = C_{\\mathrm{env}}/(C_{\\mathrm{env}}+\\sigma)\\end{aligned}",
  "fw-7b-1": "\\begin{aligned}&G_{\\mu\\nu}(g^{(\\sigma)}) + \\sigma\\,dW_{\\mu\\nu}/C \\\\&\\quad = 8\\pi T_{\\mu\\nu} + \\mathcal{O}(\\sigma^2/C^2); \\\\&\\lim_{C\\to 0} K = 0\\end{aligned}",
  "fw-7b-2": "\\begin{aligned}F &= -m\\nabla\\Phi_{\\mathrm{coh}} + F_{\\mathrm{stoch}}; \\\\\\Phi_{\\mathrm{coh}} &= \\Phi_{\\mathrm{N}}\\cdot\\Phi(C_{\\mathrm{env}},\\sigma)\\end{aligned}",
  "domain-determinism": "\\Phi_t : S_0 \\to S_t \\quad (\\text{Unique Bijective Evolution})",
  "kingdom-1": "\\delta S = \\delta\\int L(q, \\dot{q}, t)\\,dt = 0",
  "phylum-1a": "\\dot{q}_i = \\partial H/\\partial p_i,\\quad \\dot{p}_i = -\\partial H/\\partial q_i",
  "fw-1a-1": "F = dp/dt = m(d^2 r/dt^2)",
  "fw-1a-2": "\\{f, g\\} = \\sum \\bigl(\\partial f/\\partial q_i\\,\\partial g/\\partial p_i - \\partial f/\\partial p_i\\,\\partial g/\\partial q_i\\bigr)",
  "phylum-1b": "\\rho(\\partial u/\\partial t + u\\cdot\\nabla u) = -\\nabla p + \\mu\\nabla^2 u + f",
  "fw-1b-1": "\\nabla\\cdot u = 0,\\quad Du/Dt = -(1/\\rho)\\nabla p + \\nu\\nabla^2 u",
  "fw-1c-1": "\\nabla\\times E = -\\partial B/\\partial t,\\quad \\nabla\\times B = \\mu_0 J + \\mu_0\\varepsilon_0\\partial E/\\partial t",
  "fw-1c-2": "dU = T\\,dS - P\\,dV + \\sum \\mu_i\\,dN_i",
  "kingdom-2": "G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = (8\\pi G / c^4)\\, T_{\\mu\\nu}",
  "phylum-2a": "ds^2 = -c^2 dt^2 + dx^2 + dy^2 + dz^2",
  "phylum-2b": "R_{\\mu\\nu} - \\tfrac{1}{2} R g_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = (8\\pi G/c^4)T_{\\mu\\nu}",
  "fw-2b-2": "ds^2 = -dt^2 + a(t)^2\\bigl[dr^2/(1-kr^2) + r^2 d\\Omega^2\\bigr]",
  "kingdom-3": "i\\hbar\\,\\partial_t|\\Psi\\rangle = \\hat{H}|\\Psi\\rangle",
  "phylum-3b": "dq_k/dt = (\\hbar/m_k)\\,\\mathrm{Im}(\\nabla_k\\Psi / \\Psi)",
  "fw-3b-1": "\\partial\\rho/\\partial t + \\nabla\\cdot(\\rho v) = 0,\\quad v = \\nabla S/m",
  "fw-3b-2": "P(\\lambda \\mid a, b) \\ne P(\\lambda)",
  "phylum-3c": "Z = \\int \\mathcal{D}\\phi\\,\\exp((i/\\hbar)\\,S[\\phi])",
  "kingdom-4": "|\\psi\\rangle \\to \\hat{P}_i|\\psi\\rangle / \\sqrt{\\langle\\psi|\\hat{P}_i|\\psi\\rangle}",
  "phylum-4a": "P(a_i) = |\\langle a_i|\\psi\\rangle|^2",
  "fw-4a-1": "\\hat{\\rho} \\to \\sum \\hat{P}_i\\,\\hat{\\rho}\\,\\hat{P}_i",
  "fw-4a-2": "P(E_j) = \\sum P(H_i)\\,P(E_j \\mid H_i)",
  "phylum-4b": "d|\\psi_t\\rangle = \\Bigl[-(i/\\hbar)\\hat{H}\\,dt + \\sqrt{\\gamma}\\,(\\hat{A}-\\langle\\hat{A}\\rangle)\\,dW_t - \\tfrac{1}{2}\\gamma(\\hat{A}-\\langle\\hat{A}\\rangle)^2 dt\\Bigr]|\\psi_t\\rangle",
  "kingdom-5": "dX_t = \\mu(X_t, t)\\,dt + \\sigma(X_t, t)\\,dW_t",
  "phylum-5a": "\\begin{aligned}(dW_t)^2 &= dt, \\\\ df(X_t) &= (\\partial_t f + \\mu\\partial_x f + \\tfrac{1}{2}\\sigma^2\\partial_x^2 f)\\,dt + \\sigma\\partial_x f\\,dW_t\\end{aligned}",
  "fw-5a-1": "X_t = X_0 + \\int_0^t \\mu\\,ds + \\int_0^t \\sigma\\,dW_s",
  "fw-5a-2": "\\partial P/\\partial t = -\\partial_x(\\mu P) + \\partial_x^2(DP)",
  "fw-5b-1": "\\sigma = \\sum J_k X_k \\ge 0",
  "fw-5c-1": "\\dot{x} = \\sigma(y-x),\\quad \\dot{y} = x(\\rho-z)-y,\\quad \\dot{z} = xy-\\beta z",
  "fw-5c-2": "\\delta \\approx 4.669\\ldots \\quad (\\text{Feigenbaum constant})",
  "kingdom-6": "\\langle N\\rangle = \\rho V,\\quad \\delta Q = T\\,dS",
  "fw-6a-1": "\\text{Order} + \\text{Number} = \\text{Geometry}",
  "phylum-6b": "\\partial\\phi(x,\\tau)/\\partial\\tau = -\\delta S[\\phi]/\\delta\\phi(x,\\tau) + \\eta(x,\\tau)",
  "fw-6b-1": "dX_t = b(X_t, t)\\,dt + \\sqrt{\\hbar/m}\\,dW_t",
  "fw-6b-3": "g_{\\mu\\nu}(x) = e^{2\\gamma\\phi(x)}\\hat{g}_{\\mu\\nu}(x)",
  "fw-6b-2": "F\\,\\Delta x = T\\,\\Delta S \\quad\\Rightarrow\\quad G_{\\mu\\nu} = (8\\pi G/c^4)T_{\\mu\\nu}",
};
const COUNTERFEIT_KINGDOM_IDS = ["kingdom-4", "kingdom-5", "kingdom-6"];

const state = {
  expandedIds: new Set(["root", "domain-determinism", "domain-indeterminism"]),
  selectedId: "root",
  searchQuery: "",
  matchedIds: new Set(),
  scale: 0.8,
  panX: 40,
  panY: 40,
  isPanning: false,
  panStartX: 0,
  panStartY: 0,
  measuredHeights: new Map(),
  layoutNodes: new Map(),
  layoutLinks: [],
  counterfeitIds: new Set(),
  kingdomCounterfeitIds: new Set(COUNTERFEIT_KINGDOM_IDS)
};

const CARD_WIDTH = 340;
const HORIZONTAL_GAP = 94;
const VERTICAL_GAP = 22;
const CANVAS_PADDING = 120;

const MIN_CARD_EQ_PX = 13;
const MIN_INSPECTOR_EQ_PX = 14;

function isMultilineTex(tex) {
  return /\\\\|\\begin\{(?:aligned|align|gather|gathered|array|cases|split|multline)/.test(
    String(tex || "")
  );
}

function unconstrainedMathWidth(eqEl) {
  const katexEl = eqEl.querySelector(".katex");
  const html = eqEl.querySelector(".katex-html") || katexEl;
  if (!html) return 0;
  const nodes = [html, katexEl].filter(Boolean);
  const saved = nodes.map((node) => ({
    node,
    maxWidth: node.style.maxWidth,
    overflow: node.style.overflow
  }));
  nodes.forEach((node) => {
    node.style.maxWidth = "none";
    node.style.overflow = "visible";
  });
  let w = 0;
  nodes.forEach((node) => {
    w = Math.max(w, node.scrollWidth || 0);
  });
  saved.forEach(({ node, maxWidth, overflow }) => {
    node.style.maxWidth = maxWidth;
    node.style.overflow = overflow;
  });
  return w;
}

function equationAvailWidth(eqEl) {
  const style = window.getComputedStyle(eqEl);
  const pad =
    (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
  return eqEl.clientWidth - pad;
}

function treeCardWidth() {
  return state.treeCardWidth || CARD_WIDTH;
}

function texForEquationEl(el) {
  const card = el.closest(".taxon-card");
  if (card && card.dataset.nodeId) return EQUATION_TEX[card.dataset.nodeId] || "";
  if (el.id === "inspector-equation") return EQUATION_TEX[state.selectedId] || "";
  return "";
}

function fitTypesetEquation(el) {
  if (!el || !el.classList.contains("is-typeset")) return;
  const katexEl = el.querySelector(".katex");
  if (!katexEl) return;

  katexEl.style.fontSize = "";
  const avail = equationAvailWidth(el);
  if (avail <= 0) return;

  if (isMultilineTex(texForEquationEl(el))) return;

  const need = unconstrainedMathWidth(el);
  if (need <= avail + 0.5) return;

  const basePx = parseFloat(window.getComputedStyle(katexEl).fontSize);
  if (!basePx) return;
  const target = Math.max(0, avail - 2);
  let scale = target / need;
  if (el.id !== "inspector-equation") {
    scale = Math.max(MIN_CARD_EQ_PX / basePx, scale);
  }
  if (scale >= 0.999) return;
  katexEl.style.fontSize = basePx * scale + "px";
}

function fitAllTypesetEquations() {
  document
    .querySelectorAll(".card-equation.is-typeset, #inspector-equation.is-typeset")
    .forEach(fitTypesetEquation);
}

let lateFitTimer = null;
function scheduleEquationFits() {
  requestAnimationFrame(() => {
    fitAllTypesetEquations();
    requestAnimationFrame(fitAllTypesetEquations);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitAllTypesetEquations);
  }
  if (lateFitTimer) clearTimeout(lateFitTimer);
  lateFitTimer = setTimeout(fitAllTypesetEquations, 400);
}

function renderEquation(el, node, fontPx, opts) {
  const tex = EQUATION_TEX[node.id];
  const display = !opts || opts.display !== false;
  const flushLeft = !opts || opts.fleqn !== false;
  el.classList.toggle("is-typeset", !!tex);
  if (!tex || typeof katex === "undefined") {
    el.textContent = node.equation;
    return;
  }
  if (fontPx) el.style.fontSize = `${fontPx}px`;
  try {
    katex.render(tex, el, {
      throwOnError: false,
      displayMode: display,
      output: "html",
      strict: "ignore",
      trust: false,
      maxSize: 24,
      fleqn: flushLeft
    });
    if (el.isConnected) {
      requestAnimationFrame(() => fitTypesetEquation(el));
    }
  } catch (err) {
    el.classList.remove("is-typeset");
    el.textContent = node.equation;
  }
}

const viewportEl = document.getElementById("viewport");
const worldEl = document.getElementById("world");
const svgEl = document.getElementById("connector-svg");
const nodesLayerEl = document.getElementById("nodes-layer");
const zoomReadoutEl = document.getElementById("zoom-readout");
const toastEl = document.getElementById("toast-banner");
const searchInputEl = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("btn-clear-search");
const searchMatchPillEl = document.getElementById("search-match-pill");
const inspectorEl = document.getElementById("inspector");
const inspectorRankBadgeEl = document.getElementById("inspector-rank-badge");
const inspectorTitleEl = document.getElementById("inspector-title");
const inspectorLineageEl = document.getElementById("inspector-lineage");
const inspectorEquationEl = document.getElementById("inspector-equation");
const inspectorFiguresEl = document.getElementById("inspector-figures");
const inspectorPremiseEl = document.getElementById("inspector-premise");
const inspectorToggleBtn = document.getElementById("btn-inspector-toggle");
const inspectorChildCountEl = document.getElementById("inspector-child-count");
const inspectorCounterfeitEl = document.getElementById("inspector-counterfeit");
const mobileOutlineEl = document.getElementById("mobile-outline");
const printOutlineEl = document.getElementById("print-outline");

let toastTimeout = null;
let reduceMotion = false;

function collectIds(node, acc) {
  acc.add(node.id);
  (node.children || []).forEach((child) => collectIds(child, acc));
  return acc;
}

function initCounterfeitSet() {
  state.counterfeitIds = new Set();
  COUNTERFEIT_KINGDOM_IDS.forEach((id) => {
    const node = findNodeById(TAXONOMY_DATA, id);
    if (node) collectIds(node, state.counterfeitIds);
  });
}

function isCounterfeitKingdom(node) {
  return state.kingdomCounterfeitIds.has(node.id);
}

function isCounterfeitLine(node) {
  return state.counterfeitIds.has(node.id);
}

function themeFor(node) {
  if (node.domainGroup === "indeterminism") {
    return { group: "indeterminism", connector: "#c4a574", connectorOpacity: "0.7" };
  }
  if (node.domainGroup === "determinism") {
    if (isCounterfeitLine(node)) {
      return { group: "determinism", connector: "#a89880", connectorOpacity: "0.55", dashed: true };
    }
    return { group: "determinism", connector: "#6b6b6b", connectorOpacity: "0.55" };
  }
  return { group: "root", connector: "#d9d2c5", connectorOpacity: "0.65" };
}

function showToast(message) {
  try {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  } catch (err) {
    /* ignore */
  }
}

function copyTextToClipboard(text, successLabel) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successLabel),
        () => fallbackExecCopy(text, successLabel)
      );
    } else {
      fallbackExecCopy(text, successLabel);
    }
  } catch (err) {
    fallbackExecCopy(text, successLabel);
  }
}

function fallbackExecCopy(text, successLabel) {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const successful = document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast(successful ? successLabel : "Unable to copy automatically; please select text manually.");
  } catch (err) {
    showToast("Unable to copy automatically; please select text manually.");
  }
}

function findNodeById(node, targetId) {
  if (!node) return null;
  if (node.id === targetId) return node;
  for (const child of node.children || []) {
    const found = findNodeById(child, targetId);
    if (found) return found;
  }
  return null;
}

function getLineagePath(node, targetId, currentPath = []) {
  const nextPath = [...currentPath, node];
  if (node.id === targetId) return nextPath;
  for (const child of node.children || []) {
    const result = getLineagePath(child, targetId, nextPath);
    if (result) return result;
  }
  return null;
}

function findParent(node, targetId, parent = null) {
  if (node.id === targetId) return parent;
  for (const child of node.children || []) {
    const found = findParent(child, targetId, node);
    if (found !== undefined && found !== null) return found;
    if (found === null && child.id === targetId) return node;
  }
  return undefined;
}

function collectAllExpandableIds(node, acc = []) {
  if (node.children && node.children.length > 0) {
    acc.push(node.id);
    node.children.forEach((child) => collectAllExpandableIds(child, acc));
  }
  return acc;
}

function applySearchFilter(query) {
  const trimmed = query.trim().toLowerCase();
  state.searchQuery = trimmed;
  state.matchedIds.clear();

  if (!trimmed) {
    clearSearchBtn.classList.add("hidden");
    searchMatchPillEl.classList.add("hidden");
    renderTaxonomy();
    renderMobileOutline();
    return;
  }

  clearSearchBtn.classList.remove("hidden");

  function searchWalk(node, ancestors) {
    const haystack = [node.rank, node.title, node.figures, node.equation, node.premise]
      .join(" ")
      .toLowerCase();
    if (haystack.includes(trimmed)) {
      state.matchedIds.add(node.id);
      ancestors.forEach((ancId) => state.expandedIds.add(ancId));
    }
    (node.children || []).forEach((child) => searchWalk(child, [...ancestors, node.id]));
  }

  searchWalk(TAXONOMY_DATA, []);
  searchMatchPillEl.textContent =
    state.matchedIds.size === 0
      ? "No matches"
      : `${state.matchedIds.size} ${state.matchedIds.size === 1 ? "match" : "matches"}`;
  searchMatchPillEl.classList.remove("hidden");
  renderTaxonomy();
  renderMobileOutline();
}

function getVisibleSubtree(node) {
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  const isExpanded = hasChildren && state.expandedIds.has(node.id);
  return {
    node,
    hasChildren,
    isExpanded,
    visibleChildren: isExpanded ? node.children.map(getVisibleSubtree) : []
  };
}

function neededCardWidthFor(cardEl) {
  const eq = cardEl.querySelector(".card-equation.is-typeset");
  if (!eq) return CARD_WIDTH;
  const katexEl = eq.querySelector(".katex");
  if (!katexEl) return CARD_WIDTH;
  const natural = unconstrainedMathWidth(eq);
  const avail = equationAvailWidth(eq);
  const chrome = cardEl.offsetWidth - avail;
  const tex = EQUATION_TEX[cardEl.dataset.nodeId] || "";
  if (isMultilineTex(tex)) {
    return Math.max(CARD_WIDTH, Math.ceil(natural + chrome + 4));
  }
  if (natural <= avail + 0.5) return CARD_WIDTH;
  const basePx = parseFloat(window.getComputedStyle(katexEl).fontSize) || 16.875;
  const widthAtMin = natural * (MIN_CARD_EQ_PX / basePx);
  return Math.max(CARD_WIDTH, Math.ceil(widthAtMin + chrome + 4));
}

function measureAllVisibleNodes(subtree) {
  const tempContainer = document.createElement("div");
  tempContainer.style.position = "absolute";
  tempContainer.style.visibility = "hidden";
  tempContainer.style.pointerEvents = "none";
  tempContainer.style.left = "-99999px";
  tempContainer.style.top = "0";
  document.body.appendChild(tempContainer);

  state.measuredWidths = new Map();
  let colWidth = CARD_WIDTH;
  const queue = [subtree];
  while (queue.length > 0) {
    const current = queue.shift();
    const cardEl = buildCardElement(current.node, current.hasChildren, current.isExpanded, false);
    tempContainer.appendChild(cardEl);
    const needW = neededCardWidthFor(cardEl);
    state.measuredWidths.set(current.node.id, needW);
    if (needW > colWidth) colWidth = needW;
    current.visibleChildren.forEach((ch) => queue.push(ch));
  }

  state.treeCardWidth = colWidth;

  // Remeasure heights at the column width the layout will actually use.
  tempContainer.querySelectorAll(".taxon-card").forEach((cardEl) => {
    cardEl.style.width = `${colWidth}px`;
    cardEl.style.minWidth = `${colWidth}px`;
    cardEl.style.maxWidth = `${colWidth}px`;
    const measuredHeight = Math.max(108, Math.ceil(cardEl.getBoundingClientRect().height));
    state.measuredHeights.set(cardEl.dataset.nodeId, measuredHeight);
  });

  document.body.removeChild(tempContainer);
}

function computeTreeLayout(subtree, depth = 0, topOffset = 0) {
  const nodeId = subtree.node.id;
  const nodeHeight = state.measuredHeights.get(nodeId) || 116;
  const colW = treeCardWidth();
  const x = depth * (colW + HORIZONTAL_GAP);

  if (subtree.visibleChildren.length === 0) {
    const pos = {
      node: subtree.node,
      hasChildren: subtree.hasChildren,
      isExpanded: subtree.isExpanded,
      x,
      y: topOffset,
      width: colW,
      height: nodeHeight,
      subtreeTop: topOffset,
      subtreeBottom: topOffset + nodeHeight
    };
    state.layoutNodes.set(nodeId, pos);
    return { pos, subtreeTop: topOffset, subtreeBottom: topOffset + nodeHeight };
  }

  let cursorY = topOffset;
  const childLayouts = [];
  subtree.visibleChildren.forEach((childSubtree) => {
    const childResult = computeTreeLayout(childSubtree, depth + 1, cursorY);
    childLayouts.push(childResult);
    cursorY = childResult.subtreeBottom + VERTICAL_GAP;
  });

  const childrenSpanTop = childLayouts[0].subtreeTop;
  const childrenSpanBottom = childLayouts[childLayouts.length - 1].subtreeBottom;
  const childrenCenterY = (childrenSpanTop + childrenSpanBottom) / 2;
  const centeredY = Math.max(topOffset, childrenCenterY - nodeHeight / 2);

  childLayouts.forEach((childRes) => {
    state.layoutLinks.push({
      parent: { node: subtree.node, x, y: centeredY, width: colW, height: nodeHeight },
      child: childRes.pos
    });
  });

  const pos = {
    node: subtree.node,
    hasChildren: subtree.hasChildren,
    isExpanded: subtree.isExpanded,
    x,
    y: centeredY,
    width: colW,
    height: nodeHeight,
    subtreeTop: Math.min(topOffset, centeredY),
    subtreeBottom: Math.max(childrenSpanBottom, centeredY + nodeHeight)
  };
  state.layoutNodes.set(nodeId, pos);
  return { pos, subtreeTop: pos.subtreeTop, subtreeBottom: pos.subtreeBottom };
}

function buildCardElement(node, hasChildren, isExpanded, isInteractive = true) {
  const isSelected = state.selectedId === node.id;
  const isSearchMatch = state.searchQuery.length > 0 && state.matchedIds.has(node.id);
  const isDimmed = state.searchQuery.length > 0 && !isSearchMatch;
  const theme = themeFor(node);

  const card = document.createElement("div");
  card.dataset.nodeId = node.id;
  const width = treeCardWidth();
  card.style.width = `${width}px`;
  card.style.minWidth = `${width}px`;
  card.style.maxWidth = `${width}px`;
  card.className = "taxon-card selectable-text";
  card.classList.add(theme.group);
  if (hasChildren) card.classList.add("has-children");
  if (isSelected) card.classList.add("is-selected");
  if (isSearchMatch) card.classList.add("is-match");
  if (isDimmed) card.classList.add("is-dimmed");
  if (isCounterfeitKingdom(node)) card.classList.add("counterfeit");
  else if (isCounterfeitLine(node)) card.classList.add("counterfeit-line");

  if (isInteractive) {
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute(
      "aria-label",
      `${node.rank}: ${node.title}${isCounterfeitKingdom(node) ? ". Counterfeit indeterminism" : ""}`
    );
    if (isSelected) card.setAttribute("aria-current", "true");
  }

  const stripe = document.createElement("div");
  stripe.className = "stripe";
  stripe.setAttribute("aria-hidden", "true");
  card.appendChild(stripe);

  const body = document.createElement("div");
  body.className = "card-body selectable-text";

  const topRow = document.createElement("div");
  topRow.className = "card-top";

  const badge = document.createElement("span");
  badge.className = "rank-badge";
  badge.textContent = node.rank;
  topRow.appendChild(badge);

  if (hasChildren) {
    const countLabel = document.createElement("span");
    countLabel.className = "branch-count";
    countLabel.textContent = `${node.children.length} ${node.children.length === 1 ? "branch" : "branches"}`;
    topRow.appendChild(countLabel);
  }
  body.appendChild(topRow);

  const titleEl = document.createElement("a");
  titleEl.className = "card-title card-title-link";
  titleEl.href = `ontology/${encodeURIComponent(node.id)}/`;
  titleEl.textContent = node.title;
  titleEl.title = "Open the node page";
  body.appendChild(titleEl);

  if (isCounterfeitKingdom(node)) {
    const label = document.createElement("div");
    label.className = "counterfeit-label";
    label.textContent = "Counterfeit indeterminism";
    body.appendChild(label);
  }

  const eqBox = document.createElement("div");
  eqBox.className = "card-equation font-math";
  renderEquation(eqBox, node, null, { display: true, fleqn: false });
  body.appendChild(eqBox);

  const figuresEl = document.createElement("div");
  figuresEl.className = "card-figures";
  const figPrefix = document.createElement("span");
  figPrefix.className = "prefix";
  figPrefix.textContent = "Key Figures: ";
  const figText = document.createElement("span");
  figText.textContent = node.figures;
  figuresEl.appendChild(figPrefix);
  figuresEl.appendChild(figText);
  body.appendChild(figuresEl);

  card.appendChild(body);

  if (isInteractive) {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".branch-toggle-btn")) return;
      if (e.target.closest("a.card-title-link")) return;
      if (pointerGesture && pointerGesture.panned) return;
      const selection = window.getSelection ? window.getSelection().toString() : "";
      if (selection && selection.trim().length > 0) return;
      selectNode(node.id, { zoom: "click" });
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.classList.contains("branch-toggle-btn")) return;
        e.preventDefault();
        if (hasChildren && e.key === "Enter") toggleNode(node.id, { reveal: "center" });
        else selectNode(node.id, { zoom: "click" });
      }
    });

    if (hasChildren) {
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "branch-toggle-btn";
      toggleBtn.title = isExpanded ? "Collapse branch" : "Expand branch";
      toggleBtn.setAttribute("aria-label", isExpanded ? `Collapse ${node.title}` : `Expand ${node.title}`);
      toggleBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
      toggleBtn.textContent = isExpanded ? "−" : "+";
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleNode(node.id, { reveal: "center" });
      });
      card.appendChild(toggleBtn);
    }
  }

  return card;
}

function selectNode(id, options = {}) {
  state.selectedId = id;
  renderTaxonomy();
  renderMobileOutline();
  if (options.fit) fitViewToTree();
  if (options.focus !== false) {
    const card = nodesLayerEl.querySelector(`.taxon-card[data-node-id="${CSS.escape(id)}"]`);
    if (card) card.focus({ preventScroll: true });
  }
  if (options.zoom) revealNode(id, options.zoom, options);
  urlNodeId = id;
  scheduleSaveView();
}

function toggleNode(id, options = {}) {
  if (state.expandedIds.has(id)) state.expandedIds.delete(id);
  else state.expandedIds.add(id);
  state.selectedId = id;
  renderTaxonomy();
  renderMobileOutline();
  if (options.reveal) revealNode(id, options.reveal, options);
  urlNodeId = id;
  scheduleSaveView();
}

function renderConnectors(minX, minY, totalWidth, totalHeight) {
  svgEl.setAttribute("width", totalWidth);
  svgEl.setAttribute("height", totalHeight);
  svgEl.style.width = `${totalWidth}px`;
  svgEl.style.height = `${totalHeight}px`;
  svgEl.innerHTML = "";

  const ns = "http://www.w3.org/2000/svg";
  state.layoutLinks.forEach((link) => {
    const startX = link.parent.x + link.parent.width - minX + CANVAS_PADDING;
    const startY = link.parent.y + link.parent.height / 2 - minY + CANVAS_PADDING;
    const endX = link.child.x - minX + CANVAS_PADDING;
    const endY = link.child.y + link.child.height / 2 - minY + CANVAS_PADDING;
    const midX = (startX + endX) / 2;
    const pathData = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
    const theme = themeFor(link.child.node);
    const pathEl = document.createElementNS(ns, "path");
    pathEl.setAttribute("d", pathData);
    pathEl.setAttribute("fill", "none");
    pathEl.setAttribute("stroke", theme.connector);
    pathEl.setAttribute("stroke-width", "1.5");
    pathEl.setAttribute("stroke-opacity", theme.connectorOpacity);
    if (theme.dashed) pathEl.setAttribute("stroke-dasharray", "4 4");
    svgEl.appendChild(pathEl);
  });
}

function renderInspector() {
  const node = findNodeById(TAXONOMY_DATA, state.selectedId) || TAXONOMY_DATA;
  const theme = themeFor(node);
  inspectorEl.classList.remove("root", "determinism", "indeterminism", "counterfeit", "counterfeit-line");
  inspectorEl.classList.add(theme.group);
  if (isCounterfeitKingdom(node)) inspectorEl.classList.add("counterfeit");
  else if (isCounterfeitLine(node)) inspectorEl.classList.add("counterfeit-line");

  inspectorRankBadgeEl.textContent = node.rank;
  inspectorTitleEl.textContent = node.title;
  const pageLink = document.getElementById("inspector-page-link");
  if (pageLink) {
    pageLink.href = `ontology/${encodeURIComponent(node.id)}/`;
    pageLink.textContent = "Open node page";
  }
  renderEquation(inspectorEquationEl, node, 16, { display: true, fleqn: false });
  inspectorFiguresEl.textContent = node.figures;
  inspectorPremiseEl.textContent = node.premise;

  const lineage = getLineagePath(TAXONOMY_DATA, node.id) || [node];
  inspectorLineageEl.textContent = lineage.map((n) => n.title).join(" → ");

  if (isCounterfeitKingdom(node) || isCounterfeitLine(node)) {
    inspectorCounterfeitEl.classList.remove("hidden");
    inspectorCounterfeitEl.textContent = isCounterfeitKingdom(node)
      ? "Counterfeit indeterminism"
      : "Under a counterfeit-indeterminism kingdom";
  } else {
    inspectorCounterfeitEl.classList.add("hidden");
  }

  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  if (hasChildren) {
    const expanded = state.expandedIds.has(node.id);
    inspectorToggleBtn.classList.remove("hidden");
    inspectorToggleBtn.textContent = expanded ? "Collapse Branch" : "Expand Branch";
    inspectorChildCountEl.textContent = `${node.children.length} direct child taxa`;
  } else {
    inspectorToggleBtn.classList.add("hidden");
    inspectorChildCountEl.textContent = "";
  }
}

const MIN_SCALE = 0.4;
const MAX_SCALE = 1.8;
const FOCUS_SCALE = 1;
const KEYBOARD_ZOOM_IN_BELOW = 0.75;
const ZOOM_DURATION = 300;
const WHEEL_ZOOM_DURATION = 220;
const PAN_CLICK_THRESHOLD = 8;

let zoomAnim = null;
let pointerGesture = null;
let viewTarget = null;      // where an in-flight zoom animation is heading
let urlNodeId = null;       // node mirrored in the URL hash (null = whole-tree view)
let viewHistoryReady = false;
let viewRestoring = false;
let viewSaveTimer = null;

function clampScale(value) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function cancelZoomAnim() {
  if (zoomAnim && zoomAnim.raf) cancelAnimationFrame(zoomAnim.raf);
  zoomAnim = null;
  viewTarget = null;
}

function applyTransform() {
  worldEl.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.scale})`;
  zoomReadoutEl.textContent = `${Math.round(state.scale * 100)}%`;
  scheduleSaveView();
}

function animateTo(targetScale, targetPanX, targetPanY, duration) {
  cancelZoomAnim();
  const dur = duration == null ? ZOOM_DURATION : duration;
  if (reduceMotion || dur <= 0) {
    state.scale = targetScale;
    state.panX = targetPanX;
    state.panY = targetPanY;
    applyTransform();
    return;
  }
  const fromS = state.scale;
  const fromX = state.panX;
  const fromY = state.panY;
  const start = performance.now();
  viewTarget = { scale: targetScale, panX: targetPanX, panY: targetPanY };
  function step(now) {
    const t = Math.min(1, (now - start) / dur);
    const e = easeInOutCubic(t);
    state.scale = fromS + (targetScale - fromS) * e;
    state.panX = fromX + (targetPanX - fromX) * e;
    state.panY = fromY + (targetPanY - fromY) * e;
    applyTransform();
    if (t < 1) {
      zoomAnim = { raf: requestAnimationFrame(step) };
    } else {
      state.scale = targetScale;
      state.panX = targetPanX;
      state.panY = targetPanY;
      applyTransform();
      zoomAnim = null;
      viewTarget = null;
    }
  }
  zoomAnim = { raf: requestAnimationFrame(step) };
}

function zoomAround(nextScale, anchorX, anchorY, duration) {
  const scale = clampScale(nextScale);
  const worldX = (anchorX - state.panX) / state.scale;
  const worldY = (anchorY - state.panY) / state.scale;
  const panX = anchorX - worldX * scale;
  const panY = anchorY - worldY * scale;
  animateTo(scale, panX, panY, duration);
}

function zoomBy(delta, anchorX, anchorY, duration) {
  const vw = viewportEl.clientWidth || 800;
  const vh = viewportEl.clientHeight || 600;
  const ax = anchorX == null ? vw / 2 : anchorX;
  const ay = anchorY == null ? vh / 2 : anchorY;
  zoomAround(state.scale + delta, ax, ay, duration);
}

function worldPosForId(id) {
  if (!nodesLayerEl) return null;
  const el = nodesLayerEl.querySelector(`.taxon-card[data-node-id="${CSS.escape(id)}"]`);
  if (!el) return null;
  return {
    x: parseFloat(el.style.left) || 0,
    y: parseFloat(el.style.top) || 0,
    width: el.offsetWidth,
    height: el.offsetHeight
  };
}

function targetForNode(id, scale) {
  const pos = worldPosForId(id);
  if (!pos) return null;
  const s = clampScale(scale);
  const vw = viewportEl.clientWidth || 800;
  const vh = viewportEl.clientHeight || 600;
  return {
    scale: s,
    panX: vw / 2 - (pos.x + pos.width / 2) * s,
    panY: vh / 2 - (pos.y + pos.height / 2) * s
  };
}

function scaleForReveal(mode) {
  const current = state.scale;
  if (mode === "click") {
    return current >= FOCUS_SCALE ? current : FOCUS_SCALE;
  }
  if (mode === "keyboard") {
    return current < KEYBOARD_ZOOM_IN_BELOW ? FOCUS_SCALE : current;
  }
  return current;
}

function revealNode(id, mode, options = {}) {
  const target = targetForNode(id, scaleForReveal(mode));
  if (!target) return;
  const animate = options.animate !== false && !reduceMotion;
  if (animate) animateTo(target.scale, target.panX, target.panY, options.duration || ZOOM_DURATION);
  else {
    cancelZoomAnim();
    state.scale = target.scale;
    state.panX = target.panX;
    state.panY = target.panY;
    applyTransform();
  }
}

function targetFitView() {
  if (!state.layoutNodes || state.layoutNodes.size === 0) return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  state.layoutNodes.forEach((n) => {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + n.width);
    maxY = Math.max(maxY, n.y + n.height);
  });
  const vw = viewportEl.clientWidth || 800;
  const vh = viewportEl.clientHeight || 600;
  const pad = 72;
  const treeW = Math.max(1, maxX - minX);
  const treeH = Math.max(1, maxY - minY);
  const next = Math.max(MIN_SCALE, Math.min(1.15, (vw - pad * 2) / treeW, (vh - pad * 2) / treeH));
  const scale = Number(next.toFixed(2));
  return {
    scale,
    panX: (vw - treeW * scale) / 2 - minX * scale,
    panY: (vh - treeH * scale) / 2 - minY * scale
  };
}

function renderTaxonomy() {
  try {
    state.layoutNodes.clear();
    state.layoutLinks = [];
    const visibleSubtree = getVisibleSubtree(TAXONOMY_DATA);
    measureAllVisibleNodes(visibleSubtree);
    computeTreeLayout(visibleSubtree, 0, 0);

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    state.layoutNodes.forEach((pos) => {
      if (pos.x < minX) minX = pos.x;
      if (pos.y < minY) minY = pos.y;
      if (pos.x + pos.width > maxX) maxX = pos.x + pos.width;
      if (pos.y + pos.height > maxY) maxY = pos.y + pos.height;
    });
    if (!isFinite(minX)) {
      minX = 0;
      minY = 0;
      maxX = CARD_WIDTH;
      maxY = 160;
    }

    const totalWidth = maxX - minX + CANVAS_PADDING * 2;
    const totalHeight = maxY - minY + CANVAS_PADDING * 2;
    nodesLayerEl.style.width = `${totalWidth}px`;
    nodesLayerEl.style.height = `${totalHeight}px`;
    nodesLayerEl.innerHTML = "";

    state.layoutNodes.forEach((pos) => {
      const cardEl = buildCardElement(pos.node, pos.hasChildren, pos.isExpanded, true);
      cardEl.style.position = "absolute";
      cardEl.style.left = `${pos.x - minX + CANVAS_PADDING}px`;
      cardEl.style.top = `${pos.y - minY + CANVAS_PADDING}px`;
      nodesLayerEl.appendChild(cardEl);
    });

    renderConnectors(minX, minY, totalWidth, totalHeight);
    renderInspector();
    applyTransform();
    // Cards are measured after they are in the layout. Refit on the next frame
    // (and once more after zoom/transform settles) so long one-line formulas
    // shrink to the box instead of growing a scrollbar.
    scheduleEquationFits();
  } catch (err) {
    showToast("Error rendering taxonomy layout.");
  }
}

function fitViewToTree(options = {}) {
  const target = targetFitView();
  if (!target) return;
  urlNodeId = null;
  const animate = options.animate !== false && !options.instant;
  if (animate) animateTo(target.scale, target.panX, target.panY, options.duration);
  else {
    cancelZoomAnim();
    state.scale = target.scale;
    state.panX = target.panX;
    state.panY = target.panY;
    applyTransform();
  }
}

function buildMarkdownOutline(node, depth = 0) {
  const indent = "  ".repeat(depth);
  const counterfeitNote = isCounterfeitKingdom(node)
    ? `${indent}  - *Classification:* Counterfeit indeterminism`
    : isCounterfeitLine(node)
      ? `${indent}  - *Classification:* Under a counterfeit-indeterminism kingdom`
      : null;
  const lines = [
    `${indent}- **[${node.rank}] ${node.title}**`,
    counterfeitNote,
    `${indent}  - *Mathematical Signature:* \`${node.equation}\``,
    `${indent}  - *Key Figures:* ${node.figures}`,
    `${indent}  - *Ontological Premise:* ${node.premise}`
  ].filter(Boolean);
  if (Array.isArray(node.children) && node.children.length > 0) {
    node.children.forEach((child) => {
      lines.push(buildMarkdownOutline(child, depth + 1));
    });
  }
  return lines.join("\n");
}

function renderMobileOutline() {
  if (!mobileOutlineEl) return;
  mobileOutlineEl.innerHTML = "";
  const list = document.createElement("ul");
  list.className = "outline-tree";
  list.appendChild(buildOutlineItem(TAXONOMY_DATA, 0, true));
  mobileOutlineEl.appendChild(list);
}

function buildOutlineItem(node, depth, forceOpen) {
  const li = document.createElement("li");
  const theme = themeFor(node);
  li.className = `outline-item ${theme.group}`;
  if (isCounterfeitKingdom(node)) li.classList.add("counterfeit");
  else if (isCounterfeitLine(node)) li.classList.add("counterfeit-line");
  if (state.selectedId === node.id) li.classList.add("is-selected");

  const row = document.createElement("button");
  row.type = "button";
  row.className = "outline-row";
  row.addEventListener("click", () => selectNode(node.id, { focus: false }));

  const rank = document.createElement("span");
  rank.className = "outline-rank";
  rank.textContent = isCounterfeitKingdom(node)
    ? `${node.rank} · Counterfeit indeterminism`
    : node.rank;

  const title = document.createElement("span");
  title.className = "outline-title";
  title.textContent = node.title;

  row.appendChild(rank);
  row.appendChild(title);
  li.appendChild(row);

  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  if (hasChildren) {
    const expanded = forceOpen || state.expandedIds.has(node.id);
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "outline-toggle";
    toggle.textContent = expanded ? "−" : "+";
    toggle.setAttribute("aria-label", expanded ? `Collapse ${node.title}` : `Expand ${node.title}`);
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleNode(node.id);
    });
    row.appendChild(toggle);
    if (expanded) {
      const childList = document.createElement("ul");
      childList.className = "outline-tree";
      node.children.forEach((child) => childList.appendChild(buildOutlineItem(child, depth + 1, false)));
      li.appendChild(childList);
    }
  }
  return li;
}

function renderPrintOutline() {
  if (!printOutlineEl) return;
  printOutlineEl.innerHTML = "";
  const wordmark = document.createElement("div");
  wordmark.className = "print-wordmark";
  wordmark.textContent = "Storm Theory  σ";
  const heading = document.createElement("h1");
  heading.textContent = "Taxonomy of Ontology & Physics";
  const intro = document.createElement("p");
  intro.textContent =
    "Determinism vs. Indeterminism. Kingdoms 4–6 are marked as counterfeit indeterminism: apparent openness, determined ground.";
  printOutlineEl.appendChild(wordmark);
  printOutlineEl.appendChild(heading);
  printOutlineEl.appendChild(intro);
  walkPrint(TAXONOMY_DATA, 0);
}

function walkPrint(node, depth) {
  const block = document.createElement("dl");
  block.className = `depth-${Math.min(depth, 4)}`;
  const dt = document.createElement("dt");
  const rank = document.createElement("div");
  rank.className = "print-rank";
  rank.textContent = node.rank;
  dt.appendChild(rank);
  dt.appendChild(document.createTextNode(node.title));
  if (isCounterfeitKingdom(node) || isCounterfeitLine(node)) {
    const mark = document.createElement("div");
    mark.className = "print-counterfeit";
    mark.textContent = isCounterfeitKingdom(node)
      ? "Counterfeit indeterminism"
      : "Under a counterfeit-indeterminism kingdom";
    dt.appendChild(mark);
  }
  block.appendChild(dt);

  const eq = document.createElement("dd");
  eq.className = "print-eq";
  renderEquation(eq, node, 13);
  block.appendChild(eq);
  const fig = document.createElement("dd");
  fig.textContent = "Key figures: " + node.figures;
  block.appendChild(fig);
  const pr = document.createElement("dd");
  pr.textContent = node.premise;
  block.appendChild(pr);
  printOutlineEl.appendChild(block);
  (node.children || []).forEach((child) => walkPrint(child, depth + 1));
}

function visibleNodeList() {
  const items = Array.from(state.layoutNodes.values());
  items.sort((a, b) => a.x - b.x || a.y - b.y);
  return items;
}

function moveSelection(direction) {
  const items = visibleNodeList();
  if (items.length === 0) return;
  const current = state.layoutNodes.get(state.selectedId);
  if (!current) {
    selectNode(items[0].node.id, { zoom: "keyboard" });
    return;
  }
  if (direction === "parent") {
    const parent = findParent(TAXONOMY_DATA, state.selectedId);
    if (parent) selectNode(parent.id, { zoom: "keyboard" });
    return;
  }
  if (direction === "child") {
    const node = current.node;
    if (node.children && node.children.length) {
      if (!state.expandedIds.has(node.id)) {
        toggleNode(node.id);
        const first = node.children[0];
        if (first) selectNode(first.id, { zoom: "keyboard" });
      } else {
        selectNode(node.children[0].id, { zoom: "keyboard" });
      }
    }
    return;
  }

  const sameCol = items.filter((item) => Math.abs(item.x - current.x) < 10 && item.node.id !== current.node.id);
  if (direction === "up" || direction === "down") {
    const pool = sameCol.length ? sameCol : items;
    const ordered = pool.slice().sort((a, b) => a.y - b.y);
    const idx = ordered.findIndex((item) => item.node.id === current.node.id);
    const next =
      direction === "down"
        ? ordered[idx >= 0 ? idx + 1 : 0] || ordered.find((item) => item.y > current.y)
        : ordered[idx > 0 ? idx - 1 : -1] || [...ordered].reverse().find((item) => item.y < current.y);
    if (next) selectNode(next.node.id, { zoom: "keyboard" });
    return;
  }
}

function setupControls() {
  searchInputEl.addEventListener("input", (e) => applySearchFilter(e.target.value));
  clearSearchBtn.addEventListener("click", () => {
    searchInputEl.value = "";
    applySearchFilter("");
    searchInputEl.focus();
  });

  document.getElementById("btn-expand-all").addEventListener("click", () => {
    state.expandedIds = new Set(collectAllExpandableIds(TAXONOMY_DATA));
    renderTaxonomy();
    renderMobileOutline();
    showToast("Expanded all kingdoms, phyla, and frameworks");
  });

  document.getElementById("btn-collapse-kingdoms").addEventListener("click", () => {
    state.expandedIds = new Set(["root", "domain-determinism", "domain-indeterminism"]);
    renderTaxonomy();
    renderMobileOutline();
    fitViewToTree();
    showToast("Collapsed branches to Kingdom level");
  });

  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    zoomBy(0.1);
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    zoomBy(-0.1);
  });
  document.getElementById("btn-reset-view").addEventListener("click", () => {
    fitViewToTree({ animate: true });
    showToast("Reset zoom and pan");
  });

  document.getElementById("btn-copy-node").addEventListener("click", () => {
    const node = findNodeById(TAXONOMY_DATA, state.selectedId) || TAXONOMY_DATA;
    const lineage = (getLineagePath(TAXONOMY_DATA, node.id) || [node]).map((n) => n.title).join(" → ");
    const extra =
      isCounterfeitKingdom(node)
        ? "Classification: Counterfeit indeterminism"
        : isCounterfeitLine(node)
          ? "Classification: Under a counterfeit-indeterminism kingdom"
          : null;
    const formatted = [
      `[${node.rank}] ${node.title}`,
      extra,
      `Lineage: ${lineage}`,
      `Mathematical Signature: ${node.equation}`,
      `Key Figures: ${node.figures}`,
      `Ontological Premise: ${node.premise}`
    ]
      .filter(Boolean)
      .join("\n");
    copyTextToClipboard(formatted, `Copied “${node.title}”`);
  });

  document.getElementById("btn-copy-outline").addEventListener("click", () => {
    const markdown = `# Taxonomy of Ontology & Physics: Determinism vs. Indeterminism\n\n${buildMarkdownOutline(
      TAXONOMY_DATA
    )}`;
    copyTextToClipboard(markdown, "Copied full taxonomy outline (Markdown)");
  });

  inspectorToggleBtn.addEventListener("click", () => {
    const node = findNodeById(TAXONOMY_DATA, state.selectedId);
    if (!node || !node.children || node.children.length === 0) return;
    toggleNode(node.id, { reveal: "center" });
  });

  viewportEl.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (state.isPanning) return;
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      const rect = viewportEl.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      zoomAround(state.scale + delta, mouseX, mouseY, WHEEL_ZOOM_DURATION);
    },
    { passive: false }
  );

  viewportEl.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    const onCard = !!e.target.closest(".taxon-card");
    pointerGesture = {
      x: e.clientX,
      y: e.clientY,
      onCard,
      panned: false,
      startPanX: state.panX,
      startPanY: state.panY
    };
    if (onCard) return;
    cancelZoomAnim();
    state.isPanning = true;
    state.panStartX = e.clientX - state.panX;
    state.panStartY = e.clientY - state.panY;
  });
  window.addEventListener("mousemove", (e) => {
    if (pointerGesture && !pointerGesture.panned) {
      const dx = e.clientX - pointerGesture.x;
      const dy = e.clientY - pointerGesture.y;
      if (Math.hypot(dx, dy) >= PAN_CLICK_THRESHOLD) {
        pointerGesture.panned = true;
        cancelZoomAnim();
        state.isPanning = true;
        state.panStartX = pointerGesture.x - pointerGesture.startPanX;
        state.panStartY = pointerGesture.y - pointerGesture.startPanY;
      }
    }
    if (!state.isPanning) return;
    state.panX = e.clientX - state.panStartX;
    state.panY = e.clientY - state.panStartY;
    applyTransform();
  });
  window.addEventListener("mouseup", () => {
    state.isPanning = false;
    const gesture = pointerGesture;
    window.setTimeout(() => {
      if (pointerGesture === gesture) pointerGesture = null;
    }, 0);
  });

  let lastTouch = null;
  viewportEl.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      const onCard = !!e.target.closest(".taxon-card");
      lastTouch = { x: touch.clientX, y: touch.clientY };
      pointerGesture = {
        x: touch.clientX,
        y: touch.clientY,
        onCard,
        panned: false,
        startPanX: state.panX,
        startPanY: state.panY
      };
    },
    { passive: true }
  );
  viewportEl.addEventListener(
    "touchmove",
    (e) => {
      if (!lastTouch || e.touches.length !== 1) return;
      const touch = e.touches[0];
      if (pointerGesture && !pointerGesture.panned) {
        const dx = touch.clientX - pointerGesture.x;
        const dy = touch.clientY - pointerGesture.y;
        if (Math.hypot(dx, dy) < PAN_CLICK_THRESHOLD) return;
        pointerGesture.panned = true;
        cancelZoomAnim();
      }
      if (pointerGesture && pointerGesture.onCard && !pointerGesture.panned) return;
      state.panX += touch.clientX - lastTouch.x;
      state.panY += touch.clientY - lastTouch.y;
      lastTouch = { x: touch.clientX, y: touch.clientY };
      applyTransform();
    },
    { passive: true }
  );
  viewportEl.addEventListener("touchend", () => {
    lastTouch = null;
    state.isPanning = false;
    const gesture = pointerGesture;
    window.setTimeout(() => {
      if (pointerGesture === gesture) pointerGesture = null;
    }, 0);
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const typing = tag === "INPUT" || tag === "TEXTAREA" || e.target.isContentEditable;
    if (e.key === "/" && !typing) {
      e.preventDefault();
      searchInputEl.focus();
      searchInputEl.select();
      return;
    }
    if (e.key === "Escape") {
      if (state.searchQuery) {
        searchInputEl.value = "";
        applySearchFilter("");
      }
      return;
    }
    if (typing) return;
    if (e.key === "+" || e.key === "=") {
      zoomBy(0.1);
    } else if (e.key === "-" || e.key === "_") {
      zoomBy(-0.1);
    } else if (e.key === "0") {
      fitViewToTree({ animate: true });
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (e.shiftKey) {
        cancelZoomAnim();
        state.panX -= 60;
        applyTransform();
      } else {
        moveSelection("child");
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (e.shiftKey) {
        cancelZoomAnim();
        state.panX += 60;
        applyTransform();
      } else {
        moveSelection("parent");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (e.shiftKey) {
        cancelZoomAnim();
        state.panY -= 60;
        applyTransform();
      } else {
        moveSelection("down");
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (e.shiftKey) {
        cancelZoomAnim();
        state.panY += 60;
        applyTransform();
      } else {
        moveSelection("up");
      }
    }
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      renderTaxonomy();
      const id = requestedNodeId();
      if (id) focusNode(id, { animate: false, reveal: false });
      else fitViewToTree({ instant: true });
    }, 160);
  });
}

async function start() {
  reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  initCounterfeitSet();
  setupControls();
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
      await Promise.all([
        document.fonts.load("16px KaTeX_Main"),
        document.fonts.load("italic 16px KaTeX_Math"),
        document.fonts.load("16px KaTeX_Caligraphic"),
        document.fonts.load("16px KaTeX_Size1"),
        document.fonts.load("16px KaTeX_Size2"),
        document.fonts.load("16px KaTeX_Size3"),
        document.fonts.load("16px KaTeX_Size4"),
        document.fonts.load("16px KaTeX_AMS")
      ]);
    } catch (err) {
      /* continue with fallback metrics */
    }
  }
  renderTaxonomy();
  renderMobileOutline();
  renderPrintOutline();
  const focusId = requestedNodeId();
  const savedView = savedViewFromHistory();
  if (savedView) {
    // Back / Forward / reload: put the tree back exactly as it was left.
    restoreView(savedView);
  } else if (focusId) {
    focusNode(focusId, { animate: !reduceMotion, fromOverview: !reduceMotion });
    scrollOutlineToSelected();
  } else {
    fitViewToTree({ instant: true });
  }
  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener("loadingdone", fitAllTypesetEquations);
  }
  viewHistoryReady = true;
  setupViewHistory();
}

/* ---- Browser history: the tree's focus and zoom live in the URL hash
   (#node-id) and in history.state, so Back, Forward, reload, a bfcache
   restore, and a pasted link all return to the same zoomed view. ---- */

const VIEW_STATE_KEY = "stormTreeView";

function viewSnapshot() {
  const t = viewTarget || { scale: state.scale, panX: state.panX, panY: state.panY };
  return {
    [VIEW_STATE_KEY]: 1,
    id: urlNodeId,
    sel: state.selectedId,
    scale: t.scale,
    panX: t.panX,
    panY: t.panY,
    vw: viewportEl.clientWidth,
    vh: viewportEl.clientHeight,
    scrollY: Math.round(window.scrollY || 0),
    expanded: Array.from(state.expandedIds)
  };
}

// On phones the canvas is hidden and the outline list is shown instead, so
// "zoomed to a node" there means "scrolled to it".
function isOutlineLayout() {
  return !viewportEl.clientWidth || !viewportEl.clientHeight;
}

function scrollOutlineToSelected(savedY) {
  if (!isOutlineLayout()) return;
  if (typeof savedY === "number" && savedY > 0) {
    window.scrollTo(0, savedY);
    return;
  }
  const row = mobileOutlineEl && mobileOutlineEl.querySelector(".outline-item.is-selected");
  if (row && state.selectedId !== "root") row.scrollIntoView({ block: "center" });
}

function saveView() {
  if (viewSaveTimer) {
    clearTimeout(viewSaveTimer);
    viewSaveTimer = null;
  }
  if (!viewHistoryReady || viewRestoring || !window.history || !history.replaceState) return;
  const hash = urlNodeId ? "#" + encodeURIComponent(urlNodeId) : "";
  try {
    history.replaceState(viewSnapshot(), "", location.pathname + location.search + hash);
  } catch (err) {
    /* history API unavailable (e.g. sandboxed); the tree still works */
  }
}

function scheduleSaveView() {
  if (!viewHistoryReady || viewRestoring) return;
  if (viewSaveTimer) clearTimeout(viewSaveTimer);
  viewSaveTimer = setTimeout(saveView, 150);
}

function validViewSnapshot(snap) {
  return !!(snap && typeof snap === "object" && snap[VIEW_STATE_KEY] === 1 &&
    isFinite(snap.scale) && isFinite(snap.panX) && isFinite(snap.panY));
}

function savedViewFromHistory() {
  const snap = window.history && history.state;
  return validViewSnapshot(snap) ? snap : null;
}

function restoreView(snap) {
  viewRestoring = true;
  try {
    cancelZoomAnim();
    if (Array.isArray(snap.expanded)) {
      snap.expanded.forEach((id) => {
        if (findNodeById(TAXONOMY_DATA, id)) state.expandedIds.add(id);
      });
    }
    const sel = snap.sel && findNodeById(TAXONOMY_DATA, snap.sel) ? snap.sel : null;
    if (sel) {
      expandLineage(sel);
      state.selectedId = sel;
    }
    urlNodeId = snap.id && findNodeById(TAXONOMY_DATA, snap.id) ? snap.id : null;
    renderTaxonomy();
    renderMobileOutline();
    const sameViewport = Math.abs((snap.vw || 0) - viewportEl.clientWidth) < 3 &&
      Math.abs((snap.vh || 0) - viewportEl.clientHeight) < 3;
    const focusFor = urlNodeId || sel;
    const centered = !sameViewport && focusFor ? targetForNode(focusFor, snap.scale) : null;
    if (sameViewport || !focusFor) {
      state.scale = clampScale(snap.scale);
      state.panX = snap.panX;
      state.panY = snap.panY;
    } else if (centered) {
      state.scale = centered.scale;
      state.panX = centered.panX;
      state.panY = centered.panY;
    }
    applyTransform();
    const card = sel && nodesLayerEl && nodesLayerEl.querySelector(`.taxon-card[data-node-id="${CSS.escape(sel)}"]`);
    if (card && !isOutlineLayout()) card.focus({ preventScroll: true });
    scrollOutlineToSelected(snap.scrollY);
  } finally {
    viewRestoring = false;
  }
}

function setupViewHistory() {
  // We restore the position ourselves; the browser's own scroll restoration
  // would race with the tree being drawn.
  try {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  } catch (err) {
    /* ignore */
  }
  window.addEventListener("scroll", scheduleSaveView, { passive: true });
  window.addEventListener("popstate", (e) => {
    if (validViewSnapshot(e.state)) restoreView(e.state);
    else applyLocationHash();
  });
  window.addEventListener("hashchange", () => {
    // A same-document Back/Forward already restored the saved view in popstate.
    if (savedViewFromHistory()) return;
    applyLocationHash();
  });
  // Back from a node page restored from the back/forward cache: the page is
  // still alive, but re-apply the saved view in case the window was resized.
  window.addEventListener("pageshow", (e) => {
    const snap = savedViewFromHistory();
    if (e.persisted && snap) restoreView(snap);
  });
  // Leaving the page (e.g. "Open node page"): write the final view first.
  window.addEventListener("pagehide", saveView);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveView();
  });
  // Make sure the first view is recorded too.
  saveView();
}

function expandLineage(id) {
  const lineage = getLineagePath(TAXONOMY_DATA, id) || [];
  lineage.forEach((n) => {
    if (n.id !== id) state.expandedIds.add(n.id);
  });
}

function requestedNodeId() {
  const fromHash = decodeURIComponent((location.hash || "").replace(/^#/, ""));
  let fromQuery = "";
  try {
    fromQuery = new URLSearchParams(location.search).get("node") || "";
  } catch (err) {
    fromQuery = "";
  }
  const id = fromHash || fromQuery;
  if (id && findNodeById(TAXONOMY_DATA, id)) return id;
  return null;
}

function focusNode(id, options = {}) {
  if (!findNodeById(TAXONOMY_DATA, id)) return;
  expandLineage(id);
  state.selectedId = id;
  urlNodeId = id;
  renderTaxonomy();
  renderMobileOutline();
  const card = nodesLayerEl && nodesLayerEl.querySelector(`.taxon-card[data-node-id="${CSS.escape(id)}"]`);
  if (card && options.focus !== false) card.focus({ preventScroll: true });
  const target = targetForNode(id, FOCUS_SCALE);
  if (!target) return;
  const animate = options.animate !== false && !reduceMotion;
  if (animate && options.fromOverview) {
    const overview = targetFitView();
    if (overview) {
      cancelZoomAnim();
      state.scale = overview.scale;
      state.panX = overview.panX;
      state.panY = overview.panY;
      applyTransform();
    }
    requestAnimationFrame(() => {
      const next = targetForNode(id, FOCUS_SCALE);
      if (next) animateTo(next.scale, next.panX, next.panY, options.duration || 320);
    });
  } else if (animate) {
    animateTo(target.scale, target.panX, target.panY, options.duration || ZOOM_DURATION);
  } else {
    cancelZoomAnim();
    state.scale = target.scale;
    state.panX = target.panX;
    state.panY = target.panY;
    applyTransform();
  }
}

function panToSelected(options = {}) {
  const target = targetForNode(state.selectedId, state.scale);
  if (!target) return;
  if (options.animate !== false && !reduceMotion) {
    animateTo(target.scale, target.panX, target.panY, options.duration);
  } else {
    cancelZoomAnim();
    state.panX = target.panX;
    state.panY = target.panY;
    applyTransform();
  }
}

function applyLocationHash() {
  const id = requestedNodeId();
  if (!id) return;
  focusNode(id, { animate: !reduceMotion, fromOverview: false });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}
