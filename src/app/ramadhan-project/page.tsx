import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import FooterRow from '@/components/FooterRow'

export const metadata: Metadata = { title: "Ramadhan Project \u201927" }

export default function RamadhanProjectPage() {
  return (
    <>
<header id="top" className="wine" style={{ position: "relative", minHeight: "820px", padding: "28px clamp(20px, 5vw, 72px) 70px" }}>
<Nav current="lrp" />

<div style={{ maxWidth: "1296px", margin: "56px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "56px", alignItems: "end", position: "relative", zIndex: "2" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "28px", paddingBottom: "24px", order: "2" }}>
<p data-hero-in style={{ margin: "0", fontSize: "14px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>LRP ’27 · Fourth year</p>
<h1 data-hero-in style={{ margin: "0", fontSize: "clamp(60px, 8vw, 118px)", lineHeight: ".98", fontWeight: "300", letterSpacing: "-.01em" }}>Legions<br /><strong style={{ fontWeight: "800" }}>Ramadhan</strong><br />Project</h1>
<p data-hero-in style={{ margin: "0", maxWidth: "500px", fontSize: "19px", lineHeight: "1.55", fontWeight: "300" }}>Running since 2024, the Legions Ramadhan Project returns for its <strong style={{ fontWeight: "700" }}>fourth</strong> year, and it’s our <strong style={{ fontWeight: "700" }}>biggest</strong> yet. This year, LRP ’27 is made up of five projects, balancing <strong style={{ fontWeight: "700" }}>short-term</strong> relief with <strong style={{ fontWeight: "700" }}>long-term impact</strong>.</p>
<div data-hero-in style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
<a className="btn btn-c" href="#plan" style={{ background: "#fff3d6", color: "#5a0f24", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", fontSize: "16px", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>What we plan to do</a>
<a className="btn btn-o" href="#give" style={{ border: "1.5px solid #fff3d6", color: "#fff3d6", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", fontSize: "16px", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>Give TZS 65,000</a>
</div>
</div>
<div style={{ position: "relative", justifySelf: "center", width: "min(100%, 560px)", order: "1" }}>
<div data-shield style={{ position: "relative", aspectRatio: "11 / 12.6", width: "100%" }}>
<div style={{ position: "absolute", inset: "0", background: "#f6dcc4", clipPath: "url(#shield)" }}></div>
<div style={{ position: "absolute", inset: "7px", clipPath: "url(#shield)", overflow: "hidden", background: "#3f0613" }}><img data-par src="/images/hero.jpg" alt="Legions volunteers, families and children during the Ramadhan Project" style={{ width: "100%", height: "112%", objectFit: "cover", display: "block", marginTop: "-6%" }} /></div>
<div style={{ position: "absolute", left: "50%", top: "34%", transform: "translateX(-50%)", width: "78%", display: "grid", placeItems: "center", padding: "28px 0", background: "radial-gradient(closest-side, rgba(94,11,26,.82), rgba(94,11,26,0))" }}>
<div aria-label="Legions Ramadhan Project" role="img" style={{ position: "relative", textAlign: "center", lineHeight: "1" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "52%", transform: "translate(-50%, -50%)", fontFamily: "var(--font-arabic), serif", fontSize: "clamp(80px, 9.6vw, 134px)", color: "#e9a9bd", opacity: ".85", whiteSpace: "nowrap" }}>رمضان</span>
<span aria-hidden="true" style={{ position: "relative", display: "block", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(46px, 5.6vw, 76px)", letterSpacing: ".02em", color: "#fff3d6" }}>LEGIONS</span>
<span aria-hidden="true" style={{ position: "relative", display: "block", marginTop: "6px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(20px, 2.2vw, 30px)", letterSpacing: ".06em", color: "#fff3d6" }}>PROJECT</span>
</div>
</div>
</div>
</div>

</div>
</header>

<section id="plan" className="wine2" style={{ position: "relative", padding: "80px clamp(20px, 5vw, 72px) 70px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "-40px", bottom: "-60px", fontFamily: "var(--font-arabic), serif", fontSize: "360px", lineHeight: "1", color: "#e9a9bd", opacity: ".35" }}>رمضان</span>
<div data-rise style={{ position: "relative", maxWidth: "780px", margin: "0 auto", paddingBottom: "70px" }}>
<div aria-hidden="true" style={{ position: "absolute", left: "-7%", right: "-7%", bottom: "0", height: "58%", background: "#6a0e2a", borderRadius: "10px", boxShadow: "0 30px 60px rgba(30,0,8,.45)" }}></div>
<article style={{ position: "relative", background: "#f3eee6", color: "#5a0f24", padding: "56px clamp(26px, 6vw, 64px) 260px", clipPath: "polygon(0 0, 100% 0, 100% 84%, 50% 100%, 0 84%)" }}>
<h2 style={{ margin: "0 0 30px", display: "inline-block", paddingBottom: "14px", borderBottom: "2px solid #5a0f24", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(44px, 5.4vw, 72px)", lineHeight: "1" }}>THE PLAN</h2>
<p style={{ margin: "0 0 26px", fontSize: "18px", lineHeight: "1.6", fontWeight: "300" }}>This Ramadhan, we aim to reach families, orphans and schoolchildren through five projects:</p>
<ul style={{ margin: "0 0 30px", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "18px", lineHeight: "1.5", fontWeight: "300" }}>
<li>– <a href="/ramadhan-project/family-ration-packages" style={{ fontWeight: "700", textUnderlineOffset: "4px" }}>Family Ration Packages</a>: food for 300 families in need</li>
<li>– <a href="/ramadhan-project/orphanage-iftar" style={{ fontWeight: "700", textUnderlineOffset: "4px" }}>Orphanage Iftar</a>: a shared iftar for orphans across Dar es Salaam</li>
<li>– <a href="/ramadhan-project/harvest-for-hope" style={{ fontWeight: "700", textUnderlineOffset: "4px" }}>Harvest for Hope</a>: a school farm feeding over 2,300 children at Charambe Primary</li>
<li>– <a href="/ramadhan-project/water-well" style={{ fontWeight: "700", textUnderlineOffset: "4px" }}>Water Well</a>: clean water for a community in Mkuranga (funded)</li>
<li>– <a href="/ramadhan-project/afya-jamii" style={{ fontWeight: "700", textUnderlineOffset: "4px" }}>Afya Jamii</a>: first-aid and CPR training for orphanage caretakers (funded)</li>
</ul>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", fontWeight: "300" }}>Together, we can turn a month of giving into lasting change.<br /><strong style={{ fontWeight: "700" }}>– Legions Club</strong></p>
</article>
<div aria-hidden="true" style={{ position: "absolute", left: "-7%", right: "-7%", bottom: "0", height: "260px", background: "linear-gradient(180deg, #7d1534, #5c0b22)", clipPath: "polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)", borderRadius: "0 0 10px 10px" }}></div>
<div aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: "108px", transform: "translateX(-50%)", width: "92px", height: "92px", borderRadius: "50%", background: "radial-gradient(circle at 38% 34%, #c8333f, #7e0f1c 62%, #5c0812)", boxShadow: "0 6px 14px rgba(30,0,8,.5), inset 0 0 0 9px rgba(0,0,0,.12)" }}></div>
<div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "34px", textAlign: "center", fontFamily: "var(--font-display), Georgia, serif", fontSize: "26px", letterSpacing: ".08em", color: "#e9a9bd", opacity: ".55" }}>LEGIONS</div>
</div>
</section>

<section id="food" className="wine" style={{ position: "relative", padding: "100px clamp(20px, 5vw, 72px) 0", textAlign: "center" }}>
<div data-rise style={{ maxWidth: "760px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "26px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Project 01 · Family Ration Packages</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(48px, 6.2vw, 88px)", lineHeight: ".98" }}>FOOD<br />DISTRIBUTION</h2>
<a className="lk" href="/ramadhan-project/family-ration-packages" style={{ alignSelf: "flex-start", fontWeight: "700", fontSize: "16px", textDecoration: "underline", textUnderlineOffset: "6px", opacity: 1 }}>Read more about Family Ration Packages →</a>
<p style={{ margin: "0", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: "1.45" }}>A <strong>tradition</strong> of every Ramadhan Project, our food distribution brings <strong>relief</strong> when families need it most.</p>
<p style={{ margin: "0", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: "1.45" }}>This year, we aim to provide food packages to <strong>300 households</strong>, so they can enjoy the <strong>blessed month</strong> together.</p>
<div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "10px" }}><span style={{ fontSize: "30px", fontWeight: "700" }}>Goal:</span><span style={{ fontSize: "30px", fontWeight: "300" }}>TZS</span>
<div data-badge style={{ position: "relative", width: "136px", height: "136px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", filter: "drop-shadow(0 10px 16px rgba(30,0,8,.4))" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "38px", fontWeight: "700", color: "#5a0f24" }}>20M</span></div>
</div>
</div>
<div style={{ position: "relative", margin: "40px calc(-1 * clamp(20px, 5vw, 72px)) 0", height: "clamp(220px, 26vw, 360px)", overflow: "hidden" }}><img data-par src="/images/food.jpg" alt="Volunteers handing out Ramadhan food packages" style={{ width: "100%", height: "115%", objectFit: "cover", display: "block", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 40%, #000 72%, transparent 92%)", maskImage: "linear-gradient(to bottom, transparent, #000 40%, #000 72%, transparent 92%)" }} /></div>
</section>

<section className="wine2" style={{ padding: "90px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "64px", alignItems: "center" }}>
<div data-rise style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(42px, 5vw, 68px)", lineHeight: "1" }}>FAMILY RATION<br />PACKAGES</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>We aim to provide food packages to <strong style={{ fontWeight: "700" }}>300 households</strong> in need.</p>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>Each package, valued at approximately <strong style={{ fontWeight: "700" }}>65,000 shillings</strong>, is your direct support for one family during the month of Ramadhan.</p>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>The package includes <strong style={{ fontWeight: "700" }}>sugar, rice, cooking oil, sembe, dates, beans and tambi</strong>.</p>
</div>
<div data-rise style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(20px, 4vw, 48px)", flexWrap: "wrap" }}>
<div data-badge style={{ position: "relative", width: "210px", height: "210px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", filter: "drop-shadow(0 0 30px rgba(233,169,189,.45))" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "60px", fontWeight: "700", color: "#5a0f24" }}>65K</span></div>
<span aria-hidden="true" style={{ fontSize: "64px", fontWeight: "300" }}>=</span>
<div style={{ display: "flex", flexDirection: "column", gap: "24px", fontSize: "30px", fontWeight: "700" }}>
<div style={{ display: "flex", alignItems: "center", gap: "18px" }}><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#e9a9bd" strokeWidth="1.6" aria-hidden="true"><path d="M3 7h18v13H3zM2 4h20v3H2zM10 11h4" /></svg>1 Box</div>
<div style={{ display: "flex", alignItems: "center", gap: "18px" }}><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#e9a9bd" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="7" r="3" /><circle cx="5" cy="9" r="2.2" /><circle cx="19" cy="9" r="2.2" /><path d="M6.5 20v-3a5.5 5.5 0 0 1 11 0v3M1.5 19v-2a3.5 3.5 0 0 1 4-3.4M22.5 19v-2a3.5 3.5 0 0 0-4-3.4" /></svg>1 Family</div>
</div>
</div>
</div>
</section>

<section className="wine2" style={{ padding: "100px clamp(20px, 5vw, 72px) 0" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: "28px" }}>
<article data-rise style={{ position: "relative", borderRadius: "28px", overflow: "hidden", background: "#4a0714", display: "flex", flexDirection: "column" }}>
<img data-par src="/images/iftar.jpg" alt="Children from orphanages sharing a meal at a Legions iftar" style={{ display: "block", width: "100%", height: "340px", objectFit: "cover", marginBottom: "-60px", WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent)", maskImage: "linear-gradient(to bottom, #000 55%, transparent)" }} />
<div style={{ position: "relative", padding: "40px clamp(24px, 4vw, 48px) 48px", display: "flex", flexDirection: "column", gap: "20px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Project 02</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(44px, 5vw, 72px)", lineHeight: ".98" }}>ORPHANAGE<br />IFTAR</h2>
<a className="lk" href="/ramadhan-project/orphanage-iftar" style={{ alignSelf: "flex-start", fontWeight: "700", fontSize: "16px", textDecoration: "underline", textUnderlineOffset: "6px", opacity: 1 }}>Read more about Orphanage Iftar →</a>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>We aim to host an iftar for children from orphanages across <strong>Dar es Salaam</strong>: a chance to break the fast together, <strong>share a meal</strong>, and remind every child that they are not alone.</p>
<div style={{ display: "flex", alignItems: "center", gap: "18px" }}><span style={{ fontSize: "26px", fontWeight: "700" }}>Goal:</span><span style={{ fontSize: "26px", fontWeight: "300" }}>TZS</span><div data-badge style={{ position: "relative", width: "112px", height: "112px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", filter: "drop-shadow(0 10px 16px rgba(30,0,8,.4))" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "30px", fontWeight: "700", color: "#5a0f24" }}>3.7M</span></div></div>
</div>
</article>
<article data-rise style={{ position: "relative", borderRadius: "28px", overflow: "hidden", background: "#4a0714", display: "flex", flexDirection: "column" }}>
<img data-par src="/images/harvest.jpg" alt="A volunteer watering a newly planted tree" style={{ display: "block", width: "100%", height: "340px", objectFit: "cover", marginBottom: "-60px", WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent)", maskImage: "linear-gradient(to bottom, #000 55%, transparent)" }} />
<div style={{ position: "relative", padding: "40px clamp(24px, 4vw, 48px) 48px", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Project 03</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(44px, 5vw, 72px)", lineHeight: ".98" }}>HARVEST<br />FOR HOPE</h2>
<a className="lk" href="/ramadhan-project/harvest-for-hope" style={{ alignSelf: "flex-start", fontWeight: "700", fontSize: "16px", textDecoration: "underline", textUnderlineOffset: "6px", opacity: 1 }}>Read more about Harvest for Hope →</a>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>At Charambe Primary School, only <strong>800 of 4,000</strong> students can afford lunch. A lack of protein stunts a child’s ability to <strong>learn</strong>, feeding a cycle of poverty.</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>We are building a <strong>300 m² garden</strong> at the school, growing crops like <strong>beans</strong> to provide much-needed protein. In the future, we hope to <strong>expand</strong> it even further.</p>
<div style={{ display: "flex", alignItems: "center", gap: "18px" }}><span style={{ fontSize: "26px", fontWeight: "700" }}>Goal:</span><span style={{ fontSize: "26px", fontWeight: "300" }}>TZS</span><div data-badge style={{ position: "relative", width: "112px", height: "112px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", filter: "drop-shadow(0 10px 16px rgba(30,0,8,.4))" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "30px", fontWeight: "700", color: "#5a0f24" }}>1.8M</span></div></div>
</div>
</article>
</div>
</section>

<section className="wine" style={{ padding: "100px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: "28px" }}>
<article data-rise style={{ position: "relative", borderRadius: "28px", overflow: "hidden", background: "#4a0714", minHeight: "740px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
<img data-par src="/images/well.jpg" alt="Women and children at the hand pump well in Mkuranga" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "58%", objectFit: "cover", WebkitMaskImage: "linear-gradient(to bottom, #000 45%, transparent)", maskImage: "linear-gradient(to bottom, #000 45%, transparent)" }} />
<div style={{ position: "relative", padding: "40px clamp(24px, 4vw, 48px) 48px", display: "flex", flexDirection: "column", gap: "20px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Project 04 · Travelport × Rotaract Club of Kairuki</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(44px, 5vw, 72px)", lineHeight: ".98" }}>WELL<br />PROJECT</h2>
<a className="lk" href="/ramadhan-project/water-well" style={{ alignSelf: "flex-start", fontWeight: "700", fontSize: "16px", textDecoration: "underline", textUnderlineOffset: "6px", opacity: 1 }}>Read more about the Water Well →</a>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>Millions in Tanzania remain affected by water scarcity, with the support available being nowhere near enough.</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>Together with <strong>Travelport</strong> and <strong>Rotaract Club of Kairuki</strong>, in collaboration with <strong>Ar-Rahmaan Foundation</strong>, a well is being constructed in Mkuranga to quench the pain of the local community.</p>
<div style={{ display: "flex", alignItems: "center", gap: "18px" }}><div style={{ position: "relative", width: "96px", height: "96px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /><path d="M31 51 L44 63 L69 37" fill="none" stroke="#5a0f24" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><span style={{ fontSize: "30px", fontWeight: "800", lineHeight: "1" }}>Fully<br />Funded</span></div>
</div>
</article>
<article data-rise className="wine2" style={{ position: "relative", borderRadius: "28px", overflow: "hidden", minHeight: "740px", padding: "64px clamp(24px, 4vw, 56px)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", gap: "24px", border: "1px solid rgba(255,243,214,.14)" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Project 05 · With Travelport Tanzania</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(44px, 5vw, 72px)", lineHeight: "1" }}>AFYA JAMII</h2>
<a className="lk" href="/ramadhan-project/afya-jamii" style={{ alignSelf: "flex-start", fontWeight: "700", fontSize: "16px", textDecoration: "underline", textUnderlineOffset: "6px", opacity: 1 }}>Read more about Afya Jamii →</a>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.5" }}>Across Dar es Salaam, basic medical <strong>emergency training</strong> is severely lacking across schools and orphanages.</p>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.5" }}>Together with Travelport Tanzania, a full-day first aid workshop is organized for the caretakers of select orphanages.</p>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.5" }}>With these skills, they could save lives when it matters most.</p>
<div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "8px" }}><span style={{ fontSize: "30px", fontWeight: "700" }}>Goal:</span><span style={{ fontSize: "30px", fontWeight: "300" }}>TZS</span><div data-badge style={{ position: "relative", width: "136px", height: "136px" }}><svg viewBox="0 0 100 100" role="img" aria-label="Funded" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", filter: "drop-shadow(0 10px 16px rgba(30,0,8,.4))" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /><path d="M31 51 L44 63 L69 37" fill="none" stroke="#5a0f24" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg></div></div>
</article>
</div>
</section>

<section id="goal" className="cream" style={{ position: "relative", color: "#5a0f24", padding: "80px clamp(20px, 5vw, 72px) 0", textAlign: "center" }}>
<div data-rise style={{ maxWidth: "860px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "30px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(52px, 6.6vw, 96px)", lineHeight: "1" }}>OUR GOAL</h2>
<p style={{ margin: "0", fontSize: "clamp(18px, 1.9vw, 23px)", lineHeight: "1.5" }}>Our goal is to raise <strong>25.5 million Tanzanian shillings</strong> to fund the donation of packages to deliver to families in rural Dar es Salaam, provide an iftar meal to multiple orphanages, and to establish a farm at Charambe Primary School to impact <strong>3,500</strong> school children.</p>
</div>
<div style={{ maxWidth: "900px", margin: "44px auto 0", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "36px 56px" }}>
<div data-rise style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "150px" }}><div data-badge style={{ position: "relative", width: "120px", height: "120px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "30px", fontWeight: "700", color: "#5a0f24" }}>3.7M</span></div><span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.25" }}>Orphanage Iftar</span></div>
<div data-rise style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "150px" }}><div data-badge style={{ position: "relative", width: "120px", height: "120px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "30px", fontWeight: "700", color: "#5a0f24" }}>20M</span></div><span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.25" }}>Family Ration Packages</span></div>
<div data-rise style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "150px" }}><div data-badge style={{ position: "relative", width: "120px", height: "120px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "30px", fontWeight: "700", color: "#5a0f24" }}>1.8M</span></div><span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.25" }}>Harvest for Hope</span></div>
<div data-rise style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "150px" }}><div data-badge style={{ position: "relative", width: "120px", height: "120px" }}><svg viewBox="0 0 100 100" role="img" aria-label="Funded" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /><path d="M31 51 L44 63 L69 37" fill="none" stroke="#fff3d6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.25" }}>Waterwell Project</span></div>
<div data-rise style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "150px" }}><div data-badge style={{ position: "relative", width: "120px", height: "120px" }}><svg viewBox="0 0 100 100" role="img" aria-label="Funded" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /><path d="M31 51 L44 63 L69 37" fill="none" stroke="#fff3d6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg></div><span style={{ fontSize: "18px", fontWeight: "700", lineHeight: "1.25" }}>Afya Jamii</span></div>
</div>
<div style={{ position: "relative", margin: "40px calc(-1 * clamp(20px, 5vw, 72px)) 0", minHeight: "clamp(360px, 32vw, 460px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
<img data-par src="/images/goal.jpg" alt="Families gathered at a Legions Ramadhan distribution" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 40%)", maskImage: "linear-gradient(to bottom, transparent, #000 40%)" }} />
<div data-rise style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
<div data-badge style={{ position: "relative", width: "clamp(240px, 26vw, 330px)", aspectRatio: "1", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", filter: "drop-shadow(0 20px 30px rgba(60,0,20,.35))" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span style={{ position: "relative", fontSize: "clamp(56px, 6vw, 80px)", fontWeight: "700", color: "#fff3d6" }}>25.5M</span></div>
<span style={{ fontSize: "clamp(40px, 4.6vw, 64px)", fontWeight: "800", color: "#5a0f24", background: "rgba(249,237,207,.86)", padding: "4px 22px", borderRadius: "14px" }}>Grand Total</span>
</div>
</div>
</section>

<section id="give" className="wine" style={{ position: "relative", padding: "80px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "64px", alignItems: "center" }}>
<div data-rise style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "16px" }}><svg width="54" height="40" viewBox="0 0 54 40" fill="none" stroke="#e9a9bd" strokeWidth="2.4" aria-hidden="true"><rect x="2" y="7" width="50" height="30" rx="5" /><path d="M6 3h42" /><circle cx="27" cy="22" r="6" /><path d="M10 22h4M40 22h4" /></svg><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>For online donations</span></div>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(46px, 5.6vw, 80px)", lineHeight: "1" }}>GIVE DIRECTLY<br />TO THE WORK</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>Every shilling you give goes directly to the work: food packages, construction materials, paint, and supplies. Nothing is held back for administration, and every project publishes what it raised and how it was spent.</p>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}><strong style={{ fontWeight: "700" }}>65K = 1 box = 1 family.</strong> Any amount helps.</p>
<div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "20px 24px", borderRadius: "18px", border: "1px solid rgba(255,243,214,.22)", background: "rgba(40,0,10,.25)" }}><span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#f3b9c9" }}>Other projects · Airtel Money</span><span style={{ fontSize: "22px", fontWeight: "700" }}>+255 688 972 009</span><span style={{ fontSize: "16px", fontWeight: "300" }}>Imran Osman</span></div>
</div>
<div data-rise style={{ justifySelf: "center", width: "min(100%, 440px)" }}>
<div style={{ position: "relative", border: "3px solid #f6dcc4", borderRadius: "64px", padding: "34px 36px 56px", minHeight: "560px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", textAlign: "center", background: "linear-gradient(180deg, rgba(255,243,214,.06), rgba(255,243,214,0))", boxShadow: "0 40px 80px rgba(30,0,8,.35)" }}>
<div aria-hidden="true" style={{ width: "130px", height: "30px", borderRadius: "999px", background: "linear-gradient(90deg, #fff3d6, rgba(255,243,214,.15))" }}></div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
<span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#f3b9c9" }}>Ramadhan Project</span>
<a className="btn" data-copy="+255694507216" href="tel:+255694507216" style={{ fontSize: "clamp(28px, 3vw, 38px)", fontWeight: "700", textDecoration: "none", color: "#fff3d6" }}>+255 694 507 216</a>
<span style={{ fontSize: "22px", fontWeight: "300" }}>Yunus Imran Osman</span>
</div>
<span style={{ fontSize: "38px", fontWeight: "700" }}>Airtel Money</span>
</div>
</div>
</div>
</section>

<footer className="wine" style={{ padding: "100px clamp(20px, 5vw, 72px) 40px", textAlign: "center" }}>
<div data-rise aria-label="Legions Ramadhan Project" role="img" style={{ position: "relative", display: "inline-block", lineHeight: "1" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "52%", transform: "translate(-50%, -50%)", fontFamily: "var(--font-arabic), serif", fontSize: "clamp(110px, 15vw, 220px)", color: "#d98aa8", opacity: ".85", whiteSpace: "nowrap" }}>رمضان</span>
<span aria-hidden="true" style={{ position: "relative", display: "block", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(70px, 10vw, 150px)", color: "#fff3d6" }}>LEGIONS</span>
<span aria-hidden="true" style={{ position: "relative", display: "block", marginTop: "8px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(28px, 3.8vw, 56px)", letterSpacing: ".06em", color: "#fff3d6" }}>PROJECT</span>
</div>
<p style={{ margin: "36px 0 0", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(22px, 2.4vw, 30px)" }}>For the youth who inspire.</p>
<FooterRow />
</footer>
    </>
  )
}
