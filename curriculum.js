/* ============================================================
   RAMS Engineering — Mastery Course : CURRICULUM
   ------------------------------------------------------------
   Staging: "block" (decided in SP0, evidence-based: all topics at
   depth L3, then all at L2, then all at L1 = spaced + interleaved).
   The engine reorders modules into that block sequence; author here
   per module with stages listed deepest-LAST (L3, then L2, then L1).

   Grounding: facts traceable to the two cited research briefs in
   OneDrive - DB Cargo (UK) Ltd\Research\:
     - rams-ram-quantitative-2026-06-19.md   (notebook e670144b)
     - rams-safety-lifecycle-2026-06-19.md   (notebook df3e0371)

   Block types : heading | prose | formula | example | recall
                 | sim(poisson|weibull|duane|crowamsaa|availability)
   Question types:
     mcq      {q,options,answer,explain}
     numeric  {q,answer,tol,unit,worked}
     multistep{q,steps:[{prompt,answer,tol,unit}],worked}
   Tests carry numQuestions (drawn from a larger pool, reshuffled on
   retake). Mastery = 100% correct to unlock the next stage.
   carry:true tags a retrieval question reaching back to earlier
   modules (cumulative testing, per SP0).
   ============================================================ */
const CURRICULUM = {
  schemaVersion: 1,
  staging: "block",
  title: "RAMS Engineering — Mastery Course",
  modules: [

  /* ===================================================================
     MODULE 0 — MATHS FOUNDATIONS (from zero)
     =================================================================== */
  {
    id:"m0", title:"0 · Maths Foundations",
    stages:[
      { stage:3, title:"M0 · L3 — Concept",
        blocks:[
          {type:"heading",text:"What probability is"},
          {type:"prose",text:"Probability is a single number between 0 and 1 that measures how likely something is. A 0 means it never happens; a 1 means it always happens; 0.5 means it happens about half the time over the long run.\n\nReliability engineering is, at heart, applied probability. Every question — will this unit survive a year? how often will it fail? how long to repair it? — is answered with a probability or an average derived from one."},
          {type:"example",label:"Daily life",text:"Roll a fair die. Six faces, each equally likely, so the probability of any one face is $1/6 \\approx 0.167$. Toss a fair coin and heads has probability $0.5$. Over many tosses the fraction of heads settles near $0.5$; that long-run fraction is exactly what the probability predicts."},
          {type:"heading",text:"Average and spread"},
          {type:"prose",text:"Two summaries describe almost any set of numbers. The mean (average) is the central value. The variance measures how spread out the values are around that mean; a small variance means tightly clustered, a large variance means widely scattered. The standard deviation is just the square root of the variance, back in the original units."},
          {type:"example",label:"Rail",text:"If a fleet's units fail on average every 500 hours, 500 h is a mean. Whether failures cluster tightly around 500 h or scatter from 50 h to 2000 h is a question of spread (variance). Both matter: the mean sizes the maintenance workload, the spread sizes the risk."},
          {type:"recall",q:"What is the difference between the mean and the variance?",a:"The mean is the central/average value; the variance measures how spread out values are around that mean."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"A probability of 1 means the event is…",options:["impossible","unlikely","certain","random"],answer:2,explain:"1 = certain; 0 = impossible."},
          {type:"mcq",q:"Probability of rolling a 6 on a fair die:",options:["1/2","1/6","1/3","6"],answer:1,explain:"One favourable face of six."},
          {type:"mcq",q:"Variance measures…",options:["the average value","how spread out values are","the largest value","the count of values"],answer:1,explain:"Spread about the mean."},
          {type:"numeric",q:"A fair coin: probability of heads, as a decimal?",answer:0.5,tol:0.001,worked:"1 of 2 equally likely outcomes = 0.5."},
          {type:"mcq",q:"Standard deviation is…",options:["the square of the variance","the square root of the variance","the same as the mean","always zero"],answer:1,explain:"SD = √variance, in original units."}
        ]}
      },
      { stage:2, title:"M0 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"Rates and the exponential decay"},
          {type:"prose",text:"A rate is how often something happens per unit time. Call the failure rate $\\lambda$ (lambda), in failures per hour. If that rate is constant, the chance of surviving without failure falls off exponentially with time."},
          {type:"formula",tex:"R(t)=e^{-\\lambda t}",caption:"Survival (reliability) under a constant failure rate λ"},
          {type:"prose",text:"The number $e \\approx 2.718$ is the base of natural growth and decay. The product $\\lambda t$ is dimensionless: a rate multiplied by a time. When $\\lambda t = 1$ — that is, at $t = 1/\\lambda$ — the survival probability is $e^{-1} \\approx 0.368$."},
          {type:"example",label:"Daily life",text:"Buses arriving at random at 4 per hour ($\\lambda = 4$/h) behave like a constant-rate process; the time you wait for the next bus follows the same exponential law as a randomly-failing component's life."},
          {type:"recall",q:"If λ = 0.01 per hour, what is the mean time between failures?",a:"MTBF = 1/λ = 100 h."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"λ = 0.02 failures/hour. Compute MTBF = 1/λ (hours).",answer:50,tol:0.5,unit:"h",worked:"1/0.02 = 50 h."},
          {type:"numeric",q:"Evaluate R(t)=e^(−λt) at t = 1/λ (one mean life). Decimal.",answer:0.368,tol:0.005,worked:"e^-1 ≈ 0.368."},
          {type:"mcq",q:"Doubling λ does what to MTBF = 1/λ?",options:["doubles it","halves it","no change","squares it"],answer:1,explain:"Inverse proportion."},
          {type:"numeric",q:"λ = 0.005 /h. MTBF (hours)?",answer:200,tol:2,unit:"h",worked:"1/0.005 = 200 h."},
          {type:"mcq",q:"The product λt is…",options:["in hours","dimensionless","in failures","negative"],answer:1,explain:"rate × time cancels units."},
          {type:"mcq",q:"(carry-over) A probability of 0 means the event is…",options:["certain","impossible","likely","average"],answer:1,explain:"0 = impossible.",carry:true}
        ]}
      },
      { stage:1, title:"M0 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"Distributions: pdf, cdf and survival"},
          {type:"prose",text:"A continuous random variable (such as time-to-failure $T$) is described by a probability density function $f(t)$. Probabilities are areas under that curve. The cumulative distribution function $F(t)$ is the probability of failure by time $t$ — the area up to $t$. Reliability is whatever is left."},
          {type:"formula",tex:"F(t)=\\int_0^{t} f(u)\\,du, \\qquad R(t)=1-F(t)",caption:"cdf accumulates the density; reliability is its complement"},
          {type:"prose",text:"The mean (expected life) is the density-weighted average of time. For any non-negative life it equals the area under the reliability curve, which is often the easier route."},
          {type:"formula",tex:"E[T]=\\int_0^{\\infty} t\\,f(t)\\,dt=\\int_0^{\\infty} R(t)\\,dt",caption:"Mean time to failure two equivalent ways"},
          {type:"sim",sim:"poisson"},
          {type:"prose",text:"For the exponential life, $f(t)=\\lambda e^{-\\lambda t}$, so $F(t)=1-e^{-\\lambda t}$, $R(t)=e^{-\\lambda t}$, and $E[T]=1/\\lambda$. Every reliability function follows from any one of them."},
          {type:"recall",q:"How does R(t) relate to F(t)?",a:"R(t) = 1 − F(t); survival is the complement of the cdf."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"Exponential, λ = 0.01 /h. F(t)=1−e^(−λt) at t = 100 h. Decimal.",answer:0.632,tol:0.005,worked:"1−e^-1 = 0.632."},
          {type:"mcq",q:"For a probability density f(t), a probability is given by…",options:["the height of f","the area under f","the slope of f","the value f(0)"],answer:1,explain:"Probabilities are areas (integrals)."},
          {type:"numeric",q:"Mean of exponential with λ = 0.004 /h, E[T]=1/λ (hours).",answer:250,tol:2,unit:"h",worked:"1/0.004 = 250 h."},
          {type:"multistep",q:"Exponential, λ = 0.02 /h. (a) R(50); (b) F(50).",steps:[
              {prompt:"R(50)=e^(−0.02·50)",answer:0.368,tol:0.005},
              {prompt:"F(50)=1−R(50)",answer:0.632,tol:0.005}
            ],worked:"e^-1=0.368; 1−0.368=0.632."},
          {type:"mcq",q:"E[T] equals the area under which curve?",options:["f(t)","F(t)","R(t)","h(t)"],answer:2,explain:"E[T]=∫R(t)dt for non-negative T.",carry:false}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 1 — PROBABILITY OF FAILURE
     =================================================================== */
  {
    id:"m1", title:"1 · Probability of Failure",
    stages:[
      { stage:3, title:"M1 · L3 — Concept",
        blocks:[
          {type:"heading",text:"Random, memoryless failure"},
          {type:"prose",text:"Many electronic failures are random in time: a unit is as likely to fail in the next hour whether it is brand new or has run for a year. This 'memoryless' property is the defining feature of the exponential distribution and of a constant hazard rate. It is the natural model for the useful-life period, after early defects have been weeded out and before wear-out begins."},
          {type:"example",label:"Rail / ERTMS",text:"A constant-hazard assumption is the usual starting model for ETCS onboard electronic units during their useful-life period. The first 12–20 months after fitment, by contrast, sit in the infant-mortality region of the bathtub curve, where early-life defects dominate."},
          {type:"recall",q:"What does 'memoryless' failure mean?",a:"The chance of failing in the next interval does not depend on how long the item has already survived."},
          {type:"predict",q:"A memoryless unit has survived 1 year. Is it now more likely, less likely, or equally likely to fail in the next hour as a brand-new one?",a:"Equally likely. A constant hazard rate means the past survival carries no information; that is the memoryless property."},
          {type:"quickcheck",q:"A constant hazard rate corresponds to which distribution?",options:["Normal","Weibull β>1","Exponential","Lognormal"],answer:2,explain:"Constant hazard ⇔ exponential life."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"'Memoryless' failure means…",options:["older items fail sooner","failure chance is independent of age","items never fail","wear-out dominates"],answer:1,explain:"Constant hazard, age-independent."},
          {type:"mcq",q:"A constant hazard rate corresponds to which distribution?",options:["Normal","Weibull β>1","Exponential","Lognormal"],answer:2,explain:"Exponential = constant hazard."},
          {type:"mcq",q:"The useful-life period of equipment is best modelled by…",options:["rising hazard","falling hazard","constant hazard","zero hazard"],answer:2,explain:"Constant random failures."},
          {type:"numeric",q:"(carry-over) λ = 0.01 /h. MTBF (hours)?",answer:100,tol:1,unit:"h",worked:"1/0.01=100.",carry:true},
          {type:"mcq",q:"The first 12–20 months of ETCS onboard service correspond to which bathtub region?",options:["wear-out","infant mortality","useful life","end of life"],answer:1,explain:"Early-life defects = infant mortality."}
        ]}
      },
      { stage:2, title:"M1 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"The four reliability functions"},
          {type:"prose",text:"Four functions describe a life, and each determines the others: the density $f(t)$, the unreliability $F(t)$, the reliability $R(t)$, and the hazard rate $h(t)$. The hazard is the instantaneous failure rate among the survivors — the conditional rate of failing right now, given survival so far."},
          {type:"formula",tex:"h(t)=\\dfrac{f(t)}{R(t)}, \\qquad R(t)=\\exp\\!\\left(-\\int_0^{t} h(u)\\,du\\right)",caption:"Hazard from the density; reliability from the hazard"},
          {type:"prose",text:"When the hazard is a constant $\\lambda$, the integral is simply $\\lambda t$, and reliability collapses to the exponential $R(t)=e^{-\\lambda t}$."},
          {type:"recall",q:"What is the hazard rate, in words?",a:"The instantaneous failure rate among items that have survived to time t (a conditional rate)."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"Hazard rate h(t) equals…",options:["f(t)·R(t)","f(t)/R(t)","R(t)/f(t)","1−R(t)"],answer:1,explain:"h = f/R."},
          {type:"mcq",q:"A constant hazard h(t)=λ gives reliability…",options:["1−λt","e^(−λt)","λt","e^(λt)"],answer:1,explain:"∫λ dt = λt → e^(−λt)."},
          {type:"numeric",q:"Constant hazard λ = 0.002 /h. R(t) at t = 500 h. Decimal.",answer:0.368,tol:0.005,worked:"e^(−0.002·500)=e^-1=0.368."},
          {type:"mcq",q:"The hazard is a rate among…",options:["all items ever made","the survivors to time t","the failed items","new items only"],answer:1,explain:"Conditional on survival."},
          {type:"numeric",q:"(carry-over) λ = 0.02 /h. MTBF (h)?",answer:50,tol:0.5,unit:"h",worked:"1/0.02=50.",carry:true}
        ]}
      },
      { stage:1, title:"M1 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"Poisson counts and exponential lives"},
          {type:"prose",text:"A homogeneous Poisson process generates events at a constant average rate $\\lambda$. The number of events in a time $t$ follows the Poisson distribution; the times between consecutive events follow the exponential distribution. The two are the same process seen from two angles."},
          {type:"formula",tex:"P\\big(N(t)=k\\big)=\\dfrac{(\\lambda t)^{k}e^{-\\lambda t}}{k!}, \\qquad P\\big(N(t)=0\\big)=e^{-\\lambda t}=R(t)",caption:"Zero failures in (0,t] is exactly the reliability"},
          {type:"prose",text:"The chance of zero failures up to $t$ is the reliability $R(t)=e^{-\\lambda t}$ — the link between counting failures and surviving without one. The Poisson mean and variance are both equal to $\\lambda t$."},
          {type:"predict",q:"Before sliding λ: at t = MTBF = 1/λ, what reliability R(t) do you expect?",a:"R = e⁻¹ ≈ 0.368. At one MTBF, only about 37% survive — a common surprise to non-specialists who expect 50%."},
          {type:"sim",sim:"poisson"},
          {type:"recall",q:"Why does P(N(t)=0) equal R(t)?",a:"Surviving to t means exactly zero failures occurred in (0,t]; setting k=0 in the Poisson pmf gives e^(−λt)."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"HPP with λ = 0.5 /h. Probability of zero failures in 2 h. Decimal.",answer:0.368,tol:0.005,worked:"e^(−0.5·2)=e^-1=0.368."},
          {type:"mcq",q:"For a Poisson count, the mean and variance are…",options:["both λt","λt and (λt)²","√(λt) and λt","both 1"],answer:0,explain:"Mean = variance = λt."},
          {type:"multistep",q:"λ = 1 /h over t = 1 h. (a) P(0 events); (b) P(1 event).",steps:[
              {prompt:"P(N=0)=e^(−λt)",answer:0.368,tol:0.005},
              {prompt:"P(N=1)=(λt)e^(−λt)",answer:0.368,tol:0.005}
            ],worked:"e^-1=0.368 for both when λt=1."},
          {type:"numeric",q:"Exponential inter-arrival, λ = 0.004 /h. Mean time between events (h).",answer:250,tol:2,unit:"h",worked:"1/λ=250.",carry:true},
          {type:"mcq",q:"Poisson counts and exponential gaps describe…",options:["different processes","the same process two ways","only repairable items","only software"],answer:1,explain:"Two views of one HPP."}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 2 — FAILURE DISTRIBUTIONS (WEIBULL & THE BATHTUB)
     =================================================================== */
  {
    id:"m2", title:"2 · Failure Distributions",
    stages:[
      { stage:3, title:"M2 · L3 — Concept",
        blocks:[
          {type:"heading",text:"The bathtub curve"},
          {type:"prose",text:"Plot hazard rate against age for a population of equipment and a characteristic shape often appears: a falling early period (infant mortality, from manufacturing and installation defects), a flat middle (useful life, random failures), and a rising tail (wear-out, from fatigue and erosion). The profile resembles a bathtub."},
          {type:"diagram",id:"bathtub",caption:"The bathtub curve: hazard rate against age, showing the three failure regions."},
          {type:"example",label:"Rail",text:"After ETCS fitment, early defects produce a higher initial failure rate that falls as the fleet matures; the programme then settles into a useful-life plateau before age-related wear-out begins. Reliability growth activity targets the early, falling part of the curve."},
          {type:"recall",q:"Name the three regions of the bathtub curve.",a:"Infant mortality (falling), useful life (constant), wear-out (rising)."},
          {type:"match",pairs:[["Infant mortality","Falling hazard, early-life defects"],["Useful life","Constant hazard, random failures"],["Wear-out","Rising hazard, fatigue and erosion"]]}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"The flat middle of the bathtub curve is…",options:["infant mortality","useful life","wear-out","burn-in"],answer:1,explain:"Constant random failures."},
          {type:"mcq",q:"Rising hazard at high age is due to…",options:["defects","random failure","wear-out","good design"],answer:2,explain:"Fatigue/erosion etc."},
          {type:"mcq",q:"Infant mortality is caused mainly by…",options:["ageing","manufacturing/installation defects","constant hazard","wear-out"],answer:1,explain:"Early-life defects."},
          {type:"mcq",q:"(carry-over) Constant hazard corresponds to which distribution?",options:["Weibull β>1","Exponential","Normal","Lognormal"],answer:1,explain:"Exponential.",carry:true}
        ]}
      },
      { stage:2, title:"M2 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"The Weibull shape and scale"},
          {type:"prose",text:"One distribution captures all three bathtub regions: the Weibull, governed by a shape parameter $\\beta$ and a scale (characteristic life) $\\eta$. The shape tells the failure story — $\\beta<1$ is infant mortality (falling hazard), $\\beta=1$ is random (constant hazard, identical to the exponential), $\\beta>1$ is wear-out (rising hazard)."},
          {type:"formula",tex:"R(t)=e^{-(t/\\eta)^{\\beta}}, \\qquad h(t)=\\dfrac{\\beta}{\\eta}\\Big(\\dfrac{t}{\\eta}\\Big)^{\\beta-1}",caption:"Weibull reliability and hazard"},
          {type:"prose",text:"The scale $\\eta$ is the characteristic life: regardless of $\\beta$, about 63.2% of items have failed by $t=\\eta$, because $F(\\eta)=1-e^{-1}=0.632$."},
          {type:"predict",q:"Before you move the slider: if you raise β from 1 to 3, does the hazard curve fall, stay flat, or rise with time?",a:"It rises. β>1 is wear-out, an increasing hazard. β=1 is flat (random), β<1 falls (infant mortality)."},
          {type:"sim",sim:"weibull"},
          {type:"match",pairs:[["β < 1","Infant mortality (falling hazard)"],["β = 1","Random / exponential (constant hazard)"],["β > 1","Wear-out (rising hazard)"]]},
          {type:"quickcheck",q:"By the characteristic life t = η, roughly what fraction of items have failed (any β)?",options:["36.8%","50%","63.2%","100%"],answer:2,explain:"F(η)=1−e⁻¹=0.632, so ≈63.2%."},
          {type:"recall",q:"What does β = 1 reduce the Weibull to?",a:"The exponential distribution (constant hazard)."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"Weibull β < 1 indicates…",options:["wear-out","random failure","infant mortality","no failures"],answer:2,explain:"Falling hazard."},
          {type:"mcq",q:"Weibull β > 1 indicates…",options:["infant mortality","random failure","wear-out","constant hazard"],answer:2,explain:"Rising hazard."},
          {type:"numeric",q:"Fraction failed by the characteristic life t = η (any β). Decimal.",answer:0.632,tol:0.005,worked:"F(η)=1−e^-1=0.632."},
          {type:"numeric",q:"Weibull β = 1, η = 200 h. R(t) at t = 200 h. Decimal.",answer:0.368,tol:0.005,worked:"e^(−(200/200)^1)=e^-1=0.368."},
          {type:"mcq",q:"η is the…",options:["shape parameter","characteristic life","hazard","mean exactly"],answer:1,explain:"Scale = characteristic life (63.2% point)."},
          {type:"mcq",q:"(carry-over) Hazard h(t) = …",options:["f/R","R/f","f·R","1−R"],answer:0,explain:"h=f/R.",carry:true}
        ]}
      },
      { stage:1, title:"M2 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"Reading the Weibull, and its neighbours"},
          {type:"prose",text:"Because $\\ln(-\\ln R)=\\beta\\ln t-\\beta\\ln\\eta$, plotting failure data on Weibull probability paper linearises it: the slope estimates $\\beta$ and the position estimates $\\eta$. This is how field data is fitted to a shape and a characteristic life."},
          {type:"formula",tex:"\\ln\\!\\big(-\\ln R(t)\\big)=\\beta\\ln t-\\beta\\ln\\eta",caption:"Weibull linearisation — slope β, intercept −β ln η"},
          {type:"prose",text:"Two related distributions appear often. The normal distribution suits symmetric wear-out where a mean life and standard deviation describe the spread. The lognormal — the logarithm is normal — is the standard model for repair times and for some fatigue and crack-growth processes, because durations are positive and right-skewed."},
          {type:"sim",sim:"weibull"},
          {type:"recall",q:"On Weibull probability paper, what does the slope estimate?",a:"The shape parameter β."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"Plotting ln(−ln R) against ln t gives a straight line whose slope is…",options:["η","β","λ","MTBF"],answer:1,explain:"Slope = β."},
          {type:"mcq",q:"The lognormal distribution is the usual model for…",options:["constant-rate failures","repair times","Poisson counts","SIL levels"],answer:1,explain:"Repair-time durations are right-skewed/positive."},
          {type:"numeric",q:"Weibull β = 2, η = 100 h. R(t) at t = 100 h. Decimal.",answer:0.368,tol:0.005,worked:"e^(−(100/100)^2)=e^-1=0.368 at t=η for any β."},
          {type:"multistep",q:"Weibull β = 2, η = 50 h. (a) (t/η) at t=50; (b) R(50).",steps:[
              {prompt:"t/η at t = 50",answer:1,tol:0.01},
              {prompt:"R(50)=e^(−(t/η)^2)",answer:0.368,tol:0.005}
            ],worked:"50/50=1; e^(−1²)=0.368."},
          {type:"numeric",q:"(carry-over) Exponential λ = 0.01 /h, R at t=100 h.",answer:0.368,tol:0.005,worked:"e^-1.",carry:true}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 3 — RELIABILITY METRICS
     =================================================================== */
  {
    id:"m3", title:"3 · Reliability Metrics",
    stages:[
      { stage:3, title:"M3 · L3 — Concept",
        blocks:[
          {type:"heading",text:"Which 'mean time' do you mean?"},
          {type:"prose",text:"Several averages share the letters MTB-. MTTF (mean time to failure) is for items that are not repaired — they are replaced. MTBF (mean time between failures) is for repairable items. MTBM (mean time between maintenance) counts all maintenance, not just failures. Choosing the wrong one misstates the workload and the risk."},
          {type:"example",label:"Rail / ERTMS",text:"UK ERTMS practice stratifies failures by operational consequence. MTBSAF, mean time between service-affecting failures, counts only failures causing a delay at or above a threshold (a 3-minute delay is the usual definition). MTBMF counts mission-cancelling failures. A unit can have a high technical MTBF yet a poor MTBSAF if its failures, though rare, tend to stop the train."},
          {type:"recall",q:"What distinguishes MTBSAF from plain MTBF?",a:"MTBSAF counts only service-affecting failures (e.g. ≥3-minute delay), not every technical failure."},
          {type:"match",pairs:[["MTTF","Mean time to failure — non-repaired, replaced items"],["MTBF","Mean time between failures — repairable items"],["MTBM","Mean time between maintenance — all maintenance"],["MTBSAF","Mean time between service-affecting failures only"]]},
          {type:"quickcheck",q:"A unit has a high MTBF but a low MTBSAF. Its failures are…",options:["frequent but harmless","rare but tend to stop the train","impossible","all minor faults"],answer:1,explain:"Rare technical failures that are disproportionately service-affecting."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"MTTF is used for…",options:["repairable items","non-repaired (replaced) items","software only","all items"],answer:1,explain:"MTTF = to failure, no repair."},
          {type:"mcq",q:"MTBF is used for…",options:["non-repairable items","repairable items","trackside only","never"],answer:1,explain:"Between failures = repairable."},
          {type:"mcq",q:"MTBSAF counts…",options:["all failures","only service-affecting failures","only repairs","only software faults"],answer:1,explain:"Service-affecting (delay threshold)."},
          {type:"mcq",q:"A high MTBF but low MTBSAF means failures are…",options:["frequent and harmless","rare but disruptive","impossible","all minor"],answer:1,explain:"Rare technical failures that tend to stop service."},
          {type:"mcq",q:"(carry-over) The wear-out region has hazard that is…",options:["falling","constant","rising","zero"],answer:2,explain:"Rising.",carry:true}
        ]}
      },
      { stage:2, title:"M3 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"Estimating MTBF, and the FIT unit"},
          {type:"prose",text:"From a test or service period, the point estimate of MTBF is the total accumulated operating time divided by the number of failures. Failure rate is its reciprocal, often quoted in FIT — failures per billion ($10^{9}$) hours."},
          {type:"formula",tex:"\\widehat{\\text{MTBF}}=\\dfrac{T}{r}, \\qquad \\lambda=\\dfrac{1}{\\text{MTBF}}, \\qquad 1\\ \\text{FIT}=10^{-9}\\,/\\text{h}",caption:"T = total operating time, r = number of failures"},
          {type:"prose",text:"Items still running at the end of the observation are censored (suspended): they contribute their operating time $T$ but not a failure to the count $r$. Ignoring censoring overstates the failure rate."},
          {type:"recall",q:"How do censored (suspended) units enter the MTBF estimate?",a:"They add their operating time to T but do not add to the failure count r."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"10 units run 1000 h each; 5 failures. Point MTBF = T/r (hours).",answer:2000,tol:10,unit:"h",worked:"T=10000 h, r=5 → 2000 h."},
          {type:"numeric",q:"λ = 1×10⁻⁶ /h. Express in FIT.",answer:1000,tol:1,unit:"FIT",worked:"1e-6 /h ÷ 1e-9 = 1000 FIT."},
          {type:"numeric",q:"Total operating time 50000 h, 2 failures. MTBF (hours).",answer:25000,tol:100,unit:"h",worked:"50000/2=25000."},
          {type:"mcq",q:"A censored unit contributes…",options:["a failure and its time","its time but no failure","nothing","two failures"],answer:1,explain:"Time only."},
          {type:"multistep",q:"8 units × 500 h, 4 failures. (a) total time T; (b) MTBF=T/r.",steps:[
              {prompt:"T (hours)",answer:4000,tol:1,unit:"h"},
              {prompt:"MTBF (hours)",answer:1000,tol:5,unit:"h"}
            ],worked:"8×500=4000; 4000/4=1000."},
          {type:"numeric",q:"(carry-over) Fraction failed by t = η for a Weibull. Decimal.",answer:0.632,tol:0.005,worked:"0.632.",carry:true}
        ]}
      },
      { stage:1, title:"M3 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"Confidence intervals on MTBF"},
          {type:"prose",text:"A point estimate $T/r$ is one number from noisy data; an interval states the uncertainty. For a time-terminated (Type I) test with a constant failure rate, the chi-squared distribution bounds the true MTBF. The lower bound uses $2r+2$ degrees of freedom — the '+2' matters most when failures are few or zero."},
          {type:"formula",tex:"\\text{MTBF}_{\\text{lower}}=\\dfrac{2T}{\\chi^{2}_{\\,\\alpha,\\,2r+2}}",caption:"One-sided lower confidence bound, time-terminated test"},
          {type:"prose",text:"The width of the interval shrinks as more failures are observed: low-failure tests give wide, cautious intervals. This is why demonstrating a high MTBF needs either long test time or many units. (Verify chi-squared critical values against a statistical table before using in a deliverable.)"},
          {type:"recall",q:"Why does the lower MTBF bound use 2r+2 degrees of freedom?",a:"For a time-terminated test it accounts for the incomplete final interval; the +2 keeps the bound valid even with few or zero failures."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"A confidence interval on MTBF expresses…",options:["the exact MTBF","the uncertainty in the estimate","the failure rate only","the repair time"],answer:1,explain:"Range of plausible true values."},
          {type:"mcq",q:"As the number of observed failures increases, the interval…",options:["widens","narrows","vanishes","is unchanged"],answer:1,explain:"More data → tighter bound."},
          {type:"mcq",q:"The lower bound (time-terminated) uses chi-squared with how many dof?",options:["2r","2r+1","2r+2","r"],answer:2,explain:"2r+2 for time-terminated lower bound."},
          {type:"numeric",q:"Lower bound MTBF = 2T/χ². T = 5000 h, χ² = 20. Hours.",answer:500,tol:1,unit:"h",worked:"2·5000/20=500."},
          {type:"numeric",q:"(carry-over) 10 units × 1000 h, 5 failures. Point MTBF (h).",answer:2000,tol:10,unit:"h",worked:"10000/5=2000.",carry:true}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 4 — RELIABILITY GROWTH (DUANE & CROW-AMSAA)
     =================================================================== */
  {
    id:"m4", title:"4 · Reliability Growth",
    stages:[
      { stage:3, title:"M4 · L3 — Concept",
        blocks:[
          {type:"heading",text:"Getting more reliable by fixing failures"},
          {type:"prose",text:"A new system rarely meets its reliability target on day one. As it is operated, failures are found, their causes investigated, and fixes applied. Reliability grows. The disciplined version of this is test-analyse-and-fix (TAAF): failures are not just repaired, they are designed out."},
          {type:"example",label:"Rail / ERTMS",text:"During ETCS fleet introduction, the in-service infancy period is precisely a reliability-growth phase. The DRACAS process captures each failure (with data from the JRU/OTDR and RBC), root cause is found, and corrective actions raise the achieved MTBF/MTBSAF over the first 12–20 months."},
          {type:"recall",q:"What does TAAF stand for, and what is its point?",a:"Test-Analyse-And-Fix; failures are investigated and designed out, not merely repaired, so reliability grows."},
          {type:"quickcheck",q:"In reliability terms, the ETCS in-service infancy period is a…",options:["wear-out phase","reliability-growth phase","steady state","decommissioning phase"],answer:1,explain:"DRACAS-driven corrective action raises achieved MTBF/MTBSAF — reliability growth."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"Reliability growth happens because…",options:["items age","failures are found and designed out","tests stop","λ is constant"],answer:1,explain:"Corrective action removes failure causes."},
          {type:"mcq",q:"TAAF means…",options:["Test And Forget","Test-Analyse-And-Fix","Total Average Annual Failures","Time Above Average Failure"],answer:1,explain:"Test-Analyse-And-Fix."},
          {type:"mcq",q:"The ETCS in-service infancy period is, in reliability terms, a…",options:["wear-out phase","growth phase","steady state","decommissioning phase"],answer:1,explain:"Reliability growth during introduction."},
          {type:"mcq",q:"(carry-over) MTBF is estimated as…",options:["r/T","T/r","T·r","1−T"],answer:1,explain:"T/r.",carry:true}
        ]}
      },
      { stage:2, title:"M4 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"The Duane plot"},
          {type:"prose",text:"Duane observed that, during growth, cumulative MTBF plotted against cumulative test time on log-log axes tends to fall on a straight line. The slope $\\alpha$ is the growth rate: steeper means faster improvement. A slope of zero means no growth; values around 0.3–0.5 indicate an effective programme."},
          {type:"formula",tex:"\\text{MTBF}_{\\text{cum}}(T)=c\\,T^{\\alpha} \\;\\Rightarrow\\; \\ln \\text{MTBF}_{\\text{cum}}=\\ln c+\\alpha\\ln T",caption:"Straight line of slope α on log-log axes"},
          {type:"predict",q:"Before sliding α: if the growth slope α doubles, does the line on the log-log plot get steeper, flatter, or stay the same?",a:"Steeper. α is the slope itself, so a larger α is a faster rate of reliability growth; α = 0 is a flat line, no growth."},
          {type:"sim",sim:"duane"},
          {type:"recall",q:"On a Duane plot, what does the slope represent?",a:"The reliability growth rate α; larger slope = faster growth."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"A Duane plot uses which axes?",options:["linear–linear","log–log of MTBF vs time","semi-log of failures","probability paper"],answer:1,explain:"log cumulative MTBF vs log cumulative time."},
          {type:"mcq",q:"A Duane slope α = 0 means…",options:["fast growth","no growth","negative growth","perfect reliability"],answer:1,explain:"Flat line = no improvement."},
          {type:"numeric",q:"Duane: MTBF_cum = c·T^α, c = 10, α = 0.5, T = 100 h. MTBF_cum (h).",answer:100,tol:1,unit:"h",worked:"10·100^0.5=10·10=100."},
          {type:"mcq",q:"A larger Duane slope α indicates…",options:["slower growth","faster growth","more failures","constant MTBF"],answer:1,explain:"Steeper = faster growth."},
          {type:"numeric",q:"(carry-over) λ = 1×10⁻⁶ /h in FIT.",answer:1000,tol:1,unit:"FIT",worked:"1000 FIT.",carry:true}
        ]}
      },
      { stage:1, title:"M4 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"Crow-AMSAA and the cumulative trap"},
          {type:"prose",text:"The Crow-AMSAA model gives Duane's line a statistical basis as a non-homogeneous Poisson process (NHPP) with failure intensity $\\lambda(t)=\\lambda\\beta t^{\\beta-1}$. Here $\\beta<1$ means improving reliability (failures slowing), $\\beta=1$ is a constant-rate process (no growth), $\\beta>1$ means worsening."},
          {type:"formula",tex:"\\text{MTBF}_{\\text{inst}}=\\dfrac{\\text{MTBF}_{\\text{cum}}}{1-\\alpha}",caption:"Instantaneous MTBF exceeds cumulative during growth"},
          {type:"prose",text:"The instantaneous MTBF — the reliability you have right now — is larger than the cumulative MTBF, which is dragged down by early failures. This is the cumulative trap: a field reliability requirement must be set on the instantaneous value, never the cumulative one. IEC 61124 governs reliability growth testing and demonstration."},
          {type:"sim",sim:"crowamsaa"},
          {type:"recall",q:"Why must a reliability requirement use instantaneous, not cumulative, MTBF?",a:"Cumulative MTBF is depressed by early failures; instantaneous MTBF reflects the current (improved) reliability. Using cumulative would understate present performance and mislead."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"In Crow-AMSAA, β < 1 means…",options:["worsening","improving reliability","no failures","constant MTBF exactly"],answer:1,explain:"Failures slowing = growth."},
          {type:"numeric",q:"MTBF_inst = MTBF_cum/(1−α). MTBF_cum = 120 h, α = 0.4. Instantaneous (h).",answer:200,tol:2,unit:"h",worked:"120/0.6=200."},
          {type:"mcq",q:"For a field reliability requirement you should quote…",options:["cumulative MTBF","instantaneous MTBF","the first MTBF","the lowest MTBF"],answer:1,explain:"Instantaneous reflects current reliability."},
          {type:"numeric",q:"MTBF_cum = 158 h, α = 0.5. MTBF_inst (h).",answer:316,tol:4,unit:"h",worked:"158/0.5=316."},
          {type:"multistep",q:"Duane c = 10, α = 0.4, T = 1000 h. (a) MTBF_cum; (b) MTBF_inst.",steps:[
              {prompt:"MTBF_cum = 10·1000^0.4 (h)",answer:158.5,tol:3,unit:"h"},
              {prompt:"MTBF_inst = cum/(1−0.4) (h)",answer:264,tol:5,unit:"h"}
            ],worked:"1000^0.4=15.85 →158.5; /0.6=264."},
          {type:"mcq",q:"(carry-over) Crow-AMSAA β = 1 corresponds to…",options:["growth","worsening","a constant-rate (HPP) process","wear-out"],answer:2,explain:"β=1 → homogeneous Poisson, no growth.",carry:true}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 5 — MAINTAINABILITY
     =================================================================== */
  {
    id:"m5", title:"5 · Maintainability",
    stages:[
      { stage:3, title:"M5 · L3 — Concept",
        blocks:[
          {type:"heading",text:"How quickly can it be put right?"},
          {type:"prose",text:"Maintainability is the ease and speed of restoring a failed item to service. Its headline measure is MTTR, mean time to repair. Reliability asks how often it fails; maintainability asks how long it is down each time. Both feed availability."},
          {type:"prose",text:"Maintainability is designed in: access, diagnostics, modularity, spares and clear procedures all shorten repair. FMEA/FMECA — failure modes, effects (and criticality) analysis — is the bottom-up technique that drives maintainable design by asking, for each component, how it can fail, what follows, and how serious it is."},
          {type:"example",label:"Rail",text:"A line-replaceable ETCS module with good diagnostics and a stocked spare can be swapped in minutes; a fault needing deep investigation and a special part keeps the unit down for hours. Same reliability, very different MTTR, very different availability."},
          {type:"recall",q:"What does MTTR measure, and how does it differ from MTBF?",a:"MTTR is the mean time to repair (how long down per failure); MTBF is how often failures occur. Maintainability vs reliability."},
          {type:"quickcheck",q:"Two identical-reliability ETCS modules: one is a swap-in LRU with good diagnostics, the other needs deep investigation and a special part. They differ most in…",options:["MTBF","MTTR (and so availability)","failure rate λ","hazard shape β"],answer:1,explain:"Same reliability, very different repair time, so very different availability."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"Maintainability is chiefly measured by…",options:["MTBF","MTTR","λ","β"],answer:1,explain:"Mean time to repair."},
          {type:"mcq",q:"FMECA is a … technique.",options:["top-down deductive","bottom-up inductive","statistical sampling","financial"],answer:1,explain:"Bottom-up from component failure modes."},
          {type:"mcq",q:"Which design feature most improves maintainability?",options:["heavier casing","good diagnostics and modular LRUs","more software","higher voltage"],answer:1,explain:"Access, diagnostics, modularity, spares."},
          {type:"mcq",q:"(carry-over) MTBF for repairable items is estimated by…",options:["T/r","r/T","T−r","λ·t"],answer:0,explain:"T/r.",carry:true}
        ]}
      },
      { stage:2, title:"M5 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"The maintainability function"},
          {type:"prose",text:"Just as reliability is the probability of surviving to a time, maintainability $M(t)$ is the probability that a repair is completed within a time $t$. With a constant repair rate $\\mu$, it has the same exponential form as reliability, but for restoration rather than survival."},
          {type:"formula",tex:"M(t)=1-e^{-\\mu t}, \\qquad \\mu=\\dfrac{1}{\\text{MTTR}}",caption:"Probability a repair completes by time t (constant repair rate μ)"},
          {type:"prose",text:"Real repair times are usually right-skewed, so the lognormal distribution often fits better than the exponential; a few long repairs pull the mean above the median. The repair rate $\\mu$ is the maintainability counterpart of the failure rate $\\lambda$."},
          {type:"recall",q:"If MTTR = 4 h, what is the repair rate μ?",a:"μ = 1/MTTR = 0.25 per hour."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"MTTR = 5 h. Repair rate μ = 1/MTTR (per hour).",answer:0.2,tol:0.005,unit:"/h",worked:"1/5=0.2."},
          {type:"numeric",q:"M(t)=1−e^(−μt). μ = 0.25 /h, t = 4 h. Decimal.",answer:0.632,tol:0.005,worked:"1−e^(−1)=0.632."},
          {type:"mcq",q:"Repair-time distributions are usually…",options:["symmetric","right-skewed (lognormal)","uniform","negative"],answer:1,explain:"A few long repairs skew right."},
          {type:"mcq",q:"μ is the maintainability counterpart of…",options:["β","η","λ","MTBF"],answer:2,explain:"Repair rate ↔ failure rate λ."},
          {type:"numeric",q:"(carry-over) MTBF_inst = MTBF_cum/(1−α), cum=120, α=0.4 (h).",answer:200,tol:2,unit:"h",worked:"120/0.6=200.",carry:true}
        ]}
      },
      { stage:1, title:"M5 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"From repair-time data to MTTR"},
          {type:"prose",text:"MTTR is the mean of the active corrective repair times. Where repair time is lognormal, the mean exceeds the median because of the long right tail; quoting only a median flatters the maintainability. Logistic and administrative delays (waiting for spares, staff, access) are excluded from the active MTTR but reappear later in operational availability."},
          {type:"formula",tex:"\\text{MTTR}=\\dfrac{\\sum_i \\lambda_i\\,t_{r,i}}{\\sum_i \\lambda_i}",caption:"Failure-rate-weighted mean of component repair times"},
          {type:"prose",text:"The weighting matters: a slow repair on a rarely-failing part affects MTTR less than a quick repair on a frequent one. This points maintainability effort at the high-rate failure modes identified in the FMECA."},
          {type:"recall",q:"Why weight component repair times by their failure rates in MTTR?",a:"Because frequent failures contribute more downtime overall; MTTR should reflect how often each repair is actually needed."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"Two modes: λ₁=0.002/h, t₁=2 h; λ₂=0.001/h, t₂=8 h. MTTR (weighted, h).",answer:4,tol:0.1,unit:"h",worked:"(0.002·2+0.001·8)/(0.003)= (0.004+0.008)/0.003 =4 h."},
          {type:"mcq",q:"For lognormal repair times, the mean is…",options:["below the median","equal to the median","above the median","always zero"],answer:2,explain:"Right tail pulls mean above median."},
          {type:"mcq",q:"Logistic/administrative delay is…",options:["part of active MTTR","excluded from active MTTR but hits operational availability","ignored entirely","the same as λ"],answer:1,explain:"Excluded from active repair; reduces operational availability."},
          {type:"numeric",q:"Repairs of 1, 2, 3, 6 h (equal weight). Mean MTTR (h).",answer:3,tol:0.05,unit:"h",worked:"(1+2+3+6)/4=3."},
          {type:"numeric",q:"(carry-over) M(t)=1−e^(−μt), μ=0.25/h, t=4 h. Decimal.",answer:0.632,tol:0.005,worked:"0.632.",carry:true}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 6 — AVAILABILITY
     =================================================================== */
  {
    id:"m6", title:"6 · Availability",
    stages:[
      { stage:3, title:"M6 · L3 — Concept",
        blocks:[
          {type:"heading",text:"The fraction of time it works"},
          {type:"prose",text:"Availability is the proportion of time a system is in a working state. It marries reliability (how often it fails) with maintainability (how long it is down): a system that fails rarely but takes days to fix may be less available than one that fails often but recovers in minutes."},
          {type:"example",label:"Rail",text:"Train service availability depends on both: an ETCS fault that is rare but takes the unit out of traffic for a shift can hurt availability more than a frequent fault cleared by a quick reset. Availability targets therefore drive both reliability and repair-time design."},
          {type:"recall",q:"Availability combines which two RAMS qualities?",a:"Reliability (failure frequency) and maintainability (repair time)."},
          {type:"diagram",id:"mttr-timeline",caption:"Availability is the up-time fraction of a fail–repair–run cycle: A = MTBF / (MTBF + MTTR)."},
          {type:"quickcheck",q:"A fault that is rare but takes a unit out of traffic for a whole shift, versus a frequent fault cleared by a quick reset — which hurts availability more?",options:["the rare long-downtime fault","the frequent quick-reset fault","they are identical","neither affects availability"],answer:0,explain:"Long downtime per event erodes availability even when failures are rare."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"Availability is…",options:["how often it fails","the fraction of time it works","the repair rate","the hazard"],answer:1,explain:"Uptime fraction."},
          {type:"mcq",q:"Availability depends on…",options:["reliability only","maintainability only","both reliability and maintainability","neither"],answer:2,explain:"Both."},
          {type:"mcq",q:"A rare failure with very long repair can give…",options:["high availability","low availability","zero failures","constant hazard"],answer:1,explain:"Long downtime erodes availability."},
          {type:"mcq",q:"(carry-over) MTTR measures…",options:["failure frequency","mean repair time","growth rate","hazard"],answer:1,explain:"Mean time to repair.",carry:true}
        ]}
      },
      { stage:2, title:"M6 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"Inherent availability"},
          {type:"prose",text:"The core formula sets uptime against uptime plus downtime. Inherent availability uses only active repair time (MTTR), the best the design can do; operational availability adds the real-world logistic and administrative delays and is always lower."},
          {type:"formula",tex:"A_i=\\dfrac{\\text{MTBF}}{\\text{MTBF}+\\text{MTTR}}",caption:"Inherent availability"},
          {type:"predict",q:"MTBF = 500 h sounds excellent. With MTTR = 8 h, do you expect availability above or below 99%?",a:"Just below: A = 500/508 = 0.9843, about 98.4%. Even a high MTBF is dragged down by repair time, which is why MTTR matters as much as MTBF."},
          {type:"sim",sim:"availability"},
          {type:"recall",q:"How does operational availability differ from inherent availability?",a:"Operational availability includes logistic/administrative delays as well as active repair, so it is lower."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"MTBF = 90 h, MTTR = 10 h. Inherent availability A = MTBF/(MTBF+MTTR). Decimal.",answer:0.9,tol:0.005,worked:"90/100=0.9."},
          {type:"numeric",q:"MTBF = 500 h, MTTR = 8 h. Availability (decimal, 4 dp).",answer:0.9843,tol:0.001,worked:"500/508=0.98425."},
          {type:"mcq",q:"Operational availability vs inherent availability is…",options:["higher","lower","equal","undefined"],answer:1,explain:"Extra delays reduce it."},
          {type:"mcq",q:"To raise availability you can…",options:["raise MTBF or lower MTTR","only raise MTTR","only lower MTBF","do nothing"],answer:0,explain:"Either lever works."},
          {type:"numeric",q:"(carry-over) MTTR=5 h, repair rate μ=1/MTTR (/h).",answer:0.2,tol:0.005,unit:"/h",worked:"0.2.",carry:true}
        ]}
      },
      { stage:1, title:"M6 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"Steady-state availability and downtime"},
          {type:"prose",text:"With constant failure and repair rates, availability reaches a steady state expressible through the rates directly, and the expected downtime over a period follows from the unavailability."},
          {type:"formula",tex:"A=\\dfrac{\\mu}{\\lambda+\\mu}=\\dfrac{\\text{MTBF}}{\\text{MTBF}+\\text{MTTR}}, \\qquad D_{\\text{year}}=(1-A)\\times 8760\\ \\text{h}",caption:"Steady-state availability and annual downtime"},
          {type:"prose",text:"Translating availability into hours per year makes the target tangible: 99% availability is about 88 hours of downtime a year; 99.9% is under 9 hours. Each extra '9' costs an order of magnitude in either MTBF or MTTR."},
          {type:"sim",sim:"availability"},
          {type:"recall",q:"How many hours per year does 99% availability imply?",a:"(1−0.99)×8760 ≈ 87.6 h per year."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"A = 0.99. Downtime per year = (1−A)×8760 (hours).",answer:87.6,tol:1,unit:"h",worked:"0.01×8760=87.6."},
          {type:"numeric",q:"A = μ/(λ+μ), λ = 0.01/h, μ = 0.99/h. Decimal.",answer:0.99,tol:0.002,worked:"0.99/1.00=0.99."},
          {type:"numeric",q:"A = 0.999. Annual downtime (hours).",answer:8.76,tol:0.2,unit:"h",worked:"0.001×8760=8.76."},
          {type:"multistep",q:"MTBF = 200 h, MTTR = 2 h. (a) A; (b) annual downtime (h).",steps:[
              {prompt:"A = MTBF/(MTBF+MTTR)",answer:0.9901,tol:0.001},
              {prompt:"Downtime/yr = (1−A)×8760 (h)",answer:86.7,tol:2,unit:"h"}
            ],worked:"200/202=0.99010; (1−0.99010)×8760≈86.7 h."},
          {type:"numeric",q:"(carry-over) MTBF=500, MTTR=8. A (4 dp).",answer:0.9843,tol:0.001,worked:"0.9843.",carry:true}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 7 — SAFETY
     =================================================================== */
  {
    id:"m7", title:"7 · Safety",
    stages:[
      { stage:3, title:"M7 · L3 — Concept",
        blocks:[
          {type:"heading",text:"Hazard, risk and tolerability"},
          {type:"prose",text:"Safety engineering manages harm, not just failure. A hazard is a condition that could lead to an accident. Risk combines how often a hazardous event occurs with how severe its consequence would be. The aim is not zero risk, which is unattainable, but tolerable risk: risk reduced to a level accepted as reasonable."},
          {type:"prose",text:"The tolerable hazard rate (THR) is the maximum acceptable frequency for a given hazard. Safety Integrity Level (SIL) 1 to 4 is a banding of how much risk reduction a function must deliver, with SIL 4 the most demanding."},
          {type:"example",label:"Rail / ERTMS",text:"Core ETCS onboard functions sit at the SIL 4 boundary. The system boundary for this programme is the onboard ETCS only; trackside, lineside and RBC hazards are apportioned elsewhere. Reliability keeps trains running; safety integrity keeps them from running into danger."},
          {type:"recall",q:"What is a tolerable hazard rate (THR)?",a:"The maximum acceptable frequency of occurrence for a specified hazard."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"Risk is a combination of…",options:["cost and time","frequency and consequence","MTBF and MTTR","β and η"],answer:1,explain:"Frequency × severity."},
          {type:"mcq",q:"The most demanding safety integrity level is…",options:["SIL 1","SIL 2","SIL 3","SIL 4"],answer:3,explain:"SIL 4 highest."},
          {type:"mcq",q:"THR is the…",options:["mean repair time","maximum acceptable hazard frequency","growth slope","availability"],answer:1,explain:"Tolerable hazard rate."},
          {type:"mcq",q:"Core ETCS onboard functions are at which SIL?",options:["SIL 1","SIL 2","SIL 3","SIL 4"],answer:3,explain:"SIL 4 boundary."},
          {type:"mcq",q:"(carry-over) Availability is…",options:["failure frequency","fraction of time working","repair rate","hazard"],answer:1,explain:"Uptime fraction.",carry:true}
        ]}
      },
      { stage:2, title:"M7 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"SIL bands and the safety analyses"},
          {type:"prose",text:"For continuous-demand (high-demand) functions, each SIL maps to a band of tolerable failure/hazard rate, the probability of dangerous failure per hour (PFH). SIL 4 corresponds to a THR/PFH of less than $10^{-8}$ down to $\\ge 10^{-9}$ per hour; each lower SIL relaxes the band by a factor of ten."},
          {type:"formula",tex:"\\text{SIL 4}:\\ 10^{-9}\\le \\text{PFH} < 10^{-8}\\,/\\text{h}",caption:"High-demand SIL 4 dangerous-failure band (per hour)"},
          {type:"prose",text:"Two complementary analyses quantify the rates. Fault Tree Analysis (FTA) is top-down and deductive: a top event is decomposed through AND/OR gates to basic events and minimal cut sets. FMECA is bottom-up: component failure modes and their rates populate the basic events of the tree. Event Tree Analysis traces forward from an initiating event to weighted outcomes."},
          {type:"diagram",id:"fta",caption:"Fault tree: a top event decomposed through OR and AND gates down to basic events. OR adds probabilities, AND multiplies them."},
          {type:"recall",q:"How do FTA and FMECA fit together?",a:"FMECA (bottom-up) supplies component failure modes and rates that populate the basic events of the top-down FTA."},
          {type:"quickcheck",q:"Two independent basic events, each p = 0.01, under an AND gate. Top-event probability?",options:["0.02","0.0001","0.0199","0.01"],answer:1,explain:"AND multiplies independent probabilities: 0.01 × 0.01 = 1×10⁻⁴."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"FTA is…",options:["bottom-up inductive","top-down deductive","a financial method","a repair model"],answer:1,explain:"Top-down from a top event."},
          {type:"mcq",q:"SIL 4 (high-demand) PFH band is about…",options:["10⁻⁵ to 10⁻⁴/h","10⁻⁹ to 10⁻⁸/h","10⁻²/h","1/h"],answer:1,explain:"10⁻⁹ ≤ PFH < 10⁻⁸ per hour."},
          {type:"numeric",q:"FTA AND gate, two independent basic events each p = 0.01. Top-event probability.",answer:0.0001,tol:0.00001,worked:"AND multiplies: 0.01×0.01=1e-4."},
          {type:"numeric",q:"FTA OR gate, two independent events each p = 0.01. Top probability (1−(1−p)²).",answer:0.0199,tol:0.0005,worked:"1−0.99²=0.0199 (≈ sum for small p)."},
          {type:"mcq",q:"(carry-over) FMECA is…",options:["top-down","bottom-up inductive","a CI method","a Duane plot"],answer:1,explain:"Bottom-up.",carry:true}
        ]}
      },
      { stage:1, title:"M7 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"THR apportionment in ETCS"},
          {type:"prose",text:"A system-level THR is divided among the functions that could cause the hazard, so the sub-allocations sum to no more than the whole. For ETCS, SUBSET-091 sets a core onboard hazard budget of $1.0\\times10^{-9}$ per hour, apportioned (in v3.6.0) as $0.67\\times10^{-9}$/h to the trusted onboard functions and $0.33\\times10^{-9}$/h to the transmission path."},
          {type:"formula",tex:"\\text{THR}_{\\text{system}} \\ge \\sum_i \\text{THR}_i \\;\\Rightarrow\\; 1.0\\times10^{-9}=0.67\\times10^{-9}+0.33\\times10^{-9}\\ /\\text{h}",caption:"ETCS core hazard budget split (SUBSET-091 v3.6.0)"},
          {type:"prose",text:"AND-gate redundancy multiplies small probabilities, so duplicating an independent channel squares its failure probability — the route to meeting demanding THRs. (Project apportionment should be confirmed against the Siemens System Safety Plan, which may refine these values.)"},
          {type:"diagram",id:"rbd-parallel",caption:"Parallel (redundant) configuration: the system survives if either channel survives, so failure probabilities multiply — duplicating an independent channel squares the dangerous-failure probability."},
          {type:"recall",q:"How is the ETCS core onboard THR of 1×10⁻⁹/h apportioned in SUBSET-091 v3.6.0?",a:"0.67×10⁻⁹/h to trusted onboard functions and 0.33×10⁻⁹/h to the transmission path."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"numeric",q:"ETCS onboard THR budget = 1.0×10⁻⁹/h; transmission gets 0.33×10⁻⁹/h. Onboard share (×10⁻⁹/h).",answer:0.67,tol:0.01,worked:"1.0−0.33=0.67."},
          {type:"mcq",q:"Apportioned THRs must…",options:["each exceed the system THR","sum to no more than the system THR","be ignored","equal the MTBF"],answer:1,explain:"Sub-allocations sum within the budget."},
          {type:"numeric",q:"Two independent redundant channels, each dangerous-failure prob 1×10⁻⁴. Combined (AND).",answer:1e-8,tol:1e-9,worked:"(1e-4)²=1e-8."},
          {type:"mcq",q:"Independent redundancy (AND gate) on failure probabilities…",options:["adds them","multiplies them","subtracts them","leaves them"],answer:1,explain:"Multiplies → much smaller."},
          {type:"numeric",q:"(carry-over) SIL 4 lower PFH bound, as a power of ten per hour (enter the exponent, e.g. −9).",answer:-9,tol:0.1,worked:"10⁻⁹/h.",carry:true}
        ]}
      }
    ]
  },

  /* ===================================================================
     MODULE 8 — RAMS LIFECYCLE & STANDARDS
     =================================================================== */
  {
    id:"m8", title:"8 · RAMS Lifecycle & Standards",
    stages:[
      { stage:3, title:"M8 · L3 — Concept",
        blocks:[
          {type:"heading",text:"RAMS as one disciplined process"},
          {type:"prose",text:"RAMS bundles Reliability, Availability, Maintainability and Safety into a single managed process across a system's life. The governing standard, BS EN 50126, sets out a lifecycle — usually drawn as a V — from concept and requirements down through design and build, then up through integration, validation and into operation and disposal."},
          {type:"prose",text:"The left arm specifies and apportions requirements; the right arm demonstrates them by test and assessment. Safety targets set early are traced down to the design and proven on the way back up, with a hazard log running throughout."},
          {type:"diagram",id:"v-lifecycle",caption:"BS EN 50126 RAMS lifecycle as a V: the left arm specifies and apportions, the right arm integrates, validates and accepts."},
          {type:"example",label:"Rail / ERTMS",text:"On the ECDP Class 66 fitment, RAMS evidence is produced against this lifecycle: reliability and safety requirements are apportioned to the onboard ETCS, and the OEM (Siemens) submissions are reviewed for compliance before acceptance."},
          {type:"recall",q:"What does the V-model's left arm do versus its right arm?",a:"Left arm specifies and apportions requirements; right arm demonstrates them through integration, test and validation."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"RAMS stands for…",options:["Rail Asset Management System","Reliability, Availability, Maintainability, Safety","Risk And Mitigation Strategy","Repair And Maintenance Schedule"],answer:1,explain:"R, A, M, S."},
          {type:"mcq",q:"The generic RAMS lifecycle standard is…",options:["BS EN 50128","BS EN 50126","IEC 61124","ISO 9001"],answer:1,explain:"EN 50126 = RAMS process/lifecycle."},
          {type:"mcq",q:"The V-model right arm is mainly about…",options:["specifying requirements","integration, test and validation","disposal only","costing"],answer:1,explain:"Demonstration side."},
          {type:"mcq",q:"(carry-over) SIL 4 is the…",options:["least demanding","most demanding integrity level","a repair metric","a growth slope"],answer:1,explain:"Most demanding.",carry:true}
        ]}
      },
      { stage:2, title:"M8 · L2 — Formulae",
        blocks:[
          {type:"heading",text:"The standards and CSM-RA"},
          {type:"prose",text:"Three CENELEC standards divide the work. BS EN 50126 owns the overall RAMS process. BS EN 50128 covers software for railway control and protection (now being superseded by EN 50716, published December 2023 and mandatory from October 2026, which unifies signalling and rolling-stock software). BS EN 50129 covers safety-related electronic hardware and defines the structure of the safety case."},
          {type:"prose",text:"Above these sits the Common Safety Method for Risk Evaluation and Assessment (CSM-RA, Regulation 402/2013). It requires that risk from any significant change be controlled by one of three acceptance principles: application of recognised codes of practice; comparison with a similar reference system; or explicit risk estimation. An independent Assessment Body (AsBo) audits the process."},
          {type:"recall",q:"Name the three CSM-RA risk acceptance principles.",a:"Codes of practice; reference system comparison; explicit risk estimation."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"BS EN 50129 defines the structure of the…",options:["maintenance plan","safety case","Duane plot","FIT budget"],answer:1,explain:"Safety case for safety-related electronic systems."},
          {type:"mcq",q:"BS EN 50128 (railway software) is being superseded by…",options:["EN 50126","EN 50716","IEC 61124","ISO 9001"],answer:1,explain:"EN 50716 (Dec 2023, mandatory Oct 2026)."},
          {type:"mcq",q:"CSM-RA is established by…",options:["Regulation 402/2013","EN 50126","IEC 61508","ROGS only"],answer:0,explain:"EU Reg 402/2013."},
          {type:"mcq",q:"Which is NOT a CSM-RA acceptance principle?",options:["codes of practice","reference system","explicit risk estimation","lowest bidder"],answer:3,explain:"The three are CoP, reference system, explicit risk estimation."},
          {type:"mcq",q:"An AsBo provides…",options:["the repair","independent assessment of the safety process","the spares","the timetable"],answer:1,explain:"Independent assessment body."},
          {type:"mcq",q:"(carry-over) FTA decomposes a top event through…",options:["AND/OR gates to basic events","Duane slopes","repair rates","SIL bands"],answer:0,explain:"Gates to basic events.",carry:true}
        ]}
      },
      { stage:1, title:"M8 · L1 — Quantitative",
        blocks:[
          {type:"heading",text:"Apportionment and the feedback loop"},
          {type:"prose",text:"The EN 50126 lifecycle is, quantitatively, a chain of apportionment and demonstration. Risk is analysed and tolerability decided in Phase 3 (risk analysis and evaluation); the system-level safety targets, including the THR, are then established in Phase 4 (specification of system requirements, Cl 7.5) and apportioned to functions and sub-systems in Phase 5 (architecture and apportionment, Cl 7.6) using FTA or reliability block diagrams. The targets are validated on the right arm, at Phase 9 (system validation). Reliability and availability targets are apportioned the same way."},
          {type:"diagram",id:"rbd-series",caption:"Series reliability block diagram: every block must work for the system to work, so reliabilities multiply and any one failure fails the system."},
          {type:"quickcheck",q:"In EN 50126, the system THR is apportioned down to functions using…",options:["the timetable","FTA or reliability block diagrams","the spares list","Weibull probability paper"],answer:1,explain:"FTA / RBD decompose and apportion the budget across functions and sub-systems."},
          {type:"prose",text:"Operation closes the loop. DRACAS/FRACAS — the failure reporting, analysis and corrective action system — captures in-service failures, feeds root-cause analysis and corrective action, and updates the hazard log and the reliability estimates. It is the mechanism by which the reliability growth of Module 4 actually happens, and by which the safety case stays valid in service."},
          {type:"example",label:"Rail / ERTMS",text:"On ECDP, DRACAS draws on JRU/OTDR and RBC data; each service-affecting failure is analysed and corrective actions are tracked, raising achieved MTBSAF over the infancy period while keeping the EN 50129 safety case current."},
          {type:"recall",q:"What role does DRACAS/FRACAS play in the lifecycle?",a:"It captures in-service failures and drives root-cause and corrective action, enabling reliability growth and keeping the safety case and hazard log valid."}
        ],
        test:{ numQuestions:3, pool:[
          {type:"mcq",q:"In EN 50126, the system THR is apportioned to functions using…",options:["FTA or reliability block diagrams","the timetable","the spares list","Weibull paper"],answer:0,explain:"FTA/RBD apportionment."},
          {type:"mcq",q:"DRACAS/FRACAS primarily…",options:["sets the budget","captures failures and drives corrective action","writes the timetable","prices spares"],answer:1,explain:"Failure reporting, analysis, corrective action."},
          {type:"mcq",q:"DRACAS is the mechanism that enables…",options:["wear-out","reliability growth in service","higher MTTR","SIL reduction"],answer:1,explain:"Corrective action grows reliability."},
          {type:"numeric",q:"(carry-over) ETCS onboard share of the 1.0×10⁻⁹/h THR, transmission taking 0.33 (×10⁻⁹/h).",answer:0.67,tol:0.01,worked:"1.0−0.33=0.67.",carry:true},
          {type:"multistep",q:"(carry-over, synthesis) MTBF = 400 h, MTTR = 4 h. (a) availability A; (b) annual downtime (h).",steps:[
              {prompt:"A = MTBF/(MTBF+MTTR)",answer:0.9901,tol:0.001},
              {prompt:"Downtime/yr = (1−A)×8760 (h)",answer:86.7,tol:2,unit:"h"}
            ],worked:"400/404=0.99010; (1−A)×8760≈86.7 h.",carry:true}
        ]}
      }
    ]
  }

  ]
};
