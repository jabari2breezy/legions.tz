import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import FooterRow from '@/components/FooterRow'

export const metadata: Metadata = { title: "Who we are" }

export default function AboutPage() {
  return (
    <>
<header id="top" className="wine" style={{ position: "relative", padding: "28px clamp(20px, 5vw, 72px) 110px" }}>
<Nav current="about" />

<div style={{ maxWidth: "1296px", margin: "80px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "64px", alignItems: "center" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
<p data-hero-in style={{ margin: "0", fontSize: "14px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>Who we are</p>
<h1 data-hero-in style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(56px, 7vw, 104px)", lineHeight: ".96" }}>PEOPLE WHO GIVE THEIR TIME</h1>
<p data-hero-in style={{ margin: "0", maxWidth: "520px", fontSize: "20px", lineHeight: "1.55", fontWeight: "300" }}>Legions is people who give their time because their city asked for it, whether or not anyone thinks they are old enough yet. <strong style={{ fontWeight: "700" }}>We are not waiting for permission to be useful.</strong></p>
</div>
<div data-shield style={{ justifySelf: "center", width: "min(100%, 560px)", aspectRatio: "4 / 3", clipPath: "url(#arch)", overflow: "hidden", background: "#3f0613" }}><img data-par src="/images/group.jpg" alt="Legions volunteers together outside Ujasiri House" style={{ width: "100%", height: "112%", objectFit: "cover", display: "block", marginTop: "-6%" }} /></div>
</div>
</header>

<section className="cream" style={{ color: "#5a0f24", padding: "120px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px" }}>
<div data-rise style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#9a3a5a" }}>Our story</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(40px, 4.4vw, 60px)", lineHeight: "1.02" }}>WE ARE NOT WAITING FOR PERMISSION TO BE USEFUL</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65" }}>Legions began in 2022, when a small group of students decided they did not want to wait until they were “old enough” to make a difference. What started as a few friends helping out around their neighborhood has grown into a group that shows up wherever the need is greatest, from food drives during Ramadhan to renovating housing for cancer patients.</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65" }}>We believe every person, regardless of age, has something to give. Some of us join for a single project and stay for years. Others show up for one afternoon and that is exactly the kind of help we need too. There is no minimum commitment to care about your city.</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65" }}>Legions has no paid staff and no office. We do the work ourselves, we track every shilling that passes through our hands, and we measure ourselves by what actually got done.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "18px", alignContent: "start" }}>
<div data-rise style={{ background: "rgba(255,250,236,.7)", border: "1px solid rgba(90,15,36,.14)", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "15px", color: "#9a3a5a" }}>I</span><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "28px" }}>Transparency</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6" }}>Every donation is tracked from the moment it comes in to the moment it is spent, and any member or donor can ask to see exactly where it went.</p></div>
<div data-rise style={{ background: "rgba(255,250,236,.7)", border: "1px solid rgba(90,15,36,.14)", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "15px", color: "#9a3a5a" }}>II</span><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "28px" }}>Action</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6" }}>We measure ourselves by what we have done, not by what we have planned to do. A project is not finished until the work is visible.</p></div>
<div data-rise style={{ background: "rgba(255,250,236,.7)", border: "1px solid rgba(90,15,36,.14)", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "15px", color: "#9a3a5a" }}>III</span><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "28px" }}>Opportunity for everyone</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6" }}>You do not need years of experience, a title, or a certain age to help someone today. Some of our most active members joined as high schoolers.</p></div>
<div data-rise style={{ background: "rgba(255,250,236,.7)", border: "1px solid rgba(90,15,36,.14)", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "15px", color: "#9a3a5a" }}>IV</span><h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "28px" }}>Community first</h3><p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6" }}>Every project we take on responds to something real in Dar es Salaam, not a cause we picked because it sounded good.</p></div>
</div>
</div>
</section>

