export const landingMarkup = `

<div id="reticle"></div>
<div class="scrollprog" id="scrollprog"></div>
<nav id="nav">
<div class="logo">IgnitionSync</div>
<div class="navlinks"><a href="#how">How It Works</a><a href="#vehicle">Features</a><a href="#benefits">Benefits</a></div>
<a class="navcta mag" href="#waitlist">Join Waitlist</a>
</nav>
<header class="hero" id="home">
<div class="hero-bg"></div>
<div class="hero-copy"><div class="inner">
<span class="hero-kicker">Your car's digital guardian</span>
<h1>The expert your<br/>car has been missing.</h1>
<p class="hero-sub">IgnitionSync watches over your vehicle and turns confusing warning lights into a clear answer: the cause, the cost and the fix.</p>
<div class="hero-btns">
<a class="btn btn-fill mag" href="#waitlist">Join the waitlist</a>
<a class="btn btn-out mag" href="#how">See how it works</a>
</div>
</div></div>
</header>
<section class="stmt">
<div class="wrap">
<div class="eyebrow" style="margin-bottom:22px">The problem</div>
<h2 class="split" data-split="">Most car problems are diagnosed with guesswork and expensive trial and error. IgnitionSync replaces the guessing with reasoning grounded in your car's own data.</h2>
</div>
</section>
<section class="engine-hero" id="engine">
<div class="engine-sticky" id="engine-sticky">
<div class="engine-bg"></div>
<div class="spot" id="spot"></div>
<canvas class="gl" id="gl-hero"></canvas>
<div class="carx" id="carx">
<div class="carx-frame">
<img alt="Vehicle line drawing" class="carx-img" data-stage="0" src="/assets/xray-shell.png"/>
<img alt="Vehicle x-ray cutaway" class="carx-img" data-stage="1" src="/assets/xray-cutaway.png"/>
<i class="carx-scan" id="carxScan"></i>
</div>
</div>
<div class="eng-stage" id="eng-stage" hidden>
<img alt="" class="eng-layer" src="/assets/embedded-01-a8c84e639ffa22.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-02-b77b4227f94c2b.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-03-53a848679471c3.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-04-3a991db0bc6028.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-05-c5b589655cefd7.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-06-d089e7805038ec.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-07-000aebc3dfcee8.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-08-d7412f682900e5.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-09-078116ea7e492a.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-10-405811f5698ff7.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-11-6316055b1a6bba.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-12-8420ff4996e0f7.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-13-72818d716742a1.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-14-f8818f49749731.png"/>
<img alt="" class="eng-layer" src="/assets/embedded-15-54407e7055919b.png"/>
<div class="sweep"></div>
<div class="plabel" style="left:42.8%;top:9.4%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Valve cover</span></div>
<div class="plabel" style="left:41.3%;top:38.8%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Cylinder head</span></div>
<div class="plabel" style="left:40.4%;top:56.2%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Block + pistons</span></div>
<div class="plabel" style="left:39.9%;top:72.5%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Crankshaft</span></div>
<div class="plabel" style="left:35.8%;top:86.9%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Oil pan</span></div>
<div class="plabel" style="left:82.0%;top:28.8%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Intake</span></div>
<div class="plabel" style="left:73.4%;top:53.5%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Turbo</span></div>
<div class="plabel" style="left:66.1%;top:41.3%"><span class="pdot"></span><span class="pln"></span><span class="ptag">Timing</span></div>
</div>
<div class="telem"><div class="tp mono" id="telem-pct">SCANNING 000%</div><div class="tbwrap"><i id="telem-bar"></i></div></div>
<div class="engine-copy"><div class="inner">
<div class="eyebrow">Exploded view</div>
<h2 class="grad-text">Your car,<br/>layer by layer.</h2>
<p>Scroll to take it apart, every layer, from roof to road.</p>
</div></div>
<div class="cue" id="cue">Scroll to explode<span></span></div>
<div class="hprog"><i id="hprog-bar"></i></div>
</div>
</section>
<section id="how">
<div class="wrap">
<div class="sh reveal"><h2>From symptom to answer.</h2><span class="idx">In seconds</span></div>
<div class="phones reveal">
<div class="phone phone-back" aria-hidden="true">
<i class="phone-btn l btn-act"></i><i class="phone-btn l btn-vol"></i><i class="phone-btn l btn-vol2"></i><i class="phone-btn r btn-pwr"></i>
<div class="phone-screen">
<div class="phone-status"><span>9:41</span><span class="phone-sig"><i></i><i></i><i></i><b></b></span></div>
<div class="mini-head">IgnitionSync</div>
<div class="mini-body">
<div class="mini-tag">Ready to book</div>
<div class="mini-card"><span>Verdict</span><b>Worn spark plug · cyl 1</b><small>94% confident · about $48</small></div>
<div class="mini-shop"><b>AutoCare Garage</b><small>2.4 km · rated 4.8 · tomorrow 9:30 AM</small></div>
</div>
</div>
</div>
<div class="phone phone-front" id="chat">
<i class="phone-btn l btn-act"></i><i class="phone-btn l btn-vol"></i><i class="phone-btn l btn-vol2"></i><i class="phone-btn r btn-pwr"></i>
<div class="phone-island"></div>
<div class="phone-screen">
<div class="phone-status"><span>9:41</span><span class="phone-sig"><i></i><i></i><i></i><b></b></span></div>
<div class="chat-bar"><b>IgnitionSync</b><span class="chat-live">live</span></div>
<div class="chat-body" id="chat-body"></div>
<form class="ci" id="ci-form"><input class="ci-field" id="ci-input" type="text" autocomplete="off" placeholder="Describe what's wrong…" aria-label="Describe what's wrong"/><button class="ci-send" id="ci-send" type="submit" aria-label="Send"><span class="ci-arrow"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M7,4V6H10V8H7L5,10V13H3V10H1V18H3V15H5V18H8L10,20H16V17H18V20H22V16H20V14H22V10H20V8H22V4H16V7H14L12,5H8V4H7M5,12A1,1 0 0,1 6,13A1,1 0 0,1 5,14A1,1 0 0,1 4,13A1,1 0 0,1 5,12Z"/></svg></span></button></form>
</div>
</div>
</div>
<div class="steps">
<div class="step reveal"><span class="metric">01</span><h3>Reads your car</h3><p class="step-p">Plugs into your vehicle's own data: live sensors, warning codes and history.</p><p class="step-p-m">Live sensors, codes &amp; history.</p></div>
<div class="step reveal"><span class="metric">02</span><h3>Sees the whole picture</h3><p class="step-p">Ties the symptom, the codes and past repairs together on your specific car.</p><p class="step-p-m">Symptom + codes + past repairs.</p></div>
<div class="step reveal"><span class="metric">03</span><h3>Finds the real cause</h3><p class="step-p">Weighs every likely cause and settles on the one that fits the evidence.</p><p class="step-p-m">The one cause that fits.</p></div>
<div class="step reveal"><span class="metric">04</span><h3>Gives you the fix</h3><p class="step-p">The part, the cost, the time and a trusted shop nearby, all in one answer.</p><p class="step-p-m">Part, cost, time &amp; a shop.</p></div>
</div>
</div>
</section>
<section class="veh" id="vehicle">
<div class="wrap">
<div class="sh reveal"><h2>See your whole car, understood.</h2><span class="idx">Digital twin</span></div>
<div class="veh-grid">
<div class="veh-stage reveal">
<canvas id="gl-car-model"></canvas>
<span class="veh-glow"></span>
<span class="veh-tag vt-br" id="vehModelStatus">digital twin</span>
</div>
<ul class="veh-caps reveal">
<li><span class="cn">01</span><div><h4>Every system mapped</h4><p>Engine, drivetrain, brakes, electrical and more, held as one model.</p></div></li>
<li><span class="cn">02</span><div><h4>Live sensor context</h4><p>Codes and signals read against the actual car, not a generic template.</p></div></li>
<li><span class="cn">03</span><div><h4>Fault history</h4><p>Past issues and fixes stay attached, so patterns are obvious.</p></div></li>
<li><span class="cn">04</span><div><h4>Part-level detail</h4><p>Down to the component, so the fix is specific, not vague.</p></div></li>
<li><span class="cn">05</span><div><h4>Plain-language answers</h4><p>Ask in normal words. Get the cause, cost and next step back.</p></div></li>
<li><span class="cn">06</span><div><h4>Always watching</h4><p>The guardian keeps checking so small faults never become big ones.</p></div></li>
</ul>
</div>
</div>
</section>
<section class="schem reveal" id="schematic">
<div class="schem-head">
<span class="eyebrow">System map</span>
<h2>Every system,<br/>one tap away.</h2>
<p class="schem-sub">IgnitionSync keeps a full map of your vehicle. Tap a system to bring it in close.</p>
</div>
<div class="schem-wrap">
<div class="schem-stage">
<img alt="Mazda 6 complete vehicle schematic" id="schImg" src="/assets/embedded-16-bdda04c6b6ddeb.jpg"/>
<span class="schem-lines"></span>
<div class="schem-hl" id="schHl"><i></i><i></i><i></i><i></i></div>
<span class="schem-scan"></span>
<span class="schem-cap mono" id="schCap">MAZDA 6 · REFERENCE SCHEMATIC</span>
</div>
<aside class="schem-panel">
<div class="schem-grid" id="schGrid"></div>
<div class="schem-readout">
<div class="schem-zoom" id="schZoom"></div>
<div class="schem-meta"><span class="schem-badge mono" id="schBadge">--</span><h3 id="schName">Select a system</h3></div>
<div class="schem-desc" id="schDesc">
<p>Tap a system to bring its detail in close.</p>
</div>
</div>
</aside>
</div>
</section>
<section class="core" id="core">
<canvas class="gl" id="gl-core"></canvas>
<div class="core-orb" aria-hidden="true"><span></span><span></span><span></span></div>
<div class="core-mid">
<div class="eyebrow" style="margin-bottom:18px">The guardian</div>
<h2 class="grad-text">One mind, watching<br/>every system.</h2>
<p class="core-lead">Your car's geometry, live sensors and repair history, held in a single model that is always on, always learning your vehicle.</p>
<span class="core-open">Open a live diagnosis <b>&rarr;</b></span>
</div>
</section>
<section id="benefits">
<div class="wrap">
<div class="sh reveal"><h2>Straight answers you can trust.</h2><span class="idx">Why IgnitionSync</span></div>
<div class="bgrid">
<div class="brow reveal"><div class="bnum">01</div><h4>Your car's own data</h4><p>We read the live signals and codes from your actual vehicle, never a generic template.</p></div>
<div class="brow reveal"><div class="bnum">02</div><h4>No dealership markup</h4><p>Independent by design. You're matched to fairly priced, well rated shops nearby.</p></div>
<div class="brow reveal"><div class="bnum">03</div><h4>Plain language, always</h4><p>The cause, the cost and the fix, in words you understand, the moment you ask.</p></div>
</div>
<div class="bstats reveal">
<div class="bstat"><b class="btl">Private by default</b><span class="bsl">Your vehicle data stays yours.</span></div>
<div class="bstat"><b class="btl">Independent</b><span class="bsl">No dealership or parts-brand ties.</span></div>
<div class="bstat"><b class="btl">Clear pricing</b><span class="bsl">Fair-cost estimates before you commit.</span></div>
<div class="bstat"><b class="btl">Always on</b><span class="bsl">Watching over your car around the clock.</span></div>
</div>
</div>
</section>
<section id="mission">
<div class="wrap">
<div class="mission-inner reveal">
<span class="mission-eye">Why we built it</span>
<h2>Car trouble shouldn't mean guesswork, jargon, or a bill you can't question.</h2>
<p>Most drivers meet a warning light with no real way to know what's wrong, what it should cost, or whether they're being told the truth. IgnitionSync reads your car's own data, reasons like a seasoned mechanic, and hands you a straight answer you can act on. No dealership markup. No mystery. Just the cause, the cost and the fix.</p>
<span class="mission-sig">The IgnitionSync team</span>
</div>
</div>
</section>
<section class="cta" id="waitlist">
<canvas class="gl" id="gl-cta"></canvas>
<div class="aurora"></div>
<div class="eyebrow reveal" style="margin-bottom:22px">Early access</div>
<h2 class="reveal">An expert in every<br/>passenger seat.</h2>
<p class="reveal">Join the waitlist and be first to put IgnitionSync in your car.</p>
<div class="form reveal"><input aria-label="Email" placeholder="you@email.com" type="email" name="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false"/><button type="button">Join</button></div>
</section>
<footer>
<div class="logo">IgnitionSync</div>
<div class="fl"><a href="#how">How It Works</a><a href="#vehicle">Features</a><a href="#benefits">Benefits</a></div>
<div class="cp">© 2026 IgnitionSync. Your car's digital guardian.</div>
</footer>
<div aria-label="Live diagnosis" aria-modal="true" class="gpop" id="gpop" role="dialog">
<div class="gpop-panel">
<div class="gpop-head"><span class="mono">IGNITIONSYNC // LIVE DIAGNOSIS</span><button aria-label="Close" class="gpop-x" id="gpClose">×</button></div>
<div class="gpop-body">
<div class="gpop-eng-wrap">
<div class="gpop-eng" id="gpEng"></div>
<span class="gpop-scan"></span>
<span class="gpop-elabel mono">ENGINE · SKYACTIV-G 2.5L</span>
<i class="gpb gpb1"></i><i class="gpb gpb2"></i><i class="gpb gpb3"></i><i class="gpb gpb4"></i>
</div>
<div class="gpop-ai">
<div class="gpop-chat" id="gpChat"></div>
<div class="gpop-foot mono">guardian is watching · reference only</div>
</div>
</div>
</div>
</div>

`;
