"use client";

import { useState } from "react";
import { analyzeLongevityInput, LongevityAnalysisResult } from "@/lib/longevityCalc";

export default function Home() {
  const [chronologicalAge, setChronologicalAge] = useState<number>(45);
  const [fastingFrequency, setFastingFrequency] = useState<"Daily 16:8 Intermittent" | "Weekly 24h Fast" | "Rarely Fast">("Daily 16:8 Intermittent");
  const [exerciseHoursPerWeek, setExerciseHoursPerWeek] = useState<number>(4);
  const [supplementsInput, setSupplementsInput] = useState<string>("NMN, Omega-3, Metformin");
  const [analysisResult, setAnalysisResult] = useState<LongevityAnalysisResult | null>(null);

  // Chat Drawer States
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    {
      role: "assistant",
      text: "Welcome to LongevityOS.ai. I am your 24/7 AI Anti-Aging & Cellular Clock Concierge. Ask me about Rapamycin micro-dosing protocol, NMN NAD+ restoration, Fisetin senolytic pulses, or fasting-induced autophagy flux.",
    },
  ]);
  const [userQuery, setUserQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<"SELECT" | "PAYING" | "SUCCESS">("SELECT");

  const handleRunCalculator = () => {
    const supps = supplementsInput.split(",").map((s) => s.trim()).filter(Boolean);
    const result = analyzeLongevityInput({
      chronologicalAge,
      fastingFrequency,
      exerciseHoursPerWeek,
      currentSupplements: supps,
    });
    setAnalysisResult(result);
  };

  const handleQuickQuestion = (question: string) => {
    setUserQuery(question);
    setIsChatOpen(true);
    handleSendMessage(question);
  };

  const handleSendMessage = async (queryOverride?: string) => {
    const textToSend = queryOverride || userQuery;
    if (!textToSend.trim()) return;

    const newMessages = [...chatMessages, { role: "user" as const, text: textToSend.trim() }];
    setChatMessages(newMessages);
    if (!queryOverride) setUserQuery("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToSend }),
      });

      if (!response.ok) throw new Error("API call failed");

      const data = await response.json();
      setChatMessages([
        ...newMessages,
        { role: "assistant", text: data.text || "Failed to retrieve response." },
      ]);
    } catch {
      setChatMessages([
        ...newMessages,
        { role: "assistant", text: "An error occurred while generating the anti-aging response." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartCheckout = () => {
    setCheckoutStep("SELECT");
    setIsCheckoutOpen(true);
  };

  const handleProcessPayment = () => {
    setCheckoutStep("PAYING");
    setTimeout(() => {
      setCheckoutStep("SUCCESS");
    }, 1500);
  };

  return (
    <div style={{ position: "relative", width: "100%", minHeight: "100vh", overflowX: "hidden" }}>
      <div className="bg-mesh" />

      {/* Top Banner Ticker */}
      <div style={{ background: "rgba(16, 185, 129, 0.08)", borderBottom: "1px solid rgba(16, 185, 129, 0.2)", padding: "8px 16px", textAlign: "center", fontSize: "12px", color: "var(--emerald-fixed)", fontWeight: "600" }} className="mono-readout">
        [STITCH_MCP_DESIGN] :: GOOGLE DEEPMIND SIRT1 & MTORC1 CELLULAR AUTOPHAGY DATASET CONNECTED
      </div>

      {/* Glassmorphism Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(20px)", background: "rgba(5, 11, 8, 0.85)", borderBottom: "1px solid var(--border-glass)" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "linear-gradient(135deg, #10B981 0%, #F59E0B 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", boxShadow: "0 0 15px rgba(16, 185, 129, 0.4)" }}>
              🧪
            </div>
            <div>
              <span style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "-0.5px", color: "#FFF" }}>
                Longevity<span className="gradient-text-emerald">OS.ai</span>
              </span>
              <span style={{ fontSize: "10px", color: "var(--amber-neon)", border: "1px solid rgba(245, 158, 11, 0.3)", padding: "1px 6px", borderRadius: "4px", marginLeft: "8px" }} className="mono-readout">
                BIOHACKER_PRO
              </span>
            </div>
          </div>

          <nav style={{ display: "flex", gap: "24px", alignItems: "center" }}>
            <a href="#calculator" style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500" }}>Biological Age</a>
            <a href="#evidence" style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500" }}>Senolytics Stack</a>
            <a href="#pricing" style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500" }}>Pro Membership</a>
            <button
              onClick={() => setIsChatOpen(true)}
              style={{ background: "rgba(16, 185, 129, 0.12)", border: "1px solid var(--border-emerald-glow)", color: "var(--emerald-fixed)", padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}
              className="mono-readout"
            >
              💬 AI 1:1 LONGEVITY CONCIERGE
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ maxWidth: "1040px", margin: "60px auto 80px", padding: "0 24px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "4px", background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", color: "var(--emerald-fixed)", fontSize: "12px", fontWeight: "600", marginBottom: "28px" }} className="mono-readout">
          <span>⌛</span> GLOBAL AI CELLULAR AGE & SENOLYTICS CONCIERGE
        </div>

        <h1 style={{ fontSize: "52px", fontWeight: "800", lineHeight: "1.15", marginBottom: "24px", letterSpacing: "-1.5px" }}>
          Reverse Your Biological Age
          <br />
          <span className="gradient-text-emerald">mTOR & SIRT1 Precision Protocols</span>
        </h1>

        <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: "1.7", maxWidth: "820px", margin: "0 auto 40px" }}>
          Engineered for high-net-worth biohackers & longevity enthusiasts.
          <br />
          Evaluate DNAm epigenetic clock reduction, clear senescent zombie cells with Fisetin, and optimize Rapamycin micro-dose protocols.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap", marginBottom: "60px" }}>
          <a href="#calculator" className="btn-emerald">
            ⚡ Calculate Biological Age & Autophagy Flux
          </a>
          <button onClick={handleStartCheckout} className="btn-ghost-amber">
            💳 Join Biohacker Pro Membership ($99/mo)
          </button>
        </div>

        {/* Live Metrics Counter Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
          <div className="glass-card" style={{ padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: "36px", fontWeight: "800", color: "var(--emerald-fixed)", marginBottom: "4px" }} className="mono-readout">-4.5 Years</div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500" }}>Average Bio-Age Reduction</div>
          </div>
          <div className="glass-card" style={{ padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: "36px", fontWeight: "800", color: "var(--amber-neon)", marginBottom: "4px" }} className="mono-readout">5 mg / wk</div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500" }}>Rapamycin Intermittent Micro-dose</div>
          </div>
          <div className="glass-card" style={{ padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: "36px", fontWeight: "800", color: "var(--cyan-fixed)", marginBottom: "4px" }} className="mono-readout">TIER 1</div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500" }}>PubMed Longevity Evidence Grade</div>
          </div>
        </div>
      </section>

      {/* Live Calculator Section */}
      <section id="calculator" style={{ maxWidth: "940px", margin: "0 auto 100px", padding: "0 24px" }}>
        <div className="glass-card-glow" style={{ padding: "40px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <div style={{ fontSize: "12px", color: "var(--emerald-fixed)", fontWeight: "700", marginBottom: "4px" }} className="mono-readout">
                STITCH_MCP CELLULAR CLOCK ENGINE
              </div>
              <h2 style={{ fontSize: "26px", fontWeight: "800" }}>AI Biological Age & Senolytics Calculator</h2>
            </div>
            <span style={{ fontSize: "11px", background: "rgba(255, 255, 255, 0.05)", border: "1px solid var(--border-glass)", padding: "6px 12px", borderRadius: "4px", color: "var(--text-muted)" }} className="mono-readout">
              HORVATH_DNAm_ALGORITHM
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "28px" }}>
            <div>
              <label style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: "600", display: "block", marginBottom: "8px" }} className="mono-readout">
                CHRONOLOGICAL_AGE
              </label>
              <input
                type="number"
                value={chronologicalAge}
                onChange={(e) => setChronologicalAge(parseInt(e.target.value) || 0)}
                style={{ width: "100%", padding: "14px", borderRadius: "8px", background: "var(--bg-obsidian)", border: "1px solid var(--border-glass)", color: "#FFF", fontSize: "14px", outline: "none" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: "600", display: "block", marginBottom: "8px" }} className="mono-readout">
                FASTING_ROUTINE
              </label>
              <select
                value={fastingFrequency}
                onChange={(e) => setFastingFrequency(e.target.value as "Daily 16:8 Intermittent" | "Weekly 24h Fast" | "Rarely Fast")}
                style={{ width: "100%", padding: "14px", borderRadius: "8px", background: "var(--bg-obsidian)", border: "1px solid var(--border-glass)", color: "#FFF", fontSize: "14px", outline: "none" }}
              >
                <option value="Daily 16:8 Intermittent">Daily 16:8 Intermittent Fasting</option>
                <option value="Weekly 24h Fast">Weekly 24-Hour Prolonged Fast</option>
                <option value="Rarely Fast">Rarely Fast / No Regular Fasting</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: "600", display: "block", marginBottom: "8px" }} className="mono-readout">
                EXERCISE_HOURS_PER_WEEK
              </label>
              <input
                type="number"
                value={exerciseHoursPerWeek}
                onChange={(e) => setExerciseHoursPerWeek(parseInt(e.target.value) || 0)}
                style={{ width: "100%", padding: "14px", borderRadius: "8px", background: "var(--bg-obsidian)", border: "1px solid var(--border-glass)", color: "#FFF", fontSize: "14px", outline: "none" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: "600", display: "block", marginBottom: "8px" }} className="mono-readout">
                CURRENT_SUPPLEMENT_STACK
              </label>
              <input
                type="text"
                value={supplementsInput}
                onChange={(e) => setSupplementsInput(e.target.value)}
                placeholder="e.g. NMN, Rapamycin, Metformin, Fisetin"
                style={{ width: "100%", padding: "14px", borderRadius: "8px", background: "var(--bg-obsidian)", border: "1px solid var(--border-glass)", color: "#FFF", fontSize: "14px", outline: "none" }}
              />
            </div>
          </div>

          <button onClick={handleRunCalculator} className="btn-emerald" style={{ width: "100%", justifyContent: "center" }}>
            ⚡ Calculate Bio-Age & Generate Stack
          </button>

          {/* Result Render */}
          {analysisResult && (
            <div style={{ marginTop: "32px", padding: "28px", borderRadius: "14px", background: "var(--bg-obsidian)", border: "1px solid var(--border-emerald-glow)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
                <div>
                  <div style={{ fontSize: "11px", color: "var(--emerald-fixed)" }} className="mono-readout">EPIGENETIC_CLOCK_OUTPUT</div>
                  <h3 style={{ fontSize: "18px", fontWeight: "700" }}>Biological Age: {analysisResult.biologicalAgeEst} YRS (Chronological: {chronologicalAge} YRS)</h3>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "24px", fontWeight: "800", color: "var(--emerald-fixed)" }} className="mono-readout">
                    -{analysisResult.ageReductionYears} YRS REVERSED
                  </span>
                </div>
              </div>

              <div style={{ background: "var(--bg-container)", padding: "16px", borderRadius: "10px", marginBottom: "20px", border: "1px solid var(--border-glass)" }}>
                <div style={{ fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--amber-neon)" }} className="mono-readout">OPTIMAL_DAILY_LONGEVITY_ROUTINE:</div>
                <div style={{ fontSize: "13px", color: "var(--text-primary)", marginBottom: "4px" }}>{analysisResult.longevityProtocolRoutine.morning}</div>
                <div style={{ fontSize: "13px", color: "var(--text-primary)", marginBottom: "4px" }}>{analysisResult.longevityProtocolRoutine.afternoon}</div>
                <div style={{ fontSize: "13px", color: "var(--text-primary)" }}>{analysisResult.longevityProtocolRoutine.evening}</div>
              </div>

              <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "12px", color: "#FFF" }}>🧬 Precision Anti-Aging Protocol Stack:</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {analysisResult.recommendedStack.map((item, idx) => (
                  <div key={idx} style={{ background: "var(--bg-container)", padding: "16px", borderRadius: "10px", border: "1px solid var(--border-glass)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px", flexWrap: "wrap", gap: "8px" }}>
                      <span style={{ fontSize: "15px", fontWeight: "800", color: "#FFF" }}>{item.name} <span style={{ fontSize: "11px", color: "var(--cyan-fixed)" }}>({item.targetGene} Target)</span></span>
                      <span style={{ padding: "2px 8px", borderRadius: "4px", background: "rgba(16, 185, 129, 0.2)", border: "1px solid var(--emerald-fixed)", color: "var(--emerald-fixed)", fontSize: "10px", fontWeight: "800" }} className="mono-readout">{item.provenGrade}</span>
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                      • <b>Clinical Dose</b>: {item.clinicalDose}
                      <br />
                      • <b>Mechanism</b>: {item.longevityMechanism} | PubMed: <a href={`https://pubmed.ncbi.nlm.nih.gov/${item.pubMedPmid}`} target="_blank" rel="noreferrer" style={{ color: "var(--amber-neon)" }}>{item.pubMedPmid} ↗</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Biohacker Pricing Section */}
      <section id="pricing" style={{ maxWidth: "940px", margin: "0 auto 120px", padding: "0 24px", textAlign: "center" }}>
        <div style={{ fontSize: "12px", color: "var(--emerald-fixed)", fontWeight: "700", marginBottom: "6px" }} className="mono-readout">BIOHACKER_MEMBERSHIP_TIERS</div>
        <h2 style={{ fontSize: "34px", fontWeight: "800", marginBottom: "16px" }}>Invest in Your Cellular Lifespan</h2>
        <p style={{ fontSize: "15px", color: "var(--text-secondary)", marginBottom: "48px" }}>Unlock 24/7 AI Anti-Aging Concierge and epigenetic biological clock tracking.</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "28px" }}>
          <div className="glass-card" style={{ padding: "40px", textAlign: "left" }}>
            <h3 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "8px" }}>Basic Clock Plan</h3>
            <div style={{ fontSize: "36px", fontWeight: "800", marginBottom: "24px" }} className="mono-readout">$0</div>
            <ul style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "2.2", marginBottom: "32px" }}>
              <li>✓ Free Epigenetic Biological Age Estimate</li>
              <li>✓ Senescent Cell Accumulation Score</li>
              <li>✓ Basic NAD+ & Caloric Restriction Protocol</li>
            </ul>
            <a href="#calculator" style={{ display: "block", textAlign: "center", padding: "14px", borderRadius: "8px", border: "1px solid var(--border-glass)", color: "#FFF", fontWeight: "700" }}>
              Calculate Free Age
            </a>
          </div>

          <div className="glass-card-glow" style={{ padding: "40px", textAlign: "left", position: "relative" }}>
            <div style={{ position: "absolute", top: "-12px", right: "24px", padding: "4px 12px", borderRadius: "4px", background: "var(--emerald-neon)", color: "#002113", fontSize: "11px", fontWeight: "800" }} className="mono-readout">
              MOST_POPULAR
            </div>
            <h3 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "8px" }}>Biohacker Pro Membership</h3>
            <div style={{ fontSize: "36px", fontWeight: "800", color: "var(--emerald-fixed)", marginBottom: "24px" }} className="mono-readout">
              $99 <span style={{ fontSize: "14px", color: "var(--text-muted)", fontWeight: "400" }}>/ mo</span>
            </div>
            <ul style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "2.2", marginBottom: "32px" }}>
              <li>✓ <b>24/7 1:1 AI Anti-Aging Concierge Access</b></li>
              <li>✓ <b>Rapamycin Micro-dose & Metformin Protocol Tracking</b></li>
              <li>✓ <b>Monthly Fisetin & Quercetin Senolytic Pulse Reminders</b></li>
              <li>✓ <b>Exclusive Discounts on Lab DNAm Methylation Kits</b></li>
            </ul>
            <button onClick={handleStartCheckout} className="btn-emerald" style={{ width: "100%", justifyContent: "center" }}>
              💳 Subscribe Biohacker Pro ($99)
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--border-glass)", padding: "50px 24px", textAlign: "center", fontSize: "12px", color: "var(--text-muted)", lineHeight: "1.8" }}>
        <p style={{ maxWidth: "840px", margin: "0 auto 16px" }}>
          <b>[Medical & Regulatory Disclaimer]</b> LongevityOS.ai is an informational AI platform for biological age assessment and anti-aging research reference.
          <br />
          It does not prescribe pharmaceutical compounds or replace professional medical consultation. Consult your longevity physician before initiating Rapamycin or Metformin protocols.
        </p>
        <p className="mono-readout">© 2026 LongevityOS BioTech. StitchMCP Clinical Futurism Engine Enabled.</p>
      </footer>

      {/* Interactive Payment Checkout Modal */}
      {isCheckoutOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0, 0, 0, 0.8)", backdropFilter: "blur(12px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div className="glass-card-glow" style={{ maxWidth: "460px", width: "100%", padding: "36px", position: "relative" }}>
            <button onClick={() => setIsCheckoutOpen(false)} style={{ position: "absolute", top: "18px", right: "20px", background: "none", border: "none", color: "#FFF", fontSize: "20px", cursor: "pointer" }}>✕</button>

            {checkoutStep === "SELECT" && (
              <>
                <div style={{ fontSize: "12px", color: "var(--emerald-fixed)", fontWeight: "700", marginBottom: "4px" }} className="mono-readout">LONGEVITYOS_CHECKOUT</div>
                <h3 style={{ fontSize: "22px", fontWeight: "800", marginBottom: "12px" }}>Biohacker Pro Subscription</h3>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "24px" }}>
                  Unlock 24/7 AI Anti-Aging Concierge & Rapamycin/mTOR protocol management for <b>$99 / month</b>.
                </p>

                <div style={{ background: "var(--bg-container)", padding: "16px", borderRadius: "10px", marginBottom: "24px", border: "1px solid var(--border-glass)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "8px" }}>
                    <span>Subscription Plan</span>
                    <b style={{ color: "#FFF" }}>Biohacker Pro (Monthly)</b>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                    <span>Monthly Amount</span>
                    <b style={{ color: "var(--emerald-fixed)", fontSize: "16px" }} className="mono-readout">$99 USD / mo</b>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
                  <button onClick={handleProcessPayment} style={{ width: "100%", padding: "14px", borderRadius: "10px", background: "#635BFF", color: "#FFF", border: "none", fontWeight: "800", cursor: "pointer", fontSize: "14px" }}>
                    💳 Stripe Instant Checkout ($99)
                  </button>
                  <button onClick={handleProcessPayment} style={{ width: "100%", padding: "14px", borderRadius: "10px", background: "rgba(255, 255, 255, 0.08)", border: "1px solid var(--border-glass)", color: "#FFF", fontWeight: "800", cursor: "pointer", fontSize: "14px" }}>
                    ⚡ Pay via Credit Card / Apple Pay
                  </button>
                </div>
                <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center" }}>Cancel anytime with 1-click subscription management.</p>
              </>
            )}

            {checkoutStep === "PAYING" && (
              <div style={{ textAlign: "center", padding: "30px 0" }}>
                <div style={{ fontSize: "36px", marginBottom: "16px" }}>🔒</div>
                <h3 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "8px" }}>Processing Secure Transaction...</h3>
                <p style={{ fontSize: "13px", color: "var(--emerald-fixed)" }} className="mono-readout">CONNECTING_TO_STRIPE_GATEWAY...</p>
              </div>
            )}

            {checkoutStep === "SUCCESS" && (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎉</div>
                <h3 style={{ fontSize: "22px", fontWeight: "800", marginBottom: "8px" }}>Biohacker Pro Membership Active!</h3>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "24px" }}>
                  Welcome! Your 24/7 AI Anti-Aging Concierge & cellular clock protocols are live.
                </p>
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setIsChatOpen(true);
                  }}
                  className="btn-emerald"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  💬 Launch AI 1:1 Concierge
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {isChatOpen && (
        <div style={{ position: "fixed", bottom: "24px", right: "24px", width: "400px", maxHeight: "580px", background: "rgba(11, 23, 17, 0.96)", border: "1px solid var(--border-emerald-glow)", borderRadius: "16px", boxShadow: "0 24px 64px rgba(0, 0, 0, 0.8)", backdropFilter: "blur(20px)", zIndex: 1000, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", background: "rgba(16, 185, 129, 0.12)", borderBottom: "1px solid var(--border-glass)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "18px" }}>🧪</span>
              <span style={{ fontWeight: "700", fontSize: "14px" }}>LongevityOS.ai AI Concierge</span>
            </div>
            <button onClick={() => setIsChatOpen(false)} style={{ background: "none", border: "none", color: "#FFF", fontSize: "18px", cursor: "pointer" }}>✕</button>
          </div>

          <div style={{ padding: "10px 14px", background: "rgba(0, 0, 0, 0.3)", borderBottom: "1px solid var(--border-glass)", display: "flex", gap: "6px", overflowX: "auto" }}>
            <button onClick={() => handleQuickQuestion("Rapamycin weekly dosing protocol")} style={{ whiteSpace: "nowrap", padding: "4px 10px", borderRadius: "4px", background: "rgba(255, 255, 255, 0.05)", border: "1px solid var(--border-glass)", color: "var(--emerald-fixed)", fontSize: "11px", cursor: "pointer" }} className="mono-readout">
              💊 Rapamycin (5mg/wk)
            </button>
            <button onClick={() => handleQuickQuestion("Fisetin senolytic pulse protocol")} style={{ whiteSpace: "nowrap", padding: "4px 10px", borderRadius: "4px", background: "rgba(255, 255, 255, 0.05)", border: "1px solid var(--border-glass)", color: "var(--amber-neon)", fontSize: "11px", cursor: "pointer" }} className="mono-readout">
              🧪 Fisetin Senolytic
            </button>
          </div>

          <div style={{ flex: 1, padding: "16px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
            {chatMessages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.role === "user" ? "flex-end" : "flex-start", background: msg.role === "user" ? "var(--emerald-neon)" : "rgba(255, 255, 255, 0.05)", color: msg.role === "user" ? "#002113" : "#FFF", padding: "12px 16px", borderRadius: "12px", fontSize: "13px", maxWidth: "85%", lineHeight: "1.5" }}>
                {msg.text}
              </div>
            ))}
            {isLoading && <div style={{ fontSize: "12px", color: "var(--emerald-fixed)" }} className="mono-readout">AI_SEARCHING_LONGEVITY_DATABASE...</div>}
          </div>

          <div style={{ padding: "12px", borderTop: "1px solid var(--border-glass)", display: "flex", gap: "8px" }}>
            <input
              type="text"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Ask an anti-aging question..."
              style={{ flex: 1, padding: "12px", borderRadius: "8px", background: "var(--bg-obsidian)", border: "1px solid var(--border-glass)", color: "#FFF", fontSize: "13px", outline: "none" }}
            />
            <button onClick={() => handleSendMessage()} style={{ background: "var(--emerald-neon)", border: "none", color: "#002113", padding: "12px 18px", borderRadius: "8px", fontWeight: "800", cursor: "pointer" }}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
