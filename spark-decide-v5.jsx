import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,300&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  :root {
    --black: #0A0A0A; --coral: #FF4D1C; --coral-dim: rgba(255,77,28,0.12);
    --peach: #FFB199; --white: #F5F0EB; --grey: #1A1A1A; --grey2: #242424;
    --grey3: #2E2E2E; --muted: #555; --muted2: #888; --mint: #3DFFC0; --radius: 28px;
  }
  html,body { height:100%; background:var(--black); }
  .app {
    max-width:390px; margin:0 auto; min-height:100vh;
    background:var(--black); display:flex; flex-direction:column;
    font-family:'DM Sans',sans-serif; overflow:hidden; position:relative;
  }

  .status { padding:14px 24px 0; display:flex; justify-content:space-between; align-items:center; flex-shrink:0; }
  .status-time { font-size:15px; font-weight:700; color:var(--white); }
  .status-icons { display:flex; gap:5px; }
  .status-dot { width:6px; height:6px; border-radius:50%; background:var(--white); opacity:0.4; }
  .status-dot.on { background:var(--coral); opacity:1; }
  .topnav { padding:14px 24px 10px; display:flex; align-items:center; justify-content:space-between; flex-shrink:0; }
  .logo { font-family:'Bebas Neue',sans-serif; font-size:32px; letter-spacing:2px; color:var(--white); display:flex; align-items:center; gap:4px; }
  .logo-bolt { color:var(--coral); }
  .nav-back {
    display:flex; align-items:center; gap:8px; cursor:pointer;
    font-size:13px; font-weight:700; color:var(--muted2); letter-spacing:0.5px;
    background:none; border:none; font-family:'DM Sans',sans-serif; transition:color 0.2s;
  }
  .nav-back:hover { color:var(--white); }

  .screen { flex:1; overflow-y:auto; scrollbar-width:none; padding:0 20px 32px; animation:fadeUp 0.3s ease both; }
  .screen::-webkit-scrollbar { display:none; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(10px);} to{opacity:1;transform:translateY(0);} }

  .match-moment {
    flex:1; display:flex; flex-direction:column; align-items:center;
    justify-content:center; padding:32px 24px; text-align:center;
    animation:fadeUp 0.4s ease both;
  }
  .mm-avatars { display:flex; align-items:center; gap:12px; margin-bottom:24px; }
  .mm-av {
    width:80px; height:80px; border-radius:24px; background:var(--grey2);
    display:flex; align-items:center; justify-content:center; font-size:40px;
    border:1px solid var(--grey3); box-shadow:0 8px 32px rgba(0,0,0,0.5);
  }
  .mm-bolt {
    font-family:'Bebas Neue',sans-serif; font-size:40px; color:var(--coral);
    text-shadow:0 0 20px rgba(255,77,28,0.5); animation:pulse 1.5s ease infinite;
  }
  @keyframes pulse { 0%,100%{transform:scale(1);} 50%{transform:scale(1.15);} }
  .mm-label { font-size:11px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--coral); margin-bottom:8px; }
  .mm-title { font-family:'Bebas Neue',sans-serif; font-size:52px; color:var(--white); letter-spacing:2px; line-height:1; margin-bottom:8px; }
  .mm-sub { font-size:14px; color:var(--muted2); font-weight:300; line-height:1.6; margin-bottom:32px; max-width:280px; }

  .both-dates { display:flex; flex-direction:column; gap:10px; width:100%; margin-bottom:24px; }
  .date-preview-card {
    background:var(--grey); border:1px solid var(--grey3); border-radius:20px;
    padding:14px 16px; display:flex; gap:12px; align-items:center; transition:all 0.2s;
  }
  .date-preview-card.highlighted { border-color:rgba(255,77,28,0.4); background:rgba(255,77,28,0.06); }
  .dpc-emoji { font-size:28px; flex-shrink:0; }
  .dpc-info { flex:1; }
  .dpc-who { font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--muted); margin-bottom:4px; }
  .dpc-title { font-size:14px; font-weight:700; color:var(--white); line-height:1.3; }
  .dpc-desc { font-size:11px; color:var(--muted2); margin-top:3px; line-height:1.4; font-weight:300; }
  .mm-actions { display:flex; flex-direction:column; gap:10px; width:100%; }

  .neg-header { margin-bottom:20px; }
  .neg-eyebrow { font-size:10px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--coral); margin-bottom:6px; }
  .neg-title { font-family:'Bebas Neue',sans-serif; font-size:44px; color:var(--white); letter-spacing:1px; line-height:1; }
  .neg-sub { font-size:13px; color:var(--muted2); font-weight:300; line-height:1.6; margin-top:6px; }

  .vs-container { display:flex; flex-direction:column; gap:8px; margin-bottom:20px; }
  .vs-card {
    flex:1; background:var(--grey); border:1px solid var(--grey3); border-radius:18px;
    padding:14px; cursor:pointer; transition:all 0.2s; position:relative; overflow:hidden;
  }
  .vs-card:hover { border-color:#444; transform:translateX(2px); }
  .vs-card.chosen { border-color:var(--coral); background:rgba(255,77,28,0.06); }
  .vs-card-who { font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; margin-bottom:6px; }
  .vs-card-emoji { font-size:24px; margin-bottom:6px; }
  .vs-card-title { font-size:14px; font-weight:700; color:var(--white); margin-bottom:3px; }
  .vs-card-desc { font-size:12px; color:var(--muted2); font-weight:300; line-height:1.4; }
  .vs-chosen-badge {
    position:absolute; top:10px; right:10px; width:20px; height:20px; border-radius:50%;
    background:var(--coral); display:flex; align-items:center; justify-content:center;
    font-size:10px; color:white;
  }

  .waiting-screen {
    flex:1; display:flex; flex-direction:column; align-items:center;
    justify-content:center; padding:32px 24px; text-align:center; animation:fadeUp 0.4s ease both;
  }
  .waiting-icon { font-size:56px; margin-bottom:20px; animation:float 3s ease-in-out infinite; }
  @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-8px);} }
  .waiting-label { font-size:11px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--muted2); margin-bottom:8px; }
  .waiting-title { font-family:'Bebas Neue',sans-serif; font-size:44px; color:var(--white); letter-spacing:2px; line-height:1; margin-bottom:12px; }
  .waiting-sub { font-size:14px; color:var(--muted2); font-weight:300; line-height:1.6; max-width:260px; margin-bottom:32px; }
  .waiting-dates { display:flex; gap:10px; width:100%; margin-bottom:28px; }
  .waiting-date-pill { flex:1; background:var(--grey); border:1px solid var(--grey3); border-radius:16px; padding:12px; text-align:center; }
  .wdp-emoji { font-size:24px; margin-bottom:4px; }
  .wdp-who { font-size:9px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:var(--muted); margin-bottom:4px; }
  .wdp-title { font-size:12px; font-weight:700; color:var(--white); line-height:1.3; }

  .clash-banner {
    width:100%; background:rgba(255,77,28,0.08); border:1px solid rgba(255,77,28,0.2);
    border-radius:16px; padding:14px 16px; margin-bottom:20px;
    display:flex; align-items:center; gap:12px;
  }
  .clash-icon { font-size:22px; flex-shrink:0; }
  .clash-text { font-size:13px; color:var(--muted2); font-weight:300; line-height:1.5; }
  .clash-text strong { color:var(--white); font-weight:700; }

  .ai-header { margin-bottom:20px; }
  .ai-eyebrow { font-size:10px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--coral); margin-bottom:6px; }
  .ai-title { font-family:'Bebas Neue',sans-serif; font-size:44px; color:var(--white); letter-spacing:1px; line-height:1; }
  .ai-sub { font-size:13px; color:var(--muted2); font-weight:300; line-height:1.6; margin-top:6px; }

  .ai-inputs { display:flex; gap:8px; align-items:stretch; margin-bottom:16px; }
  .ai-input-card { flex:1; background:var(--grey); border:1px solid var(--grey3); border-radius:18px; padding:14px; }
  .aic-who { font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; margin-bottom:8px; }
  .aic-emoji { font-size:26px; margin-bottom:6px; }
  .aic-title { font-size:12px; font-weight:700; color:var(--white); line-height:1.3; }
  .ai-plus { display:flex; align-items:center; justify-content:center; font-size:20px; color:var(--muted); font-weight:300; flex-shrink:0; }

  .ai-thinking { background:var(--grey); border:1px solid var(--grey3); border-radius:20px; padding:28px 20px; text-align:center; margin-bottom:16px; }
  .ai-thinking-spinner { font-size:40px; display:block; margin-bottom:14px; animation:spin 2s linear infinite; }
  @keyframes spin { to{transform:rotate(360deg);} }
  .ai-thinking-title { font-size:16px; font-weight:700; color:var(--white); margin-bottom:16px; }
  .thought-list { display:flex; flex-direction:column; gap:6px; align-items:center; }
  .thought { font-size:12px; color:var(--muted2); font-weight:300; padding:5px 14px; background:var(--grey2); border-radius:100px; animation:fadeUp 0.3s ease both; }

  .ai-arrow { text-align:center; font-size:20px; color:var(--muted); margin:4px 0; }
  .ai-result { background:var(--grey); border:1px solid rgba(255,77,28,0.3); border-radius:24px; overflow:hidden; margin-bottom:16px; box-shadow:0 8px 32px rgba(255,77,28,0.1); }
  .ai-result-header { background:linear-gradient(135deg, rgba(255,77,28,0.15), rgba(255,77,28,0.05)); padding:20px; border-bottom:1px solid rgba(255,77,28,0.15); }
  .air-label { font-size:9px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--coral); margin-bottom:10px; display:flex; align-items:center; gap:8px; }
  .air-label::after { content:''; flex:1; height:1px; background:rgba(255,77,28,0.2); }
  .air-emoji { font-size:44px; margin-bottom:10px; display:block; }
  .air-title { font-family:'Bebas Neue',sans-serif; font-size:32px; color:var(--white); letter-spacing:1px; line-height:1.1; margin-bottom:8px; }
  .air-desc { font-size:13px; color:var(--muted2); line-height:1.65; font-weight:300; }
  .air-tags { display:flex; gap:6px; flex-wrap:wrap; margin-top:12px; }
  .air-tag { padding:4px 12px; border-radius:100px; border:1px solid #333; font-size:11px; font-weight:700; color:var(--muted2); }
  .ai-result-footer { padding:16px 20px; }
  .weird-label { font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--muted); margin-bottom:8px; display:flex; justify-content:space-between; }
  .weird-score-val { color:var(--coral); }
  .weird-bar-bg { height:6px; background:var(--grey2); border-radius:100px; overflow:hidden; margin-bottom:6px; }
  .weird-bar-fill { height:100%; border-radius:100px; transition:width 1s cubic-bezier(0.34,1.2,0.64,1); }
  .weird-verdict { font-size:12px; color:var(--muted2); font-weight:300; font-style:italic; }

  /* ── CALENDAR FINDING SCREEN ── */
  .cal-finding {
    flex:1; display:flex; flex-direction:column; align-items:center;
    justify-content:center; padding:32px 24px; text-align:center; animation:fadeUp 0.4s ease both;
  }
  .cal-finding-icon { font-size:52px; margin-bottom:20px; animation:spin 3s linear infinite; display:block; }
  .cal-finding-label { font-size:11px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--mint); margin-bottom:8px; }
  .cal-finding-title { font-family:'Bebas Neue',sans-serif; font-size:40px; color:var(--white); letter-spacing:2px; line-height:1; margin-bottom:12px; }
  .cal-finding-sub { font-size:14px; color:var(--muted2); font-weight:300; line-height:1.6; max-width:260px; }
  .cal-steps { display:flex; flex-direction:column; gap:8px; margin-top:24px; width:100%; }
  .cal-step {
    display:flex; align-items:center; gap:12px; padding:10px 14px;
    background:var(--grey); border:1px solid var(--grey3); border-radius:14px;
    animation:fadeUp 0.4s ease both;
  }
  .cal-step.done { border-color:rgba(61,255,192,0.3); background:rgba(61,255,192,0.04); }
  .cal-step-icon { font-size:16px; flex-shrink:0; }
  .cal-step-text { font-size:13px; color:var(--muted2); font-weight:500; }
  .cal-step.done .cal-step-text { color:var(--white); }
  .cal-step-check { margin-left:auto; font-size:14px; color:var(--mint); font-weight:700; }

  /* ── TIME SUGGESTION SCREEN ── */
  .time-screen {
    flex:1; overflow-y:auto; scrollbar-width:none; padding:0 20px 32px; animation:fadeUp 0.3s ease both;
  }
  .time-screen::-webkit-scrollbar { display:none; }
  .time-header { margin-bottom:20px; padding-top:4px; }
  .time-eyebrow { font-size:10px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--mint); margin-bottom:6px; }
  .time-title { font-family:'Bebas Neue',sans-serif; font-size:44px; color:var(--white); letter-spacing:1px; line-height:1; }
  .time-sub { font-size:13px; color:var(--muted2); font-weight:300; line-height:1.6; margin-top:6px; }

  /* best slot — hero card */
  .best-slot {
    background:linear-gradient(135deg, rgba(61,255,192,0.1), rgba(61,255,192,0.04));
    border:1px solid rgba(61,255,192,0.3); border-radius:24px; padding:20px;
    margin-bottom:16px; position:relative; overflow:hidden;
  }
  .best-slot::before { content:'✨'; position:absolute; font-size:100px; opacity:0.04; right:-10px; bottom:-20px; pointer-events:none; }
  .best-slot-label { font-size:9px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--mint); margin-bottom:12px; display:flex; align-items:center; gap:8px; }
  .best-slot-label::after { content:''; flex:1; height:1px; background:rgba(61,255,192,0.2); }
  .best-slot-day { font-family:'Bebas Neue',sans-serif; font-size:40px; color:var(--white); letter-spacing:1px; line-height:1; margin-bottom:4px; }
  .best-slot-time { font-size:20px; font-weight:700; color:var(--mint); margin-bottom:12px; }
  .best-slot-details { display:flex; flex-direction:column; gap:8px; }
  .bsd-row { display:flex; align-items:center; gap:10px; }
  .bsd-icon { font-size:14px; flex-shrink:0; }
  .bsd-text { font-size:13px; color:var(--muted2); font-weight:300; }
  .bsd-text strong { color:var(--white); font-weight:700; }

  /* both free badge */
  .both-free-badge {
    display:inline-flex; align-items:center; gap:6px; margin-top:14px;
    padding:6px 14px; border-radius:100px;
    background:rgba(61,255,192,0.1); border:1px solid rgba(61,255,192,0.2);
    font-size:12px; font-weight:700; color:var(--mint); letter-spacing:0.5px;
  }
  .bfb-dot { width:6px; height:6px; border-radius:50%; background:var(--mint); animation:blink 1.5s ease infinite; }
  @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0.3;} }

  /* other slots */
  .other-slots-label { font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--muted); margin-bottom:10px; }
  .slot-list { display:flex; flex-direction:column; gap:8px; margin-bottom:20px; }
  .slot-item {
    background:var(--grey); border:1px solid var(--grey3); border-radius:16px;
    padding:14px 16px; display:flex; align-items:center; gap:12px;
    cursor:pointer; transition:all 0.2s;
  }
  .slot-item:hover { border-color:#444; }
  .slot-item.selected { border-color:var(--coral); background:rgba(255,77,28,0.06); }
  .slot-item-day { flex:1; }
  .slot-item-name { font-size:14px; font-weight:700; color:var(--white); margin-bottom:2px; }
  .slot-item-time { font-size:12px; color:var(--muted2); font-weight:300; }
  .slot-item-avail { font-size:11px; font-weight:700; color:var(--mint); }
  .slot-radio { width:18px; height:18px; border-radius:50%; border:2px solid var(--grey3); flex-shrink:0; display:flex; align-items:center; justify-content:center; transition:all 0.2s; }
  .slot-item.selected .slot-radio { border-color:var(--coral); background:var(--coral); }
  .slot-radio-inner { width:6px; height:6px; border-radius:50%; background:white; display:none; }
  .slot-item.selected .slot-radio-inner { display:block; }

  /* confirmed */
  .confirmed-screen {
    flex:1; display:flex; flex-direction:column; align-items:center;
    justify-content:center; padding:32px 24px; text-align:center; animation:fadeUp 0.4s ease both;
  }
  .conf-icon { font-size:64px; margin-bottom:20px; animation:popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both; }
  @keyframes popIn { from{transform:scale(0);} to{transform:scale(1);} }
  .conf-label { font-size:11px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--coral); margin-bottom:8px; }
  .conf-title { font-family:'Bebas Neue',sans-serif; font-size:52px; color:var(--white); letter-spacing:2px; line-height:1; margin-bottom:8px; }
  .conf-sub { font-size:14px; color:var(--muted2); font-weight:300; line-height:1.6; margin-bottom:28px; max-width:280px; }
  .conf-date-card { width:100%; background:var(--grey); border:1px solid rgba(255,77,28,0.3); border-radius:24px; padding:20px; text-align:left; margin-bottom:16px; box-shadow:0 8px 32px rgba(255,77,28,0.08); }
  .cdc-label { font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--coral); margin-bottom:12px; }
  .cdc-emoji { font-size:40px; margin-bottom:8px; display:block; }
  .cdc-title { font-size:20px; font-weight:700; color:var(--white); margin-bottom:6px; }
  .cdc-desc { font-size:13px; color:var(--muted2); line-height:1.6; font-weight:300; }

  /* confirmed time card */
  .conf-time-card { width:100%; background:rgba(61,255,192,0.06); border:1px solid rgba(61,255,192,0.2); border-radius:20px; padding:16px 20px; text-align:left; margin-bottom:20px; display:flex; gap:14px; align-items:center; }
  .ctc-icon { font-size:28px; flex-shrink:0; }
  .ctc-info {}
  .ctc-label { font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--mint); margin-bottom:4px; }
  .ctc-datetime { font-size:16px; font-weight:700; color:var(--white); margin-bottom:2px; }
  .ctc-location { font-size:13px; color:var(--muted2); font-weight:300; }

  .btn-primary { width:100%; padding:16px; border-radius:16px; background:var(--coral); color:white; border:none; font-size:15px; font-weight:700; cursor:pointer; letter-spacing:0.5px; font-family:'DM Sans',sans-serif; transition:all 0.2s; box-shadow:0 8px 24px rgba(255,77,28,0.3); }
  .btn-primary:hover { transform:translateY(-2px); box-shadow:0 12px 32px rgba(255,77,28,0.4); }
  .btn-primary.mint { background:var(--mint); color:var(--black); box-shadow:0 8px 24px rgba(61,255,192,0.2); }
  .btn-primary.mint:hover { box-shadow:0 12px 32px rgba(61,255,192,0.3); }
  .btn-secondary { width:100%; padding:14px; border-radius:16px; background:transparent; color:var(--white); border:1px solid var(--grey3); font-size:14px; font-weight:700; cursor:pointer; letter-spacing:0.5px; font-family:'DM Sans',sans-serif; transition:all 0.2s; }
  .btn-secondary:hover { border-color:#555; background:var(--grey); }
  .btn-ghost { width:100%; padding:12px; border-radius:16px; background:transparent; color:var(--muted2); border:none; font-size:13px; font-weight:500; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all 0.2s; }
  .btn-ghost:hover { color:var(--white); }
  .btn-row { display:flex; gap:10px; }
  .btn-row .btn-primary, .btn-row .btn-secondary { width:auto; flex:1; }

  .divider { display:flex; align-items:center; gap:10px; margin:4px 0; }
  .divider::before,.divider::after { content:''; flex:1; height:1px; background:#1f1f1f; }
  .divider span { font-size:11px; font-weight:700; color:var(--muted); letter-spacing:1px; }

  .toast { position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:var(--grey2); color:var(--white); padding:12px 24px; border-radius:100px; border:1px solid #333; font-weight:700; font-size:13px; z-index:300; animation:toastIn 0.3s cubic-bezier(0.34,1.56,0.64,1); white-space:nowrap; font-family:'DM Sans',sans-serif; box-shadow:0 8px 32px rgba(0,0,0,0.6); }
  @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(10px);} to{opacity:1;transform:translateX(-50%) translateY(0);} }

  .gap { height:10px; }
  .gap-sm { height:6px; }
`;

const MY_DATE = {
  emoji: "🌅", title: "Sunset Picnic at the Botanic Gardens",
  desc: "Pack snacks, bring a playlist, watch the sun go down. Simple and perfect.",
};
const THEIR_DATE = {
  emoji: "🍳", title: "Cook a Meal Together at Home",
  desc: "Pick a recipe neither of us has tried, go to the market, make a mess, eat it anyway.",
};
const AI_RESULTS = [
  { emoji:"🧺", title:"Cook a Picnic Together at the Botanic Gardens", desc:"You both cook one dish at home. Meet at the Botanic Gardens at 6pm, spread a mat, eat what you made, watch the sunset. Best of both worlds — no compromise needed.", tags:["Outdoors","Food","Golden hour","Creative"], weirdness:72, verdict:"Honestly kind of perfect." },
  { emoji:"🌿", title:"Sunset Market Haul → Rooftop Cook", desc:"Hit the Sunday market together, pick ingredients on the spot, cook them at one of your places, eat on the roof if possible. Spontaneous and real.", tags:["Adventure","Food","Spontaneous"], weirdness:80, verdict:"Chaotic good. Do it." },
  { emoji:"🎑", title:"Golden Hour Hawker Crawl", desc:"Start at 5pm. Hit three different hawker stalls as the sun goes down — you pick one dish each round. Walk between them. No Grab. Talk the whole way.", tags:["Food","Walking","Local"], weirdness:65, verdict:"Simple. Genuinely great." },
];

const TIME_SLOTS = [
  { id:0, day:"Saturday, 22 Mar", time:"6:00 PM", duration:"~3 hrs", avail:"Both free ✓", best:true },
  { id:1, day:"Sunday, 23 Mar",   time:"4:00 PM", duration:"~3 hrs", avail:"Both free ✓", best:false },
  { id:2, day:"Tuesday, 25 Mar",  time:"7:00 PM", duration:"~3 hrs", avail:"Both free ✓", best:false },
];

const CAL_STEPS = [
  "Checking your calendar...",
  "Checking Maya's calendar...",
  "Finding slots you're both free...",
  "Picking the soonest one...",
];

export default function SparkDecide() {
  const [step, setStep] = useState("match");
  const [chosen, setChosen] = useState(null);
  const [confirmedDate, setConfirmedDate] = useState(null);
  const [confirmedSlot, setConfirmedSlot] = useState(null);
  const [aiStep, setAiStep] = useState("inputs");
  const [aiIdx, setAiIdx] = useState(0);
  const [thoughts, setThoughts] = useState([]);
  const [toast, setToast] = useState(null);
  const [calStepsDone, setCalStepsDone] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(0);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };
  const currentAI = AI_RESULTS[aiIdx % AI_RESULTS.length];

  const handlePropose = () => {
    setStep("waiting");
    setTimeout(() => setStep("clash"), 2000);
  };

  const handleGenerate = () => {
    setAiStep("thinking");
    setThoughts([]);
    const lines = ["Reading both dream dates...","Finding the overlap...","Feeling the vibes...","Cooking something up...","Almost there..."];
    lines.forEach((l, i) => setTimeout(() => setThoughts(p => [...p, l]), i * 380));
    setTimeout(() => setAiStep("result"), 2200);
  };

  const handleRegen = () => {
    setAiStep("thinking");
    setThoughts([]);
    ["Trying again...","Different angle...","This one's better..."].forEach((l, i) =>
      setTimeout(() => setThoughts(p => [...p, l]), i * 380));
    setTimeout(() => { setAiIdx(i => i + 1); setAiStep("result"); }, 1400);
  };

  // after date is decided, scan calendars then show slots
  const handleDateConfirmed = (date) => {
    setConfirmedDate(date);
    setCalStepsDone([]);
    setStep("cal-finding");
    CAL_STEPS.forEach((_, i) => {
      setTimeout(() => setCalStepsDone(p => [...p, i]), (i + 1) * 700);
    });
    setTimeout(() => setStep("time-suggest"), CAL_STEPS.length * 700 + 400);
  };

  const handleTimeConfirmed = () => {
    setConfirmedSlot(TIME_SLOTS[selectedSlot]);
    setStep("confirmed");
  };

  const weirdColor = (s) => s >= 85 ? "#FF4D1C" : s >= 70 ? "#FF9500" : "#3DFFC0";

  return (
    <div className="app">
      <style>{styles}</style>

      <div className="status">
        <span className="status-time">9:41</span>
        <div className="status-icons">
          <div className="status-dot on"/><div className="status-dot"/><div className="status-dot"/>
        </div>
      </div>

      <div className="topnav">
        {step !== "match" && step !== "confirmed" && step !== "waiting" && step !== "clash" && step !== "cal-finding" ? (
          <button className="nav-back" onClick={() => setStep(step === "ai" ? "clash" : step === "time-suggest" ? "ai" : "match")}>← Back</button>
        ) : (
          <div className="logo"><span className="logo-bolt">⚡</span>SPARK</div>
        )}
        {step === "negotiate" && <div style={{fontSize:"13px",fontWeight:700,color:"var(--muted2)",letterSpacing:"0.5px"}}>DECIDE</div>}
        {step === "ai" && <div style={{fontSize:"13px",fontWeight:700,color:"var(--coral)",letterSpacing:"0.5px"}}>AI BLEND</div>}
        {step === "time-suggest" && <div style={{fontSize:"13px",fontWeight:700,color:"#3DFFC0",letterSpacing:"0.5px"}}>SCHEDULE</div>}
      </div>

      {/* ══ MATCH ══ */}
      {step === "match" && (
        <div className="match-moment">
          <div className="mm-avatars">
            <div className="mm-av">😊</div>
            <div className="mm-bolt">⚡</div>
            <div className="mm-av">🧗</div>
          </div>
          <div className="mm-label">You both swiped right</div>
          <div className="mm-title">IT'S A MATCH</div>
          <div className="mm-sub">You and Maya both want this. Now decide — whose dream date do you go on?</div>
          <div className="both-dates">
            <div className="date-preview-card highlighted">
              <div className="dpc-emoji">{MY_DATE.emoji}</div>
              <div className="dpc-info">
                <div className="dpc-who" style={{color:"var(--coral)"}}>Your dream date</div>
                <div className="dpc-title">{MY_DATE.title}</div>
                <div className="dpc-desc">{MY_DATE.desc}</div>
              </div>
            </div>
            <div style={{textAlign:"center",fontSize:"11px",fontWeight:700,color:"var(--muted)",letterSpacing:"2px"}}>VS</div>
            <div className="date-preview-card">
              <div className="dpc-emoji">{THEIR_DATE.emoji}</div>
              <div className="dpc-info">
                <div className="dpc-who" style={{color:"var(--muted)"}}>Maya's dream date</div>
                <div className="dpc-title">{THEIR_DATE.title}</div>
                <div className="dpc-desc">{THEIR_DATE.desc}</div>
              </div>
            </div>
          </div>
          <div className="mm-actions">
            <button className="btn-primary" onClick={() => setStep("negotiate")}>Choose a date →</button>
          </div>
        </div>
      )}

      {/* ══ NEGOTIATE ══ */}
      {step === "negotiate" && (
        <div className="screen">
          <div className="neg-header">
            <div className="neg-eyebrow">Pick your date</div>
            <div className="neg-title">WHOSE DATE IS IT?</div>
            <div className="neg-sub">Pick one to propose. Maya is doing the same right now.</div>
          </div>
          <div className="vs-container">
            <div className={`vs-card ${chosen==="mine"?"chosen":""}`} onClick={() => setChosen("mine")}>
              <div className="vs-card-who" style={{color:"var(--coral)"}}>Your dream date</div>
              <div className="vs-card-emoji">{MY_DATE.emoji}</div>
              <div className="vs-card-title">{MY_DATE.title}</div>
              <div className="vs-card-desc">{MY_DATE.desc}</div>
              {chosen==="mine" && <div className="vs-chosen-badge">✓</div>}
            </div>
            <div className="divider"><span>OR</span></div>
            <div className={`vs-card ${chosen==="theirs"?"chosen":""}`} onClick={() => setChosen("theirs")}>
              <div className="vs-card-who" style={{color:"var(--muted2)"}}>Maya's dream date</div>
              <div className="vs-card-emoji">{THEIR_DATE.emoji}</div>
              <div className="vs-card-title">{THEIR_DATE.title}</div>
              <div className="vs-card-desc">{THEIR_DATE.desc}</div>
              {chosen==="theirs" && <div className="vs-chosen-badge">✓</div>}
            </div>
          </div>
          <div className="gap"/>
          <button
            className="btn-primary"
            style={{opacity:chosen?1:0.35,pointerEvents:chosen?"all":"none"}}
            onClick={() => {
              if (chosen==="theirs") handleDateConfirmed(THEIR_DATE);
              else handlePropose();
            }}
          >
            {chosen==="mine" ? `Propose: ${MY_DATE.title}` : chosen==="theirs" ? `I'll go on Maya's date →` : "Select a date first"}
          </button>
        </div>
      )}

      {/* ══ WAITING ══ */}
      {step === "waiting" && (
        <div className="waiting-screen">
          <div className="waiting-icon">⏳</div>
          <div className="waiting-label">Hold on</div>
          <div className="waiting-title">WAITING FOR MAYA</div>
          <div className="waiting-sub">You proposed your date. Maya is choosing hers right now...</div>
        </div>
      )}

      {/* ══ CLASH ══ */}
      {step === "clash" && (
        <div className="match-moment">
          <div className="mm-avatars">
            <div className="mm-av">😊</div>
            <div className="mm-bolt" style={{fontSize:"32px"}}>≠</div>
            <div className="mm-av">🧗</div>
          </div>
          <div className="mm-label">You both chose differently</div>
          <div className="mm-title">DIFFERENT DATES</div>
          <div className="mm-sub">You picked yours. Maya picked hers. No worries — Spark will sort it.</div>
          <div className="waiting-dates">
            <div className="waiting-date-pill">
              <div className="wdp-emoji">{MY_DATE.emoji}</div>
              <div className="wdp-who" style={{color:"var(--coral)"}}>You proposed</div>
              <div className="wdp-title">{MY_DATE.title}</div>
            </div>
            <div className="waiting-date-pill">
              <div className="wdp-emoji">{THEIR_DATE.emoji}</div>
              <div className="wdp-who" style={{color:"var(--muted2)"}}>Maya proposed</div>
              <div className="wdp-title">{THEIR_DATE.title}</div>
            </div>
          </div>
          <div className="clash-banner">
            <div className="clash-icon">✨</div>
            <div className="clash-text"><strong>Spark will blend both dates into one.</strong> No negotiating, no awkward back and forth — just one new date made from both of yours.</div>
          </div>
          <div className="mm-actions">
            <button className="btn-primary" onClick={() => { setStep("ai"); setAiStep("inputs"); }}>
              See what Spark comes up with →
            </button>
          </div>
        </div>
      )}

      {/* ══ AI BLEND ══ */}
      {step === "ai" && (
        <div className="screen">
          <div className="ai-header">
            <div className="ai-eyebrow">Spark is on it</div>
            <div className="ai-title">BLENDING BOTH DATES</div>
            <div className="ai-sub">One date. Made from both of yours. No compromise needed.</div>
          </div>
          <div className="ai-inputs" style={{opacity:aiStep==="result"?0.4:1,transition:"opacity 0.3s"}}>
            <div className="ai-input-card">
              <div className="aic-who" style={{color:"var(--coral)"}}>Your date</div>
              <div className="aic-emoji">{MY_DATE.emoji}</div>
              <div className="aic-title">{MY_DATE.title}</div>
            </div>
            <div className="ai-plus">+</div>
            <div className="ai-input-card">
              <div className="aic-who" style={{color:"var(--muted2)"}}>Maya's date</div>
              <div className="aic-emoji">{THEIR_DATE.emoji}</div>
              <div className="aic-title">{THEIR_DATE.title}</div>
            </div>
          </div>
          {aiStep === "inputs" && (<><div className="gap"/><button className="btn-primary" onClick={handleGenerate}>✨ Generate our date</button></>)}
          {aiStep === "thinking" && (
            <div className="ai-thinking">
              <span className="ai-thinking-spinner">✨</span>
              <div className="ai-thinking-title">Spark AI is cooking...</div>
              <div className="thought-list">
                {thoughts.map((t,i) => <div key={i} className="thought" style={{animationDelay:`${i*0.05}s`}}>{t}</div>)}
              </div>
            </div>
          )}
          {aiStep === "result" && (
            <>
              <div className="ai-arrow">↓</div>
              <div className="ai-result">
                <div className="ai-result-header">
                  <div className="air-label">Spark AI suggestion</div>
                  <span className="air-emoji">{currentAI.emoji}</span>
                  <div className="air-title">{currentAI.title}</div>
                  <div className="air-desc">{currentAI.desc}</div>
                  <div className="air-tags">{currentAI.tags.map(t => <span key={t} className="air-tag">{t}</span>)}</div>
                </div>
                <div className="ai-result-footer">
                  <div className="weird-label"><span>Weirdness score</span><span className="weird-score-val">{currentAI.weirdness}/100</span></div>
                  <div className="weird-bar-bg"><div className="weird-bar-fill" style={{width:`${currentAI.weirdness}%`,background:`linear-gradient(90deg,#FFD94A,${weirdColor(currentAI.weirdness)})`}}/></div>
                  <div className="weird-verdict">"{currentAI.verdict}"</div>
                </div>
              </div>
              <div className="btn-row">
                <button className="btn-primary" onClick={() => handleDateConfirmed(currentAI)}>❤️ Let's do this →</button>
                <button className="btn-secondary" onClick={handleRegen}>🔄 Try again</button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ══ CALENDAR SCANNING ══ */}
      {step === "cal-finding" && (
        <div className="cal-finding">
          <span className="cal-finding-icon">📅</span>
          <div className="cal-finding-label">Spark Calendar</div>
          <div className="cal-finding-title">FINDING THE BEST TIME</div>
          <div className="cal-finding-sub">Checking both your calendars for when you're both free.</div>
          <div className="cal-steps">
            {CAL_STEPS.map((s, i) => (
              <div key={i} className={`cal-step ${calStepsDone.includes(i)?"done":""}`} style={{animationDelay:`${i*0.15}s`}}>
                <div className="cal-step-icon">{calStepsDone.includes(i) ? "✅" : "⏳"}</div>
                <div className="cal-step-text">{s}</div>
                {calStepsDone.includes(i) && <div className="cal-step-check">✓</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ TIME SUGGESTION ══ */}
      {step === "time-suggest" && confirmedDate && (
        <div className="time-screen">
          <div className="time-header">
            <div className="time-eyebrow">📅 Spark found a time</div>
            <div className="time-title">YOU'RE BOTH FREE</div>
            <div className="time-sub">Spark checked both your calendars. Here's when you can both make it happen.</div>
          </div>

          {/* BEST SLOT */}
          <div className="best-slot">
            <div className="best-slot-label">Best match</div>
            <div className="best-slot-day">SATURDAY, 22 MAR</div>
            <div className="best-slot-time">6:00 PM · ~3 hours</div>
            <div className="best-slot-details">
              <div className="bsd-row">
                <div className="bsd-icon">{confirmedDate.emoji}</div>
                <div className="bsd-text"><strong>{confirmedDate.title}</strong></div>
              </div>
              <div className="bsd-row">
                <div className="bsd-icon">📍</div>
                <div className="bsd-text">Botanic Gardens, Tanglin Gate</div>
              </div>
              <div className="bsd-row">
                <div className="bsd-icon">🌅</div>
                <div className="bsd-text">Sunset at 7:12 PM — perfect timing</div>
              </div>
            </div>
            <div className="both-free-badge">
              <div className="bfb-dot"/>
              You and Maya are both free ✓
            </div>
          </div>

          {/* OTHER SLOTS */}
          <div className="other-slots-label">Other options</div>
          <div className="slot-list">
            {TIME_SLOTS.filter(s => !s.best).map(slot => (
              <div key={slot.id} className={`slot-item ${selectedSlot===slot.id?"selected":""}`} onClick={() => setSelectedSlot(slot.id)}>
                <div className="slot-item-day">
                  <div className="slot-item-name">{slot.day}</div>
                  <div className="slot-item-time">{slot.time} · {slot.duration}</div>
                </div>
                <div className="slot-item-avail">{slot.avail}</div>
                <div className="slot-radio"><div className="slot-radio-inner"/></div>
              </div>
            ))}
          </div>

          <button className="btn-primary mint" onClick={handleTimeConfirmed}>
            📅 Lock in Saturday 22 Mar at 6PM →
          </button>
          <div className="gap-sm"/>
          <button className="btn-secondary" onClick={() => setSelectedSlot(s => s === 1 ? 2 : 1)}>
            Use a different time
          </button>
        </div>
      )}

      {/* ══ CONFIRMED ══ */}
      {step === "confirmed" && confirmedDate && confirmedSlot && (
        <div className="confirmed-screen">
          <div className="conf-icon">🎉</div>
          <div className="conf-label">Less texting. More action.</div>
          <div className="conf-title">IT'S A DATE.</div>
          <div className="conf-sub">The date is set. The time is locked. All that's left is to show up.</div>
          <div className="conf-date-card">
            <div className="cdc-label">Your confirmed date</div>
            <span className="cdc-emoji">{confirmedDate.emoji}</span>
            <div className="cdc-title">{confirmedDate.title}</div>
            <div className="cdc-desc">{confirmedDate.desc}</div>
          </div>
          <div className="conf-time-card">
            <div className="ctc-icon">📅</div>
            <div className="ctc-info">
              <div className="ctc-label">Scheduled by Spark</div>
              <div className="ctc-datetime">{confirmedSlot.day} · {confirmedSlot.time}</div>
              <div className="ctc-location">Botanic Gardens, Tanglin Gate</div>
            </div>
          </div>
          <button className="btn-primary" style={{marginBottom:"10px"}} onClick={() => showToast("📅 Added to both calendars!")}>
            📅 Add to both calendars
          </button>
          <button className="btn-secondary" onClick={() => showToast("💬 Opening chat with Maya...")}>
            💬 Message Maya
          </button>
          <div className="gap-sm"/>
          <button className="btn-ghost" onClick={() => { setStep("match"); setChosen(null); setAiStep("inputs"); setConfirmedDate(null); setConfirmedSlot(null); setThoughts([]); setCalStepsDone([]); setSelectedSlot(0); }}>
            ← Start over
          </button>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
