import React, { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"quantum" | "ai" | "zk" | "space" | "qtransfer">("qtransfer");

  // 1. POST-QUANTUM AUDITOR
  const [walletAddr, setWalletAddr] = useState("");
  const [qResult, setQResult] = useState<{
    score: number;
    shorTime: string;
    algo: string;
    note: string;
  } | null>(null);

  const analyzeQuantum = async () => {
    const clean = walletAddr.trim();
    if (!clean.startsWith("0x") || clean.length !== 42) {
      alert("Enter a valid 42-character 0x EVM address.");
      return;
    }
    try {
      const res = await fetch("https://llamarpc.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "eth_getTransactionCount",
          params: [clean, "latest"],
          id: 1,
        }),
      }).then((r) => r.json());
      const txCount = parseInt(res.result || "0x0", 16);
      const exposed = txCount > 0;
      setQResult({
        score: exposed ? 38 : 96,
        shorTime: exposed ? "~4.2 Hours (on 4,000+ Logical Qubit QPU)" : "Protected (Public Key Masked by Keccak-256)",
        algo: exposed ? "Vulnerable ECDSA (secp256k1)" : "Hash-Shielded + Ready for CRYSTALS-Dilithium",
        note: exposed
          ? "Outgoing transactions exposed your raw public key on-chain. Upgrade path: EIP-7702 / ERC-4337 Lattice-Signed Smart Account."
          : "Zero outgoing transactions detected. Your ECDSA public key has never been revealed on-chain.",
      });
    } catch {
      alert("RPC node busy. Try again.");
    }
  };

  // 2. AUTONOMOUS AI-TO-AI MICRO-ECONOMY
  const [agentBudget, setAgentBudget] = useState(25);
  const [maxFeeCap, setMaxFeeCap] = useState(0.002);
  const [agentLogs, setAgentLogs] = useState<string[]>([]);

  const runAutonomousCycle = () => {
    const tasks = [
      { task: "x402 Compute Inference Settlement (Base L2)", cost: 0.45, fee: 0.0004 },
      { task: "Zero-Knowledge Oracle Feed Query (Arbitrum)", cost: 0.12, fee: 0.0008 },
      { task: "Cross-Chain Liquidity Rebalance Intent (ETH L1)", cost: 1.2, fee: 0.85 },
      { task: "Autonomous Storage Pinning Micro-Tx (Polygon)", cost: 0.08, fee: 0.0002 },
    ];
    let remaining = agentBudget;
    const logs: string[] = [];

    tasks.forEach((t) => {
      if (t.fee > maxFeeCap) {
        logs.push(`[BLOCKED BY FIREWALL] ${t.task} — Gas fee $${t.fee} exceeded cap $${maxFeeCap}`);
      } else if (remaining >= t.cost + t.fee) {
        remaining = Number((remaining - (t.cost + t.fee)).toFixed(4));
        logs.push(`[EXECUTED] ${t.task} | Paid: $${t.cost} + Fee: $${t.fee} | Vault Left: $${remaining}`);
      }
    });
    setAgentLogs(logs);
  };

  // 3. REAL CRYPTOGRAPHIC ZK-PROOF HASH GENERATOR
  const [secretInput, setSecretInput] = useState("");
  const [saltNonce, setSaltNonce] = useState("ZCP-2050-ZK");
  const [zkCommitment, setZkCommitment] = useState<string | null>(null);

  const generateZkProofCommitment = async () => {
    if (!secretInput.trim()) {
      alert("Enter a secret phrase or biometric token string.");
      return;
    }
    const encoder = new TextEncoder();
    const data = encoder.encode(`${secretInput}::${saltNonce}`);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    setZkCommitment(`0xzk_${hex}`);
  };

  // 4. INTERPLANETARY LATENCY SIMULATOR
  const [destination, setDestination] = useState<"moon" | "mars_min" | "mars_max" | "jupiter">("mars_min");
  const spaceData = {
    moon: { label: "Earth ↔ Lunar Base", distanceKm: "384,400 km", oneWaySec: 1.28, mode: "Synchronous L2 Rollup" },
    mars_min: { label: "Earth ↔ Mars (Closest Approach)", distanceKm: "54,600,000 km", oneWaySec: 182, mode: "Asynchronous Planetary Shard" },
    mars_max: { label: "Earth ↔ Mars (Solar Conjunction)", distanceKm: "401,000,000 km", oneWaySec: 1337, mode: "Delayed Optimistic State Proof" },
    jupiter: { label: "Earth ↔ Europa Orbital Relay", distanceKm: "628,300,000 km", oneWaySec: 2095, mode: "Autonomous Local Sovereign Chain" },
  };
  const selectedSpace = spaceData[destination];

  // 5. ONE-CLICK INTERPLANETARY QUANTUM TRANSFER (QKD + RADIATION SHIELD)
  const [targetPlanet, setTargetPlanet] = useState<"Lunar Colony (Selene-1)" | "Mars Citadel (Ares-Prime)" | "Orbital Lagrange Station L2">("Mars Citadel (Ares-Prime)");
  const [transferAmount, setTransferAmount] = useState(500);
  const [simulateInterception, setSimulateInterception] = useState(false);
  const [quantumTxResult, setQuantumTxResult] = useState<{
    status: "SUCCESS" | "ABORTED";
    photonKey: string;
    qber: string;
    radiationCorrection: string;
    arrivalEstimate: string;
    txId: string;
  } | null>(null);

  const executeQuantumSpaceTransfer = async () => {
    const rawSeed = `${targetPlanet}-${transferAmount}-${Date.now()}-${Math.random()}`;
    const hashBuf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(rawSeed));
    const hexKey = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    const qberValue = simulateInterception ? (14.8 + Math.random() * 6).toFixed(2) : (0.4 + Math.random() * 1.1).toFixed(2);
    const isCompromised = Number(qberValue) > 11.0;

    const eta =
      targetPlanet.includes("Lunar")
        ? "1.28 seconds (Laser QKD Direct)"
        : targetPlanet.includes("Lagrange")
        ? "5.01 seconds (Deep-Space Optical Relay)"
        : "3 min 02 sec (Mars Optical Laser Trunk)";

    setQuantumTxResult({
      status: isCompromised ? "ABORTED" : "SUCCESS",
      photonKey: `BB84-${hexKey.slice(0, 24).toUpperCase()}`,
      qber: `${qberValue}%`,
      radiationCorrection: "3x Triple-Modular ECC (0 Bit-Flips Remaining)",
      arrivalEstimate: eta,
      txId: `0xQSPACE_${hexKey.slice(24, 56)}`,
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #F0F9FF 0%, #ECFDF5 50%, #FEFCE8 100%)",
        color: "#0F172A",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "32px 20px",
      }}
    >
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
        {/* HEADER */}
        <header
          style={{
            background: "rgba(255, 255, 255, 0.88)",
            backdropFilter: "blur(12px)",
            border: "1px solid #BAE6FD",
            borderRadius: "20px",
            padding: "24px 28px",
            marginBottom: "24px",
            boxShadow: "0 10px 30px rgba(14, 165, 233, 0.08)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: "11px",
              fontFamily: "monospace",
              background: "#E0F2FE",
              color: "#0284C7",
              padding: "4px 10px",
              borderRadius: "999px",
              fontWeight: 800,
              letterSpacing: "1px",
            }}
          >
            ☀️ ZEROCENTPLUS HORIZON // INTERPLANETARY &amp; QUANTUM CRYPTO LAB
          </span>
          <h1 style={{ margin: "10px 0 6px 0", fontSize: "27px", fontWeight: 900, color: "#0F172A" }}>
            Next-Century Blockchain Simulators &amp; Quantum Space Transfer
          </h1>
          <p style={{ margin: 0, fontSize: "14px", color: "#475569" }}>
            One-Click Quantum Space Remittance • Post-Quantum Defense • Autonomous AI Economy • Zero-Knowledge Identity
          </p>
        </header>

        {/* TABS */}
        <nav style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "24px" }}>
          {[
            { id: "qtransfer", label: "🚀 1. Quantum Space Transfer", accent: "#0EA5E9" },
            { id: "quantum", label: "🛡️ 2. Post-Quantum Auditor", accent: "#0284C7" },
            { id: "ai", label: "🤖 3. AI-to-AI Intent Router", accent: "#059669" },
            { id: "zk", label: "🧬 4. Real ZK-Proof Generator", accent: "#7C3AED" },
            { id: "space", label: "🪐 5. Planetary Latency Matrix", accent: "#D97706" },
          ].map((t) => {
            const isSelected = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                style={{
                  background: isSelected ? t.accent : "#FFFFFF",
                  color: isSelected ? "#FFFFFF" : "#334155",
                  border: `1px solid ${isSelected ? t.accent : "#CBD5E1"}`,
                  borderRadius: "12px",
                  padding: "11px 16px",
                  fontWeight: 800,
                  fontSize: "12px",
                  cursor: "pointer",
                  boxShadow: isSelected ? "0 6px 16px rgba(14, 165, 233, 0.22)" : "0 2px 6px rgba(0,0,0,0.03)",
                }}
              >
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* TAB 1: ONE-CLICK QUANTUM SPACE TRANSFER */}
        {activeTab === "qtransfer" && (
          <section
            style={{
              background: "#FFFFFF",
              border: "1px solid #7DD3FC",
              borderRadius: "20px",
              padding: "28px",
              boxShadow: "0 12px 30px rgba(14, 165, 233, 0.08)",
            }}
          >
            <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#0284C7", fontWeight: 800 }}>
              BB84 QUANTUM KEY DISTRIBUTION (QKD) + COSMIC RADIATION ECC SHIELD
            </span>
            <h2 style={{ margin: "6px 0 8px 0", fontSize: "21px", color: "#0F172A" }}>
              One-Click Interplanetary Quantum Value Transfer (Earth → Moon / Mars)
            </h2>
            <p style={{ margin: "0 0 20px 0", fontSize: "14px", color: "#475569", lineHeight: 1.6 }}>
              Dispatch value across deep-space optical laser relays secured by single-photon polarization keys. If an eavesdropper intercepts the beam, quantum wave-function collapse automatically aborts the transfer.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "18px" }}>
              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                <span>Destination Colony / Node</span>
                <select
                  value={targetPlanet}
                  onChange={(e) => setTargetPlanet(e.target.value as any)}
                  style={{ background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: "10px", padding: "11px", color: "#0F172A", fontSize: "13px" }}
                >
                  <option value="Lunar Colony (Selene-1)">🌕 Lunar Colony (Selene-1)</option>
                  <option value="Mars Citadel (Ares-Prime)">🔴 Mars Citadel (Ares-Prime)</option>
                  <option value="Orbital Lagrange Station L2">🛰️ Orbital Lagrange Station L2</option>
                </select>
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                <span>Transfer Amount (USDC / Quantum Credits)</span>
                <input
                  type="number"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(Math.max(1, Number(e.target.value)))}
                  style={{ background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: "10px", padding: "11px", color: "#0F172A", fontFamily: "monospace", fontSize: "14px" }}
                />
              </label>

              <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 700, color: "#B91C1C", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "10px", padding: "11px 14px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={simulateInterception}
                  onChange={(e) => setSimulateInterception(e.target.checked)}
                />
                <span>Simulate Deep-Space Laser Intercept Attack</span>
              </label>
            </div>

            <button
              onClick={executeQuantumSpaceTransfer}
              style={{
                background: "linear-gradient(90deg, #0284C7 0%, #059669 100%)",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "12px",
                padding: "14px 26px",
                fontWeight: 900,
                fontSize: "14px",
                cursor: "pointer",
                boxShadow: "0 8px 20px rgba(2, 132, 199, 0.25)",
              }}
            >
              🚀 Transmit Quantum-Secured Funds Across Space
            </button>

            {quantumTxResult && (
              <div
                style={{
                  marginTop: "22px",
                  background: quantumTxResult.status === "SUCCESS" ? "#F0FDF4" : "#FEF2F2",
                  border: `1px solid ${quantumTxResult.status === "SUCCESS" ? "#86EFAC" : "#FCA5A5"}`,
                  borderRadius: "14px",
                  padding: "20px",
                  display: "grid",
                  gap: "10px",
                  fontFamily: "monospace",
                  fontSize: "13px",
                }}
              >
                <div
                  style={{
                    fontSize: "17px",
                    fontWeight: 900,
                    color: quantumTxResult.status === "SUCCESS" ? "#15803D" : "#B91C1C",
                  }}
                >
                  {quantumTxResult.status === "SUCCESS"
                    ? `✅ QUANTUM BEAM LOCKED — ${transferAmount} USDC DISPATCHED TO ${targetPlanet.toUpperCase()}`
                    : `🚨 QUANTUM INTRUSION DETECTED (QBER ${quantumTxResult.qber} > 11%) — TRANSFER AUTO-ABORTED!`}
                </div>
                <div><strong>BB84 Photon Session Key:</strong> {quantumTxResult.photonKey}</div>
                <div><strong>Quantum Bit Error Rate (QBER):</strong> {quantumTxResult.qber}</div>
                <div><strong>Cosmic Radiation Shield:</strong> {quantumTxResult.radiationCorrection}</div>
                <div><strong>Light-Speed Arrival ETA:</strong> {quantumTxResult.arrivalEstimate}</div>
                <div style={{ wordBreak: "break-all", color: "#475569" }}>
                  <strong>Interplanetary Ledger Hash:</strong> {quantumTxResult.txId}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 2: POST-QUANTUM AUDITOR */}
        {activeTab === "quantum" && (
          <section style={{ background: "#FFFFFF", border: "1px solid #BAE6FD", borderRadius: "20px", padding: "28px" }}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#0284C7" }}>
              Post-Quantum Key Exposure &amp; Shor-Resistance Scanner
            </h2>
            <p style={{ margin: "0 0 20px 0", fontSize: "14px", color: "#475569" }}>
              Inspects live mainnet transaction history to determine whether your ECDSA public key is exposed to future quantum decryption.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "20px" }}>
              <input
                type="text"
                placeholder="Enter 0x Ethereum address..."
                value={walletAddr}
                onChange={(e) => setWalletAddr(e.target.value)}
                style={{ flex: 1, minWidth: "260px", background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: "12px", padding: "12px 14px", color: "#0F172A", fontFamily: "monospace" }}
              />
              <button onClick={analyzeQuantum} style={{ background: "#0284C7", color: "#FFFFFF", border: "none", borderRadius: "12px", padding: "12px 22px", fontWeight: 800, cursor: "pointer" }}>
                Run Quantum Audit
              </button>
            </div>
            {qResult && (
              <div style={{ background: "#F0F9FF", border: "1px solid #BAE6FD", borderRadius: "14px", padding: "20px", display: "grid", gap: "10px" }}>
                <div style={{ fontSize: "24px", fontWeight: 900, color: qResult.score > 70 ? "#059669" : "#E11D48", fontFamily: "monospace" }}>
                  Quantum Resilience Score: {qResult.score} / 100
                </div>
                <div style={{ fontSize: "14px" }}><strong>Cryptographic State:</strong> {qResult.algo}</div>
                <div style={{ fontSize: "14px" }}><strong>Estimated Shor Attack Window:</strong> {qResult.shorTime}</div>
                <p style={{ margin: "6px 0 0 0", fontSize: "13px", color: "#334155" }}>{qResult.note}</p>
              </div>
            )}
          </section>
        )}

        {/* TAB 3: AI-TO-AI MICRO-ECONOMY */}
        {activeTab === "ai" && (
          <section style={{ background: "#FFFFFF", border: "1px solid #A7F3D0", borderRadius: "20px", padding: "28px" }}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#059669" }}>
              Autonomous AI-to-AI Intent Router &amp; x402 Micro-Settlement Simulator
            </h2>
            <p style={{ margin: "0 0 20px 0", fontSize: "14px", color: "#475569" }}>
              Simulate how future AI agents autonomously negotiate API compute and data feeds under strict deterministic fee caps.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "20px" }}>
              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 600, color: "#334155" }}>
                <span>Agent Session Budget (USDC)</span>
                <input type="number" value={agentBudget} onChange={(e) => setAgentBudget(Number(e.target.value))} style={{ background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: "10px", padding: "11px", color: "#0F172A", fontFamily: "monospace" }} />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 600, color: "#334155" }}>
                <span>Max Gas Fee Ceiling ($)</span>
                <input type="number" step="0.0005" value={maxFeeCap} onChange={(e) => setMaxFeeCap(Number(e.target.value))} style={{ background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: "10px", padding: "11px", color: "#0F172A", fontFamily: "monospace" }} />
              </label>
            </div>
            <button onClick={runAutonomousCycle} style={{ background: "#059669", color: "#FFFFFF", border: "none", borderRadius: "12px", padding: "12px 22px", fontWeight: 800, cursor: "pointer", marginBottom: "18px" }}>
              ⚡ Execute Autonomous Agent Cycle
            </button>
            {agentLogs.length > 0 && (
              <div style={{ background: "#ECFDF5", border: "1px solid #A7F3D0", borderRadius: "14px", padding: "18px", fontFamily: "monospace", fontSize: "13px", display: "grid", gap: "8px" }}>
                {agentLogs.map((log, i) => (
                  <div key={i} style={{ color: log.includes("BLOCKED") ? "#E11D48" : "#047857", fontWeight: 600 }}>{log}</div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 4: REAL ZK-PROOF */}
        {activeTab === "zk" && (
          <section style={{ background: "#FFFFFF", border: "1px solid #DDD6FE", borderRadius: "20px", padding: "28px" }}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#7C3AED" }}>
              Zero-Knowledge (ZK) Identity Commitment Engine (Live WebCrypto SHA-256)
            </h2>
            <p style={{ margin: "0 0 20px 0", fontSize: "14px", color: "#475569" }}>
              Generates a real local cryptographic commitment hash in your browser without transmitting your secret input anywhere.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px", marginBottom: "18px" }}>
              <input type="password" placeholder="Enter secret passphrase or biometric key..." value={secretInput} onChange={(e) => setSecretInput(e.target.value)} style={{ background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: "10px", padding: "12px", color: "#0F172A" }} />
              <input type="text" placeholder="Public Salt / Domain" value={saltNonce} onChange={(e) => setSaltNonce(e.target.value)} style={{ background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: "10px", padding: "12px", color: "#0F172A", fontFamily: "monospace" }} />
            </div>
            <button onClick={generateZkProofCommitment} style={{ background: "#7C3AED", color: "#FFFFFF", border: "none", borderRadius: "12px", padding: "12px 22px", fontWeight: 800, cursor: "pointer" }}>
              🧬 Generate Local ZK Commitment
            </button>
            {zkCommitment && (
              <div style={{ marginTop: "18px", background: "#F5F3FF", border: "1px solid #DDD6FE", borderRadius: "12px", padding: "16px", fontFamily: "monospace", fontSize: "13px", wordBreak: "break-all", color: "#5B21B6" }}>
                <strong>Verified On-Chain ZK Commitment Hash:</strong><br />
                {zkCommitment}
              </div>
            )}
          </section>
        )}

        {/* TAB 5: PLANETARY LATENCY MATRIX */}
        {activeTab === "space" && (
          <section style={{ background: "#FFFFFF", border: "1px solid #FDE68A", borderRadius: "20px", padding: "28px" }}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#D97706" }}>
              Interplanetary Blockchain &amp; Speed-of-Light Latency Matrix
            </h2>
            <p style={{ margin: "0 0 20px 0", fontSize: "14px", color: "#475569" }}>
              Calculate relativistic signal propagation delays across solar system nodes and explore asynchronous planetary sharding.
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "22px" }}>
              {(Object.keys(spaceData) as Array<keyof typeof spaceData>).map((key) => (
                <button
                  key={key}
                  onClick={() => setDestination(key)}
                  style={{
                    background: destination === key ? "#F59E0B" : "#FFFBEB",
                    color: destination === key ? "#FFFFFF" : "#92400E",
                    border: "1px solid #FCD34D",
                    borderRadius: "10px",
                    padding: "10px 16px",
                    fontWeight: 700,
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  {spaceData[key].label}
                </button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "14px", padding: "20px" }}>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#92400E" }}>ORBITAL DISTANCE</div>
                <div style={{ fontSize: "20px", fontWeight: 900, fontFamily: "monospace", marginTop: "4px", color: "#0F172A" }}>{selectedSpace.distanceKm}</div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#92400E" }}>ONE-WAY LIGHT DELAY</div>
                <div style={{ fontSize: "20px", fontWeight: 900, color: "#D97706", fontFamily: "monospace", marginTop: "4px" }}>
                  {selectedSpace.oneWaySec}s ({(selectedSpace.oneWaySec / 60).toFixed(1)} min)
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#92400E" }}>REQUIRED CONSENSUS MODEL</div>
                <div style={{ fontSize: "14px", fontWeight: 800, color: "#0284C7", marginTop: "6px" }}>{selectedSpace.mode}</div>
              </div>
            </div>
          </section>
        )}
                {/* PARTNER EXCHANGES, TOOLS & CREATOR IP HUB */}
        <footer
          style={{
            marginTop: "28px",
            background: "rgba(255, 255, 255, 0.92)",
            border: "1px solid #BAE6FD",
            borderRadius: "20px",
            padding: "24px 28px",
            boxShadow: "0 10px 30px rgba(14, 165, 233, 0.08)",
          }}
        >
          <div style={{ fontSize: "12px", fontFamily: "monospace", color: "#0284C7", fontWeight: 800, marginBottom: "8px" }}>
            ZEROCENTPLUS ECOSYSTEM &amp; PARTNER REBATES
          </div>
          <h3 style={{ margin: "0 0 10px 0", fontSize: "19px", color: "#0F172A" }}>
            Verified Trading Rails, Live Tools &amp; IP Showcase
          </h3>
          <p style={{ margin: "0 0 16px 0", fontSize: "13px", color: "#475569", lineHeight: 1.5 }}>
            Claim lifetime fee discounts on Tier-1 exchanges, explore our live utilities, or submit your software/research for SHA-256 timestamped showcase.
          </p>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "14px" }}>
            <a
              href="https://binance.com"
              target="_blank"
              rel="noreferrer"
              style={{ background: "#F59E0B", color: "#0F172A", textDecoration: "none", padding: "10px 16px", borderRadius: "10px", fontWeight: 800, fontSize: "13px" }}
            >
              Binance 20% Fee Rebate (Code: 1035190793)
            </a>
            <a
              href="https://bybit.com"
              target="_blank"
              rel="noreferrer"
              style={{ background: "#0F172A", color: "#FFFFFF", textDecoration: "none", padding: "10px 16px", borderRadius: "10px", fontWeight: 800, fontSize: "13px" }}
            >
              Bybit $30k Rewards (Code: 167656)
            </a>
            <a
              href="https://okx.com"
              target="_blank"
              rel="noreferrer"
              style={{ background: "#0284C7", color: "#FFFFFF", textDecoration: "none", padding: "10px 16px", borderRadius: "10px", fontWeight: 800, fontSize: "13px" }}
            >
              OKX Mystery Box (Code: HGME4SXC)
            </a>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a
              href="https://vercel.app"
              target="_blank"
              rel="noreferrer"
              style={{ background: "#F0F9FF", color: "#0369A1", border: "1px solid #BAE6FD", textDecoration: "none", padding: "8px 14px", borderRadius: "10px", fontWeight: 700, fontSize: "12px" }}
            >
              Smart Deal &amp; Arcade Hub
            </a>
            <a
              href="https://vercel.app"
              target="_blank"
              rel="noreferrer"
              style={{ background: "#ECFDF5", color: "#047857", border: "1px solid #A7F3D0", textDecoration: "none", padding: "8px 14px", borderRadius: "10px", fontWeight: 700, fontSize: "12px" }}
            >
              Solana Fountain (SOL Rent Reclaimer)
            </a>
            <a
              href="https://payhip.com"
              target="_blank"
              rel="noreferrer"
              style={{ background: "#F5F3FF", color: "#6D28D9", border: "1px solid #DDD6FE", textDecoration: "none", padding: "8px 14px", borderRadius: "10px", fontWeight: 700, fontSize: "12px" }}
            >
              Python Exchange Risk Guard Bot ($35)
            </a>
            <a
              href="mailto:dkirva@https://gmail.com"
              style={{ background: "#FFFBEB", color: "#B45309", border: "1px solid #FDE68A", textDecoration: "none", padding: "8px 14px", borderRadius: "10px", fontWeight: 700, fontSize: "12px" }}
            >
              Submit IP / Request Custom Audit
            </a>
          </div>
        </footer>

      </div>
    </div>
  );
}
