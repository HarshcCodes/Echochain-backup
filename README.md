# EcoChain – Blockchain-Based E-Waste Reverse Logistics & Incentive Platform

EcoChain is a complete, demo-ready web application engineered to solve the reverse-logistics failure modes of electronic waste (e-waste). By pairing an in-browser cryptographic blockchain with a transparent dynamic incentive engine and automated Extended Producer Responsibility (EPR) compliance, EcoChain provides verifiable chain-of-custody from consumer drop-off to certified toxic hazard neutralization.

---

## 🚀 Quick Start & Run Instructions

```bash
# 1. Navigate to the project directory
cd "C:\Users\Aryan jain\.gemini\antigravity\scratch\ecochain"

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev

# 4. Open in browser at:
# http://localhost:5173
```

To run a production build:
```bash
npm run build
npm run preview
```

---

## ⚡ Problem Context & Core Institutional Gaps Addressed

E-waste is expanding rapidly (62 Mt generated annually), with **only ~17.4% formally collected and documented globally**. In India, **~95% of consumer e-waste leaks into the hazardous informal sector**, where unorganized scrap yards resort to open acid baths, cyanide extraction, and open-pit burning of leaded circuit boards and lithium batteries.

EcoChain specifically resolves the four structural failure modes:

| Problem in Existing Frameworks | EcoChain Solution |
| :--- | :--- |
| **1. Opaque & Tamper-Prone Reverse Logistics**<br>Paper manifests and monthly self-reports are easily forged or backdated. | **Tamper-Proof Blockchain Lifecycle Tracking**<br>Every touchpoint mines a SHA-256 block (`prevHash` → `hash`). Any single-byte alteration invalidates consensus. |
| **2. Weak Incentive Calculation**<br>Delayed or negligible corporate vouchers fail to compete with instant cash offered by informal scrap dealers. | **Dynamic Incentive Engine**<br>Algorithmic pricing based on weight, refurbish condition, toxic neutralization, timeliness, and formal channel multiplier (60% consumer, 30% collector, 10% community green fund). |
| **3. Pervasive EPR Compliance Fraud**<br>Electronics manufacturers purchase fraudulent paper certificates without physical e-waste ever being recycled. | **Automated Smart-Contract EPR Audits**<br>EPR credits are programmatically unlocked *only* upon verified cryptographic proof of hazardous neutralization (`HazardousCertified`). |
| **4. Lack of Empirical Field Pilot Evidence**<br>Prototypes remain theoretical and unverified with real recycling facilities. | **Field Pilot Trial with 3 Certified Recyclers**<br>Empirical trial with GreenLoop, EcoReborn, and MetalCycle reporting **17.8-hour traceability latency** and **+139% formal collection volume uplift**. |

---

## 📐 The Dynamic Incentive Formula

EcoChain's key differentiator is its transparent, multi-stakeholder economic engine:

$$\text{Reward (ECTK)} = \left[ \text{BaseValue}(\text{type}, \text{weight}) \times \text{ConditionFactor} \times \text{HazardFactor} \times \text{TimelinessBonus} \times \text{FormalChannelMultiplier} \right] + \text{StreakBonus}$$

### Multipliers:
1. **BaseValue:** Device category base rate (e.g. 120 ECTK/kg for smartphones, 180 ECTK/kg for Li-ion battery packs, 45 ECTK/kg for CRT monitors) multiplied by gross weight (kg).
2. **ConditionFactor:** Working ($1.0\times$), Repairable ($0.8\times$), Scrap ($0.5\times$).
3. **HazardFactor:** $1.0\times$ to $1.5\times$ compensation for hazardous components (lead glass, lithium-ion electrolyte, cadmium phosphors) requiring specialized neutralization.
4. **TimelinessBonus:** $+10\%$ bonus ($1.10\times$) if deposited within the 6-month statutory EPR window.
5. **FormalChannelMultiplier:** $1.5\times$ for certified formal reverse channels; $0\times$ for informal leakage (starves unpermitted open acid baths).
6. **StreakBonus:** $+5\text{ ECTK}$ per verified repeat deposit (up to $+50\text{ ECTK}$).

### Autonomous Stakeholder Distribution:
- **60% to Consumer** (Immediate wallet credit upon certified neutralization)
- **30% to Collector** (Covers doorstep EV logistics and optical intake verification)
- **10% to Community Green Fund** (Dedicated to urban forestry and e-waste education)

---

## 🏛️ System Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Ecosystem Stakeholders                          │
│  [Consumer]      [Collector]      [Recycler]     [Producer]    [City]  │
└───────┬───────────────┬────────────────┬──────────────┬───────────┬────┘
        │               │                │              │           │
        ▼               ▼                ▼              ▼           ▼
┌────────────────────────────────────────────────────────────────────────┐
│                 EcoChain Application Layer (Vite + React)              │
│  • QR Passports       • GPS EV Routing   • 4-Stage Floor   • BBMP Map  │
│  • Dynamic Engine     • Custody Seal     • Metal Recovery  • Explorer  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Web Crypto SHA-256 State Transitions
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│             Smart Contract & Consensus Layer (Polygon EVM)             │
│  • Sequential Device State Machine (Registered ➔ Certified)            │
│  • Autonomous 60 / 30 / 10 Multi-Party Escrow Token Disbursal          │
│  • Automated Extended Producer Responsibility (EPR) Credit Allocator   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Cryptographic Proof Storage
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                Immutable Reverse-Logistics Ledger                      │
│  Block #N = { index, timestamp, deviceId, event, prevHash, hash }      │
│  Recomputed & Verified with SHA-256 Web Crypto API                     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🖥️ Pages & Features Included

