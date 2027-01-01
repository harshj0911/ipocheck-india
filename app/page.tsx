 "use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, CircleHelp, LockKeyhole, Search, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

const ipos = [
  { id: "sample-one", name: "Aarav Technologies Ltd.", dates: "Closed · Sample listing", registrar: "KFin Technologies", tag: "Recently closed" },
  { id: "sample-two", name: "Nivara Consumer Ltd.", dates: "Closed · Sample listing", registrar: "MUFG Intime India", tag: "Recently closed" },
  { id: "sample-three", name: "BluePeak Renewables Ltd.", dates: "Allotment pending · Sample listing", registrar: "Bigshare Services", tag: "Allotment pending" },
];

export default function Home() {
  const [ipo, setIpo] = useState(ipos[0].id);
  const [method, setMethod] = useState<"pan" | "application">("pan");
  const [identity, setIdentity] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const selected = useMemo(() => ipos.find(x => x.id === ipo)!, [ipo]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    const clean = identity.trim().replace(/\s/g, "");
    if (method === "pan" && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(clean.toUpperCase())) {
      setMessage("Enter a valid 10-character PAN, or switch to application number.");
      return;
    }
    if (method === "application" && clean.length < 5) {
      setMessage("Enter a valid application number.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/check-allotment", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ipoId: ipo, lookupType: method, value: clean.toUpperCase() })
      });
      const data = await response.json();
      setMessage(data.message || "Live allotment lookup is not available yet.");
    } catch {
      setMessage("We couldn't reach the service. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <div className="topbar">
        <div className="wrap nav">
          <a className="brand" href="#"><span className="brand-mark"><TrendingUp size={21}/></span><span>IPOCheck<span className="brand-green"> India</span></span></a>
          <div className="nav-right"><a href="#how">How it works</a><a href="#recent">Recent IPOs</a><a className="nav-cta" href="#checker">Check allotment <ArrowRight size={15}/></a></div>
        </div>
      </div>

      <section className="hero">
        <div className="hero-glow"/>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"/> IPO ALLOTMENT STATUS</div>
            <h1>Your IPO result.<br/><span>Made simple.</span></h1>
            <p className="hero-lead">Check your IPO allotment status in one place. Choose an issue, enter your details, and get a clear status when an authorized result source is connected.</p>
            <div className="trust-row"><span><ShieldCheck size={17}/> Privacy-conscious lookup</span><span><CheckCircle2 size={17}/> Clear status updates</span></div>
          </div>

          <div className="checker-card" id="checker">
            <div className="card-heading"><div><div className="card-kicker">ALLOTMENT CHECKER</div><h2>Check your status</h2></div><span className="card-icon"><Search size={20}/></span></div>
            <form onSubmit={submit}>
              <label htmlFor="ipo">Select IPO</label>
              <div className="select-wrap"><select id="ipo" value={ipo} onChange={e => setIpo(e.target.value)}>{ipos.map(x => <option value={x.id} key={x.id}>{x.name}</option>)}</select><ChevronDown size={17}/></div>
              <label>Search using</label>
              <div className="segmented">
                <button type="button" className={method === "pan" ? "active" : ""} onClick={() => {setMethod("pan");setIdentity("");setMessage("");}}>PAN</button>
                <button type="button" className={method === "application" ? "active" : ""} onClick={() => {setMethod("application");setIdentity("");setMessage("");}}>Application number</button>
              </div>
              <label htmlFor="identity">{method === "pan" ? "PAN number" : "Application number"}</label>
              <input id="identity" value={identity} onChange={e => setIdentity(e.target.value)} placeholder={method === "pan" ? "e.g. ABCDE1234F" : "Enter application number"} maxLength={method === "pan" ? 10 : 30} autoComplete="off"/>
              <button className="submit" type="submit" disabled={busy}>{busy ? "Checking..." : "Check allotment status"} <ArrowRight size={18}/></button>
              {message && <div className="notice" role="status">{message}</div>}
            </form>
            <div className="privacy-note"><LockKeyhole size={14}/><span>Your details are sent only to the site backend for this request. This demo does not save them.</span></div>
          </div>
        </div>
      </section>

      <section className="wrap recent" id="recent">
        <div className="section-head"><div><div className="eyebrow small">TRACK AN ISSUE</div><h2>Recently added IPOs</h2></div><span className="demo-label">DEMO DATA</span></div>
        <div className="ipo-grid">{ipos.map((item, i) => <button className="ipo-tile" key={item.id} onClick={() => {setIpo(item.id);document.getElementById("checker")?.scrollIntoView({behavior:"smooth",block:"center"});}}>
          <div className="ipo-top"><span className="ipo-symbol">{item.name.split(" ").slice(0,2).map(w=>w[0]).join("")}</span><span className="tile-arrow"><ArrowRight size={16}/></span></div>
          <h3>{item.name}</h3><p>{item.dates}</p><div className="tile-bottom"><span className="status-dot"/>{item.tag}</div>
        </button>)}</div>
      </section>

      <section className="how-section" id="how"><div className="wrap">
        <div className="section-head centered"><div className="eyebrow small">SIMPLE BY DESIGN</div><h2>Three steps to your status</h2><p>No complicated process. Just the information you need.</p></div>
        <div className="steps">
          <div className="step"><span className="step-no">01</span><span className="step-icon"><Search/></span><h3>Choose your IPO</h3><p>Select the company whose allotment status you want to check.</p></div>
          <div className="step"><span className="step-no">02</span><span className="step-icon"><LockKeyhole/></span><h3>Enter your details</h3><p>Use your PAN or application number for the lookup.</p></div>
          <div className="step"><span className="step-no">03</span><span className="step-icon"><CheckCircle2/></span><h3>View your result</h3><p>See the verified status returned by an authorized data source.</p></div>
        </div>
      </div></section>

      <section className="wrap assurance"><div className="assurance-icon"><ShieldCheck size={25}/></div><div><h3>Built with privacy in mind</h3><p>IPOCheck India is designed not to retain PAN or application numbers. Live result checks will be enabled only after permitted registrar or data-provider access is in place.</p></div><a href="mailto:hello@ipocheckindia.example">Contact <ArrowRight size={15}/></a></section>
      <footer><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark"><TrendingUp size={19}/></span><span>IPOCheck<span className="brand-green"> India</span></span></a><span>© {new Date().getFullYear()} IPOCheck India. All rights reserved.</span><span className="disclaimer">Not affiliated with any stock exchange or registrar.</span></div></footer>
    </main>
  );
}
