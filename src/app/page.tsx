import Nav from '@/components/Nav'
import FooterRow from '@/components/FooterRow'

export default function HomePage() {
  return (
    <>
<header id="top" className="wine" style={{ position: "relative", minHeight: "900px", padding: "28px clamp(20px, 5vw, 72px) 96px" }}>
<Nav current="home" />

<div style={{ maxWidth: "1296px", margin: "56px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "56px", alignItems: "end", position: "relative", zIndex: "2" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "32px", paddingBottom: "24px", order: "2" }}>
<p data-hero-in style={{ margin: "0", fontSize: "14px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Youth-led · Volunteer-run · Dar es Salaam</p>
<h1 data-split-lines style={{ margin: "0", fontSize: "clamp(60px, 7.6vw, 112px)", lineHeight: ".98", fontWeight: "300", letterSpacing: "-.01em" }}>For the youth<br /><strong data-accent style={{ fontWeight: "800" }}>who inspire</strong></h1>
<p data-hero-in style={{ margin: "0", maxWidth: "500px", fontSize: "19px", lineHeight: "1.55", fontWeight: "300" }}>Legions is people who give their time because their city asked for it, whether or not anyone thinks they are <strong data-underline style={{ fontWeight: "700" }}>old enough</strong> yet.</p>
<div data-hero-in style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
<a className="btn btn-c" href="#work" style={{ background: "#fff3d6", color: "#5a0f24", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", fontSize: "16px", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>See what we do</a>
<a className="btn btn-o" href="#involved" style={{ border: "1.5px solid #fff3d6", color: "#fff3d6", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", fontSize: "16px", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>Get involved</a>
</div>
</div>
<div style={{ position: "relative", justifySelf: "center", width: "min(100%, 540px)", order: "1" }}>
<div data-shield style={{ position: "relative", aspectRatio: "11 / 12.6", width: "100%" }}>
<div style={{ position: "absolute", inset: "0", background: "#f6dcc4", clipPath: "url(#shield)" }}></div>
<div data-hero-photo style={{ position: "absolute", inset: "7px", clipPath: "url(#shield)", overflow: "hidden", background: "#3f0613" }}><img data-par src="/images/hero-legions.jpg" alt="Legions volunteers at a beach cleanup, a tree planting, Ujasiri House and AMSEN" style={{ width: "100%", height: "112%", objectFit: "cover", display: "block", marginTop: "-6%" }} /></div>
<div style={{ position: "absolute", left: "50%", top: "36%", transform: "translateX(-50%)", width: "80%", display: "grid", placeItems: "center", padding: "30px 0", background: "radial-gradient(closest-side, rgba(94,11,26,.85), rgba(94,11,26,0))", textAlign: "center" }}>
<span style={{ display: "block", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(50px, 6vw, 82px)", lineHeight: "1", letterSpacing: ".02em", color: "#fff3d6" }}>LEGIONS</span>
<span style={{ display: "block", marginTop: "10px", fontSize: "12px", fontWeight: "700", letterSpacing: ".32em", color: "#fff3d6" }}>DAR ES SALAAM</span>
</div>
</div>
</div>
</div>
<img data-mark src="/images/mark-cream.png" alt="" className="hide-sm" style={{ position: "absolute", right: "clamp(20px, 5vw, 72px)", bottom: "40px", width: "120px", height: "111px", opacity: ".95" }} />
</header>

<section id="who" className="cream" style={{ position: "relative", color: "#5a0f24", padding: "120px clamp(20px, 5vw, 72px) 110px" }}>
<div data-rise style={{ maxWidth: "780px", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}>
<img data-mark src="/images/mark-wine.png" alt="" style={{ width: "110px", height: "102px" }} />
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(48px, 6vw, 84px)", lineHeight: ".98" }}>WHAT IS<br />LEGIONS?</h2>
<p style={{ margin: "0", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: "1.45" }}>Legions is a youth-led, volunteer run non-profit based in Dar es Salaam, committed to being the change we want to see.</p>
<p data-scrub-words style={{ margin: "0", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: "1.45" }}>For the past five years, we have worked to ease the strain of <strong data-hl>poverty</strong> for those in need, focusing on <strong data-hl>nutrition</strong>, <strong data-hl>education</strong> and <strong>sanitation</strong>.</p>
</div>
<div style={{ maxWidth: "1296px", margin: "80px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px" }}>
<a data-pillar className="btn" href="/about" style={{ textDecoration: "none", background: "rgba(255,250,236,.7)", border: "1px solid rgba(90,15,36,.14)", borderRadius: "26px", padding: "34px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "260px" }}><span data-numeral style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "16px", color: "#9a3a5a" }}>I</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "34px", lineHeight: "1.05" }}>Who We Are</span><span style={{ fontSize: "17px", lineHeight: "1.6" }}>A youth-led group in Dar es Salaam that turns an afternoon of spare time into something visible and lasting.</span><span data-arrow style={{ marginTop: "auto", fontSize: "15px", fontWeight: "700" }}>Our story →</span></a>
<a data-pillar className="btn" href="#work" style={{ textDecoration: "none", background: "rgba(255,250,236,.7)", border: "1px solid rgba(90,15,36,.14)", borderRadius: "26px", padding: "34px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "260px" }}><span data-numeral style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "16px", color: "#9a3a5a" }}>II</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "34px", lineHeight: "1.05" }}>What We Do</span><span style={{ fontSize: "17px", lineHeight: "1.6" }}>Feeding families, restoring coastlines, planting trees, and building what a neighborhood can keep.</span><span data-arrow style={{ marginTop: "auto", fontSize: "15px", fontWeight: "700" }}>Our projects →</span></a>
<a data-pillar className="btn" href="#involved" style={{ textDecoration: "none", background: "rgba(255,250,236,.7)", border: "1px solid rgba(90,15,36,.14)", borderRadius: "26px", padding: "34px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "260px" }}><span data-numeral style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "16px", color: "#9a3a5a" }}>III</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "34px", lineHeight: "1.05" }}>Get Involved</span><span style={{ fontSize: "17px", lineHeight: "1.6" }}>Find your place. There is room for you whether you come for one afternoon or stay for years.</span><span data-arrow style={{ marginTop: "auto", fontSize: "15px", fontWeight: "700" }}>Find your place →</span></a>
</div>
</section>

<section id="work" data-hpin className="cream" style={{ color: "#5a0f24", padding: "130px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto" }}>
<div data-rise style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "32px", flexWrap: "wrap", marginBottom: "56px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "700px" }}><p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#9a3a5a" }}>What we do</p><h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(46px, 5.6vw, 80px)", lineHeight: "1" }}>THE WORK SO FAR</h2></div>
<p style={{ margin: "0", maxWidth: "420px", fontSize: "18px", lineHeight: "1.6" }}>Feeding families, restoring coastlines, planting trees, and building what a neighborhood can keep.</p>
</div>
<div data-htrack style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: "22px" }}>
<a href="/ramadhan-project" data-rise className="card" data-card style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "18px" }}><div data-unmask style={{ aspectRatio: "4 / 5", clipPath: "url(#arch)", overflow: "hidden", background: "#4a0714" }}><img src="/images/p-ramadhan.jpg" alt="Women embracing at a Ramadhan Project gathering" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div><p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#9a3a5a" }}>Citywide food drive</p><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.1" }}>The Ramadhan Project</h3><p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55" }}>A citywide food drive with a simple rule. Every shilling raised goes straight to food.</p><p style={{ margin: "0", fontSize: "15px", fontWeight: "700" }}>1,200+ fasting individuals reached</p></a>
<a href="/projects/ujasiri-house" data-rise className="card" data-card style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "18px" }}><div data-unmask style={{ aspectRatio: "4 / 5", clipPath: "url(#arch)", overflow: "hidden", background: "#4a0714" }}><img src="/images/p-ujasiri.jpg" alt="A volunteer with a child at Ujasiri House" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div><p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#9a3a5a" }}>Tumaini La Maisha</p><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.1" }}>Ujasiri House Renovation</h3><p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55" }}>A boarding hostel for pediatric cancer care, rebuilt by volunteer hands.</p><p style={{ margin: "0", fontSize: "15px", fontWeight: "700" }}>30+ families served daily</p></a>
<a href="/projects/beach-cleanups" data-rise className="card" data-card style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "18px" }}><div data-unmask style={{ aspectRatio: "4 / 5", clipPath: "url(#arch)", overflow: "hidden", background: "#4a0714" }}><img src="/images/p-beach.jpg" alt="Volunteers in hi-vis vests clearing waste from the beach" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div><p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#9a3a5a" }}>With Nipe Fagio</p><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.1" }}>Coastal Beach Cleanups</h3><p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55" }}>3,729.7 kg cleared from the coast by 463 volunteers in one citywide morning.</p><p style={{ margin: "0", fontSize: "15px", fontWeight: "700" }}>302 bags filled</p></a>
<a href="/projects/tree-planting" data-rise className="card" data-card style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "18px" }}><div data-unmask style={{ aspectRatio: "4 / 5", clipPath: "url(#arch)", overflow: "hidden", background: "#4a0714" }}><img src="/images/p-tree.jpg" alt="Tree planting volunteers gathered under a tent" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div><p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#9a3a5a" }}>With Humanitree</p><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.1" }}>Tree Planting</h3><p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55" }}>Two plantings, 170+ trees in the ground, and a running promise to keep planting.</p><p style={{ margin: "0", fontSize: "15px", fontWeight: "700" }}>100 coconut palms along Sea View</p></a>
<a href="/projects/amsen-visits" data-rise className="card" data-card style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "18px" }}><div data-unmask style={{ aspectRatio: "4 / 5", clipPath: "url(#arch)", overflow: "hidden", background: "#4a0714" }}><img src="/images/p-amsen.jpg" alt="Volunteers and students doing crafts at AMSEN" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div><p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#9a3a5a" }}>Al Muntazir Special Needs Center</p><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.1" }}>AMSEN Special Needs Visits</h3><p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.55" }}>A recurring series of visits, with each term built around the students themselves.</p><p style={{ margin: "0", fontSize: "15px", fontWeight: "700" }}>2 consecutive years of visits</p></a>
</div>
</div>
<div style={{ maxWidth: "1296px", margin: "48px auto 0", textAlign: "center" }}><a className="btn btn-w" href="/projects" style={{ background: "#5a0f24", color: "#fff3d6", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>See every project →</a></div>
</section>

<section data-deepen id="lrp" className="wine2" style={{ position: "relative", padding: "120px clamp(20px, 5vw, 72px)" }}>
<span data-drift aria-hidden="true" style={{ position: "absolute", right: "-30px", top: "-40px", fontFamily: "var(--font-arabic), serif", fontSize: "300px", lineHeight: "1", color: "#e9a9bd", opacity: ".18" }}>رمضان</span>
<div style={{ position: "relative", maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "72px", alignItems: "center" }}>
<div data-rise style={{ position: "relative", justifySelf: "center", width: "min(100%, 480px)", aspectRatio: "11 / 12.6" }}>
<div style={{ position: "absolute", inset: "0", background: "#f6dcc4", clipPath: "url(#shield)" }}></div>
<div style={{ position: "absolute", inset: "6px", clipPath: "url(#shield)", overflow: "hidden", background: "#3f0613" }}><img data-par src="/images/hero.jpg" alt="Families, volunteers and children during the Ramadhan Project" style={{ width: "100%", height: "112%", objectFit: "cover", display: "block", marginTop: "-6%" }} /></div>
</div>
<div data-rise style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Now running · LRP ’27</p>
<div aria-label="Legions Ramadhan Project" role="img" style={{ position: "relative", lineHeight: "1", alignSelf: "flex-start", padding: "0 30px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "54%", top: "44%", transform: "translate(-50%, -50%)", fontFamily: "var(--font-arabic), serif", fontSize: "clamp(84px, 9vw, 128px)", color: "#e9a9bd", opacity: ".85", whiteSpace: "nowrap" }}>رمضان</span>
<span aria-hidden="true" style={{ position: "relative", display: "block", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(54px, 6vw, 84px)", color: "#fff3d6" }}>LEGIONS</span>
<span aria-hidden="true" style={{ position: "relative", display: "block", marginTop: "6px", textAlign: "center", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(22px, 2.4vw, 32px)", letterSpacing: ".06em", color: "#fff3d6" }}>PROJECT</span>
</div>
<p style={{ margin: "0", fontSize: "20px", lineHeight: "1.55", fontWeight: "300" }}>Running since 2024, the Legions Ramadhan Project returns for its <strong style={{ fontWeight: "700" }}>fourth</strong> year, and it’s our <strong style={{ fontWeight: "700" }}>biggest</strong> yet. Five projects, balancing <strong style={{ fontWeight: "700" }}>short-term</strong> relief with <strong style={{ fontWeight: "700" }}>long-term impact</strong>.</p>
<div style={{ display: "flex", alignItems: "center", gap: "22px", flexWrap: "wrap" }}>
<div data-badge style={{ position: "relative", width: "132px", height: "132px", display: "grid", placeItems: "center" }}><svg viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", filter: "drop-shadow(0 10px 16px rgba(30,0,8,.4))" }}><rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" /><circle cx="50" cy="50" r="45" fill="#d693ae" /></svg><span data-count style={{ position: "relative", fontSize: "32px", fontWeight: "700", color: "#5a0f24" }}>25.5M</span></div>
<span style={{ fontSize: "18px", lineHeight: "1.45", maxWidth: "260px" }}>TZS goal, for 300 families, orphanages across the city and 3,500 schoolchildren.</span>
</div>
<div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
<a className="btn btn-c" href="/ramadhan-project" style={{ background: "#fff3d6", color: "#5a0f24", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", fontSize: "16px", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>Explore the Ramadhan Project</a>
</div>
</div>
</div>
</section>

<section id="impact" className="wine2" style={{ padding: "130px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto" }}>
<div data-rise style={{ maxWidth: "760px", display: "flex", flexDirection: "column", gap: "20px", marginBottom: "64px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Impact by the numbers</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(46px, 5.6vw, 80px)", lineHeight: "1" }}>WHAT THE WORK ADDS UP TO</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>Every number here comes with the story behind it, because a total on its own tells you little.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", borderTop: "1px solid rgba(255,243,214,.25)" }}>
<div data-stat style={{ padding: "36px 26px 36px 0", display: "flex", flexDirection: "column", gap: "12px", borderBottom: "1px solid rgba(255,243,214,.25)" }}><span data-count style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(44px, 4.2vw, 60px)", lineHeight: "1", color: "#f3b9c9" }}>1,200+</span><span style={{ fontSize: "18px", fontWeight: "700" }}>fasting individuals fed</span><span style={{ fontSize: "15.5px", lineHeight: "1.55", fontWeight: "300" }}>through our 2026 Ramadhan food drive, with 100% of funds going directly to food procurement.</span></div>
<div data-stat style={{ padding: "36px 26px 36px 0", display: "flex", flexDirection: "column", gap: "12px", borderBottom: "1px solid rgba(255,243,214,.25)" }}><span data-count style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(44px, 4.2vw, 60px)", lineHeight: "1", color: "#f3b9c9" }}>3,729.7 kg</span><span style={{ fontSize: "18px", fontWeight: "700" }}>of waste cleared from the coast</span><span style={{ fontSize: "15.5px", lineHeight: "1.55", fontWeight: "300" }}>on World Cleanup Day 2024 with Nipe Fagio, 463 volunteers across the city, filling 302 bags.</span></div>
<div data-stat style={{ padding: "36px 26px 36px 0", display: "flex", flexDirection: "column", gap: "12px", borderBottom: "1px solid rgba(255,243,214,.25)" }}><span data-count style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(44px, 4.2vw, 60px)", lineHeight: "1", color: "#f3b9c9" }}>170+</span><span style={{ fontSize: "18px", fontWeight: "700" }}>trees planted</span><span style={{ fontSize: "15.5px", lineHeight: "1.55", fontWeight: "300" }}>across Dar es Salaam in partnership with Humanitree, from tribute plantings to whole school grounds.</span></div>
<div data-stat style={{ padding: "36px 26px 36px 0", display: "flex", flexDirection: "column", gap: "12px", borderBottom: "1px solid rgba(255,243,214,.25)" }}><span data-count style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(44px, 4.2vw, 60px)", lineHeight: "1", color: "#f3b9c9" }}>30+</span><span style={{ fontSize: "18px", fontWeight: "700" }}>families served daily</span><span style={{ fontSize: "15.5px", lineHeight: "1.55", fontWeight: "300" }}>at Ujasiri House, the Tumaini La Maisha hostel near Muhimbili, rebuilt for pediatric cancer care.</span></div>
<div data-stat style={{ padding: "36px 26px 36px 0", display: "flex", flexDirection: "column", gap: "12px", borderBottom: "1px solid rgba(255,243,214,.25)" }}><span data-count style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(44px, 4.2vw, 60px)", lineHeight: "1", color: "#f3b9c9" }}>1</span><span style={{ fontSize: "18px", fontWeight: "700" }}>hand pump well built</span><span style={{ fontSize: "15.5px", lineHeight: "1.55", fontWeight: "300" }}>in 2024, donated in memory of the Marhumeen of the Khaki family.</span></div>
</div>
</div>
</section>

<section id="involved" className="cream" style={{ position: "relative", color: "#5a0f24", padding: "130px clamp(20px, 5vw, 72px) 0" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "64px" }}>
<div data-rise style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#9a3a5a" }}>Get involved</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(46px, 5.6vw, 80px)", lineHeight: "1" }}>FIND YOUR PLACE AT LEGIONS</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6" }}>Every project depends on people willing to give their time, and every skill has a use, from physical labor to photography to fundraising to simply spreading the word. You do not need experience. You need to show up.</p>
</div>
<div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid rgba(90,15,36,.2)" }}>
<a data-rise className="btn" href="/get-involved/volunteer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", padding: "30px 0", borderBottom: "1px solid rgba(90,15,36,.2)", textDecoration: "none" }}><span style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "34px" }}>Volunteer</span><span style={{ fontSize: "16px", lineHeight: "1.5" }}>Tell us about yourself and how you would like to help.</span></span><svg width="44" height="18" viewBox="0 0 44 18" aria-hidden="true" style={{ flex: "none" }}><path d="M0 9 H40 M32 2 L40 9 L32 16" fill="none" stroke="#5a0f24" strokeWidth="2" /></svg></a>
<a data-rise className="btn" href="#give" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", padding: "30px 0", borderBottom: "1px solid rgba(90,15,36,.2)", textDecoration: "none" }}><span style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "34px" }}>Donate</span><span style={{ fontSize: "16px", lineHeight: "1.5" }}>Every shilling goes straight to the work, and every project publishes what it raised and spent.</span></span><svg width="44" height="18" viewBox="0 0 44 18" aria-hidden="true" style={{ flex: "none" }}><path d="M0 9 H40 M32 2 L40 9 L32 16" fill="none" stroke="#5a0f24" strokeWidth="2" /></svg></a>
<a data-rise className="btn" href="/get-involved/join" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", padding: "30px 0", borderBottom: "1px solid rgba(90,15,36,.2)", textDecoration: "none" }}><span style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "34px" }}>Join a project</span><span style={{ fontSize: "16px", lineHeight: "1.5" }}>Share your name, email, and what draws you in.</span></span><svg width="44" height="18" viewBox="0 0 44 18" aria-hidden="true" style={{ flex: "none" }}><path d="M0 9 H40 M32 2 L40 9 L32 16" fill="none" stroke="#5a0f24" strokeWidth="2" /></svg></a>
</div>
</div>
<div style={{ position: "relative", margin: "80px calc(-1 * clamp(20px, 5vw, 72px)) 0", height: "clamp(280px, 38vw, 560px)", overflow: "hidden" }}><img data-par src="/images/volunteers.jpg" alt="Volunteers packing food packages together" style={{ width: "100%", height: "115%", objectFit: "cover", display: "block", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 45%)", maskImage: "linear-gradient(to bottom, transparent, #000 45%)" }} /></div>
</section>

<section id="give" className="wine" style={{ position: "relative", padding: "120px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "64px", alignItems: "center" }}>
<div data-fade style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "16px" }}><svg width="54" height="40" viewBox="0 0 54 40" fill="none" stroke="#e9a9bd" strokeWidth="2.4" aria-hidden="true"><rect x="2" y="7" width="50" height="30" rx="5" /><path d="M6 3h42" /><circle cx="27" cy="22" r="6" /><path d="M10 22h4M40 22h4" /></svg><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Donate</span></div>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(46px, 5.6vw, 80px)", lineHeight: "1" }}>GIVE DIRECTLY<br />TO THE WORK</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>Every shilling you give goes directly to the work: food packages, construction materials, paint, and supplies. Nothing is held back for administration, and every project publishes what it raised and how it was spent.</p>
<a className="btn" href="/ramadhan-project" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", padding: "22px 26px", borderRadius: "18px", border: "1px solid rgba(255,243,214,.22)", background: "rgba(40,0,10,.25)", textDecoration: "none" }}><span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#f3b9c9" }}>Giving for Ramadhan?</span><span style={{ fontSize: "17px", lineHeight: "1.45" }}>The Ramadhan Project has its own Airtel Money number.</span></span><svg width="40" height="18" viewBox="0 0 44 18" aria-hidden="true" style={{ flex: "none" }}><path d="M0 9 H40 M32 2 L40 9 L32 16" fill="none" stroke="#fff3d6" strokeWidth="2" /></svg></a>
</div>
<div data-fade style={{ justifySelf: "center", width: "min(100%, 440px)" }}>
<div style={{ position: "relative", border: "3px solid #f6dcc4", borderRadius: "64px", padding: "34px 36px 56px", minHeight: "540px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", textAlign: "center", background: "linear-gradient(180deg, rgba(255,243,214,.06), rgba(255,243,214,0))", boxShadow: "0 40px 80px rgba(30,0,8,.35)" }}>
<div aria-hidden="true" style={{ width: "130px", height: "30px", borderRadius: "999px", background: "linear-gradient(90deg, #fff3d6, rgba(255,243,214,.15))" }}></div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
<span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#f3b9c9" }}>Current project fund · any amount</span>
<a className="btn" data-copy="+255688972009" href="tel:+255688972009" style={{ fontSize: "clamp(28px, 3vw, 38px)", fontWeight: "700", textDecoration: "none", color: "#fff3d6" }}>+255 688 972 009</a>
<span style={{ fontSize: "22px", fontWeight: "300" }}>Imran Osman</span>
</div>
<span style={{ fontSize: "38px", fontWeight: "700" }}>Airtel Money</span>
</div>
</div>
</div>
</section>

<footer className="wine" style={{ padding: "140px clamp(20px, 5vw, 72px) 48px", textAlign: "center" }}>
<img data-rise src="/images/mark-cream.png" alt="" style={{ width: "120px", height: "111px" }} />
<p data-rise style={{ margin: "28px 0 0", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(80px, 13vw, 190px)", lineHeight: "1", color: "#fff3d6" }}>LEGIONS</p>
<p style={{ margin: "28px 0 0", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(22px, 2.4vw, 30px)" }}>For the youth who inspire.</p>
<FooterRow />
</footer>
    </>
  )
}