<section className="wine2" style={{ padding: "120px clamp(20px, 5vw, 72px)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "64px", alignItems: "center" }}>
<div data-rise style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#f3b9c9" }}>How we’re run</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(44px, 5.2vw, 74px)", lineHeight: "1" }}>YOUNG, SELF-FUNDED, HANDS-ON</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>Legions has no paid staff and no office. Every project is planned and carried out by members, funded by donations raised through our own networks, and completed by people who show up in person to do the physical work themselves.</p>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", fontWeight: "300" }}>The rule is the same everywhere: do the work ourselves, track every shilling that passes through our hands, and measure ourselves by what actually got done. <strong style={{ fontWeight: "700" }}>No project is counted as finished until the work is visible.</strong></p>
</div>
<div data-rise style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ aspectRatio: "7 / 9", clipPath: "url(#arch)", overflow: "hidden" }}><img src="/images/before.jpg" alt="Ujasiri House corridor before the renovation" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div><figcaption style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "22px", textAlign: "center" }}>Before</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ aspectRatio: "7 / 9", clipPath: "url(#arch)", overflow: "hidden" }}><img src="/images/after.jpg" alt="Ujasiri House corridor after volunteers painted murals" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div><figcaption style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "22px", textAlign: "center" }}>After</figcaption></figure>
</div>
</div>
</section>

<section className="cream" style={{ color: "#5a0f24", padding: "120px clamp(20px, 5vw, 72px)", borderTop: "1px solid rgba(90,15,36,.12)" }}>
<div style={{ maxWidth: "1296px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px" }}>
<div data-rise style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: ".22em", textTransform: "uppercase", color: "#9a3a5a" }}>Our causes</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(44px, 5.2vw, 74px)", lineHeight: "1" }}>THE CAUSES WE SERVE</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6" }}>Legions has worked across the causes our city needs most.</p>
<a className="btn btn-w" href="/" style={{ alignSelf: "flex-start", background: "#5a0f24", color: "#fff3d6", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", fontSize: "16px", minHeight: "52px", display: "inline-flex", alignItems: "center", marginTop: "8px" }}>See the projects</a>
</div>
<ol style={{ margin: "0", padding: "0", listStyle: "none", borderTop: "1px solid rgba(90,15,36,.2)" }}>
<li data-rise style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid rgba(90,15,36,.2)" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "18px", color: "#9a3a5a", width: "30px", flex: "none" }}>01</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.2" }}>Feeding families in need</span></li>
<li data-rise style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid rgba(90,15,36,.2)" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "18px", color: "#9a3a5a", width: "30px", flex: "none" }}>02</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.2" }}>Supporting patients and families through healthcare initiatives</span></li>
<li data-rise style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid rgba(90,15,36,.2)" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "18px", color: "#9a3a5a", width: "30px", flex: "none" }}>03</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.2" }}>Reforesting neighborhoods across the city</span></li>
<li data-rise style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid rgba(90,15,36,.2)" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "18px", color: "#9a3a5a", width: "30px", flex: "none" }}>04</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.2" }}>Building lasting infrastructure like clean water wells</span></li>
<li data-rise style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid rgba(90,15,36,.2)" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "18px", color: "#9a3a5a", width: "30px", flex: "none" }}>05</span><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.2" }}>Clearing our coastline of waste</span></li>
</ol>
</div>
</section>

<footer className="wine" style={{ padding: "110px clamp(20px, 5vw, 72px) 48px", textAlign: "center" }}>
<p data-rise style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(44px, 6vw, 84px)", lineHeight: "1" }}>THERE IS ROOM<br />FOR YOU HERE</p>
<a className="btn btn-c" href="/" style={{ marginTop: "36px", background: "#fff3d6", color: "#5a0f24", padding: "16px 30px", borderRadius: "999px", fontWeight: "700", fontSize: "16px", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>Get involved</a>
<FooterRow />
</footer>
    </>
  )
}