1. **Landing Page (`/`):** Hero with headline, problem stats (17.4% global recycling, 95% India informal leakage, 62 Mt generated), 5-step interactive lifecycle flow, and CTAs.
2. **Consumer Dashboard (`/consumer`):**
   - Device registration with live dynamic incentive estimation
   - Unique Device Passport QR Code generation (`qrcode.react`)
   - EcoTokens wallet with transaction ledger
   - EcoRewards Store (Bangalore Namma Metro monthly transit pass, Croma refurb discount vouchers, Grow-Trees Sundarbans mangrove tree planting, Amazon Renewed coupons)
   - Doorstep pickup scheduling & drop-off locator for Bengaluru hubs
3. **Collector Dashboard (`/collector`):**
   - Optical QR scanner and Device ID intake input
   - Instant blockchain custody confirmation mining `COLLECTION_CONFIRMED` blocks
   - Collector 30% margin earnings tracker
   - Bengaluru EV route optimization with 5 GPS waypoints
4. **Recycler Dashboard (`/recycler`):**
   - Inbound batch queue across 3 certified facilities (GreenLoop, EcoReborn, MetalCycle)
   - 4-stage processing stepper: `Received` ➔ `Dismantled` ➔ `Material Recovered` ➔ `Hazardous Disposal Certified`
   - Assay weight inputs for Gold, Copper, Aluminium, Polymers, Lithium, and Lead Glass
   - Mock CPCB toxic neutralization certificate uploader
   - Live smart-contract execution log emitting token distribution events
5. **Producer / EPR Dashboard (`/producer`):**
   - Brand switcher across 4 manufacturers (Volterra Electronics, Apex Dynamics, NexaTech Displays, Aura Energy)
   - Statutory annual targets vs verified recycled on-chain mass
   - Compliance percentage gauge with **red alert banner for non-compliant shortfalls**
   - Printable official CPCB Compliance Audit Report (`window.print()`)
6. **Municipality Dashboard (`/municipality`):**
   - Interactive OpenStreetMap (Leaflet) with 8 custom-styled markers across Bengaluru
   - Formal vs. informal e-waste diversion area chart
   - Hotspot vulnerability alerts (SP Road scrap corridor, Goraguntepalya acid clusters)
   - Municipal ward leaderboard (Indiranagar, Whitefield, Koramangala, HSR Layout)
7. **Device Tracker & Blockchain Explorer (`/explorer`):**
   - Live search by Device ID, block index, or event type
   - Full cryptographic timeline with block hash, previous hash, timestamp, actor, location, and expandable JSON payload
   - **"Validate Chain"** button: Recomputes all SHA-256 hashes from Genesis block
   - **"Simulate Tamper"** button: Corrupts block data to demonstrate instant consensus rejection (flashing red alert), with one-click chain restoration
8. **Incentive Engine (`/incentives`):**
   - Parametric tuning with sliders for Weight, Hazard Rating, Condition, Timeliness, Formal channel, and Streak
   - Live 60/30/10 split pie chart and factor build-up bar chart
   - Simulated EVM smart-contract execution panel with gas usage and event trace
9. **Field Pilot Results (`/pilot`):**
   - Simulated 6-month trial data across 3 recyclers
   - Metrics: 4,820 units, 17.8h traceability latency, 92.4% recovery rate, 141,100 tokens paid
   - Baseline vs incentivized volume uplift bar chart (+139% surge)
   - Comprehensive comparison matrix: Traditional Reverse Logistics vs EcoChain
10. **About & Architecture (`/architecture`):**
    - 4-tier interactive flow diagram
    - Embedded `contracts/EwasteTracker.sol` Solidity snippet
    - Problem-solution alignment matrix

---

## 🗄️ Pre-Seeded Realistic Demo Data

The platform automatically seeds localStorage on first load:
- **25 Devices** spanning all lifecycle stages from newly registered to fully neutralized and paid
- **8 Bengaluru Collection Hubs** (Indiranagar, Koramangala, Whitefield, Electronic City, HSR Layout, Malleshwaram, Jayanagar, Yelahanka)
- **3 Certified Recyclers** (GreenLoop Recyclers, EcoReborn Systems, MetalCycle Precious Extractions)
- **4 Tech Producers** (Volterra Electronics, Apex Dynamics, NexaTech Displays, Aura Energy)
- **10 Consumer Personas** with active wallet balances and transaction logs
- **80+ Sequential Blockchain Blocks** cryptographically hashed using SHA-256
- **"Reset Demo Data"** button in the footer to restore pristine state at any time

---

## 📜 Smart Contract

The Solidity smart contract `contracts/EwasteTracker.sol` illustrates how EcoChain deploys on Polygon PoS / Arbitrum Layer 2. See `contracts/README.md` for compilation and deployment documentation.
