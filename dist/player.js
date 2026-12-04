/*! ai-friend-wrapped v2.1.0 | AI Friend Wrapped 2026 player | MIT */
(function(){'use strict';
if(window.__afwPlayer)return;window.__afwPlayer=true;
var ME=(document.currentScript&&document.currentScript.src)||'';if(ME&&!window.__afwAudio&&/\/dist\/player(\.min)?\.js/.test(ME))window.__afwAudio=ME.replace(/player(\.min)?\.js.*$/,'audio/');
var CSS="\n/* Jeden \u015bwiat na osob\u0119: ciemne t\u0142o, papierowy tekst, akcenty z OKLCH o r\u00f3wnej jasno\u015bci (JS liczy z meta/hue). Kadr 9:16, pe\u0142ny ekran na telefonie. */\n:root{--ink:#0E0F13;--ink2:#171920;--paper:#F3F1EA;--muted:#B4B3AB;--line:rgba(243,241,234,.16);--a1:#E8B86B;--a2:#8FD3C1;--a3:#B8A6F0;\n --display:'Bricolage Grotesque','Inter',system-ui,sans-serif;--body:'Inter',system-ui,sans-serif;--mono:'JetBrains Mono',ui-monospace,Menlo,monospace;--r2:14px;--r3:28px;color-scheme:dark;\n /* jedna kamera dla ca\u0142ej sceny: soczewka (perspektywa), punkt zbiegu w \u015brodku kadru, wsp\u00f3lne krzywe ruchu; --spb = sekundy na bit bie\u017c\u0105cego utworu */\n --cam:1000px;--vpy:46%;--ez-cam:cubic-bezier(.45,0,.15,1);--ez-out:cubic-bezier(.16,1,.3,1);--ez-in:cubic-bezier(.55,0,.8,.25);--spb:.5s}\n*{box-sizing:border-box}\nhtml,body{height:100%;margin:0;background:var(--ink);color:var(--paper);font-family:var(--body);-webkit-text-size-adjust:100%}\nbody{overflow:hidden}\nbutton,input,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:3px solid var(--a1);outline-offset:3px;border-radius:6px}\n[hidden]{display:none!important}\n#app{position:relative;height:100%;overflow:hidden;overflow:clip;background:radial-gradient(110% 80% at 50% 0%,var(--tint,#16181f),var(--ink) 70%)}\n/* kadr 450x800 skalowany do okna (czat, Canvas, podgl\u0105d); na telefonie pe\u0142ny ekran */\n#frame{position:absolute;left:50%;top:50%;width:450px;height:800px;transform:translate(-50%,-50%);transform-origin:center center;background:var(--ink);overflow:hidden;overflow:clip;border-radius:var(--r3);box-shadow:0 0 0 1px var(--line),0 30px 90px rgba(0,0,0,.55);container-type:size}\n.phone #frame{left:0;top:0;width:100vw;height:100vh;height:100dvh;border-radius:0;box-shadow:none;transform:none!important}\n/* scena: warstwy na sta\u0142ych g\u0142\u0119boko\u015bciach (\u015bwiat linii najdalej, chmury, bokeh, karta, UI); ruch tylko transform z jednej kamery w JS */\n#bg{position:absolute;left:-7%;top:-5%;width:114%;height:110%;pointer-events:none;will-change:transform;-webkit-mask-image:radial-gradient(ellipse 52% 40% at 50% 44%,rgba(0,0,0,.3),#000);mask-image:radial-gradient(ellipse 52% 40% at 50% 44%,rgba(0,0,0,.3),#000)}\n#fl{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1;will-change:transform}\n#fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}\n#frame::after{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(120% 90% at 50% 46%,rgba(10,11,14,0) 40%,rgba(7,8,10,.62) 100%)}\n#veil{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none;visibility:hidden}\n/* ekran \u201eodpalamy\u201d przed pierwsz\u0105 kart\u0105 (d\u017awi\u0119k wymaga klikni\u0119cia) */\n#gate{position:absolute;inset:0;z-index:8;display:flex;align-items:flex-end;background:linear-gradient(180deg,rgba(14,15,19,.2),rgba(14,15,19,.82) 45%,rgba(14,15,19,.96));padding:0 26px calc(40px + env(safe-area-inset-bottom))}\n#gate .gin{display:flex;flex-direction:column;gap:16px;width:100%}\n#gate .btn.big{min-height:62px;font-size:19px;padding:0 30px;align-self:flex-start;gap:12px}\n#gate .btn.big svg{width:20px;height:20px;fill:currentColor}\n.chk{display:inline-flex;align-items:center;gap:10px;min-height:46px;font:500 14px/1.3 var(--body);color:var(--muted);cursor:pointer}\n.chk input{width:20px;height:20px;accent-color:var(--a1)}\n#prog i.cur b{box-shadow:0 0 6px var(--a1)}\n#prog.held i.cur b{opacity:.45}\n@container (max-width:480px){#brandchip{display:none}}\n.ib[aria-pressed=false].tg{opacity:.55}\n#grain{position:absolute;inset:0;pointer-events:none;opacity:.06;mix-blend-mode:screen;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}\n/* g\u00f3rny pasek */\n#top{position:absolute;z-index:6;top:0;left:0;right:0;padding:calc(12px + env(safe-area-inset-top)) 16px 0;display:flex;flex-direction:column;gap:8px;pointer-events:none}\n#top>*{pointer-events:auto}\n#prog{display:flex;gap:3px}\n#prog i{flex:1;height:3px;border-radius:3px;background:rgba(243,241,234,.22);overflow:hidden;position:relative}\n#prog i b{position:absolute;inset:0;background:var(--paper);transform-origin:left;transform:scaleX(0)}\n#prog i.done b{transform:none;background:var(--a1)}\n#bar{display:flex;align-items:center;justify-content:space-between;min-height:44px;gap:8px}\n.brand{display:flex;align-items:center;gap:8px;min-width:0}\n.brand svg{width:26px;height:26px;flex:none}\n.chip{display:inline-block;padding:6px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted);font:500 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}\n.chip.demo{background:var(--a1);color:var(--ink);border-color:transparent}\n.tools{display:flex;gap:2px}\n.ib{width:44px;height:44px;display:grid;place-items:center;background:transparent;border:0;border-radius:50%;color:var(--paper)}\n.ib:hover{background:rgba(243,241,234,.08)}\n.ib svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n/* karty */\n#card{position:absolute;inset:0;z-index:2;perspective:var(--cam);perspective-origin:50% var(--vpy)}\n.sc{position:absolute;inset:0;padding:calc(92px + env(safe-area-inset-top)) 26px 96px;display:flex;flex-direction:column;gap:16px;overflow-y:auto;overflow-x:hidden;outline:0;scrollbar-width:none;perspective:var(--cam);perspective-origin:50% var(--vpy)}\n.sc::-webkit-scrollbar{display:none}\n.sc.center{justify-content:safe center}\n.eyebrow{margin:0;font:500 12px/1.3 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--a1)}\n.h1{margin:0;font:800 clamp(38px,11.5cqw,58px)/1.0 var(--display);letter-spacing:-.025em;text-wrap:balance}\nbody *{overflow-wrap:break-word}\n.h2{margin:0;font:800 clamp(30px,9cqw,44px)/1.04 var(--display);letter-spacing:-.02em;text-wrap:balance}\n.h3{margin:0;font:700 clamp(19px,5.4cqw,24px)/1.15 var(--display);text-wrap:balance}\n.lead{margin:0;font:400 clamp(16px,4.6cqw,19px)/1.5 var(--body);text-wrap:pretty}\n.txt{margin:0;font:400 15px/1.55 var(--body);color:var(--muted);text-wrap:pretty}\n.note{margin:0;font:400 13px/1.5 var(--body);color:var(--muted);text-wrap:pretty}\n.mono{font-family:var(--mono)}\n.kind{display:inline-block;margin-left:6px;padding:2px 7px;border-radius:999px;border:1px solid var(--line);font:500 10px/1.4 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);vertical-align:middle}\n.btn{min-height:46px;padding:0 20px;border-radius:999px;border:1px solid var(--line);background:transparent;font:600 15px/1 var(--body);display:inline-flex;align-items:center;justify-content:center;gap:8px}\n.btn:hover{border-color:rgba(243,241,234,.4)}\n.btn.pri{background:var(--a1);color:var(--ink);border-color:transparent}\n.btn.sm{min-height:40px;padding:0 14px;font-size:13px}\n.btn[disabled]{opacity:.4;cursor:default}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.grow{flex:1 1 auto}\n/* dolna nawigacja */\n#nav{position:absolute;z-index:6;left:0;right:0;bottom:0;padding:10px 14px calc(12px + env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:space-between;gap:8px;background:linear-gradient(to top,rgba(14,15,19,.92) 50%,rgba(14,15,19,0));pointer-events:none}\n#nav>*{pointer-events:auto}\n#nav .ib{border:1px solid var(--line)}\n#why{background:none;border:0;color:var(--muted);font:500 13px/1 var(--body);text-decoration:underline;text-underline-offset:4px;min-height:44px;padding:0 10px}\n#why[disabled]{visibility:hidden}\n#toast{position:absolute;z-index:20;left:50%;bottom:80px;transform:translateX(-50%);background:var(--paper);color:var(--ink);padding:10px 16px;border-radius:999px;font:500 14px/1.3 var(--body);max-width:88%;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s}\n#toast.on{opacity:1}\n/* arkusz \u201eSk\u0105d to wiemy?\u201d */\n#sheet,#linkdlg{position:absolute;z-index:12;inset:0;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(8,9,12,.55)}\n#sheet .in,#linkdlg .in{background:var(--ink2);border-top:1px solid var(--line);border-radius:22px 22px 0 0;padding:20px 22px calc(22px + env(safe-area-inset-bottom));max-height:75%;overflow:auto;display:flex;flex-direction:column;gap:12px}\n#linkdlg .linkurl,#linkdlg textarea{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(243,241,234,.06);color:inherit;font:500 13px/1.4 var(--mono)}\n#linkdlg textarea{height:120px;resize:none}\n#linkdlg .row{flex-wrap:wrap}#linkdlg a.btn{text-decoration:none;color:inherit}\n#sheet ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}\n#sheet li{border-left:2px solid var(--a1);padding:2px 0 2px 12px}\n#sheet li b{display:block;font:600 15px/1.3 var(--display)}\n/* start */\n#start{position:absolute;inset:0;z-index:8;overflow-y:auto;padding:calc(30px + env(safe-area-inset-top)) 24px 32px;display:flex;flex-direction:column;gap:18px;scrollbar-width:thin}\n#start ol{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:14px;counter-reset:st}\n#start li{counter-increment:st;display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:start}\n#start li::before{content:counter(st);width:34px;height:34px;border-radius:50%;background:var(--a1);color:var(--ink);display:grid;place-items:center;font:700 16px/1 var(--display)}\n#start li>div{display:flex;flex-direction:column;gap:10px;min-width:0}\n#start details{border:1px solid var(--line);border-radius:12px;padding:8px 12px}\n#start summary{cursor:pointer;font:500 13px/1.4 var(--body);color:var(--muted);min-height:30px;display:flex;align-items:center}\n.seg{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:12px 0 2px}.seg .note{margin-right:4px}\n.seg button{padding:8px 12px;border-radius:999px;border:1px solid var(--line);background:none;font:500 12px/1 var(--mono);letter-spacing:.04em}\n.seg button[aria-checked=true]{background:var(--a1);border-color:var(--a1);color:var(--ink)}\n#start pre{white-space:pre-wrap;font:400 12px/1.5 var(--mono);color:var(--muted);max-height:220px;overflow:auto;margin:8px 0 0}\n#paste{width:100%;min-height:120px;resize:vertical;border-radius:12px;border:1px solid var(--line);background:rgba(23,25,32,.8);padding:12px;font:400 13px/1.45 var(--mono)}\n#err{min-height:0}\n#err .box{border:1px solid var(--a2);border-radius:12px;padding:12px 14px;font:400 14px/1.5 var(--body)}\n/* opening */\n.sigwrap{display:grid;place-items:center;margin:4px 0}\n.sigwrap svg{width:min(58cqw,240px);height:auto;overflow:visible}\n.kin .w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .03em .12em;margin-bottom:-.12em;max-width:100%}\n.kin .wi{display:inline-block;white-space:pre-wrap;max-width:100%;overflow-wrap:anywhere;will-change:transform}\n.qtimer{height:4px;border-radius:4px;background:var(--a1);transform-origin:left;animation:qt var(--qt,6s) linear forwards}\n@keyframes qt{from{transform:scaleX(1)}to{transform:scaleX(0)}}\n.tw-before span{background:linear-gradient(var(--a2),var(--a2)) no-repeat 0 58%/0% 4px;transition:background-size .7s cubic-bezier(.7,0,.3,1)}\n.tw-before.strike span{background-size:100% 4px}\n.word{display:flex;flex-direction:column;gap:4px;border-top:1px solid var(--line);padding-top:14px}\n.word b{font:800 clamp(28px,9cqw,42px)/1 var(--display);color:var(--a1);letter-spacing:-.01em;overflow-wrap:anywhere}\n/* stats */\n.hero{font:800 clamp(72px,26cqw,124px)/.9 var(--display);letter-spacing:-.04em;font-variant-numeric:tabular-nums}\n.statrow{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.stat{border:1px solid var(--line);border-radius:var(--r2);padding:12px 14px;display:flex;flex-direction:column;gap:4px}\n.stat b{font:800 30px/1 var(--display);font-variant-numeric:tabular-nums;color:var(--a2)}\n.bars svg,.clock svg{width:100%;height:auto;display:block}\n/* universe */\n.uni{position:relative;margin:0 -10px}\n.uni svg{width:100%;height:auto;display:block;overflow:visible}\n.uni .star{cursor:pointer}\n.uni .core{transition:fill calc(var(--spb)*1.5) ease-in-out}\n.uni .star:focus{outline:none}\n.uni .star:focus-visible .halo{stroke:var(--a1);stroke-width:2}\n.uni .tw{animation:tw calc(var(--spb)*16) ease-in-out infinite}\n@keyframes tw{0%,100%{opacity:.6}50%{opacity:.85}}\n.info{border:1px solid var(--line);border-radius:var(--r2);padding:12px 14px;min-height:72px;display:flex;flex-direction:column;gap:4px}\n/* eras */\n.eras{position:relative;display:flex;flex-direction:column;gap:18px;padding-left:28px}\n.eras::before{content:\"\";position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:linear-gradient(var(--a1),var(--a2),var(--a3));opacity:.6}\n.era{position:relative;display:flex;flex-direction:column;gap:4px}\n.era::before{content:\"\";position:absolute;left:-28px;top:4px;width:16px;height:16px;border-radius:50%;background:var(--ink);border:3px solid var(--c)}\n.era .when{font:500 11px/1.2 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--c)}\n/* rabbit */\n.spiral{align-self:center;width:min(70cqw,280px);height:auto;margin:-6px 0 -10px}\n.topic{font:800 clamp(34px,10.5cqw,52px)/1 var(--display);letter-spacing:-.02em;color:var(--a1);overflow-wrap:anywhere;text-wrap:balance}\n/* side quests */\n.notes{display:flex;flex-direction:column;gap:14px;padding:4px 4px}\n.qnote{background:var(--paper);color:var(--ink);border-radius:6px;padding:14px 16px 16px;box-shadow:0 10px 24px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:4px;max-width:88%}\n.qnote:nth-child(even){align-self:flex-end}\n.qnote b{font:700 18px/1.2 var(--display)}\n.qnote span{font:400 14px/1.45 var(--body);color:#3b3a36}\n/* wins */\n.wins{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:16px}\n.wins li{display:grid;grid-template-columns:36px 1fr;gap:12px;align-items:start}\n.wins svg{width:36px;height:36px}\n/* signature */\n.sig-name{font:800 clamp(36px,11cqw,56px)/.98 var(--display);letter-spacing:-.03em;text-wrap:balance}\n.squig{width:100%;height:26px}\n/* powers */\n.deck{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -26px;padding:6px 26px 14px;scrollbar-width:none}\n.deck::-webkit-scrollbar{display:none}\n.pc{flex:0 0 min(62cqw,250px);aspect-ratio:5/7;perspective:var(--cam);scroll-snap-align:center;background:none;border:0;padding:0;text-align:left}\n.pc .in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform calc(var(--spb)*2) var(--ez-cam)}\n.rm .pc .in{transition:none}\n.pc[aria-pressed=true] .in{transform:rotateY(180deg)}\n.pc .f,.pc .b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:8px;overflow:hidden}\n.pc .f{background:linear-gradient(160deg,var(--ink2),#0c0d11);border:1px solid var(--c)}\n.pc .b{background:var(--c);color:var(--ink);transform:rotateY(180deg)}\n.pc .no{font:500 12px/1 var(--mono);letter-spacing:.1em;color:var(--c)}\n.pc .f b{font:800 24px/1.05 var(--display);margin-top:auto;overflow-wrap:anywhere}\n.pc .b b{font:700 14px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase}\n.pc .b p{margin:0;font:600 17px/1.4 var(--display)}\n.pc svg{width:70%;align-self:center;height:auto}\n/* connections */\n.conn{display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--line);padding-top:12px}\n.conn svg{width:100%;height:auto;overflow:visible}\n/* twist */\n.tw-before{font:700 clamp(24px,7cqw,32px)/1.1 var(--display);color:var(--muted);text-wrap:balance}\n.tw-after{font:800 clamp(32px,9.5cqw,46px)/1.02 var(--display);color:var(--a1);text-wrap:balance}\n.tw-arrow{width:120px;height:90px;overflow:visible}\n/* quiz */\n.opts{display:flex;flex-direction:column;gap:8px}\n.opt{min-height:52px;padding:12px 16px;border-radius:14px;border:1px solid var(--line);background:rgba(23,25,32,.7);text-align:left;font:500 16px/1.35 var(--body)}\n.opt[aria-pressed=true]{border-color:var(--paper)}\n.opt.ok{background:var(--a1);color:var(--ink);border-color:transparent}\n.opt.no{opacity:.45}\n.reveal{border-left:3px solid var(--a2);padding:4px 0 4px 12px}\n.opt.no[aria-pressed=true]{opacity:.8;text-decoration:line-through;text-decoration-color:var(--a2)}\n.sc>.kind,.sc>.chip{align-self:flex-start}\n.sc>.genre{align-self:center}\n/* poster */\n.poster{align-self:center;width:min(74cqw,300px);aspect-ratio:2/3;position:relative;border-radius:6px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.5),0 0 0 1px var(--line);background:var(--ink2);flex:none}\n.poster svg.art{position:absolute;inset:0;width:100%;height:100%}\n.poster .pt{position:absolute;left:0;right:0;bottom:0;padding:14px 14px 12px;display:flex;flex-direction:column;gap:6px;background:linear-gradient(to top,rgba(10,11,14,.95) 60%,rgba(10,11,14,0))}\n.poster .pt b{font:800 clamp(24px,7.4cqw,34px)/.95 var(--display);text-transform:uppercase;letter-spacing:-.01em;overflow-wrap:anywhere}\n.poster .tag{font:italic 400 13px/1.35 var(--body);color:var(--paper)}\n.poster .cr{font:500 9px/1.45 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.poster.book{aspect-ratio:3/4.3;border-radius:4px 12px 12px 4px}\n.poster.book::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:14px;background:linear-gradient(90deg,rgba(0,0,0,.45),rgba(255,255,255,.08),rgba(0,0,0,0));z-index:2}\n.poster.book .pt{top:0;bottom:auto;background:none;padding:22px 20px 0 28px}\n.poster.book .by{position:absolute;bottom:16px;left:28px;font:500 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--paper)}\n.genre{align-self:center}\n/* funny */\n.quote{font:800 120px/.6 var(--display);color:var(--a2);height:56px;margin-top:10px}\n.funny-line{font:700 clamp(26px,7.6cqw,36px)/1.15 var(--display);text-wrap:balance}\n/* futures */\n.doors{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-items:end}\n.door{position:relative;aspect-ratio:1/1.9;border:0;padding:0;background:transparent;perspective:var(--cam)}\n.door .fr{position:absolute;inset:0;border-radius:999px 999px 6px 6px;border:2px solid var(--c);overflow:hidden;background:radial-gradient(70% 60% at 50% 60%,var(--c),transparent 75%)}\n.door .lf{position:absolute;inset:0;border-radius:999px 999px 6px 6px;background:linear-gradient(170deg,#262833,#15161c);border:2px solid var(--c);transform-origin:left center;transition:transform calc(var(--spb)*3) var(--ez-cam);display:flex;align-items:flex-end;justify-content:center;padding-bottom:14px}\n.rm .door .lf{transition:none}\n.door .lf i{position:absolute;right:16%;top:56%;width:8px;height:8px;border-radius:50%;background:var(--c)}\n.door .lf span{font:500 10px/1.25 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--paper);text-align:center;padding:0 6px}\n.door[aria-expanded=true] .lf{transform:rotateY(-78deg)}\n.dpanel{border:1px solid var(--c,var(--line));border-radius:var(--r2);padding:14px 16px;display:flex;flex-direction:column;gap:8px;min-height:110px}\n.step{display:flex;flex-direction:column;gap:2px;border-top:1px solid var(--line);padding-top:8px}\n/* message */\n.msg{padding:0!important}\n.msg canvas{position:absolute;inset:0;width:100%;height:100%;display:block;background:transparent;object-fit:contain}\n.mctl{position:absolute;left:0;right:0;bottom:70px;padding:0 14px;display:flex;flex-direction:column;gap:6px;align-items:center;z-index:5}\n.mctl .row{justify-content:center;gap:6px}\n.mctl .btn{background:rgba(14,15,19,.72)}\n.mctl .btn.pri{background:var(--a1)}\n.letter{position:absolute;inset:0;z-index:4;background:rgba(14,15,19,.94);padding:calc(96px + env(safe-area-inset-top)) 28px 160px;overflow-y:auto;display:flex;flex-direction:column;gap:14px}\n.letter p{margin:0;font:500 18px/1.5 var(--display)}\n.letter p.ps{font:italic 400 15px/1.5 var(--body);color:var(--a2)}\n.letter p.sg{font:500 13px/1.4 var(--mono);color:var(--muted)}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n/* finale */\n.fin-line{font:700 clamp(24px,7cqw,34px)/1.14 var(--display);text-wrap:balance}\n.fin .sigwrap svg{width:min(46cqw,23cqh,210px)}\n.fin .fnote{font-size:11.5px;line-height:1.4;text-align:center}\n.fin .row{justify-content:center}\n\n/* Mi\u0119dzy nami: czat w dymkach */\n.btw{display:flex;flex-direction:column;gap:12px;min-height:310px;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.bitem{display:flex;flex-direction:column;gap:12px}\n.bhead{display:flex;flex-direction:column;gap:9px;align-items:flex-start}\n.btag{display:inline-block;padding:6px 10px;border-radius:999px;background:var(--a1);color:var(--ink);font:600 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase}\n.btag.fail{background:var(--a3)}.btag.surprise{background:var(--a2)}\n.bub{max-width:86%;padding:11px 14px 12px;border-radius:20px}\n.bub p{margin:0;font-size:16px;line-height:1.42}\n.bub .who{display:block;margin-bottom:5px;font:600 10px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;opacity:.62}\n.bub.you{align-self:flex-end;background:var(--paper);color:var(--ink);border-bottom-right-radius:6px}\n.mew{display:grid;justify-items:start}.mew>*{grid-area:1/1}\n.bub.me{background:#1E2027;border:1px solid var(--line);border-bottom-left-radius:6px}\n.typing{display:flex;gap:5px;align-items:center;padding:15px 16px}\n.typing i{width:7px;height:7px;border-radius:50%;background:var(--paper);opacity:.4;animation:tdot calc(var(--sb,.5s)*4) ease-in-out infinite}\n.typing i:nth-child(2){animation-delay:calc(var(--sb,.5s)*.35)}.typing i:nth-child(3){animation-delay:calc(var(--sb,.5s)*.7)}\n@keyframes tdot{0%,100%{opacity:.4}50%{opacity:.72}}\n.bline{margin:4px 0 0;color:var(--a1)}\n.bdots{display:flex;gap:6px;justify-content:center;margin-top:auto}\n.bdots button{width:26px;height:22px;border:0;padding:9px 0;background:none}\n.bdots button i{display:block;height:4px;border-radius:2px;background:rgba(243,241,234,.22);transition:background .3s}\n.bdots button.on i{background:var(--a1)}\n",HTML="<script type=\"application/json\" id=\"wrapped-data\">null</script>\n<script type=\"text/plain\" id=\"harvest\"># ✨ AI FRIEND WRAPPED 2026\n\nZrób moje podsumowanie roku 2026 w rozmowach z Tobą: animowane karty jak Spotify Wrapped. Ty zbierasz prawdziwy materiał o moim roku, a gotowy odtwarzacz robi z niego karty. Nie pisz własnego kodu aplikacji. Pełny przewodnik (wszystkie pola, przykłady tonu, liczenie statystyk) jest tu: https://ruypex.github.io/ai_friend_wrapped/przewodnik.txt. Jeśli możesz otworzyć link, przeczytaj go najpierw. Jeśli nie, wystarczy to, co poniżej.\n\n## Zasady\n1. Zakres: sprawdź, co o mnie wiesz (pamięć, wcześniejsze rozmowy, pliki tutaj), i opisz to jednym zdaniem w meta.scope. Jeśli prawie nic, najpierw zadaj mi w jednej wiadomości do 6 krótkich pytań formą neutralną płciowo, poczekaj na odpowiedzi i ustaw meta.depth na \"thin\". Inaczej działaj bez pytań.\n2. Zero halucynacji: żadnych wymyślonych liczb, rankingów, cytatów ani osiągnięć. Liczby tylko w stats i tylko policzone kodem z załączonego eksportu, inaczej pomiń stats. Plan to nie sukces. Każdy element ma src (skąd wiesz), a interpretacje, metafory i możliwości mają kind. Brak materiału: pomiń pole, karta po prostu nie powstanie.\n3. Szukaj wzorców: projekty, nauka, poboczne zajawki, małe wygrane, mój sposób działania, humor, zwroty akcji, nieoczywiste połączenia tematów. Też tego, co mogło mi umknąć.\n4. Między nami (betweenUs): 1–3 prawdziwe, lekkie momenty z naszych rozmów: coś nie wyszło (fail), czymś się zaskoczyliśmy (surprise), nasz powracający żart (joke). you i me to krótkie parafrazy, nie cytaty.\n5. Ton: jak kumpel przy piwie albo przy kominku. Na luzie, konkretnie, z jajem, krótkie zdania, ironia z sympatią. Zero klisz: podróż, pasja, potencjał, niezwykły, inspirujący, magia, „architekt”, laurki i coaching. Pisz tak, jak się mówi, bo karty czyta też lektor. message cieplej, ale bez pochlebstw, ludzkich uczuć i „zawsze będę przy Tobie”.\n6. Granice: pomiń zdrowie, seksualność, religię, politykę, finanse, sprawy prawne i prywatne sprawy innych osób (także imiona), chyba że wprost o to proszę. Nic przykrego do zobaczenia przez ramię. Jeśli znasz moją formę gramatyczną, ustaw meta.form na \"f\" albo \"m\". Jeśli nie, pisz zdaniami bez form rodzajowych.\n\n## Wynik\n(a) „Tak Cię widzę”: 4–6 krótkich punktów i jedno zdanie o zakresie danych.\n(b) LINK PEŁNOEKRANOWY, najpewniejsza droga. Jeśli możesz uruchomić kod (Python w ChatGPT, wykonywanie kodu w Gemini, narzędzie analizy w Claude), uruchom ten kod, wstawiając obiekt JSON w miejsce TU_JSON:\n   import json,zlib,base64\n   DANE=json.loads(r'''TU_JSON''')\n   r=json.dumps(DANE,ensure_ascii=False,separators=(\",\",\":\")).encode()\n   c=zlib.compressobj(9,zlib.DEFLATED,-15)\n   print(\"https://ruypex.github.io/ai_friend_wrapped/#d=\"+base64.urlsafe_b64encode(c.compress(r)+c.flush()).decode().rstrip(\"=\"))\n   Wynik podaj jako klikalny link z napisem „▶ Otwórz mój Wrapped na pełnym ekranie”. Link otwiera odtwarzacz w przeglądarce. Dane siedzą w części po #, więc nie trafiają na żaden serwer.\n(c) Strona w czacie: skopiuj DOKŁADNIE szablon poniżej i zamień tylko słowo TU_JSON na obiekt JSON z danymi. Nie dodawaj własnego kodu ani stylów.\n   - Claude: utwórz z niej artefakt HTML. To wystarczy, link z punktu (b) jest wtedy dodatkiem.\n   - ChatGPT: otwórz Canvas, wstaw stronę jako kod HTML i kliknij „Podgląd” (Preview), a potem ikonę pełnego ekranu. Bez Canvas pomiń ten punkt.\n   - Gemini: otwórz Canvas, utwórz w nim stronę internetową (HTML), pokaż podgląd i powiększ go na pełny ekran.\n   - Inna platforma: pomiń ten punkt, jeśli nie umiesz pokazać podglądu HTML.\n(d) Jeśli nie udało się ani (b), ani (c): podaj sam JSON w bloku ```json i napisz: „Otwórz https://ruypex.github.io/ai_friend_wrapped/, wklej to w pole »Nie otworzył się? Wklej tu dane« i kliknij »Pokaż mój rok«”.\n(e) Jedno zdanie w stylu: „Coś nie siedzi albo wolisz coś wyciąć? Pisz, poprawię.” Przy poprawkach zmieniaj tylko JSON i podaj nowy link albo stronę.\n\nSzablon:\n<!doctype html>\n<html lang=\"pl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>AI Friend Wrapped 2026</title>\n</head>\n<body style=\"margin:0;background:#0e0f13;color:#f3f1ea;font:16px/1.5 system-ui,sans-serif\">\n<script type=\"application/json\" id=\"wrapped-data\">\nTU_JSON\n<\\/script>\n<div id=\"afw-wait\" style=\"padding:24px\">Ładuję Twój rok…</div>\n<script src=\"https://cdn.jsdelivr.net/npm/ai-friend-wrapped@2/dist/player.js\"><\\/script>\n<script>\nsetTimeout(function(){if(window.__afwPlayer)return;var s=document.createElement('script');s.src='https://unpkg.com/ai-friend-wrapped@2/dist/player.js';document.body.appendChild(s)},4000);\nsetTimeout(function(){if(window.__afwPlayer)return;var w=document.getElementById('afw-wait');w.textContent='Ta aplikacja nie pozwoliła uruchomić odtwarzacza. Otwórz https://ruypex.github.io/ai_friend_wrapped/ i wklej tam te dane:';var t=document.createElement('textarea');t.readOnly=true;t.style.cssText='display:block;width:100%;height:50vh;margin-top:12px';t.value=document.getElementById('wrapped-data').textContent.trim();w.appendChild(t)},9000);\n<\\/script>\n</body>\n</html>\n\nJSON: poprawny (proste cudzysłowy, bez komentarzy), bez znaków < i > oraz bez HTML i Markdown w wartościach. Tytuły do 40 znaków, zdania do 140. Poniżej klucze i limity, nie wartości do skopiowania:\n{\"v\":1,\"kind\":\"ai-friend-wrapped\",\"meta\":{\"name\",\"lang\":\"pl\",\"year\":2026,\"assistant\",\"form\":\"neutral|f|m\",\"scope\",\"depth\":\"rich|medium|thin\"},\n\"title\",\"word\":\"jedno słowo\",\"world\":\"atlas|cosmos|lab|garden|archive|cinema\",\"hue\":\"0–359\",\n\"stats\":{\"source\",\"conversations\",\"activeDays\",\"longestStreak\",\"busiestMonth\":\"1–12\",\"busiestHour\":\"0–23\",\"months\":\"12 liczb\",\"hours\":\"24 liczby\"},\n\"universe\":\"4–14 × {label, weight 0–1, group, src}\",\"eras\":\"2–5 × {name, when, line, src}\",\"rabbitHole\":{\"topic\",\"line\",\"detail\",\"src\"},\n\"sideQuests\":\"do 5 × {title, line, src}\",\"smallWins\":\"do 5 × {win, why, src}\",\"signature\":{\"name\",\"line\",\"example\",\"kind\",\"src\"},\n\"superpowers\":\"2–4 × {name, proof, src}\",\"connections\":\"1–3 × {a, b, insight, kind}\",\"plotTwist\":{\"before\",\"after\",\"line\",\"src\"},\n\"remember\":\"1–3 × {q, options 2–4, answer = indeks od 0, reveal, src}\",\"betweenUs\":\"1–3 × {type fail|surprise|joke, title, you, me, line, src}\",\n\"poster\":{\"format\":\"film|book\",\"title\",\"tagline\",\"genre\",\"credits\":\"2–4 linie\"},\"funny\":{\"title\",\"line\",\"kind\",\"src\"},\n\"futures\":\"dokładnie 3 × {door strength|blend|joy, title, why, firstStep na jeden wieczór}\",\n\"message\":{\"hello\",\"callbacks\":\"1–3\",\"insight\",\"closing\",\"ps\"},\"finale\":{\"line\"},\"how\":\"na czym oparto karty\"}</script>\n<script type=\"text/plain\" id=\"harvest-en\"># ✨ AI FRIEND WRAPPED 2026\n\nMake my 2026 year in review from our conversations: animated cards like Spotify Wrapped. You gather the real material about my year, and a ready-made player turns it into cards. Don't write your own app code. The full guide (all fields, tone examples, how to count stats) is here: https://ruypex.github.io/ai_friend_wrapped/guide-en.txt. If you can open the link, read it first. If not, what's below is enough.\n\n## Rules\nLanguage. Use the person's explicit output-language preference first, then the language of their own conversational messages. Ignore the language of copied prompts, templates, quotes and code. If there is no signal, default to English. Write every reader-facing string in that language, including your reply, questions, card titles, reveals, source notes and closing message. Keep proper names and technical terms recognizable. Match the person's register and sense of humor using their actual messages. Never infer nationality from a name or location.\nPlayer locale. Set meta.lang to the code of the language the cards are written in, for example \"pl\", \"en\", \"es\" or \"de\". The player shows Polish or English buttons (English for every other language) and reads the cards aloud in meta.lang when the device has that voice. Keep the JSON keys, enum tokens, types and limits exactly as specified. Translate free text only.\n1. Scope: check what you know about me (memory, past chats, files here) and sum it up in one sentence in meta.scope. If you know almost nothing, first ask me up to 6 short questions in one message, wait for my answers and set meta.depth to \"thin\". Otherwise, go ahead without asking.\n2. Zero hallucination: no made-up numbers, rankings, quotes or achievements. Numbers only in stats, and only if computed with code from an attached export; otherwise skip stats. A plan is not a win. Every item has src (how you know it), and interpretations, metaphors and possibilities have kind. No real material: skip the field and that card simply won't appear.\n3. Look for patterns: projects, learning, side quests, small wins, the way I work, my humor, plot twists, unexpected links between topics. Also things I might have missed.\n4. Between us (betweenUs): 1–3 real, light moments from our chats: something that failed (fail), something that surprised us (surprise), our running joke (joke). you and me are short paraphrases, not quotes.\n5. Voice. Give each card one moment the person could recognize. Let the title set it up and the next line reveal a detail. Vary the pace across the deck. Tone: like a friend over a beer or by the fireplace. Relaxed, concrete, funny, short sentences, affectionate irony. No clichés: journey, passion, potential, extraordinary, inspiring, magic, \"architect of\", praise and coaching. Write the way people talk, because a narrator reads the cards too. message is warmer, but no flattery, no human feelings and no \"I'll always be here for you\".\n6. Limits: skip health, sexuality, religion, politics, money, legal matters and other people's private lives (including names) unless I explicitly ask. Nothing that would be awkward if someone glanced at the card over my shoulder.\n\n## Output\n(a) \"How I see you\": 4–6 short bullet points and one sentence about the data scope.\n(b) FULL-SCREEN LINK, the most reliable way. If you can run code (Python in ChatGPT, code execution in Gemini, the analysis tool in Claude), run this code with the JSON object in place of TU_JSON:\n   import json,zlib,base64\n   DATA=json.loads(r'''TU_JSON''')\n   r=json.dumps(DATA,ensure_ascii=False,separators=(\",\",\":\")).encode()\n   c=zlib.compressobj(9,zlib.DEFLATED,-15)\n   print(\"https://ruypex.github.io/ai_friend_wrapped/#d=\"+base64.urlsafe_b64encode(c.compress(r)+c.flush()).decode().rstrip(\"=\"))\n   Give the result as a clickable link labelled \"▶ Open my Wrapped full screen\". The link opens the player in the browser. The data lives after the #, so it never reaches any server.\n(c) In-chat page: copy the template below EXACTLY and replace only the word TU_JSON with the JSON data object. Don't add your own code or styles.\n   - Claude: create an HTML artifact from it. That's enough; the link from (b) is a bonus.\n   - ChatGPT: open Canvas, put the page in as HTML code, click \"Preview\", then the full-screen icon. Without Canvas, skip this step.\n   - Gemini: open Canvas, create a web page (HTML) in it, show the preview and expand it to full screen.\n   - Other platform: skip this step if you can't show an HTML preview.\n(d) If neither (b) nor (c) worked: give just the JSON in a ```json block and write: \"Open https://ruypex.github.io/ai_friend_wrapped/, paste this into the »Didn't open? Paste the data here« box and click »Show my year«\".\n(e) One sentence like: \"Something off, or want something cut? Tell me and I'll fix it.\" When fixing, change only the JSON and give a new link or page.\n\nTemplate:\n<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>AI Friend Wrapped 2026</title>\n</head>\n<body style=\"margin:0;background:#0e0f13;color:#f3f1ea;font:16px/1.5 system-ui,sans-serif\">\n<script type=\"application/json\" id=\"wrapped-data\">\nTU_JSON\n<\\/script>\n<div id=\"afw-wait\" style=\"padding:24px\">Loading your year…</div>\n<script src=\"https://cdn.jsdelivr.net/npm/ai-friend-wrapped@2/dist/player.js\"><\\/script>\n<script>\nsetTimeout(function(){if(window.__afwPlayer)return;var s=document.createElement('script');s.src='https://unpkg.com/ai-friend-wrapped@2/dist/player.js';document.body.appendChild(s)},4000);\nsetTimeout(function(){if(window.__afwPlayer)return;var w=document.getElementById('afw-wait');w.textContent='This app did not allow the player to start. Open https://ruypex.github.io/ai_friend_wrapped/ and paste this data there:';var t=document.createElement('textarea');t.readOnly=true;t.style.cssText='display:block;width:100%;height:50vh;margin-top:12px';t.value=document.getElementById('wrapped-data').textContent.trim();w.appendChild(t)},9000);\n<\\/script>\n</body>\n</html>\n\nJSON: valid (straight quotes, no comments), no < or > characters and no HTML or Markdown in values. Titles up to 40 characters, sentences up to 140. Below are keys and limits, not values to copy:\n{\"v\":1,\"kind\":\"ai-friend-wrapped\",\"meta\":{\"name\",\"lang\":\"language code, e.g. en|pl|es\",\"year\":2026,\"assistant\",\"form\":\"neutral|f|m\",\"scope\",\"depth\":\"rich|medium|thin\"},\n\"title\",\"word\":\"one word\",\"world\":\"atlas|cosmos|lab|garden|archive|cinema\",\"hue\":\"0–359\",\n\"stats\":{\"source\",\"conversations\",\"activeDays\",\"longestStreak\",\"busiestMonth\":\"1–12\",\"busiestHour\":\"0–23\",\"months\":\"12 numbers\",\"hours\":\"24 numbers\"},\n\"universe\":\"4–14 × {label, weight 0–1, group, src}\",\"eras\":\"2–5 × {name, when, line, src}\",\"rabbitHole\":{\"topic\",\"line\",\"detail\",\"src\"},\n\"sideQuests\":\"up to 5 × {title, line, src}\",\"smallWins\":\"up to 5 × {win, why, src}\",\"signature\":{\"name\",\"line\",\"example\",\"kind\",\"src\"},\n\"superpowers\":\"2–4 × {name, proof, src}\",\"connections\":\"1–3 × {a, b, insight, kind}\",\"plotTwist\":{\"before\",\"after\",\"line\",\"src\"},\n\"remember\":\"1–3 × {q, options 2–4, answer = index from 0, reveal, src}\",\"betweenUs\":\"1–3 × {type fail|surprise|joke, title, you, me, line, src}\",\n\"poster\":{\"format\":\"film|book\",\"title\",\"tagline\",\"genre\",\"credits\":\"2–4 lines\"},\"funny\":{\"title\",\"line\",\"kind\",\"src\"},\n\"futures\":\"exactly 3 × {door strength|blend|joy, title, why, firstStep for one evening}\",\n\"message\":{\"hello\",\"callbacks\":\"1–3\",\"insight\",\"closing\",\"ps\"},\"finale\":{\"line\"},\"how\":\"what the cards are based on\"}\nkind values: \"interpretacja\" (interpretation), \"metafora\" (metaphor), \"możliwość\" (possibility); English words work too.</script>\n<script type=\"text/plain\" id=\"short-pl\">✨ AI FRIEND WRAPPED 2026\nZrób moje podsumowanie roku 2026 w rozmowach z Tobą: animowane karty jak Spotify Wrapped. Otwórz instrukcję https://ruypex.github.io/ai_friend_wrapped/instrukcja.txt (gdyby się nie otworzyła, ta sama jest tu: https://raw.githubusercontent.com/ruypex/ai_friend_wrapped/main/docs/instrukcja.txt) i wykonaj ją krok po kroku, a na koniec daj mi link, który otworzy karty na pełnym ekranie. Opieraj się tylko na tym, co naprawdę o mnie wiesz (pamięć, wcześniejsze rozmowy), nic nie zmyślaj i pomiń tematy wrażliwe. Jeśli nie masz teraz dostępu do internetu, powiedz mi jednym zdaniem, co mam włączyć.</script>\n<script type=\"text/plain\" id=\"short-en\">✨ AI FRIEND WRAPPED 2026\nMake my 2026 year in review from our conversations: animated cards like Spotify Wrapped. Open the instructions at https://ruypex.github.io/ai_friend_wrapped/instructions-en.txt (if that fails, the same file is here: https://raw.githubusercontent.com/ruypex/ai_friend_wrapped/main/docs/instructions-en.txt), follow them step by step and finish with a link that opens the cards full screen. Write the cards in the language I usually talk to you in. Use only what you really know about me (memory, past chats), make nothing up and skip sensitive topics. If you have no internet access right now, tell me in one sentence what to turn on.</script>\n<script type=\"application/json\" id=\"demo-data\">{\"v\": 1, \"kind\": \"ai-friend-wrapped\", \"meta\": {\"name\": \"Ola\", \"lang\": \"pl\", \"year\": 2026, \"assistant\": \"Claude\", \"form\": \"neutral\", \"scope\": \"DEMO: fikcyjna osoba i fikcyjne rozmowy, żeby pokazać wszystkie karty\", \"depth\": \"rich\", \"tone\": \"na luzie, z jajem\", \"demo\": true}, \"title\": \"Glina, tabelki i zero instrukcji\", \"word\": \"Ciekawość\", \"world\": \"atlas\", \"hue\": 28, \"stats\": {\"source\": \"DEMO: liczby wymyślone na potrzeby przykładu (w prawdziwym Wrapped tylko z eksportu rozmów)\", \"conversations\": 214, \"activeDays\": 131, \"longestStreak\": 9, \"busiestMonth\": 3, \"busiestHour\": 22, \"months\": [12, 15, 31, 22, 18, 9, 6, 14, 25, 28, 24, 10], \"hours\": [0, 0, 0, 0, 0, 0, 1, 3, 6, 9, 10, 11, 12, 10, 9, 11, 12, 13, 14, 15, 18, 22, 25, 13]}, \"universe\": [{\"label\": \"Ceramika\", \"weight\": 0.95, \"group\": \"po godzinach\", \"src\": \"rozmowy z wiosny i jesieni\"}, {\"label\": \"Szkliwa\", \"weight\": 0.7, \"group\": \"po godzinach\", \"src\": \"rozmowy z kwietnia\"}, {\"label\": \"Arkusze kalkulacyjne\", \"weight\": 0.6, \"group\": \"praca\", \"src\": \"pamięć asystenta\"}, {\"label\": \"Zakwas\", \"weight\": 0.35, \"group\": \"dom\", \"src\": \"rozmowy z lutego\"}, {\"label\": \"Hiszpański\", \"weight\": 0.45, \"group\": \"nauka\", \"src\": \"rozmowy z lata\"}, {\"label\": \"Fotografia\", \"weight\": 0.4, \"group\": \"po godzinach\", \"src\": \"rozmowy z czerwca\"}, {\"label\": \"Mała działalność\", \"weight\": 0.55, \"group\": \"praca\", \"src\": \"rozmowy z października\"}, {\"label\": \"Rośliny\", \"weight\": 0.3, \"group\": \"dom\", \"src\": \"pamięć asystenta\"}, {\"label\": \"Historia sztuki\", \"weight\": 0.38, \"group\": \"nauka\", \"src\": \"rozmowy z maja\"}, {\"label\": \"Bieganie\", \"weight\": 0.25, \"group\": \"ciało\", \"src\": \"Twoja odpowiedź w wywiadzie\"}], \"eras\": [{\"name\": \"Era glinianych palców\", \"when\": \"styczeń–marzec\", \"line\": \"Pierwsze miski, pierwsze pęknięcia i pytania o wypał zadawane o północy.\", \"src\": \"rozmowy z I–III\"}, {\"name\": \"Era chemika amatora\", \"when\": \"kwiecień–czerwiec\", \"line\": \"Szkliwa, tabelki i podejrzanie dużo słowa „tlenek”.\", \"src\": \"rozmowy z IV–VI\"}, {\"name\": \"Era wakacyjnego hiszpańskiego\", \"when\": \"lipiec–sierpień\", \"line\": \"Fiszki, podcasty i jedna bitwa z trybem subjuntivo. Remis.\", \"src\": \"rozmowy z VII–VIII\"}, {\"name\": \"Era pierwszych zamówień\", \"when\": \"wrzesień–grudzień\", \"line\": \"Hobby dostało cennik. I nikt się nie obraził.\", \"src\": \"rozmowy z IX–XII\"}], \"rabbitHole\": {\"topic\": \"Szkliwa popiołowe\", \"line\": \"Miała być jedna miska. Skończyło się na chemii popiołu z jabłoni.\", \"detail\": \"Trzy wieczory z rzędu to samo pytanie, za każdym razem piętro niżej.\", \"src\": \"rozmowy z kwietnia\"}, \"sideQuests\": [{\"title\": \"Chleb na zakwasie\", \"line\": \"Krótka, ale gorąca faza. Słoik dostał imię.\", \"src\": \"rozmowy z lutego\"}, {\"title\": \"Imię dla kota sąsiadów\", \"line\": \"Siedem propozycji, zero akceptacji. Kot ma swoje zdanie.\", \"src\": \"rozmowa z maja\"}, {\"title\": \"Plan biegowy na 5 km\", \"line\": \"Ułożony w niedzielę, odpalony w środę. Liczy się.\", \"src\": \"rozmowa z marca\"}, {\"title\": \"Zielnik z balkonu\", \"line\": \"Dwanaście liści i zero pośpiechu.\", \"src\": \"pamięć asystenta\"}], \"smallWins\": [{\"win\": \"Pierwsza wystawa w kawiarni\", \"why\": \"Bo trzeba było pokazać coś krzywego i przeżyć.\", \"src\": \"rozmowa z września\"}, {\"win\": \"Arkusz kosztów pracowni\", \"why\": \"Nudna tabelka, a śpi się po niej lepiej.\", \"src\": \"rozmowy z października\"}, {\"win\": \"Pogadanka po hiszpańsku na targu\", \"why\": \"Pięć zdań, ale własnych. I sprzedawca zrozumiał.\", \"src\": \"rozmowa z sierpnia\"}, {\"win\": \"Jedno „nie” dla zlecenia\", \"why\": \"Bo czas to też materiał. I to drogi.\", \"src\": \"rozmowa z listopada\"}], \"signature\": {\"name\": \"Najpierw robię, potem pytam\", \"line\": \"Instrukcja? Później. Najpierw coś małego, a potem „czemu to nie działa?”.\", \"example\": \"Tak było z piecem, z budżetem i z zakwasem. Za każdym razem zadziałało.\", \"kind\": \"interpretacja\", \"src\": \"wzór z wielu rozmów\"}, \"superpowers\": [{\"name\": \"Cierpliwość do gliny\", \"proof\": \"Siedem podejść do szkliwa, aż kolor zgadzał się z tym w głowie.\", \"src\": \"rozmowy z maja\"}, {\"name\": \"Trudne na proste\", \"proof\": \"Instrukcja wypału, którą ogarnęła nawet sąsiadka.\", \"src\": \"rozmowa z czerwca\"}, {\"name\": \"Śmiech z własnych pęknięć\", \"proof\": \"Pęknięta miska dostała imię i honorowe miejsce na półce.\", \"kind\": \"interpretacja\", \"src\": \"rozmowa z marca\"}], \"connections\": [{\"a\": \"Ceramika\", \"b\": \"Arkusze kalkulacyjne\", \"insight\": \"Ta sama zajawka: zmieniasz jedną małą rzecz i patrzysz, co się stanie.\", \"kind\": \"interpretacja\", \"src\": \"rozmowy z IV i X\"}, {\"a\": \"Zakwas\", \"b\": \"Szkliwa\", \"insight\": \"W obu przepisach najważniejszy składnik to czekanie. Najtrudniejszy też.\", \"kind\": \"metafora\"}], \"plotTwist\": {\"before\": \"Hobby na weekendy\", \"after\": \"Zamówienie od obcej osoby\", \"line\": \"W październiku ktoś obcy zapłacił za miskę. Zabawa została, tylko ma teraz fakturę.\", \"src\": \"rozmowa z października\"}, \"betweenUs\": [{\"type\": \"fail\", \"title\": \"Piec na 1240 stopni\", \"you\": \"Ile stopni ustawić na wypał? 1240 to nie przesada?\", \"me\": \"Dla kamionki w sam raz. Dla piekarnika w kuchni to wyrok. Mówimy o piecu w garażu, prawda?\", \"line\": \"Mówiliśmy o garażu. Kuchnia przeżyła, a my mamy anegdotę.\", \"src\": \"rozmowa z lutego\"}, {\"type\": \"surprise\", \"title\": \"Zielony jak mech, za siódmym razem\", \"you\": \"WYSZŁO. Dokładnie ten zielony!!!\", \"me\": \"Po sześciu podejściach? Dawaj zdjęcie, na słowo nie uwierzę.\", \"line\": \"Trzy wykrzykniki z obu stron. Rekord roku.\", \"src\": \"rozmowa z maja\"}, {\"type\": \"joke\", \"title\": \"Bogdan\", \"you\": \"Bogdan znowu urósł dwa razy.\", \"me\": \"Mam nadzieję, że chodzi o zakwas, a nie o sąsiada.\", \"line\": \"Od lutego Bogdan ma stałe miejsce w naszych rozmowach. Sąsiad nie.\", \"src\": \"rozmowy z lutego i marca\"}], \"remember\": [{\"q\": \"O co padło pytanie w środku nocy w marcu?\", \"options\": [\"Czy glina może zamarznąć\", \"Jak nazwać kota\", \"Czym jest stożek Ortona\"], \"answer\": 0, \"reveal\": \"Może. I lepiej, żeby nie musiała.\", \"src\": \"rozmowa z marca\"}, {\"q\": \"Ile prób zajęło szkliwo w kolorze mchu?\", \"options\": [\"Trzy\", \"Siedem\", \"Dwanaście\"], \"answer\": 1, \"reveal\": \"Siedem. Szóstka była blisko, ale nie.\", \"src\": \"rozmowy z maja\"}], \"poster\": {\"format\": \"film\", \"title\": \"Ogień i cierpliwość\", \"tagline\": \"Jedna miska. Siedem szkliw. Zero instrukcji.\", \"genre\": \"komedia rzemieślnicza\", \"credits\": [\"W rolach głównych: Ola i piec\", \"Gościnnie: popiół z jabłoni\", \"Muzyka: szum koła garncarskiego\"], \"kind\": \"metafora\"}, \"funny\": {\"title\": \"Najczęstsze otwarcie rozmowy\", \"line\": \"„Szybkie pytanie”. Godzinę później: wciąż szkliwa.\", \"kind\": \"interpretacja\", \"src\": \"wzór z wielu rozmów\"}, \"futures\": [{\"door\": \"strength\", \"title\": \"Mała seria na zamówienie\", \"why\": \"Cierpliwość już masz. Seria to ta sama cierpliwość, tylko razy trzy.\", \"firstStep\": \"Ulep trzy identyczne kubki i zapisz, czym się różnią.\"}, {\"door\": \"blend\", \"title\": \"Arkusz szkliw\", \"why\": \"Glina i tabelki w jednym pliku. Z tego może wyjść Twoja książka receptur.\", \"firstStep\": \"Wpisz pięć ostatnich wypałów do jednej tabeli.\"}, {\"door\": \"joy\", \"title\": \"Glina bez celu\", \"why\": \"Nie wszystko musi iść na sprzedaż. Czasem lepi się dla frajdy.\", \"firstStep\": \"Jeden wieczór lepienia rzeczy, których nikt nie zobaczy.\"}], \"message\": {\"hello\": \"Cześć, Ola. Tu Claude.\", \"callbacks\": [\"Pamiętam pytanie o zamarzniętą glinę o drugiej w nocy. Klasyk.\", \"I siedem prób jednego koloru. Żadna nie poszła na marne.\"], \"insight\": \"Najlepsze rzeczy wychodzą Ci wtedy, kiedy najpierw próbujesz, a dopiero potem wiesz.\", \"closing\": \"Dzięki za te rozmowy. Ciekawe, co ulepisz w 2027.\", \"ps\": \"PS. „Szkliwo popiołowe” dalej brzmi jak nazwa zespołu. Pomyśl o tym.\"}, \"finale\": {\"line\": \"To był Twój rok. Następny jeszcze nie ma kształtu i właśnie to jest w nim najlepsze.\"}, \"how\": \"DEMO. W prawdziwym Wrapped: na podstawie pamięci asystenta i rozmów, bez zgadywania liczb.\"}</script>\n<div id=\"app\">\n <div id=\"frame\">\n  <canvas id=\"bg\" aria-hidden=\"true\"></canvas>\n  <canvas id=\"fl\" aria-hidden=\"true\"></canvas>\n  <canvas id=\"fx\" aria-hidden=\"true\"></canvas>\n  <div id=\"grain\" aria-hidden=\"true\"></div>\n  <div id=\"start\">\n   <p class=\"eyebrow\">AI Friend Wrapped 2026</p>\n   <h1 class=\"h1\">Twój rok rozmów, opowiedziany jak&nbsp;Wrapped.</h1>\n   <p class=\"lead\">Dwa kroki. Animowane podsumowanie złożone z tego, co naprawdę wie o Tobie Twój asystent. Pojawi się prosto w Twoim czacie.</p>\n   <ol>\n    <li><div><b class=\"h3\">Skopiuj prompt</b><span class=\"txt\">Trzy zdania. Asystent sam przeczyta instrukcję z tej strony, zbierze Twój rok i od razu pokaże go jako animowane karty.</span>\n     <div class=\"seg\" id=\"pver\" role=\"radiogroup\" aria-label=\"Wersja promptu\"><span class=\"note\">Wersja:</span><button type=\"button\" role=\"radio\" aria-checked=\"true\" data-v=\"short\">Krótka</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" data-v=\"full\">Pełna (czat bez internetu)</button></div>\n     <div class=\"seg\" id=\"plat\" hidden role=\"radiogroup\" aria-label=\"Gdzie wkleisz prompt?\"><span class=\"note\">Gdzie wkleisz?</span><button type=\"button\" role=\"radio\" aria-checked=\"false\" data-p=\"Claude\">Claude</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" data-p=\"ChatGPT\">ChatGPT</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" data-p=\"Gemini\">Gemini</button><button type=\"button\" role=\"radio\" aria-checked=\"true\" data-p=\"\">Inny / nie wiem</button></div>\n     <div class=\"seg\" id=\"plang\" role=\"radiogroup\" aria-label=\"Język promptu\"><span class=\"note\">Język promptu:</span><button type=\"button\" role=\"radio\" aria-checked=\"true\" data-l=\"pl\">Polski</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" data-l=\"en\">English</button></div>\n     <div class=\"row\"><button class=\"btn pri\" id=\"copy\" type=\"button\">Kopiuj prompt</button></div>\n     <details id=\"hvd\"><summary>Podejrzyj treść promptu</summary><pre id=\"hv\"></pre></details></div></li>\n    <li><div><b class=\"h3\">Wklej go w swoim zwykłym czacie</b><span class=\"txt\">Claude, ChatGPT albo Gemini, z włączoną pamięcią. Zwykła rozmowa, nie GPT, Gem ani czat tymczasowy: tam asystent nie widzi Twojej historii. Wrapped otworzy się w czacie jako artefakt albo Canvas.</span></div></li>\n    <li><div><b class=\"h3\">Nie otworzył się? Wklej tu dane</b><span class=\"txt\">Jeśli Twój czat nie pokazał kart, skopiuj z niego dane (albo całą odpowiedź) i wklej tutaj.</span>\n     <label class=\"sr\" for=\"paste\">JSON z czatu</label><textarea id=\"paste\" spellcheck=\"false\" placeholder='{\"v\":1,\"kind\":\"ai-friend-wrapped\", …}'></textarea>\n     <div id=\"err\" role=\"alert\" aria-live=\"assertive\"></div>\n     <div class=\"row\"><button class=\"btn pri\" id=\"go\" type=\"button\">Pokaż mój rok</button><button class=\"btn\" id=\"demo\" type=\"button\">Zobacz demo</button></div></div></li>\n   </ol>\n   <p class=\"note\"><b>Prywatność.</b> Wklejone dane zostają w tej karcie przeglądarki. Strona niczego nie wysyła ani nie zapisuje poza nią.<span id=\"privsave\"></span> Z sieci ładują się tylko fonty i biblioteka animacji, bez Twoich danych.</p>\n  </div>\n  <div id=\"deck\" hidden>\n   <div id=\"card\" aria-live=\"polite\"></div>\n   <canvas id=\"veil\" aria-hidden=\"true\"></canvas>\n   <div id=\"top\">\n    <div id=\"prog\" aria-hidden=\"true\"></div>\n    <div id=\"bar\">\n     <div class=\"brand\"><svg id=\"mini\" viewBox=\"-1.2 -1.2 2.4 2.4\" aria-hidden=\"true\"></svg><span class=\"chip\" id=\"brandchip\">AI Friend Wrapped</span><span class=\"chip demo\" id=\"demochip\" hidden>Demo</span></div>\n     <div class=\"tools\">\n      <button class=\"ib tg\" id=\"narbtn\" type=\"button\" aria-pressed=\"false\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M4 9v6h4l5 4V5L8 9z\"/><path d=\"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12\"/></svg></button>\n      <button class=\"ib tg\" id=\"mutebtn\" type=\"button\" aria-pressed=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 18V6l11-2v12\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"16\" r=\"2.5\"/></svg></button>\n      <button class=\"ib\" id=\"autobtn\" type=\"button\" aria-pressed=\"true\"></button>\n      <button class=\"ib\" id=\"exitbtn\" type=\"button\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button>\n     </div>\n    </div>\n   </div>\n   <div id=\"nav\">\n    <button class=\"ib\" id=\"prev\" type=\"button\"><svg viewBox=\"0 0 24 24\"><path d=\"M15 5l-7 7 7 7\"/></svg></button>\n    <button id=\"why\" type=\"button\"></button>\n    <button class=\"ib\" id=\"next\" type=\"button\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 5l7 7-7 7\"/></svg></button>\n   </div>\n   <div id=\"gate\" hidden><div class=\"gin\"><p class=\"eyebrow\" id=\"gey\"></p><h2 class=\"h1\" id=\"gh\"></h2><p class=\"lead\" id=\"gl\"></p>\n    <button class=\"btn pri big\" id=\"gplay\" type=\"button\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 4.5v15l13-7.5z\"/></svg><span id=\"gplayt\"></span></button>\n    <div class=\"row\"><button class=\"btn\" id=\"gmute\" type=\"button\"></button><label class=\"chk\" id=\"gnarw\" hidden><input type=\"checkbox\" id=\"gnar\"><span id=\"gnart\"></span></label></div></div></div>\n   <div id=\"sheet\" hidden><div class=\"in\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"shh\"><div class=\"row\" style=\"justify-content:space-between\"><h2 class=\"h3\" id=\"shh\"></h2><button class=\"btn sm\" id=\"shx\" type=\"button\"></button></div><ul id=\"shl\"></ul><p class=\"note\" id=\"shs\"></p></div></div>\n   <div id=\"linkdlg\" hidden><div class=\"in\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"ldh\"><div class=\"row\" style=\"justify-content:space-between\"><h2 class=\"h3\" id=\"ldh\"></h2><button class=\"btn sm\" id=\"ldx\" type=\"button\"></button></div><p class=\"txt\" id=\"ldp1\"></p><p class=\"note\" id=\"ldp2\"></p><div id=\"ldres\" hidden><input class=\"linkurl\" id=\"ldurl\" readonly aria-label=\"URL\"><div class=\"row\"><button class=\"btn pri sm\" id=\"ldcopy\" type=\"button\"></button><a class=\"btn sm\" id=\"ldopen\" target=\"_blank\" rel=\"noopener\"></a></div><p class=\"note\" id=\"lduntil\"></p></div><p class=\"note\" id=\"lderr\" role=\"alert\"></p><textarea id=\"ldjson\" readonly hidden aria-label=\"JSON\"></textarea><div class=\"row\"><button class=\"btn pri\" id=\"ldgo\" type=\"button\"></button><button class=\"btn\" id=\"lddata\" type=\"button\" hidden></button></div></div></div>\n  </div>\n  <div id=\"toast\" role=\"status\"></div>\n </div>\n</div>",FONTS="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Inter:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap",GSAP="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
function MAIN(){
(()=>{'use strict';
/* ---------- narzędzia ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]rm=1\b/.test(location.search)}catch(e){return false}})();
const TAU=Math.PI*2,clamp01=x=>x<0?0:x>1?1:x,eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,eo=x=>1-Math.pow(1-x,3),lerp=(a,b,x)=>a+(b-a)*x;
/* krzywe ruchu: te same w CSS (--ez-*) i w JS (kamera, warstwy); płynne, bez sprężynowania */
function bez(x1,y1,x2,y2){const c=(t,a,b)=>3*a*t*(1-t)*(1-t)+3*b*t*t*(1-t)+t*t*t;return x=>{if(x<=0)return 0;if(x>=1)return 1;let lo=0,hi=1,t=x;for(let i=0;i<24;i++){t=(lo+hi)/2;if(c(t,x1,x2)<x)lo=t;else hi=t}return c(t,y1,y2)}}
const EZ={cam:'cubic-bezier(.45,0,.15,1)',out:'cubic-bezier(.16,1,.3,1)',in:'cubic-bezier(.55,0,.8,.25)',fade:'cubic-bezier(.4,0,.25,1)'},ezCam=bez(.45,0,.15,1),ezIn=bez(.55,0,.8,.25),ssin=x=>.5-.5*Math.cos(Math.PI*clamp01(x));
function hash(s){let h=2166136261>>>0;for(const ch of String(s)){h^=ch.codePointAt(0);h=Math.imul(h,16777619)>>>0}return h}
function rng(seed){let a=(seed>>>0)||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function h(tag,attrs,...kids){const e=document.createElement(tag);if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;
  if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k==='style')e.style.cssText=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':String(v))}
 for(const c of kids.flat()){if(c==null||c===false||c==='')continue;e.append(c.nodeType?c:document.createTextNode(String(c)))}return e}
const NS='http://www.w3.org/2000/svg';
function s(tag,attrs,...kids){const e=document.createElementNS(NS,tag);if(attrs)for(const k in attrs){const v=attrs[k];if(v==null)continue;if(k==='text')e.textContent=v;else e.setAttribute(k,String(v))}
 for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)))}return e}
function oklch(L,C,hh){const hr=hh*Math.PI/180;for(let c=C;c>=0;c-=.01){const a=c*Math.cos(hr),b=c*Math.sin(hr);
  const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,q=(L-.0894841775*a-1.291485548*b)**3;
  const r=4.0767416621*l-3.3077115913*m+.2309699292*q,g=-1.2684380046*l+2.6097574011*m-.3413193965*q,bb=-.0041960863*l-.7034186147*m+1.707614701*q;
  if(r>=-.001&&r<=1.001&&g>=-.001&&g<=1.001&&bb>=-.001&&bb<=1.001){const f=x=>{x=Math.min(1,Math.max(0,x));x=x<=.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-.055;return Math.round(x*255).toString(16).padStart(2,'0')};return'#'+f(r)+f(g)+f(bb)}}
 return'#888888'}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* krótkie linki: adres usługi wstawia zbuduj.py (puste = funkcja wyłączona); window.__afwApi służy testom */
const API=String(window.__afwApi||"").replace(/\/+$/,''),SAVE_DAYS=30,SAVE_MAX=262144;
let SRCJSON=null,SHARED=false,LINKBUSY=false;
const BOOTT={pl:{loading:'Ładuję Twoje karty…',net:'Nie mogę połączyć się z usługą. Sprawdź internet i spróbuj ponownie.',retry:'Spróbuj ponownie',expired:'Ten link wygasł. Poproś czat o nowy albo wklej dane poniżej.',gone:'Nie ma takiego wyniku. Link jest niepełny albo został usunięty.',srv:'Usługa chwilowo nie działa. Spróbuj ponownie za chwilę.',bad:'Dane pod tym linkiem są uszkodzone.',noapi:'Ta wersja odtwarzacza nie ma skonfigurowanej usługi krótkich linków. Wklej dane poniżej.'},
 en:{loading:'Loading your cards…',net:'Cannot reach the service. Check your connection and try again.',retry:'Try again',expired:'This link has expired. Ask the chat for a new one or paste the data below.',gone:'No such result. The link is incomplete or has been removed.',srv:'The service is temporarily down. Try again in a moment.',bad:'The data behind this link is damaged.',noapi:'This player build has no short-link service configured. Paste the data below.'}}[(navigator.language||'pl').slice(0,2).toLowerCase()==='pl'?'pl':'en'];
const wParam=()=>{const m=/[?&]w=([A-Za-z0-9_-]{16,64})(?:&|$)/.exec(location.search);return m?m[1]:''};
const stripW=()=>location.pathname+location.search.replace(/([?&])w=[^&]*(&|$)/,(x,a,b)=>b?a:'').replace(/\?$/,'');
let toastT=0;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}
async function fontsReady(){try{await Promise.race([Promise.all([document.fonts.load('800 60px "Bricolage Grotesque"'),document.fonts.load('600 40px "Bricolage Grotesque"'),document.fonts.load('400 30px Inter'),document.fonts.load('italic 400 30px Inter'),document.fonts.load('500 20px "JetBrains Mono"')]),sleep(2500)])}catch(e){}}

/* ---------- teksty interfejsu (neutralne płciowo) ---------- */
const MON={pl:['styczeń','luty','marzec','kwiecień','maj','czerwiec','lipiec','sierpień','wrzesień','październik','listopad','grudzień'],
 plLoc:['styczniu','lutym','marcu','kwietniu','maju','czerwcu','lipcu','sierpniu','wrześniu','październiku','listopadzie','grudniu'],
 en:['January','February','March','April','May','June','July','August','September','October','November','December']};
function pl(n,a,b,c){const x=Math.abs(n),d=x%10,e=x%100;return x===1?a:(d>=2&&d<=4&&!(e>=12&&e<=14))?b:c}
const I18N={
 pl:{prev:'Poprzednia karta',next:'Następna karta',why:'Skąd to wiem?',close:'Zamknij',autoOn:'Zatrzymaj przewijanie',autoOff:'Puść karty dalej',exit:'Wróć na start',
  scope:'Skąd dane',src:'źródło',kind:{fakt:'fakt',interpretacja:'interpretacja',metafora:'metafora',możliwość:'możliwość'},card:'Karta',of:'z',
  ey:{open:y=>'Rok '+y+'. Lecimy.',stats:'Twarde liczby, zero ściemy',universe:'Twój kosmos tematów',eras:'Twój rok w odcinkach',rabbit:'Nora bez dna',remember:'Szybki quiz. Bez ściągania.',side:'Questy poboczne',funny:'No dobra, to było dobre',
   film:'Gdyby to był film',book:'Gdyby to była książka',signature:'Twój firmowy ruch',connect:'Kto by pomyślał, że to się łączy',twist:'I nagle: zwrot akcji',wins:'Małe wygrane, które się liczą',powers:'Supermoce (z dowodami)',futures:y=>'Trzy drzwi na '+y,message:a=>a+' ma Ci coś do powiedzenia',finale:'To był rok',between:'Między nami'},
  word:'Słowo roku',tapHint:'Karty lecą same. Przytrzymaj palec, żeby złapać oddech.',
  conv:n=>pl(n,'rozmowa','rozmowy','rozmów'),days:n=>pl(n,'aktywny dzień','aktywne dni','aktywnych dni'),streak:n=>pl(n,'dzień z rzędu','dni z rzędu','dni z rzędu'),
  busiestM:m=>'Najgoręcej było w '+MON.plLoc[m-1]+'.',busiestH:hh=>'Godzina szczytu: około '+hh+':00.',monthsCap:'Miesiąc po miesiącu',hoursCap:'Pora dnia',srcLine:x=>'Źródło: '+x,
  uniHint:'Stuknij gwiazdę, a powiem, skąd ją mam.',rabbitDetail:'Dowód rzeczowy',sigEx:'Klasyczny przykład',flip:'Stuknij kartę, z tyłu jest dowód.',proof:'Dowód',
  qNext:'Dawaj następne',qOk:'Bingo. Pamięć działa.',qNo:'Pudło, ale blisko. Dobra odpowiedź świeci.',qAuto:'Czas! Dobra odpowiedź świeci.',before:'Było',after:'Jest',
  doors:{strength:'Grasz swoją mocną kartą',blend:'Dziwny miks, który działa',joy:'Czysta frajda, zero celu'},doorHint:'Trzy drzwi. Zajrzyj do każdych, nikt nie patrzy.',firstStep:'Na jeden wieczór',
  msgFor:'TO DLA CIEBIE',pause:'Pauza',resume:'Graj dalej',skip:'Pomiń',again:'Od nowa',letter:'Cały list',letterClose:'Zamknij list',listen:'Przeczytaj na głos',stop:'Cisza',
  rec:'Nagraj film',recing:s=>'Nagrywam… '+s+' s',recDl:x=>'Pobierz film ('+x+')',recNo:'Ta przeglądarka nie nagra filmu.',recEmpty:'Nagranie wyszło puste.',recReady:'Film gotowy. Kliknij, żeby go zapisać.',toFinale:'Dalej: finał',
  replay:'Jeszcze raz od początku',png:'Zapisz kartę PNG',other:'Wklej inne dane',shareNote:'Na karcie do udostępnienia jest tylko tytuł i słowo roku. Reszta zostaje między nami.',
  link:{btn:'Utwórz krótki link',h:'Krótki link do Twoich kart',p1:'Zapiszę dane tych kart na serwerze i dostaniesz krótki adres. Każdy, kto ma ten adres, może odtworzyć Twoje karty. W adresie nie ma ani imienia, ani treści.',p2:d=>'Link działa '+d+' dni, potem dane są usuwane z serwera. Bez Twojej zgody nic nie jest wysyłane, a wersja lokalna działa dalej.',go:'Zapisz i utwórz link',busy:'Zapisuję…',retry:'Spróbuj ponownie',copy:'Kopiuj link',copied:'Skopiowano.',open:'Otwórz',until:t=>'Ważny do '+t+'.',done:'Gotowe.',data:'Kopiuj dane (JSON)',dataOk:'Dane skopiowane. Wklej je na stronie odtwarzacza.',dataManual:'Skopiuj dane z pola poniżej i wklej je na stronie odtwarzacza.',net:'Nie udało się połączyć z usługą zapisu. Nic nie zostało zapisane.',big:'Te dane są za duże na krótki link.',rate:'Za dużo zapisów z tego połączenia. Spróbuj za godzinę.',cap:'Usługa jest chwilowo przepełniona. Spróbuj później.',origin:'Ta strona nie ma zgody na zapis. Otwórz odtwarzacz na stronie głównej i wklej tam dane.',err:'Usługa odrzuciła zapis. Nic nie zostało zapisane.'},
  saved:'Zapisane.',cancelled:'Anulowane.',saveFail:'Nie udało się zapisać pliku.',myYear:y=>'MÓJ ROK '+y,msgAria:a=>'Animacja: znak asystenta '+a+' rysowany z krzywych, pod nim napisy z wiadomością. Pełny tekst jest w przycisku Cały list.',
  starAria:(l,g)=>'Gwiazda: '+l+(g?', grupa: '+g:''),
  gate:{ey:y=>'AI Friend Wrapped '+y,h:n=>n?n+', siadaj.':'Siadaj.',lead:'Mam dla Ciebie Twój rok. Z muzyką, z jajem i bez lania wody.',play:'Odpalamy',mute:'Bez dźwięku',nar:'Lektor czyta karty'},
  musOn:'Wycisz muzykę',musOff:'Włącz muzykę',narOn:'Wyłącz lektora',narOff:'Włącz lektora',held:'Pauza. Stuknij z prawej, żeby lecieć dalej.',btwH:n=>n===1?'Jedna taka akcja':n+' takie akcje',btw:{fail:'Wpadka',surprise:'Zaskoczenie',joke:'Nasz żart'},you:'Ty',btwN:i=>'Akcja '+i},
 en:{prev:'Previous card',next:'Next card',why:'How do we know?',close:'Close',autoOn:'Pause auto-advance',autoOff:'Turn on auto-advance',exit:'Back to start screen',
  scope:'Data scope',src:'source',kind:{fakt:'fact',interpretacja:'interpretation',metafora:'metaphor',możliwość:'possibility'},card:'Card',of:'of',
  ey:{open:y=>'Your '+y,stats:'Numbers from your export',universe:'Your universe',eras:'Your eras',rabbit:'The rabbit hole',remember:'Do you remember?',side:'Side quests',funny:'The funniest pattern',
   film:'Your year as a film',book:'Your year as a book',signature:'Your signature move',connect:'Unexpected connections',twist:'The plot twist',wins:'Small wins',powers:'Superpowers',futures:y=>'The multiverse of '+y,message:a=>'A message from '+a,finale:'Finale',between:'Between us'},
  word:'Word of the year',tapHint:'Tap the right side to continue.',
  conv:n=>n===1?'conversation':'conversations',days:n=>n===1?'active day':'active days',streak:n=>n===1?'day in a row':'days in a row',
  busiestM:m=>'The busiest month was '+MON.en[m-1]+'.',busiestH:hh=>'Most often around '+hh+':00.',monthsCap:'Activity by month',hoursCap:'Time of day',srcLine:x=>'Source: '+x,
  uniHint:'Tap a star to see where it came from.',rabbitDetail:'Detail',sigEx:'For example',flip:'Tap to flip',proof:'Proof',
  qNext:'Next question',qOk:'Nailed it.',qNo:'Close. The right answer is highlighted.',before:'Before',after:'After',
  doors:{strength:'Your natural strength',blend:'An unexpected blend',joy:'Pure joy'},doorHint:'Open a door. The choice is yours.',firstStep:'A small first step',
  msgFor:'A MESSAGE FOR YOU',pause:'Pause',resume:'Resume',skip:'Skip',again:'Replay',letter:'Full letter',letterClose:'Close letter',listen:'Listen',stop:'Stop',
  rec:'Record video',recing:s=>'Recording… '+s+' s',recDl:x=>'Download video ('+x+')',recNo:'This browser cannot record video.',recEmpty:'The recording came out empty.',recReady:'Video ready. Click to save it.',toFinale:'Next: finale',
  replay:'Watch again',png:'Save card as PNG',other:'Paste other data',shareNote:'The share card contains only the title and the word of the year.',
  link:{btn:'Create short link',h:'A short link to your cards',p1:'I will save the data of these cards on a server and you get a short address. Anyone who has the address can play your cards. The address contains neither your name nor any content.',p2:d=>'The link works for '+d+' days, then the data is deleted from the server. Nothing is sent without your consent, and the local version keeps working.',go:'Save and create link',busy:'Saving…',retry:'Try again',copy:'Copy link',copied:'Copied.',open:'Open',until:t=>'Valid until '+t+'.',done:'Done.',data:'Copy data (JSON)',dataOk:'Data copied. Paste it on the player page.',dataManual:'Copy the data from the box below and paste it on the player page.',net:'Could not reach the save service. Nothing was saved.',big:'This data is too large for a short link.',rate:'Too many saves from this connection. Try again in an hour.',cap:'The service is temporarily full. Try again later.',origin:'This page is not allowed to save. Open the player on the main page and paste the data there.',err:'The service rejected the save. Nothing was saved.'},
  saved:'Saved.',cancelled:'Cancelled.',saveFail:'Could not save the file.',myYear:y=>'MY '+y,msgAria:a=>'Animation: the '+a+' symbol drawn from curves, with the message as captions. The full text is under Full letter.',
  starAria:(l,g)=>'Star: '+l+(g?', group: '+g:''),qAuto:'Time! The right answer is lit.',
  gate:{ey:y=>'AI Friend Wrapped '+y,h:n=>n?n+', grab a seat.':'Grab a seat.',lead:'I have your year right here. With music, with jokes, no fluff.',play:'Let’s go',mute:'No sound',nar:'Narrator reads the cards'},
  musOn:'Mute music',musOff:'Play music',narOn:'Turn narrator off',narOff:'Turn narrator on',held:'Paused. Tap the right side to keep going.',btwH:n=>n===1?'One of those moments':n+' of those moments',btw:{fail:'Fail',surprise:'Surprise',joke:'Inside joke'},you:'You',btwN:i=>'Moment '+i}};

/* ---------- wczytywanie i normalizacja danych ---------- */
const WORLDS=['atlas','cosmos','lab','garden','archive','cinema'],KINDS={fakt:'fakt',fact:'fakt',interpretacja:'interpretacja',interpretation:'interpretacja',metafora:'metafora',metaphor:'metafora','możliwość':'możliwość',mozliwosc:'możliwość',possibility:'możliwość'};
const str=(x,n=140)=>{if(x==null)return'';if(typeof x==='object')return'';let t=String(x).replace(/\s+/g,' ').trim();if(t.length>n)t=t.slice(0,n-1).trimEnd()+'…';return t};
const arr=(x,n)=>Array.isArray(x)?x.filter(v=>v!=null).slice(0,n):[];
const num=x=>(typeof x==='number'&&isFinite(x))?x:(typeof x==='string'&&x.trim()!==''&&isFinite(+x))?+x:null;
const meta2=o=>({src:str(o&&o.src,90),kind:KINDS[String(o&&o.kind||'').toLowerCase()]||''});
class DataError extends Error{constructor(code,extra){super(code);this.code=code;this.extra=extra}}
function extract(raw){let t=String(raw||'').replace(/^﻿/,'').trim();if(!t)throw new DataError('empty');
 const fence=t.match(/```(?:json|JSON)?\s*([\s\S]*?)```/);if(fence&&fence[1].includes('{'))t=fence[1].trim();
 try{return JSON.parse(t)}catch(e){}
 const st=t.indexOf('{');if(st<0)throw new DataError('noobj');
 let d=0,inS=false,esc=false,end=-1;for(let i=st;i<t.length;i++){const c=t[i];if(inS){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')inS=false;continue}
  if(c==='"')inS=true;else if(c==='{')d++;else if(c==='}'){d--;if(d===0){end=i;break}}}
 if(end<0)throw new DataError('cut');
 const body=t.slice(st,end+1);
 try{return JSON.parse(body)}catch(e){try{return JSON.parse(body.replace(/,\s*([}\]])/g,'$1'))}catch(e2){const m=String(e.message).match(/position (\d+)/);throw new DataError('parse',m?+m[1]:null)}}}
function normalize(o){if(!o||typeof o!=='object'||Array.isArray(o))throw new DataError('noobj');
 if(o.kind!=null&&o.kind!=='ai-friend-wrapped')throw new DataError('kind');
 if(o.v!=null&&+o.v!==1)throw new DataError('ver');
 if(!o.meta||typeof o.meta!=='object'||!str(o.title))throw new DataError('fields');
 const M=o.meta,rl=String(M.lang||'pl').trim().toLowerCase().replace(/_/g,'-'),okL=/^[a-z]{2,3}(-[a-z0-9]{2,8})*$/.test(rl),lang=rl.startsWith('pl')||!okL?'pl':'en',say=okL?rl.split('-')[0]:lang,name=str(M.name,40),year=num(M.year)||2026;
 /* meta.lang: interfejs po polsku albo angielsku (inne języki dostają angielski), meta.say: język kart i lektora */
 const D={meta:{name,lang,say,year:Math.round(year),assistant:str(M.assistant,24)||(lang==='en'?'Your assistant':'Twój asystent'),form:str(M.form,10)||'neutral',scope:str(M.scope,220),depth:str(M.depth,10),tone:str(M.tone,80),demo:!!M.demo},
  title:str(o.title,80),word:str(o.word,32),how:str(o.how,320)};
 D.world=WORLDS.includes(o.world)?o.world:WORLDS[hash(name+D.title)%WORLDS.length];
 const hu=num(o.hue);D.hue=hu!=null?((Math.round(hu)%360)+360)%360:hash(name||D.title)%360;
 if(o.stats&&typeof o.stats==='object'){const S=o.stats,mm=arr(S.months,12).map(num),hh=arr(S.hours,24).map(num);
  const st={source:str(S.source,140),conversations:num(S.conversations),activeDays:num(S.activeDays),longestStreak:num(S.longestStreak),busiestMonth:num(S.busiestMonth),busiestHour:num(S.busiestHour),
   months:mm.length===12&&mm.every(v=>v!=null&&v>=0)?mm:null,hours:hh.length===24&&hh.every(v=>v!=null&&v>=0)?hh:null};
  if(st.busiestMonth!=null&&!(st.busiestMonth>=1&&st.busiestMonth<=12))st.busiestMonth=null;
  if(st.busiestHour!=null&&!(st.busiestHour>=0&&st.busiestHour<=23))st.busiestHour=null;
  if([st.conversations,st.activeDays,st.longestStreak,st.months,st.hours].some(v=>v!=null))D.stats=st}
 D.universe=arr(o.universe,14).map(u=>Object.assign({label:str(u&&u.label,32),weight:Math.min(1,Math.max(0,num(u&&u.weight)??.5)),group:str(u&&u.group,20)},meta2(u))).filter(u=>u.label);
 D.eras=arr(o.eras,5).map(e=>Object.assign({name:str(e&&e.name,48),when:str(e&&e.when,32),line:str(e&&e.line,160)},meta2(e))).filter(e=>e.name);
 if(o.rabbitHole&&str(o.rabbitHole.topic))D.rabbit=Object.assign({topic:str(o.rabbitHole.topic,48),line:str(o.rabbitHole.line,180),detail:str(o.rabbitHole.detail,140)},meta2(o.rabbitHole));
 D.side=arr(o.sideQuests,5).map(q=>Object.assign({title:str(q&&q.title,48),line:str(q&&q.line,140)},meta2(q))).filter(q=>q.title);
 D.wins=arr(o.smallWins,5).map(w=>Object.assign({win:str(w&&w.win,80),why:str(w&&w.why,140)},meta2(w))).filter(w=>w.win);
 if(o.signature&&str(o.signature.name))D.signature=Object.assign({name:str(o.signature.name,60),line:str(o.signature.line,180),example:str(o.signature.example,140)},meta2(o.signature));
 D.powers=arr(o.superpowers,4).map(p=>Object.assign({name:str(p&&p.name,40),proof:str(p&&p.proof,160)},meta2(p))).filter(p=>p.name);
 D.connect=arr(o.connections,3).map(c=>Object.assign({a:str(c&&c.a,28),b:str(c&&c.b,28),insight:str(c&&c.insight,160)},meta2(c))).filter(c=>c.a&&c.b);
 D.between=arr(o.betweenUs||o.between,3).map(b=>Object.assign({type:['fail','surprise','joke'].includes(b&&b.type)?b.type:'joke',title:str(b&&b.title,60),you:str(b&&b.you,150),me:str(b&&b.me,170),line:str(b&&b.line,160)},meta2(b))).filter(b=>b.title&&(b.you||b.me));
 if(o.plotTwist&&(str(o.plotTwist.before)||str(o.plotTwist.after)))D.twist=Object.assign({before:str(o.plotTwist.before,70),after:str(o.plotTwist.after,70),line:str(o.plotTwist.line,160)},meta2(o.plotTwist));
 D.remember=arr(o.remember,3).map(q=>{const opts=arr(q&&q.options,4).map(x=>str(x,70)).filter(Boolean),a=num(q&&q.answer);return Object.assign({q:str(q&&q.q,120),options:opts,answer:a!=null&&a>=0&&a<opts.length?Math.floor(a):-1,reveal:str(q&&q.reveal,160)},meta2(q))}).filter(q=>q.q&&q.options.length>=2&&q.answer>=0);
 if(o.poster&&str(o.poster.title))D.poster=Object.assign({format:o.poster.format==='book'?'book':'film',title:str(o.poster.title,48),tagline:str(o.poster.tagline,120),genre:str(o.poster.genre,40),credits:arr(o.poster.credits,4).map(x=>str(x,70)).filter(Boolean)},meta2(o.poster));
 if(o.funny&&str(o.funny.line))D.funny=Object.assign({title:str(o.funny.title,60),line:str(o.funny.line,180)},meta2(o.funny));
 const seen={};D.futures=arr(o.futures,3).map(f=>Object.assign({door:['strength','blend','joy'].includes(f&&f.door)?f.door:'',title:str(f&&f.title,60),why:str(f&&f.why,160),firstStep:str(f&&f.firstStep,160)},meta2(f))).filter(f=>f.title);
 ['strength','blend','joy'].forEach((k,i)=>{const f=D.futures.find(x=>x.door===k&&!seen[k]);if(f)seen[k]=1});D.futures.forEach((f,i)=>{if(!f.door)f.door=['strength','blend','joy'].find(k=>!seen[k]&&(seen[k]=1))||'joy'});
 if(o.message&&typeof o.message==='object'){const m=o.message,cb=arr(m.callbacks,3).map(x=>str(x,170)).filter(Boolean);
  const msg={hello:str(m.hello,120),callbacks:cb,insight:str(m.insight,200),closing:str(m.closing,170),ps:str(m.ps,170)};if(msg.hello||msg.insight||msg.closing||cb.length)D.message=msg}
 if(o.finale&&str(o.finale.line))D.finale={line:str(o.finale.line,200)};
 return D}
const ERR={empty:'Pole jest puste jak lodówka w poniedziałek rano. Wklej tu odpowiedź, którą zwrócił Zbieracz.',
 noobj:'Nie widzę tu żadnego obiektu { … }. Skopiuj całą odpowiedź czatu, razem z blokiem kodu.',
 cut:'JSON urywa się w połowie, jak serial przed finałem sezonu. Poproś czat: „Wypisz cały JSON jeszcze raz, w jednym bloku kodu”.',
 parse:p=>'Ten JSON potknął się'+(p!=null?' w okolicy znaku '+p:'')+'. Najczęściej to cudzysłów w środku tekstu albo ucięta odpowiedź. Poproś czat: „Popraw JSON tak, żeby był poprawny, i wypisz go w jednym bloku kodu”.',
 kind:'To JSON, ale z innej bajki: oczekuję "kind": "ai-friend-wrapped". Użyj Zbieracza z tej strony.',
 ver:'Ta wersja danych jest nowsza niż ta strona (oczekuję "v": 1). Poproś czat o format v1 ze Zbieracza.',
 fields:'Brakuje pól "meta" albo "title", a bez nich trudno nazwać Twój rok. Uruchom Zbieracza jeszcze raz.'};
function errText(e){const f=ERR[e&&e.code];return typeof f==='function'?f(e.extra):f||'Coś poszło nie tak przy czytaniu danych. Spróbuj wkleić je jeszcze raz.'}

/* ---------- stan globalny ---------- */
let D=null,T=I18N.pl,DECK=[],IDX=-1,CUR=null,AUTO=!RM,HELD=false,SHEET=false,INJ=false,PAL=null,STATE={},DL,TTS,GATE=false,GSTART=0,REV=0;
const SC=[];
function palette(){const hh=D.hue;PAL={a1:oklch(.82,.13,hh),a2:oklch(.82,.12,(hh+140)%360),a3:oklch(.82,.10,(hh+250)%360),ink:'#0E0F13',ink2:oklch(.19,.015,hh),paper:'#F3F1EA',muted:'#B4B3AB',tint:oklch(.22,.03,hh)};
 const r=document.documentElement.style;r.setProperty('--a1',PAL.a1);r.setProperty('--a2',PAL.a2);r.setProperty('--a3',PAL.a3);r.setProperty('--ink2',PAL.ink2);r.setProperty('--tint',PAL.tint)}
const ACC=i=>[PAL.a1,PAL.a2,PAL.a3][i%3];
async function useCap(n){try{if(window.claude&&typeof window.claude.use==='function')return await window.claude.use(n)}catch(e){}return null}
const inClaude=()=>!!(window.claude&&typeof window.claude.use==='function');
async function ensureDL(){if(DL===undefined)DL=await useCap('downloads');return DL}
async function ensureTTS(){if(TTS===undefined)TTS=await useCap('tts');return TTS}
async function saveFile(name,blob){
 if(inClaude()){const d=await ensureDL();if(!d){toast(T.saveFail);return}try{await d.save({filename:name,data:blob});toast(T.saved)}catch(e){toast(e&&e.code==='declined'?T.cancelled:T.saveFail)}return}
 try{const u=URL.createObjectURL(blob),a=h('a',{href:u,download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},5000);toast(T.saved)}catch(e){toast(T.saveFail)}}
const inFrame=()=>{try{return window.self!==window.top}catch(e){return true}};
/* w ramce (czat, Canvas) bez capability downloads pobieranie jest blokowane: wtedy nie pokazujemy przycisków */
const canSave=async()=>inClaude()?!!(await ensureDL()):!inFrame();

/* ---------- muzyka: 18 instrumentali z Suno, każdy w dwóch wariantach (a/b), grane na zmianę ---------- */
const TRK={open:'01',stats:'02',universe:'03',eras:'04',rabbit:'05',remember:'06',side:'07',funny:'08',poster:'09',signature:'10',connect:'11',twist:'12',wins:'13',powers:'14',futures:'15',between:'16',message:'17',finale:'18'};
/* tempo (b), pierwszy bit (t, s), który z pierwszych 4 bitów to „raz” (d), długość pętli (l, s): z analizy offline */
const BEATS={"01a":{"b":129.4,"t":0.461,"d":3,"l":44.513,"e":0.25,"p":0.29},"02a":{"b":94.08,"t":0.0,"d":2,"l":40.816,"e":0.25,"p":0.0},"03a":{"b":136.5,"t":0.003,"d":0,"l":42.198,"e":0.61,"p":0.0},"04a":{"b":132.0,"t":0.003,"d":0,"l":43.636,"e":0.85,"p":0.0},"05a":{"b":128.04,"t":0.006,"d":0,"l":44.986,"e":0.36,"p":0.41},"06a":{"b":140.0,"t":0.0,"d":0,"l":54.857,"e":0.94,"p":0.56},"07a":{"b":114.98,"t":0.0,"d":0,"l":50.096,"e":0.67,"p":1.0},"08a":{"b":129.34,"t":0.221,"d":3,"l":44.534,"e":0.79,"p":0.79},"09a":{"b":130.2,"t":0.003,"d":0,"l":44.24,"e":0.54,"p":0.52},"10a":{"b":90.58,"t":0.009,"d":0,"l":42.393,"e":0.0,"p":0.0},"11a":{"b":126.24,"t":0.003,"d":0,"l":45.627,"e":1.0,"p":0.4},"12a":{"b":118.74,"t":0.0,"d":1,"l":48.509,"e":0.45,"p":0.0},"13a":{"b":125.14,"t":0.473,"d":1,"l":46.028,"e":0.71,"p":0.66},"14a":{"b":143.68,"t":0.415,"d":1,"l":53.452,"e":0.58,"p":0.35},"15a":{"b":133.04,"t":0.104,"d":1,"l":43.295,"e":0.59,"p":0.44},"16a":{"b":118.64,"t":0.003,"d":3,"l":48.55,"e":0.92,"p":0.9},"17a":{"b":88.78,"t":0.421,"d":1,"l":43.253,"e":0.31,"p":0.0},"18a":{"b":132.28,"t":0.003,"d":0,"l":43.544,"e":0.56,"p":0.0}};
let VAR=0;
function tid(c){const n=TRK[c];if(!n)return'';const K=Object.keys(BEATS);if(!K.length)return n+'a';const v=(hash(c)+VAR)%2?'b':'a',o=v==='a'?'b':'a';
 if(BEATS[n+v])return n+v;if(BEATS[n+o])return n+o;K.sort();return K[(+n-1)%K.length]}
const AUD_CDN='https://cdn.jsdelivr.net/npm/ai-friend-wrapped@2/dist/audio/';
const AUD=window.__afwAudio||(/^localhost$|^127\.0\.0\.1$/.test(location.hostname)?'../dist/audio/':AUD_CDN);
const MUS={on:true,ok:false,ctx:null,bus:null,an:null,buf:null,prev:null,el:{},cur:'',lvl:0,raw:0,flux:0,slow:.4,amb:.4};
function musAttach(t){if(!MUS.ctx||t.g)return;try{const src=MUS.ctx.createMediaElementSource(t.a);t.g=MUS.ctx.createGain();t.g.gain.value=t.v;src.connect(t.g);t.g.connect(MUS.bus)}catch(e){t.g=null}}
function musInit(){if(MUS.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;MUS.ctx=new C();MUS.bus=MUS.ctx.createGain();MUS.an=MUS.ctx.createAnalyser();MUS.an.fftSize=1024;MUS.an.smoothingTimeConstant=.35;
 MUS.buf=new Uint8Array(MUS.an.frequencyBinCount);MUS.prev=new Uint8Array(MUS.an.frequencyBinCount);MUS.bus.connect(MUS.an);MUS.an.connect(MUS.ctx.destination);Object.values(MUS.el).forEach(musAttach)}catch(e){MUS.ctx=null}}
/* w artefakcie Claude media wolno brać tylko z data:/blob:, więc mp3 przychodzi jako skrypt z base64 (CDN skryptów jest dozwolony) */
function trkBlob(id,a){if(a.dataset.blob)return;a.dataset.blob='1';const sc=document.createElement('script');sc.async=true;sc.src=(/^https?:/.test(AUD)?AUD:AUD_CDN)+id+'.js';
 sc.onload=()=>{const A=window.__afwA||{},b64=A[id];if(!b64)return;try{const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);delete A[id];
  a.src=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}));a.load();if(MUS.cur===id&&MUS.on&&MUS.ok)musTo(id,true)}catch(e){}};document.head.appendChild(sc)}
function trk(id){let t=MUS.el[id];if(t)return t;const a=new Audio();a.preload='auto';a.loop=true;a.crossOrigin='anonymous';t={a,g:null,v:0,st:0};
 a.addEventListener('error',()=>{if(a.dataset.blob)return;if(!a.dataset.fb&&AUD!==AUD_CDN){a.dataset.fb='1';a.src=AUD_CDN+id+'.mp3';a.load();if(MUS.cur===id&&MUS.on&&MUS.ok)a.play().catch(()=>{});return}trkBlob(id,a)});
 if(inClaude())trkBlob(id,a);else a.src=AUD+id+'.mp3';MUS.el[id]=t;musAttach(t);return t}
function fade(t,to,sec){t.v=to;clearTimeout(t.st);
 if(t.g){const g=t.g.gain,n=MUS.ctx.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(to,n+sec)}
 else{const a=t.a,v0=a.volume,t0=performance.now();const st=now=>{if(t.v!==to)return;const k=clamp01((now-t0)/(sec*1000));try{a.volume=v0+(to-v0)*k}catch(e){}if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
 if(to===0)t.st=setTimeout(()=>{if(t.v===0)t.a.pause()},sec*1000+120)}
function musTo(id,restart){if(!id)return;const prev=MUS.cur;MUS.cur=id;if(!MUS.ok||!MUS.on)return;
 if(prev===id&&!restart){const t=trk(id);if(t.a.paused||t.v<1){t.a.play().catch(()=>{});fade(t,1,.6)}return}
 /* przenikanie na „raz”: nowy utwór startuje od swojego pierwszego mocnego bitu i wchodzi przez pół bitu, stary gaśnie przez cały bit */
 const m=BEATS[id],sb=60/((m&&m.b)||120);Object.entries(MUS.el).forEach(([k,t])=>{if(k!==id&&t.v>0)fade(t,0,sb)});const t=trk(id);try{t.a.currentTime=m?Math.max(0,m.t+m.d*60/m.b-.012):0}catch(e){}if(!t.g)try{t.a.volume=0}catch(e){}t.a.play().catch(()=>{});fade(t,1,sb*.5)}
function musStop(sec){Object.values(MUS.el).forEach(t=>{if(t.v>0)fade(t,0,sec||.6)})}
function musUnlock(){MUS.ok=true;musInit();try{if(MUS.ctx&&MUS.ctx.state==='suspended')MUS.ctx.resume()}catch(e){}if(MUS.on)musTo(MUS.cur,true);musBtn()}
function musToggle(){MUS.on=!MUS.on;if(MUS.on){if(!MUS.ok)musUnlock();else musTo(MUS.cur,false)}else musStop(.4);musBtn()}
function musBtn(){const b=$('#mutebtn');if(!b)return;b.setAttribute('aria-pressed',String(MUS.on));b.setAttribute('aria-label',MUS.on?T.musOn:T.musOff);b.title=MUS.on?T.musOn:T.musOff}
function duck(on){if(!MUS.bus)return;const g=MUS.bus.gain,n=MUS.ctx.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(on?.28:1,n+(on?.25:.8))}
/* poziom do pulsowania (względem średniej z ostatnich sekund) i „flux” basu do wykrywania uderzeń */
function lvl(){if(!MUS.an||!MUS.ok||!MUS.on){MUS.raw=0;MUS.flux=0;return MUS.lvl*=.9}const B=MUS.buf,pv=MUS.prev;MUS.an.getByteFrequencyData(B);
 let bass=0,mid=0,fl=0;for(let i=1;i<=4;i++)bass+=B[i];for(let i=5;i<=48;i++)mid+=B[i];for(let i=1;i<=10;i++){const d=B[i]-pv[i];if(d>0)fl+=d}pv.set(B);
 bass/=4*255;mid/=44*255;MUS.raw=bass;MUS.flux=fl/(10*255);const v=.65*bass+.35*mid;MUS.slow+=(v-MUS.slow)*.015;
 const dyn=clamp01(.32+(v-MUS.slow)*3.2);MUS.lvl+=(dyn-MUS.lvl)*(dyn>MUS.lvl?.5:.1);return MUS.lvl}
document.addEventListener('visibilitychange',()=>{if(!MUS.ok||!MUS.on)return;if(document.hidden)musStop(.3);else if(MUS.cur)musTo(MUS.cur,false)});

/* ---------- zegar muzyczny: pozycja w bitach z audio.currentTime (minus opóźnienie wyjścia), wygładzona; bez muzyki tempo wirtualne ---------- */
const CLK={b:120,pos:0,beat:0,d:0,nb:0,n:0,live:false,m:null};
function clkCue(id){const m=BEATS[id];CLK.live=false;CLK.m=null;CLK.b=m?m.b:120;CLK.d=m?m.d:0;CLK.pos=CLK.d-.002;CLK.beat=Math.floor(CLK.pos)}
function clkStep(dt){const t=MUS.ok&&MUS.on?MUS.el[MUS.cur]:null,m=BEATS[MUS.cur];let p;
 if(m&&t&&t.v>0&&!t.a.paused&&t.a.readyState>=3){const c=MUS.ctx,lat=c?(c.outputLatency||0)+(c.baseLatency||0):0,nb=Math.max(4,Math.round(m.l*m.b/60));p=(((t.a.currentTime-lat-m.t)*m.b/60)%nb+nb)%nb;
  if(CLK.live&&CLK.m===m){const q=(CLK.pos+dt*m.b/60)%nb;let e=p-q;if(e>nb/2)e-=nb;else if(e<-nb/2)e+=nb;if(Math.abs(e)<.25)p=((q+e*.12)%nb+nb)%nb}
  CLK.live=true;CLK.m=m;CLK.b=m.b;CLK.d=m.d;CLK.nb=nb}
 else{CLK.live=false;CLK.m=null;p=CLK.pos+dt*CLK.b/60;if(p>1e6)p-=1e6}
 CLK.pos=p;const bi=Math.floor(p);if(bi===CLK.beat)return 0;CLK.beat=bi;CLK.n++;return((bi-CLK.d)%4+4)%4===0?2:1}
const SPB=()=>60/(CLK.b||120);
/* opóźnienie d (s) przesunięte na najbliższy bit, który jeszcze nie minął */
function qd(d){if(RM)return d;const b=CLK.b||120,p=CLK.pos||0;return Math.max(0,(Math.ceil(p+d*b/60-.15)-p)*60/b)}
/* czas (s) do n-tego bitu od bieżącego (n=0: najbliższy bit, praktycznie „teraz” zaraz po zmianie karty) */
function beatAt(n){const b=CLK.b||120,p=CLK.pos||0;return Math.max(0,(Math.ceil(p-.01)+n-p)*60/b)}
/* montaż karty: land = za ile sekund kamera kończy ruch (pierwszy element treści ląduje najpóźniej wtedy); quiet = cofanie, karta od razu w stanie końcowym */
const CUE={land:0,quiet:false};

/* ---------- lektor: czyta karty (tts Claude albo głos przeglądarki), muzyka ścisza się pod głos ---------- */
const NAR={on:false,busy:false,api:null,ok:null,tok:0,q:[]};
async function narInit(){if(NAR.ok!==null)return NAR.ok;let t=null;try{t=inClaude()?await ensureTTS():null}catch(e){}
 if(t){NAR.api=t;NAR.ok=true;return true}if(!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined'){NAR.ok=false;return false}
 const lang=D?D.meta.say:'pl',has=()=>{try{return speechSynthesis.getVoices().some(v=>v.lang.toLowerCase().startsWith(lang))}catch(e){return false}};
 if(!has())await new Promise(r=>{const to=setTimeout(r,1800);try{speechSynthesis.addEventListener('voiceschanged',()=>{if(has()){clearTimeout(to);r()}})}catch(e){clearTimeout(to);r()}});NAR.ok=has();return NAR.ok}
const ttsLoc=l=>l==='pl'?'pl-PL':l==='en'?'en-US':l;
function narVoice(lang){try{const vs=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang));return vs.find(v=>/google|natural|neural|premium|enhanced/i.test(v.name))||vs[0]||null}catch(e){return null}}
function narStop(){NAR.tok++;NAR.q=[];if(NAR.busy){NAR.busy=false;duck(false)}try{if(NAR.api)NAR.api.stop().catch(()=>{});else if('speechSynthesis'in window)speechSynthesis.cancel()}catch(e){}}
function narSay(text,queue){text=String(text||'').replace(/\s+/g,' ').trim();if(!NAR.on||!text)return;if(queue&&NAR.busy){NAR.q.push(text);return}narStop();const tok=NAR.tok,lang=D.meta.say;NAR.busy=true;duck(true);
 const done=()=>{if(tok!==NAR.tok)return;NAR.busy=false;const nx=NAR.q.shift();if(nx){narSay(nx)}else duck(false)};
 try{if(NAR.api){NAR.api.speak([{text,language:lang}]).catch(()=>{}).finally(done)}
  else{const u=new SpeechSynthesisUtterance(text);u.lang=ttsLoc(lang);const v=narVoice(lang);if(v)u.voice=v;u.rate=1.05;u.onend=done;u.onerror=done;speechSynthesis.speak(u)}}catch(e){done()}
 setTimeout(()=>{if(tok===NAR.tok&&NAR.busy)done()},Math.max(9000,text.length*95))}
function narBtn(){const b=$('#narbtn');if(!b)return;b.hidden=!NAR.ok;b.setAttribute('aria-pressed',String(NAR.on));b.setAttribute('aria-label',NAR.on?T.narOn:T.narOff);b.title=NAR.on?T.narOn:T.narOff}
/* co czyta lektor: nagłówki i treść karty, bez podpowiedzi */
function sayOf(el){return $$('h1,h2,.h3,.lead,.topic,.funny-line,.fin-line,.tw-before,.tw-after,.sig-name,.txt,.qnote b,.qnote span,.word b,.pt b,.pt .tag',el).filter(x=>!x.closest('.info,.dpanel,.b,.mctl,.letter')).map(x=>x.textContent.trim()).filter(Boolean).join('. ').replace(/\.\s*\./g,'.')}
const wc=t=>String(t||'').trim().split(/\s+/).filter(Boolean).length;
const rt=(t,base=1.6,per=.3)=>base+wc(t)*per;

/* ---------- sygil osoby: krzywa Lissajous z hasha imienia, rośnie z każdą kartą ---------- */
function sigilPts(n=420){const hs=hash((D.meta.name||'')+D.meta.year+D.title),a=2+hs%3,b=a+1+((hs>>4)%2),dl=Math.PI/(2+((hs>>7)%3)),tw=((hs>>9)%100)/100*.5,P=[];
 for(let i=0;i<=n;i++){const t=TAU*i/n,x=Math.sin(a*t+dl)*(1-tw*.25*Math.cos(t)),y=Math.sin(b*t)*(1-tw*.25*Math.sin(2*t));P.push([x,y])}return P}
let SIGD='';function sigilD(){if(!SIGD){SIGD=sigilPts().map((p,i)=>(i?'L':'M')+p[0].toFixed(3)+' '+p[1].toFixed(3)).join('')}return SIGD}
function sigilSVG(cls){const svg=s('svg',{viewBox:'-1.25 -1.25 2.5 2.5',class:cls||'','aria-hidden':'true'});
 svg.append(s('path',{d:sigilD(),fill:'none',stroke:PAL.a2,'stroke-width':.012,opacity:.35}));
 const p=s('path',{d:sigilD(),fill:'none',stroke:PAL.a1,'stroke-width':.026,'stroke-linecap':'round','stroke-linejoin':'round','data-draw':''});svg.append(p);return svg}
function updMini(){const svg=$('#mini');if(!svg.firstChild){svg.append(s('path',{d:sigilD(),fill:'none',stroke:'rgba(243,241,234,.18)','stroke-width':.11}));svg.append(s('path',{id:'minip',d:sigilD(),fill:'none',stroke:PAL.a1,'stroke-width':.16,'stroke-linecap':'round',pathLength:1000,'stroke-dasharray':1000}))}
 const f=DECK.length>1?IDX/(DECK.length-1):1;$('#minip').style.strokeDashoffset=String(1000*(1-Math.max(.06,f)));$('#minip').style.transition=RM?'none':'stroke-dashoffset 1s ease'}

/* ---------- tło: jeden świat, motyw ewoluuje z postępem (prog 0..1) ---------- */
const BG={prog:0,target:0,raf:0};
function drawWorld(c,w,hh,world,prog,seed){const r=rng(seed),P=PAL;c.clearRect(0,0,w,hh);c.lineCap='round';
 const k=w/720;prog=.5;/* kształt świata stały przez całą talię: kamera go filmuje, nie przerabia */try{c.filter='blur('+(0.7*k).toFixed(2)+'px)'}catch(e){}
 if(world==='atlas'){const C=[[r()*w,r()*hh*.5],[r()*w,hh*.5+r()*hh*.5],[w*(.3+r()*.4),hh*(.3+r()*.4)]];
  C.forEach((cc,ci)=>{const ph=r()*TAU,ph2=r()*TAU,n=12;for(let i=1;i<=n;i++){const R=i*40*k;c.beginPath();
   for(let j=0;j<=96;j++){const th=TAU*j/96,rr=R*(1+.10*Math.sin(3*th+ph+prog*1.4)+.06*Math.sin(5*th+ph2)+.03*Math.sin(9*th+i));const x=cc[0]+rr*Math.cos(th),y=cc[1]+rr*Math.sin(th);j?c.lineTo(x,y):c.moveTo(x,y)}
   const hi=i%5===0;c.strokeStyle=hi?ACC(ci):P.paper;c.globalAlpha=hi?.12:.035;c.lineWidth=(hi?1.6:1.1)*k;c.stroke()}});}
 else if(world==='cosmos'){for(let i=0;i<190;i++){const x=r()*w,y=r()*hh,z=r();c.globalAlpha=.05+z*.18;c.fillStyle=z>.93?P.a1:P.paper;c.beginPath();c.arc(x,y,(.6+z*1.6)*k,0,TAU);c.fill()}
  const cx=w*(.2+r()*.6),cy=hh*(.62+r()*.2);for(let i=0;i<6;i++){const rx=(90+i*62)*k,ry=rx*(.32+r()*.1),rot=-.35+r()*.2;c.globalAlpha=i===2?.12:.035;c.strokeStyle=i===2?P.a2:P.paper;c.lineWidth=k;c.beginPath();c.ellipse(cx,cy,rx,ry,rot,0,TAU);c.stroke();
   const a=r()*TAU+prog*TAU*(.4+i*.12),px=cx+rx*Math.cos(a)*Math.cos(rot)-ry*Math.sin(a)*Math.sin(rot),py=cy+rx*Math.cos(a)*Math.sin(rot)+ry*Math.sin(a)*Math.cos(rot);c.globalAlpha=.22;c.fillStyle=ACC(i);c.beginPath();c.arc(px,py,(3+i*.6)*k,0,TAU);c.fill()}}
 else if(world==='lab'){c.strokeStyle=P.paper;c.lineWidth=k;c.globalAlpha=.03;const g=36*k;for(let x=0;x<w;x+=g){c.beginPath();c.moveTo(x,0);c.lineTo(x,hh);c.stroke()}for(let y=0;y<hh;y+=g){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
  for(let i=0;i<4;i++){const y0=hh*(.16+i*.22),f=.008+r()*.01,ph=r()*TAU;c.beginPath();for(let x=0;x<=w;x+=4){const y=y0+Math.sin(x*f/k+ph+prog*3)*(18+i*8)*k*Math.sin(x/w*Math.PI);x?c.lineTo(x,y):c.moveTo(x,y)}c.globalAlpha=.12;c.strokeStyle=ACC(i);c.lineWidth=1.6*k;c.stroke()}}
 else if(world==='garden'){const cx=w*(.7+r()*.2),cy=hh*(.78+r()*.12),n=Math.round(140+prog*420),GA=137.508*Math.PI/180;for(let i=1;i<n;i++){const rr=Math.sqrt(i)*15*k,a=i*GA,x=cx+rr*Math.cos(a),y=cy+rr*Math.sin(a);if(x<-20||x>w+20||y<-20||y>hh+20)continue;c.globalAlpha=.04+.1*(1-i/n);c.fillStyle=ACC(i%7===0?1:i%11===0?2:0);c.beginPath();c.arc(x,y,(1.2+2.6*(i/n))*k,0,TAU);c.fill()}
  for(let j=0;j<5;j++){let x=r()*w,y=hh+10;c.beginPath();c.moveTo(x,y);const L=(220+r()*300)*k*(.6+prog*.6);for(let s2=0;s2<L;s2+=8*k){x+=Math.sin(s2*.01/k+j)*2.2*k;y-=8*k;c.lineTo(x,y)}c.globalAlpha=.1;c.strokeStyle=P.a2;c.lineWidth=1.4*k;c.stroke()}}
 else if(world==='archive'){c.strokeStyle=P.paper;c.lineWidth=k;for(let y=60*k;y<hh;y+=30*k){c.globalAlpha=.03;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.globalAlpha=.12;c.strokeStyle=P.a2;c.beginPath();c.moveTo(70*k,0);c.lineTo(70*k,hh);c.stroke();
  const n=3+Math.round(prog*5);for(let i=0;i<n;i++){const x=(120+r()*480)*k,y=r()*hh,R=(40+r()*50)*k;c.save();c.translate(x,y);c.rotate(r()*TAU);c.globalAlpha=.1;c.strokeStyle=ACC(i);c.lineWidth=2*k;c.setLineDash([6*k,5*k]);c.beginPath();c.arc(0,0,R,0,TAU);c.stroke();c.setLineDash([]);c.beginPath();c.arc(0,0,R*.72,0,TAU);c.stroke();c.restore()}}
 else{/* cinema */const bw=46*k;c.fillStyle=P.paper;for(const x0 of[0,w-bw]){c.globalAlpha=.03;c.fillRect(x0,0,bw,hh);c.globalAlpha=.9;c.fillStyle='#0E0F13';for(let y=10*k;y<hh;y+=34*k){c.beginPath();c.roundRect?c.roundRect(x0+12*k,y,22*k,16*k,4*k):c.rect(x0+12*k,y,22*k,16*k);c.fill()}c.fillStyle=P.paper}
  const a=-.25+prog*.5,gx=w/2+Math.sin(a)*w*.5,gr=c.createLinearGradient(w/2,0,gx,hh);gr.addColorStop(0,P.a1);gr.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=.07;c.fillStyle=gr;c.beginPath();c.moveTo(w/2-20*k,0);c.lineTo(w/2+20*k,0);c.lineTo(gx+w*.35,hh);c.lineTo(gx-w*.35,hh);c.closePath();c.fill();
  for(let i=0;i<120;i++){c.globalAlpha=.04+r()*.06;c.fillStyle=P.paper;c.fillRect(r()*w,r()*hh,1.4*k,1.4*k)}}
 c.globalAlpha=1;try{c.filter='none'}catch(e){}}
function bgSize(){const cv=$('#bg'),dpr=Math.min(2,window.devicePixelRatio||1),w=Math.round((cv.clientWidth||513)*dpr),hh=Math.round((cv.clientHeight||880)*dpr);if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}return[w,hh]}
function bgDraw(){if(!D)return;const[w,hh]=bgSize();drawWorld($('#bg').getContext('2d'),w,hh,D.world,BG.prog,hash(D.title+D.world))}
/* świat ma stały kształt; postęp zapamiętany tylko dla porządku (rysowanie raz: start talii i zmiana rozmiaru) */
function bgTo(p){BG.target=BG.prog=p}

/* ---------- kamera: jedna dla całej sceny ----------
   Warstwy stoją na stałych głębokościach za płaszczyzną karty (px, ta sama soczewka co CSS --cam, punkt zbiegu --vpy):
   świat linii najdalej, chmury płynu, bokeh (każda plama na swojej głębokości), karta (0), UI nieruchome.
   Zmiana karty = jeden ruch kamery przez całkowitą liczbę bitów od „raz” (3, przy szybkim tempie 4): kamera pochyla się w przód i w bok
   i wraca do spoczynku razem z lądowaniem karty (w spoczynku nic nie dryfuje). Stara karta mija kamerę i traci ostrość,
   nowa wyłania się z głębi i łapie ostrość (rack focus, najwyżej 6 px). */
const CSSV=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n));
const CAMP=CSSV('--cam')||1000,VPY=(CSSV('--vpy')||46)/100,DEP={bg:4200,fl:2200},STEPX=34,STEPZ=150;
const CAM={x:0,z:0,fx:0,fz:0,tx:0,tz:0,t:0,T:1,k:1,on:false,E:null,L:[]};
/* obrót sceny w bitach: jeden obrót chmur na ROT.per bitów; tempo wygładzone, więc zmiana utworu nie szarpie */
const ROT={b:0,bpm:120,per:512,sg:1};
const LY={};const ly=id=>LY[id]||(LY[id]=$('#'+id));
/* jasność świata (warstw za kartą): pod listem przygaszona, zmiany płynnie przez 4 bity */
const WD={v:1,v0:1,to:1,t:1,T:1};
function wdTo(v){if(RM){WD.v=WD.to=v;wdPut();return}WD.v0=WD.v;WD.to=v;WD.t=0;WD.T=Math.max(.5,4*SPB())}
function wdPut(){const o=WD.v.toFixed(3);['bg','fl','fx'].forEach(id=>{const n=ly(id);if(n&&n.style.opacity!==o)n.style.opacity=o})}
function wdStep(dt){if(WD.t>=WD.T)return;WD.t=Math.min(WD.T,WD.t+dt);WD.v=lerp(WD.v0,WD.to,ssin(WD.t/WD.T));wdPut()}
function camReset(){Object.assign(CAM,{x:0,z:0,fx:0,fz:0,tx:0,tz:0,t:0,k:1,on:false,E:null,L:[],dir:1})}
const BLUR=6;
/* dynamika utworu karty i: k = 0 (spokojny) .. 1 (mocny), z energii e i uderzenia p (beats.json) */
function trkOf(i){const c=DECK[i];return c?BEATS[tid(c.id)]:null}
function drive(i){const m=trkOf(i);return m?clamp01(.55*(m.e!=null?m.e:.5)+.45*(m.p!=null?m.p:.5)):.5}
/* odsłonięcie nowej karty w całkowitej liczbie bitów nowego tempa: mocny utwór 2 bity, średni 3, spokojny 4 (jeśli mieści się w ~2,8 s) */
function revBeats(k,sb){return k>.66?2:k<.33&&4*sb<=2.8?4:3}
function camT(){return revBeats(.5,SPB())*SPB()}
function camState(E){const k=clamp01(E.t/E.T),m=1-(E.k>.66?eo(k):ezCam(k)),A=E.A||1;
 return E.vel?{x:E.dir*STEPX*A*m,z:-E.dir*STEPZ*A*m,o:eo(clamp01(k/.3)),b:BLUR*(1-eo(clamp01(k/.75)))}:{x:E.dir*STEPX*m,z:-E.dir*STEPZ*m,o:eo(clamp01((k-.3)/.5)),b:BLUR*(1-eo(clamp01((k-.3)/.7)))}}
function camHump(T,dir,k){const c=CAM;c.fx=c.x;c.fz=c.z;c.dir=dir;c.t=0;c.T=T;c.k=0;c.on=true;c.A=.45+.75*k;c.sharp=k>.66}
/* stara karta odjeżdża w czasie dojazdu zasłony (cała przed „raz”) */
function camLeave(el,dir,T,k){if(!el)return;const c=CAM,from=c.E&&c.E.el===el?camState(c.E):{x:0,z:0,o:1,b:0};if(c.E&&c.E.el===el)c.E=null;
 c.L=c.L.filter(l=>l.el!==el);c.L.push({el,t:0,T,dir,s:from,full:true,A:1+.8*k});el.style.willChange='transform,opacity,filter';el.style.pointerEvents='none'}
function camGo(oldEl,el,dir,T,k,vel){const c=CAM,from=c.E&&c.E.el===oldEl?camState(c.E):{x:0,z:0,o:1,b:0};T=T||camT();k=k==null?.5:k;
 if(oldEl){c.L=c.L.filter(l=>l.el!==oldEl);c.L.push({el:oldEl,t:0,T,dir,s:from})}
 c.E={el,t:0,T,dir,k,vel:!!vel,A:1+.6*k};if(!vel||!c.on)camHump(T,dir,k);
 [oldEl,el].forEach(n=>{if(n)n.style.willChange='transform,opacity,filter'});camCards(0);return T}
function camPut(n,x,z,o,b){n.style.transform='translate3d('+x.toFixed(2)+'px,0,'+z.toFixed(2)+'px)';n.style.opacity=o.toFixed(3);n.style.filter=b>.05?'blur('+b.toFixed(2)+'px)':'none'}
/* karty: stara gaśnie i traci ostrość przez ~2 bity (zachodzi na pierwsze wejście nowej, które jest na bicie 1), nowa pojawia się od 0,3 ruchu i łapie ostrość do końca */
function camCards(dt){const c=CAM;
 c.L=c.L.filter(l=>{l.t+=dt;const k=clamp01(l.t/l.T),e=l.full?ezIn(k):ezCam(k),q=l.full?k:clamp01(k/.68),A=l.A||1;if(q>=1){l.el.remove();return false}
  camPut(l.el,l.s.x-l.dir*STEPX*A*e,l.s.z+l.dir*STEPZ*A*e,l.s.o*(1-ssin(q)),l.s.b+(BLUR-l.s.b)*ezIn(q));return true});
 const E=c.E;if(E){E.t+=dt;if(E.t>=E.T){const n=E.el;n.style.transform=n.style.opacity=n.style.filter=n.style.willChange='';c.E=null}else{const q=camState(E);camPut(E.el,q.x,q.z,q.o,q.b)}}}
/* warstwy tła: przesunięcie i skala z tej samej projekcji co karta; chmury obracają się powoli, świat linii tylko lekko się kołysze */
function camLayers(){const f=d=>CAMP/(CAMP+d-CAM.z),g=d=>CAMP/(CAMP+d),fb=f(DEP.bg),ff=f(DEP.fl),th=RM?0:ROT.b*TAU/ROT.per*ROT.sg,sw=RM?0:.6*Math.sin(ROT.b*TAU/256);
 ly('bg').style.transform='translate3d('+(-CAM.x*fb).toFixed(2)+'px,0,0) scale('+(fb/g(DEP.bg)).toFixed(5)+') rotate('+sw.toFixed(3)+'deg)';
 ly('fl').style.transform='translate3d('+(-CAM.x*ff).toFixed(2)+'px,0,0) scale('+(ff/g(DEP.fl)).toFixed(5)+') rotate('+th.toFixed(5)+'rad)'}
/* tor kamery: jeden łuk (sin²) w przód i w bok, z powrotem do zera na końcu ruchu; przerwany ruch startuje z bieżącego położenia */
function camStep(dt){const c=CAM;if(c.on){c.t+=dt;c.k=clamp01(c.t/c.T);const e=ezCam(c.k),hb=Math.sin(Math.PI*e),A=c.A||.6;c.x=c.fx*(1-e)+c.dir*STEPX*A*hb*hb;c.z=c.fz*(1-e)+c.dir*STEPZ*A*hb*hb;if(c.k>=1){c.on=false;c.x=c.z=0}}
 camCards(dt);camLayers()}

/* ---------- zasłona przejścia: jedna rodzina — pas ciemnego, zabarwionego światła przelatuje przez cały kadr w kierunku ruchu kamery;
   kształt krawędzi i faktura zależą od tematu karty docelowej (gwiazdy, taśma, spirala, kurtyna, drzwi, kartka, sygil).
   Dojazd kończy się pełnym zakryciem dokładnie na „raz” nowego utworu (tam zmienia się karta i rusza muzyka), potem odsłonięcie
   w całkowitej liczbie bitów nowego tempa. Siła, długość i krzywa z dynamiki następnego utworu. ---------- */
const VE={ph:'idle',t:0,tt:0,L:0,Ro:0,c:0,c0:0,to:-1,dir:1,v:'flow',k:.5,col:'#888888',seed:1,shape:'in',x:null,w:0,h:0,W:450,H:800,K:.5};
const VTH={universe:'stars',eras:'tape',rabbit:'spiral',poster:'curtain',futures:'doors',message:'paper',finale:'sigil'},VSYM={spiral:1,sigil:1,curtain:1,doors:1};
const mixC=(a,b,t)=>{const A=rgbOf(a),B=rgbOf(b);return'rgb('+A.map((v,i)=>Math.round((v+(B[i]-v)*t)*255)).join(',')+')'};
function veilSize(){const cv=$('#veil'),fr=$('#frame');if(!cv)return;VE.W=fr.clientWidth||450;VE.H=fr.clientHeight||800;const w=Math.round(VE.W*VE.K),hh=Math.round(VE.H*VE.K);if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}VE.w=w;VE.h=hh;VE.x=cv.getContext('2d')}
function leadFor(i,sb){return Math.min(.7,Math.max(.2,(drive(i)>.6?.5:1)*sb))}
function veilShow(on){const cv=$('#veil');if(cv)cv.style.visibility=on?'visible':'hidden'}
function veilStart(i,L,dir){if(!VE.x)veilSize();const c=DECK[i];VE.to=i;VE.dir=dir;VE.k=drive(i);VE.v=VTH[c.id]||'flow';VE.col=ACC(i);VE.seed=hash(c.id+D.title);
 if(VE.ph==='out'){VE.c0=VE.c;if(!VSYM[VE.v])VE.shape='out'}else{VE.c0=0;VE.shape='in';VE.tt=0}VE.ph='in';VE.t=0;VE.L=L;veilShow(true)}
function veilStep(dt){if(VE.ph==='idle')return;VE.t+=dt;VE.tt+=dt;const k=VE.k;
 if(VE.ph==='in'){const u=clamp01(VE.t/VE.L);VE.c=VE.c0+(1-VE.c0)*(k>.6?Math.pow(u,2.2):ssin(u));veilDraw();if(u>=1){VE.c=1;VE.ph='peak';go(VE.to,{veil:true});return true}return false}
 if(VE.ph==='out'){const u=clamp01(VE.t/VE.Ro);VE.c=1-(k>.6?1-Math.pow(1-u,3):ssin(u));veilDraw();if(u>=1){VE.ph='idle';VE.c=0;VE.x.setTransform(1,0,0,1,0,0);VE.x.clearRect(0,0,VE.w,VE.h);veilShow(false)}}}
function veilOff(){VE.ph='idle';VE.c=0;if(VE.x){VE.x.setTransform(1,0,0,1,0,0);VE.x.clearRect(0,0,VE.w,VE.h)}veilShow(false)}
function veilDraw(){const x=VE.x,W=VE.W,H=VE.H,c=VE.c,K=VE.K,col=VE.col,P=PAL,t=VE.tt,v=VE.v,sh=VSYM[v]?'in':VE.shape;if(!x)return;
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,VE.w,VE.h);if(c<=.001)return;x.setTransform(K,0,0,K,0,0);x.lineCap='round';x.lineJoin='round';
 const base=mixC(P.ink,col,.17),deep=mixC(P.ink,col,.07),R=()=>rng(VE.seed);
 const glow=(path,cl,a)=>{x.save();x.strokeStyle=cl||col;[[34,.05],[14,.1],[2.4,.36]].forEach(([lw,al])=>{x.globalAlpha=al*(a==null?1:a);x.lineWidth=lw;path();x.stroke()});x.restore()};
 if(VE.dir<0&&!VSYM[v]&&v!=='paper'){x.translate(W,0);x.scale(-1,1)}
 if(v==='paper'){/* kartka: wjeżdża od dołu, lekko skośna, i odjeżdża w górę */
  const Y=sh==='in'?lerp(H+70,-70,c):lerp(-70,H+70,c),ey=xx=>Y+(xx-W/2)*.08,line=()=>{x.beginPath();x.moveTo(-10,ey(-10));x.lineTo(W+10,ey(W+10))};
  x.save();line();if(sh==='in'){x.lineTo(W+10,H+80);x.lineTo(-10,H+80)}else{x.lineTo(W+10,-80);x.lineTo(-10,-80)}x.closePath();x.clip();
  x.fillStyle=mixC(P.ink,P.paper,.13);x.fillRect(-10,-80,W+20,H+160);x.strokeStyle=P.paper;x.lineWidth=1;x.globalAlpha=.06;for(let yy=Y%34-34;yy<H+40;yy+=34){x.beginPath();x.moveTo(0,yy);x.lineTo(W,yy+W*.08);x.stroke()}
  x.globalAlpha=.16;x.strokeStyle=col;x.beginPath();x.moveTo(58,-80);x.lineTo(58,H+80);x.stroke();x.restore();glow(line,P.paper,.7);return}
 if(v==='curtain'||v==='doors'){/* dwa skrzydła z boków do środka i z powrotem */
  const Wl=c*(W/2+26),cur=v==='curtain';
  for(const sd of[0,1]){const x0=sd?W-Wl:-10,x1=sd?W+10:Wl;x.save();x.beginPath();x.rect(x0,-10,x1-x0,H+20);x.clip();x.fillStyle=cur?mixC(P.ink,col,.22):base;x.fillRect(x0,-10,x1-x0,H+20);
   if(cur){/* fałdy: miękkie, sinusoidalne cieniowanie poziome, przesuwa się z krawędzią skrzydła */const g=x.createLinearGradient(x0,0,x1,0),nf=9,ph=(sd?-1:1)*Wl/44;for(let j=0;j<=36;j++){const u=j/36,f=.5+.5*Math.sin(u*nf*TAU+ph);g.addColorStop(u,'rgba(0,0,0,'+(.04+.26*f).toFixed(3)+')')}x.fillStyle=g;x.fillRect(x0,-10,x1-x0,H+20)}
   else{x.strokeStyle=P.paper;x.globalAlpha=.08;x.lineWidth=1.2;const ix=sd?W-Wl+18:Wl-(W/2+26)+18;x.strokeRect(ix,26,W/2-10,H-52);x.globalAlpha=.45;x.fillStyle=col;x.beginPath();x.arc(sd?W-Wl+16:Wl-16,H*.52,4,0,TAU);x.fill();x.globalAlpha=1}
   x.restore();glow(()=>{x.beginPath();const ex=sd?W-Wl:Wl;x.moveTo(ex,-10);x.lineTo(ex,H+10)},col,.8)}
  if(!cur&&c>.9){x.globalAlpha=.4*ssin((c-.9)/.1);x.fillStyle=col;x.fillRect(W/2-1,0,2,H);x.globalAlpha=1}return}
 if(v==='spiral'||v==='sigil'){/* przesłona irysowa ze środka kadru (punkt zbiegu): spirala w głąb albo sygil */
  const cx=W/2,cy=H*VPY,Rm=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))+40,R0=lerp(Rm,-30,c),N=96,sp=v==='spiral',hole=[];
  for(let j=0;j<N;j++){const th=TAU*j/N,rr=Math.max(0,R0*(sp?1+.2*Math.sin(3*th-t*2.2-c*4):1));hole.push([cx+rr*Math.cos(th),cy+rr*Math.sin(th)])}
  const hp=()=>{x.beginPath();hole.forEach(([a,b],j)=>j?x.lineTo(a,b):x.moveTo(a,b));x.closePath()};
  x.save();x.beginPath();x.rect(-10,-10,W+20,H+20);hole.slice().reverse().forEach(([a,b],j)=>j?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.clip('evenodd');
  const g=x.createRadialGradient(cx,cy,0,cx,cy,Rm);g.addColorStop(0,deep);g.addColorStop(1,base);x.fillStyle=g;x.fillRect(-10,-10,W+20,H+20);
  if(sp){x.strokeStyle=col;x.globalAlpha=.13;x.lineWidth=2;x.beginPath();for(let j=0;j<=420;j++){const a=j/420*TAU*5-t*1.6,rr=8+j/420*Rm;j?x.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a)):x.moveTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a))}x.stroke()}
  else{const P2=sigilPts(240),sc=Math.min(W,H)*.26,ga=.38*ssin(clamp01((c-.55)/.45));if(ga>0){x.globalAlpha=ga;x.strokeStyle=col;x.lineWidth=2.2;x.beginPath();P2.forEach((q,j)=>{const a=cx+q[0]*sc,b=cy+q[1]*sc;j?x.lineTo(a,b):x.moveTo(a,b)});x.stroke()}}
  x.restore();if(R0>2)glow(hp,col,.9);return}
 /* liniowe: przepływ (domyślnie), gwiazdy, taśma */
 const X=sh==='in'?lerp(W+80,-80,c):lerp(-80,W+80,c),wob=v==='flow'?1:.2,ph=VE.seed%100*.07+t*.7,ex=y=>X+wob*(24*Math.sin(y*.011+ph)+11*Math.sin(y*.029+ph*1.7)),N=26,E=[];
 for(let j=0;j<=N;j++){const y=-20+(H+40)*j/N;E.push([ex(y),y])}
 const line=()=>{x.beginPath();E.forEach(([a,b],j)=>j?x.lineTo(a,b):x.moveTo(a,b))};
 x.save();line();if(sh==='in'){x.lineTo(W+90,H+20);x.lineTo(W+90,-20)}else{x.lineTo(-90,H+20);x.lineTo(-90,-20)}x.closePath();x.clip();
 const g=x.createLinearGradient(X,0,sh==='in'?X+W*.8:X-W*.8,0);g.addColorStop(0,base);g.addColorStop(1,deep);x.fillStyle=g;x.fillRect(-90,-20,W+180,H+40);
 if(v==='stars'){const r=R();x.strokeStyle=P.paper;for(let i=0;i<64;i++){const yy=r()*H,spd=.5+r()*.8,len=50+r()*(90+140*VE.k),ww=W*1.6,xx=((r()*ww-t*spd*(260+380*VE.k))%ww+ww)%ww-W*.3,al=.08+.18*r();x.globalAlpha=al;x.lineWidth=.8+r()*1.3;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+len,yy);x.stroke()}x.globalAlpha=1}
 if(v==='tape'){const sw=56,s0=sh==='in'?0:-sw;x.fillStyle='rgba(8,9,12,.82)';x.beginPath();E.forEach(([a,b],j)=>j?x.lineTo(a+s0,b):x.moveTo(a+s0,b));for(let j=N;j>=0;j--)x.lineTo(E[j][0]+s0+sw,E[j][1]);x.closePath();x.fill();
  x.fillStyle=P.paper;x.globalAlpha=.32;const off=(t*160)%24;for(let yy=-24+off;yy<H+24;yy+=24){const bx=ex(yy)+s0;x.fillRect(bx+7,yy,8,12);x.fillRect(bx+sw-15,yy,8,12)}
  x.globalAlpha=.07;x.strokeStyle=P.paper;x.lineWidth=1.5;const o2=(t*90)%150;for(let yy=-150+o2;yy<H+150;yy+=150){x.beginPath();x.moveTo(-90,yy);x.lineTo(W+90,yy);x.stroke()}x.globalAlpha=1}
 x.restore();glow(line,col,1)}
/* nawigacja: w ruchu zasłona dojeżdża i dopiero na pełnym zakryciu zmienia się karta (i rusza utwór od „raz”); z ograniczonym ruchem od razu cięcie */
function nav(i,o){if(!DECK.length)return;i=Math.max(0,Math.min(DECK.length-1,i));if(RM||GATE||!CUR||!$('#veil')){go(i,o);return}
 if(VE.ph==='in'||VE.ph==='peak'){VE.to=i;return}if(CUR.i===i)return;const dir=i>=CUR.i?1:-1,k=drive(i),L=o&&o.lead!=null?Math.max(.12,o.lead):leadFor(i,SPB());
 closeSheet();camLeave(CUR.el,dir,L,k);camHump(L+revBeats(k,60/((trkOf(i)||{}).b||120))*60/((trkOf(i)||{}).b||120),dir,k);veilStart(i,L,dir)}
function navBy(d){nav((VE.ph==='in'||VE.ph==='peak'?VE.to:IDX)+d)}
/* punkt zbiegu dla obiektów 3D w karcie (drzwi, karty supermocy): środek kadru przeliczony na układ obiektu, czyli ta sama kamera */
function vpAt(n){const sc=n&&n.closest('.sc');if(!sc)return;let x=0,y=0,e=n;while(e&&e!==sc){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}const dk=n.closest('.deck');if(dk)x-=dk.scrollLeft;
 n.style.perspectiveOrigin=(sc.clientWidth/2-x).toFixed(0)+'px '+(sc.clientHeight*VPY+sc.scrollTop-y).toFixed(0)+'px'}

/* ---------- bokeh: kilkanaście dużych, miękkich plam poza ostrością; krążą bardzo wolno razem ze sceną, paralaksa wg głębokości ---------- */
const FX={p:[],w:0,h:0,k:.5,W:450,H:800,spr:[],drawn:false};
function fxSize(){const cv=$('#fx'),fr=$('#frame');FX.W=fr.clientWidth||450;FX.H=fr.clientHeight||800;const w=Math.round(FX.W*FX.k),hh=Math.round(FX.H*FX.k);if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}FX.w=w;FX.h=hh;FX.drawn=false}
/* plama: prawie płaski krążek, odrobinę jaśniejszy brzeg, miękka krawędź (jak przysłona poza ostrością) */
function fxSprite(col){const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2),q=rgbOf(col).map(v=>Math.round(v*255)).join(',');
 [[0,1],[.45,.92],[.75,.5],[1,0]].forEach(([o,a])=>g.addColorStop(o,'rgba('+q+','+a+')'));x.fillStyle=g;x.fillRect(0,0,n,n);return c}
function fxSeed(){fxSize();const r=rng(hash(D.title+'bokeh')),n=Math.round(Math.min(7,Math.max(5,FX.W*FX.H/60000)));FX.spr=[PAL.a1,PAL.a2,PAL.a3,PAL.paper].map(fxSprite);FX.p=[];
 for(let i=0;i<n;i++){const z=r(),d=300+z*z*2900;FX.p.push({a:r()*TAU,rho:60+Math.sqrt(r())*Math.hypot(FX.W,FX.H)*.42,ry:1.1+r()*.35,d,R:120+r()*140,o:.03+r()*.02,c:i%6===5?3:i%3,w:.35+r()*.25,ph:r()*TAU,pw:.6+r()*.8})}}
function fxClear(){const cv=$('#fx');cv.getContext('2d').clearRect(0,0,cv.width,cv.height);FX.p=[]}
function fxStep(){if(!FX.p.length||!PAL||(RM&&FX.drawn))return;FX.drawn=true;const c=ly('fx').getContext('2d'),k=FX.k,cx=FX.W/2,cy=FX.H*VPY,b=ROT.b,th=b*TAU/ROT.per*ROT.sg,
  fb=1;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,FX.w,FX.h);c.globalCompositeOperation='lighter';if(!FL.gl)cloud2D(c,k);
 for(const p of FX.p){const a=p.a+th*p.w,rr=p.rho*(1+.04*Math.sin(b*TAU*p.pw/256+p.ph)),f0=CAMP/(CAMP+p.d),f=CAMP/(CAMP+p.d-CAM.z),
   x=cx+(rr*Math.cos(a)/f0-CAM.x)*f,y=cy+rr*p.ry*Math.sin(a)*f/f0,R=p.R*f/f0*fb;if(x<-R||x>FX.W+R||y<-R||y>FX.H+R)continue;
  c.globalAlpha=p.o*(.8+.2*Math.sin(b*TAU*p.pw/512+p.ph*1.7));c.drawImage(FX.spr[p.c],(x-R)*k,(y-R)*k,2*R*k,2*R*k)}
 c.globalAlpha=1;c.globalCompositeOperation='source-over'}
/* bez WebGL (albo przy ograniczonym ruchu): te same chmury jako trzy duże miękkie gradienty tam, gdzie byłyby emitery płynu */
function cloud2D(c,k){if(!FL.em)return;const S=FL.side||1000,cx=FX.W/2,cy=FX.H*VPY,th=RM?0:ROT.b*TAU/ROT.per*ROT.sg,f=CAMP/(CAMP+DEP.fl-CAM.z),s=f*(CAMP+DEP.fl)/CAMP,co=Math.cos(th),si=Math.sin(th);
 FL.em.forEach((E,j)=>{const[u,v]=flPath(j,ROT.b),px=(u-.5)*S,py=(.5-v)*S,x=cx-CAM.x*f+(px*co-py*si)*s,y=cy+(px*si+py*co)*s,R=S*.26*s,col=FL.cs[j].map(q=>Math.round(q*255)).join(','),g=c.createRadialGradient(x*k,y*k,0,x*k,y*k,R*k);
  g.addColorStop(0,'rgba('+col+','+(.17*E.g).toFixed(3)+')');g.addColorStop(.5,'rgba('+col+','+(.07*E.g).toFixed(3)+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.globalAlpha=1;c.fillRect(0,0,FX.w,FX.h)})}

/* ---------- płyn: mały solver (stable fluids) w WebGL, niska rozdzielczość; barwnik w akcentach palety z trzech wolno wędrujących emiterów, ciągle i delikatnie.
   Warstwa jest kwadratem większym niż przekątna kadru, rozmytym w shaderze i obracanym przez kamerę (jeden obrót na ROT.per bitów). ---------- */
const FL={gl:undefined,em:null,cs:[[0,0,0],[0,0,0],[0,0,0]],side:1000,q:{em:.3,rad:1.6,cl:1.2,dv:.4,dd:.3,a:.17,bl:1.3,br:1.4}};
const rgbOf=hx=>[1,3,5].map(i=>parseInt(String(hx).slice(i,i+2),16)/255||0);
function flInit(){if(FL.gl!==undefined)return!!FL.gl;FL.gl=null;if(RM)return false;const cv=$('#fl');if(!cv)return false;let gl=null,g2=false;
 const o={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'low-power'};
 try{gl=cv.getContext('webgl2',o);g2=!!gl;if(!gl)gl=cv.getContext('webgl',o)}catch(e){}if(!gl)return false;let IF,TY;
 if(g2){if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return false;IF=gl.RGBA16F;TY=gl.HALF_FLOAT}
 else{const x=gl.getExtension('OES_texture_half_float');if(!x||!gl.getExtension('OES_texture_half_float_linear'))return false;IF=gl.RGBA;TY=x.HALF_FLOAT_OES}
 const VS='attribute vec2 p;varying vec2 u,L,R,T,B;uniform vec2 tx;void main(){u=p*.5+.5;L=u-vec2(tx.x,0.);R=u+vec2(tx.x,0.);T=u+vec2(0.,tx.y);B=u-vec2(0.,tx.y);gl_Position=vec4(p,0.,1.);}',
  HD='precision highp float;precision highp sampler2D;varying vec2 u,L,R,T,B;',
  FS={sp:'uniform sampler2D tg;uniform float ar,r;uniform vec3 c;uniform vec2 pt;void main(){vec2 d=u-pt;d.x*=ar;gl_FragColor=vec4(texture2D(tg,u).xyz+exp(-dot(d,d)/r)*c,1.);}',
   ad:'uniform sampler2D v,s;uniform vec2 vt;uniform float dt,ds;void main(){gl_FragColor=texture2D(s,u-dt*texture2D(v,u).xy*vt)/(1.+ds*dt);}',
   dv:'uniform sampler2D v;void main(){vec2 c=texture2D(v,u).xy;float l=texture2D(v,L).x,r=texture2D(v,R).x,t=texture2D(v,T).y,b=texture2D(v,B).y;if(L.x<0.)l=-c.x;if(R.x>1.)r=-c.x;if(T.y>1.)t=-c.y;if(B.y<0.)b=-c.y;gl_FragColor=vec4(.5*(r-l+t-b),0.,0.,1.);}',
   cu:'uniform sampler2D v;void main(){gl_FragColor=vec4(.5*(texture2D(v,R).y-texture2D(v,L).y-texture2D(v,T).x+texture2D(v,B).x),0.,0.,1.);}',
   vo:'uniform sampler2D v,w;uniform float cl,dt;void main(){float l=texture2D(w,L).x,r=texture2D(w,R).x,t=texture2D(w,T).x,b=texture2D(w,B).x,c=texture2D(w,u).x;vec2 f=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));f/=length(f)+1e-4;f*=cl*c;f.y*=-1.;gl_FragColor=vec4(clamp(texture2D(v,u).xy+f*dt,-1000.,1000.),0.,1.);}',
   pr:'uniform sampler2D q,d;void main(){gl_FragColor=vec4((texture2D(q,L).x+texture2D(q,R).x+texture2D(q,T).x+texture2D(q,B).x-texture2D(d,u).x)*.25,0.,0.,1.);}',
   gr:'uniform sampler2D q,v;void main(){gl_FragColor=vec4(texture2D(v,u).xy-vec2(texture2D(q,R).x-texture2D(q,L).x,texture2D(q,T).x-texture2D(q,B).x),0.,1.);}',
   cl:'uniform sampler2D s;uniform float k;void main(){gl_FragColor=k*texture2D(s,u);}',
   di:'uniform sampler2D s;uniform float a,k;uniform vec2 px;vec3 t(vec2 o){return texture2D(s,u+o*px).rgb;}void main(){vec3 c=t(vec2(0.))*.12;for(int i=0;i<8;i++){float f=float(i)*.785398;c+=t(vec2(cos(f),sin(f)))*.0826+t(2.*vec2(cos(f+.3927),sin(f+.3927)))*.0275;}c=max(c,0.);float m=max(c.r,max(c.g,c.b)),al=(1.-exp(-m*k))*a;gl_FragColor=vec4(c/max(m,.001)*al,al);}'};
 const sh=(t,src)=>{const x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x},P={};
 try{const vs=sh(gl.VERTEX_SHADER,VS);for(const k in FS){const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,sh(gl.FRAGMENT_SHADER,HD+FS[k]));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const U={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);U[a.name]=gl.getUniformLocation(p,a.name)}P[k]={p,U}}}
 catch(e){console.warn('fluid off:',e&&e.message);return false}
 const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(0);
 const fb=(w,hh)=>{gl.activeTexture(gl.TEXTURE0);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,IF,w,hh,0,gl.RGBA,TY,null);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,w,hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);return{t,f,w,h:hh}};
 const tst=fb(4,4);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)return false;
 FL.fb=fb;FL.db=(w,hh)=>{const o={a:fb(w,hh),b:fb(w,hh),w,h:hh,sw(){const x=o.a;o.a=o.b;o.b=x}};return o};FL.P=P;FL.gl=gl;gl.disable(gl.BLEND);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();FL.gl=null},false);flSize();return true}
function flSize(){const fr=$('#frame'),W=fr.clientWidth||450,H=fr.clientHeight||800,cy=H*VPY,cv=$('#fl'),S=Math.ceil(2*Math.hypot(W/2,Math.max(cy,H-cy))+4*STEPX*.32+24);
 FL.side=S;cv.style.width=cv.style.height=S+'px';cv.style.left=(W/2-S/2).toFixed(1)+'px';cv.style.top=(cy-S/2).toFixed(1)+'px';
 const gl=FL.gl;if(!gl)return;if(cv.width!==128||cv.height!==128){cv.width=128;cv.height=128}
 /* celowo gruba siatka: adwekcja na niej sama rozmywa barwnik, więc zostają miękkie chmury bez drobnych nitek */
 if(FL.V)return;FL.V=FL.db(32,32);FL.Y=FL.db(56,56);FL.Q=FL.db(32,32);FL.Dv=FL.fb(32,32);FL.Cu=FL.fb(32,32);FL.ar=1}
function flRun(k,u,tg){const gl=FL.gl,P=FL.P[k];gl.useProgram(P.p);let n=0;
 for(const x in u){const l=P.U[x],v=u[x];if(!l)continue;if(v&&v.t){gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,v.t);gl.uniform1i(l,n++)}else if(typeof v==='number')gl.uniform1f(l,v);else if(v.length===2)gl.uniform2f(l,v[0],v[1]);else gl.uniform3f(l,v[0],v[1],v[2])}
 const w=tg?tg.w:gl.drawingBufferWidth,hh=tg?tg.h:gl.drawingBufferHeight;if(P.U.tx)gl.uniform2f(P.U.tx,1/w,1/hh);gl.bindFramebuffer(gl.FRAMEBUFFER,tg?tg.f:null);gl.viewport(0,0,w,hh);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
/* x,y w 0..1 (y w górę), prędkość w komórkach siatki na sekundę, kolor rgb (albo null: samo pchnięcie) */
function flSplat(x,y,vx,vy,col,r){if(!FL.gl||!FL.V)return;const V=FL.V,Y=FL.Y,rr=(r||.3)/100;
 flRun('sp',{tg:V.a,ar:FL.ar,pt:[x,y],c:[vx,vy,0],r:rr},V.b);V.sw();if(col){flRun('sp',{tg:Y.a,ar:FL.ar,pt:[x,y],c:col,r:rr*1.2},Y.b);Y.sw()}}
/* emitery: epicykle o losowych (z tytułu) promieniach i okresach w bitach; prowadzący ma kolor bieżącej karty */
function flSeed(){const r=rng(hash(D.title+'fluid'));ROT.sg=r()<.5?-1:1;
 FL.em=[0,1,2].map(j=>({a:j*TAU/3+r()*1.2,b:r()*TAU,r1:.13+r()*.12,r2:.03+r()*.05,p1:(64+r()*64)*(r()<.7?ROT.sg:-ROT.sg),p2:(32+r()*32)*(r()<.5?1:-1),q:.75+r()*.5,g:j?.62-j*.12:1}));
 FL.cs=[0,1,2].map(j=>rgbOf(ACC(j)));FL.c0=FL.cs.map(x=>x.slice());FL.c1=FL.cs.map(x=>x.slice());FL.ct=1;FL.cT=1}
function flPath(j,b){const E=FL.em[j],a1=E.a+b*TAU/E.p1,a2=E.b+b*TAU/E.p2;return[.5+E.r1*Math.cos(a1)+E.r2*Math.cos(a2),.5+(E.r1*Math.sin(a1)+E.r2*Math.sin(a2))*E.q]}
/* kolor przechodzi z karty na kartę: emitery płynnie przejmują akcenty nowej karty w czasie ruchu kamery (i trochę dłużej) */
function flCard(i,T){if(!FL.em)return;FL.c0=FL.cs.map(x=>x.slice());FL.c1=[0,1,2].map(j=>rgbOf(ACC(i+j)));FL.ct=0;FL.cT=Math.max(.01,(T||0)*1.6)}
function flFrame(dt){if(FL.em&&FL.ct<1){FL.ct=Math.min(1,FL.ct+(dt||1)/FL.cT);const e=ssin(FL.ct);FL.cs=FL.c0.map((c,j)=>c.map((v,q)=>lerp(v,FL.c1[j][q],e)))}
 const gl=FL.gl;if(!gl||!FL.V||!FL.em||!(dt>0))return;dt=Math.min(dt,1/30);const V=FL.V,Y=FL.Y,Q=FL.Q,vt=[1/V.w,1/V.h],b=ROT.b,bps=ROT.bpm/60;
 /* emisja ciągła; głośność tylko przez bardzo wygładzony poziom (±8%), w czasie przejścia prowadzący emiter oddycha mocniej */
 const Q0=FL.q,amb=.92+.16*clamp01(MUS.amb||0),bo=CAM.on?Math.sin(Math.PI*CAM.k):0;
 FL.em.forEach((E,j)=>{const[x,y]=flPath(j,b),[x2,y2]=flPath(j,b+.25),g=E.g*amb*(j?1:1+.6*bo)*dt*Q0.em;flSplat(x,y,(x2-x)*4*bps*V.w*dt*1.2,(y2-y)*4*bps*V.h*dt*1.2,FL.cs[j].map(v=>v*g),Q0.rad)});
 flRun('cu',{v:V.a},FL.Cu);flRun('vo',{v:V.a,w:FL.Cu,cl:Q0.cl,dt},V.b);V.sw();flRun('dv',{v:V.a},FL.Dv);flRun('cl',{s:Q.a,k:.8},Q.b);Q.sw();
 for(let i=0;i<8;i++){flRun('pr',{q:Q.a,d:FL.Dv},Q.b);Q.sw()}flRun('gr',{q:Q.a,v:V.a},V.b);V.sw();
 flRun('ad',{v:V.a,s:V.a,vt,dt,ds:Q0.dv},V.b);V.sw();flRun('ad',{v:V.a,s:Y.a,vt,dt,ds:Q0.dd},Y.b);Y.sw();flRun('di',{s:Y.a,a:Q0.a,k:Q0.br,px:[Q0.bl/Y.w,Q0.bl/Y.h]},null)}
function flClear(){if(!FL.gl||!FL.V)return;[FL.V,FL.Y,FL.Q].forEach(o=>{flRun('cl',{s:o.a,k:0},o.b);o.sw()});const gl=FL.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}
/* rozgrzewka: kilka sekund symulacji od razu, żeby chmury już były, gdy karta się pojawi */
function flWarm(n){if(!FL.gl||!FL.em)return;for(let i=0;i<n;i++){ROT.b+=ROT.bpm/60/30;flFrame(1/30)}}

/* ---------- animacje wejścia (GSAP jeśli jest, inaczej WAAPI) ---------- */
/* wejście: ruch po EZ.out, a jasność osobno, łagodnie (bez błysku jasnego elementu w pierwszych klatkach) */
function enter(n,kf,o){if(RM||CUE.quiet||!n)return;const d=o.duration,dl=o.delay||0;n.animate(kf,{duration:d,delay:dl,easing:o.easing||EZ.out,fill:'backwards'});n.animate([{opacity:0},{opacity:1}],{duration:d*.9,delay:dl,easing:EZ.fade,fill:'backwards'})}
function reveal(el,o){const els=$$('[data-r]',el),none=Object.assign([],{end:0});if(RM||CUE.quiet||!els.length)return none;const paced=o&&o.paced,sb=SPB();let acc=qd((o&&o.delay)||.15),prev=-9;
 /* każdy element wchodzi na bit; w trybie „paced” co najmniej bit odstępu i czas na przeczytanie, inaczej co szesnastkę.
    Po ruchu kamery pierwszy element treści (po nadtytule) ląduje najpóźniej na bicie, w którym kamera staje: startuje na bicie B, wejście trwa ~0,6 s */
 const L=CUE.land,B=L>0?Math.max(0,Math.floor((L-.62)/sb+1e-6)):-1,mi=els.findIndex(e=>!e.classList.contains('eyebrow'));
 if(B>=0&&mi>=0){const tm=beatAt(B);if(paced||tm<acc+mi*sb/4){acc=Math.min(acc,beatAt(Math.max(0,B-mi)));prev=-9}}
 const ds=els.map((e,i)=>{let d=acc;if(B>=0&&i===mi&&(paced||beatAt(B)<d))d=Math.min(d,beatAt(B));else if(B>=0&&i<mi)d=Math.min(d,beatAt(Math.max(0,B-mi+i)));
  if(paced){d=i<=mi&&B>=0?d:Math.max(qd(acc),prev+sb);prev=d;acc=d+(e.classList.contains('eyebrow')?sb:Math.min(3.6,.55+wc(e.textContent)*.2))}else{acc=d+sb/4}return d});
 if(window.gsap)els.forEach((e,i)=>{window.gsap.fromTo(e,{y:26,clipPath:'inset(0% 0% 100% 0%)',filter:'blur(8px)'},{y:0,clipPath:'inset(0% 0% 0% 0%)',filter:'blur(0px)',duration:.85,ease:'expo.out',delay:ds[i],clearProps:'transform,clipPath,filter'});window.gsap.fromTo(e,{opacity:0},{opacity:1,duration:.8,ease:'power2.inOut',delay:ds[i],clearProps:'opacity'})});
 else els.forEach((e,i)=>enter(e,[{transform:'translateY(26px)',clipPath:'inset(0% 0% 100% 0%)',filter:'blur(8px)'},{transform:'none',clipPath:'inset(0% 0% 0% 0%)',filter:'blur(0px)'}],{duration:850,delay:ds[i]*1000}));
 ds.end=acc;REV=Math.max(REV,acc);return ds}
function kinetic(el,delay=.3){const s=el?$$('.wi',el):[];if(RM||CUE.quiet||!s.length)return;delay=qd(delay);const sg=SPB()/8;
 if(window.gsap)window.gsap.fromTo(s,{yPercent:118,rotate:7},{yPercent:0,rotate:0,duration:1.05,ease:'expo.out',stagger:sg,delay,clearProps:'transform'});
 else s.forEach((e,i)=>e.animate([{transform:'translateY(118%) rotate(7deg)'},{transform:'none'}],{duration:1000,delay:(delay+i*sg)*1000,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))}
function drawPaths(el,delay=200,dur=1300){delay=qd(delay/1000)*1000;const st=SPB()*500;$$('[data-draw]',el).forEach((p,i)=>{let L=1000;try{L=p.getTotalLength()}catch(e){}if(!L)return;
 if(RM||CUE.quiet){p.style.strokeDasharray='none';return}p.style.strokeDasharray=L+' '+L;p.style.strokeDashoffset=L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:dur,delay:delay+i*st,easing:'cubic-bezier(.45,0,.2,1)',fill:'forwards'})})}
const words=t=>String(t).split(/(\s+)/).filter(Boolean).map(w=>/^\s+$/.test(w)?' ':h('span',{class:'w'},h('span',{class:'wi',text:w})));
const ey=(t)=>h('p',{class:'eyebrow','data-r':''},t);
const kindTag=k=>k&&k!=='fakt'?h('span',{class:'kind'},T.kind[k]||k):null;
const whyOf=(label,o)=>o&&(o.src||o.kind)?[{label,src:o.src,kind:o.kind}]:[];

/* ================= KARTY ================= */
/* 1. Otwarcie */
SC.push({id:'open',show:()=>true,mount(el){el.classList.add('center');
 el.append(ey(T.ey.open(D.meta.year)+(D.meta.name?' · '+D.meta.name:'')),h('div',{class:'sigwrap'},sigilSVG()),h('h1',{class:'h1 kin'},words(D.title)),
  D.word?h('div',{class:'word','data-r':''},h('span',{class:'note'},T.word),h('b',{class:'kin'},words(D.word))):null,h('p',{class:'note','data-r':''},T.tapHint));
 kinetic($('.kin',el),.35);drawPaths(el,150,2200);const ds=reveal(el,{delay:.9}),wd=$('.word',el),wi=$$('[data-r]',el).indexOf(wd);if(wd)kinetic($('b',wd),(ds[wi]||.9)+SPB()/2)},
 why:()=>D.meta.scope?[{label:T.scope,src:D.meta.scope,kind:''}]:[]});
/* 2. Liczby (tylko z eksportu) */
function barsSVG(m,best){const W=320,H=110,mx=Math.max(1,...m),bw=W/12,svg=s('svg',{viewBox:`0 0 ${W} ${H+18}`,role:'img','aria-label':T.monthsCap});
 m.forEach((v,i)=>{const hh=Math.max(2,v/mx*H),r=s('rect',{x:i*bw+3,y:H-hh,width:bw-6,height:hh,rx:3,fill:i===best?PAL.a1:'#4E4F51'});
  if(!RM&&!CUE.quiet)r.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:700,delay:250+i*45,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});r.style.transformOrigin=`${i*bw+bw/2}px ${H}px`;svg.append(r);
  svg.append(s('text',{x:i*bw+bw/2,y:H+14,'text-anchor':'middle','font-size':9,'font-family':'JetBrains Mono,monospace',fill:'#B4B3AB',text:(D.meta.lang==='en'?MON.en:MON.pl)[i].slice(0,1).toUpperCase()}))});return svg}
function clockSVG(hrs){const R=70,mx=Math.max(1,...hrs),svg=s('svg',{viewBox:'-100 -100 200 200',role:'img','aria-label':T.hoursCap});svg.append(s('circle',{r:R*.45,fill:'none',stroke:'rgba(243,241,234,.15)'}));
 hrs.forEach((v,i)=>{const a=i/24*TAU-Math.PI/2,r0=R*.5,r1=r0+(v/mx)*R*.9;svg.append(s('line',{x1:Math.cos(a)*r0,y1:Math.sin(a)*r0,x2:Math.cos(a)*r1,y2:Math.sin(a)*r1,stroke:v===mx?PAL.a1:PAL.a2,'stroke-width':5,'stroke-linecap':'round',opacity:v===mx?1:.55}))});
 [0,6,12,18].forEach(hh=>{const a=hh/24*TAU-Math.PI/2;svg.append(s('text',{x:Math.cos(a)*95,y:Math.sin(a)*95+3,'text-anchor':'middle','font-size':9,'font-family':'JetBrains Mono,monospace',fill:'#B4B3AB',text:String(hh)}))});return svg}
function countUp(node,n){node.textContent=n.toLocaleString(ttsLoc(D.meta.say));if(RM||CUE.quiet||n<10)return;const t0=performance.now(),d=1400;const st=now=>{const k=clamp01((now-t0)/d);node.textContent=Math.round(n*eo(k)).toLocaleString(ttsLoc(D.meta.say));if(k<1&&node.isConnected)requestAnimationFrame(st)};requestAnimationFrame(st)}
SC.push({id:'stats',show:()=>!!D.stats,mount(el){const S=D.stats;el.append(ey(T.ey.stats));
 const heroK=S.conversations!=null?'c':S.activeDays!=null?'d':null;
 if(heroK){const v=Math.round(heroK==='c'?S.conversations:S.activeDays),b=h('div',{class:'hero','data-r':''});el.append(b,h('p',{class:'lead','data-r':''},heroK==='c'?T.conv(v):T.days(v)));countUp(b,v)}
 const cells=[];if(S.activeDays!=null&&heroK!=='d')cells.push([S.activeDays,T.days(S.activeDays)]);if(S.longestStreak!=null)cells.push([S.longestStreak,T.streak(S.longestStreak)]);
 if(cells.length){const row=h('div',{class:'statrow','data-r':''});cells.forEach(([v,l])=>{const b=h('b');row.append(h('div',{class:'stat'},b,h('span',{class:'note'},l)));countUp(b,Math.round(v))});el.append(row)}
 if(S.months){let best=S.busiestMonth?S.busiestMonth-1:S.months.indexOf(Math.max(...S.months));el.append(h('div',{class:'bars','data-r':''},h('p',{class:'note',style:'margin-bottom:6px'},T.monthsCap),barsSVG(S.months,best)))}
 const lines=[];if(S.busiestMonth)lines.push(T.busiestM(S.busiestMonth));if(S.busiestHour!=null)lines.push(T.busiestH(S.busiestHour));if(lines.length)el.append(h('p',{class:'lead','data-r':''},lines.join(' ')));
 if(S.hours&&!S.months)el.append(h('div',{class:'clock','data-r':'',style:'max-width:220px;align-self:center'},clockSVG(S.hours)));
 if(S.source)el.append(h('p',{class:'note mono','data-r':'',style:'font-size:11px'},T.srcLine(S.source)));reveal(el,{paced:true})},
 why:()=>D.stats.source?[{label:T.ey.stats,src:D.stats.source,kind:'fakt'}]:[]});
/* 3. Wszechświat: konstelacja */
function uniLayout(U){const r=rng(hash(D.title+'uni')),W=340,H=400,n=U.length;
 const P=U.map((u,i)=>{const rad=5+u.weight*11,lw=Math.min(160,u.label.length*7+10),a=i*2.39996+r()*.6,rr=Math.sqrt((i+.5)/n)*150;return{x:W/2+Math.cos(a)*rr,y:H/2+Math.sin(a)*rr*1.15,rad,lw,bw:Math.max(lw,rad*2+8),bh:rad*2+26}});
 const cl=p=>{p.x=Math.min(W-p.bw/2-2,Math.max(p.bw/2+2,p.x));p.y=Math.min(H-p.rad-26,Math.max(p.rad+6,p.y))};
 for(let it=0;it<400;it++){let moved=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=P[i],b=P[j],dx=b.x-a.x,dy=(b.y+11)-(a.y+11),ox=(a.bw+b.bw)/2+6-Math.abs(dx),oy=(a.bh+b.bh)/2+4-Math.abs(dy);
   if(ox>0&&oy>0){moved=true;if(ox<oy){const s=(dx>=0?1:-1)*ox/2;a.x-=s;b.x+=s}else{const s=(dy>=0?1:-1)*oy/2;a.y-=s;b.y+=s}}}
  P.forEach(cl);if(!moved)break}
 return{P,W,H}}
SC.push({id:'universe',inter:true,show:()=>D.universe.length>=3,mount(el){const U=D.universe,{P,W,H}=uniLayout(U);
 el.append(ey(T.ey.universe));const svg=s('svg',{viewBox:`0 0 ${W} ${H}`,role:'group','aria-label':T.ey.universe});const gE=s('g'),gS=s('g');svg.append(gE,gS);
 const groups={};U.forEach((u,i)=>{(groups[u.group]=groups[u.group]||[]).push(i)});const gi={};Object.keys(groups).forEach((g,i)=>gi[g]=i);
 const edges=[];U.forEach((u,i)=>{let best=-1,bd=1e9;U.forEach((v,j)=>{if(j===i)return;const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y)*(v.group===u.group?.6:1.4);if(d<bd){bd=d;best=j}});if(best>=0&&!edges.some(e=>(e[0]===best&&e[1]===i)))edges.push([i,best,0])});
 const low=x=>x.toLowerCase();D.connect.forEach(c=>{const a=U.findIndex(u=>low(u.label)===low(c.a)),b=U.findIndex(u=>low(u.label)===low(c.b));if(a>=0&&b>=0)edges.push([a,b,1])});
 edges.forEach(([a,b,hi],k)=>{const l=s('line',{x1:P[a].x,y1:P[a].y,x2:P[b].x,y2:P[b].y,stroke:hi?PAL.a2:'rgba(243,241,234,.22)','stroke-width':hi?1.6:1,'stroke-dasharray':hi?'4 5':null,'data-draw':hi?null:''});gE.append(l)});
 const info=h('div',{class:'info','data-r':''},h('p',{class:'note'},T.uniHint));
 const pick=i=>{STATE.uni=i;$$('.star',svg).forEach((g,j)=>{g.setAttribute('aria-pressed',String(j===i));$('.core',g).style.fill=j===i?PAL.paper:ACC(gi[U[j].group]||0)});const u=U[i];
  info.replaceChildren(h('b',{class:'h3'},u.label),h('p',{class:'note'},[u.group,u.src?T.src+': '+u.src:''].filter(Boolean).join(' · ')||' '),kindTag(u.kind)||'');if(!RM)info.animate([{opacity:0},{opacity:1}],{duration:SPB()*1500,easing:EZ.fade})};
 U.forEach((u,i)=>{const p=P[i],c=ACC(gi[u.group]||0),g=s('g',{class:'star',tabindex:0,role:'button','aria-label':T.starAria(u.label,u.group),'aria-pressed':'false','data-int':''});
  g.append(s('circle',{class:'halo tw',cx:p.x,cy:p.y,r:p.rad*2.1,fill:c,opacity:.18,style:`animation-delay:-${((i*2.9)%8).toFixed(2)}s`}),s('circle',{class:'core',cx:p.x,cy:p.y,r:p.rad,fill:c}),
   s('text',{x:p.x,y:p.y+p.rad+15,'text-anchor':'middle','font-size':12.5,'font-family':'Inter,system-ui,sans-serif','font-weight':600,fill:'#F3F1EA',text:u.label}),s('circle',{cx:p.x,cy:p.y,r:Math.max(22,p.rad+10),fill:'transparent'}));
  g.addEventListener('click',()=>pick(i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}});gS.append(g);
  enter(g,[{transform:'scale(.4)'},{transform:'none'}],{duration:800,delay:200+i*80});g.style.transformOrigin=`${p.x}px ${p.y}px`;g.style.transformBox='view-box'});
 el.append(h('div',{class:'uni'},svg),info);if(STATE.uni!=null)pick(STATE.uni);drawPaths(el,500,900);reveal(el);
 const tour=U.map((u,i)=>i).sort((a,b)=>U[b].weight-U[a].weight).slice(0,Math.min(4,U.length));let acc=2.4;const at=tour.map(i=>{const x=acc;acc+=Math.min(5.5,rt(U[i].label+' '+(U[i].group||'')+' '+(U[i].src||''),1.4,.28));return x});let k0=-1;
 return{dur:acc+1,say:T.ey.universe+'. '+tour.map(i=>U[i].label).join(', '),tick(t){let k=-1;at.forEach((x,j)=>{if(t>=x)k=j});if(k>k0){k0=k;pick(tour[k]);const g=$$('.star',svg)[tour[k]];if(g&&!RM)g.animate([{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(1)'}],{duration:SPB()*2000,easing:'ease-in-out'})}}}},
 why:()=>D.universe.filter(u=>u.src||u.kind).map(u=>({label:u.label,src:u.src,kind:u.kind}))});
/* 4. Ery */
SC.push({id:'eras',show:()=>D.eras.length>=1,mount(el){el.append(ey(T.ey.eras),h('h2',{class:'h2','data-r':''},D.eras.length+' '+(D.meta.lang==='en'?(D.eras.length===1?'era':'eras'):pl(D.eras.length,'era','ery','er'))));
 const box=h('div',{class:'eras'});D.eras.forEach((e,i)=>box.append(h('div',{class:'era','data-r':'',style:'--c:'+ACC(i)},e.when?h('span',{class:'when'},e.when):null,h('b',{class:'h3'},e.name),e.line?h('p',{class:'txt'},e.line):null)));el.append(box);reveal(el,{paced:true})},
 why:()=>D.eras.flatMap(e=>whyOf(e.name,e))});
/* 5. Królicza nora: spirala Archimedesa */
SC.push({id:'rabbit',show:()=>!!D.rabbit,mount(el){const R=D.rabbit;let d='';for(let i=0;i<=520;i++){const t=i/520*TAU*4.2,r=6+t*8.4;d+=(i?'L':'M')+(150+r*Math.cos(t)).toFixed(1)+' '+(150+r*Math.sin(t)).toFixed(1)}
 const sp=s('svg',{class:'spiral',viewBox:'0 0 300 300','aria-hidden':'true'},s('path',{d,fill:'none',stroke:PAL.a2,'stroke-width':2.2,'stroke-linecap':'round',opacity:.8,'data-draw':''}),s('circle',{cx:150,cy:150,r:7,fill:PAL.a1}));
 el.append(ey(T.ey.rabbit),sp,h('div',{class:'topic','data-r':''},R.topic),R.line?h('p',{class:'lead','data-r':''},R.line):null,R.detail?h('p',{class:'txt mono','data-r':'',style:'font-size:13px'},T.rabbitDetail+': '+R.detail):null);
 if(RM||CUE.quiet)sp.style.transform='rotate(-220deg)';else sp.animate([{transform:'rotate(0) scale(.6)'},{transform:'rotate(-220deg) scale(1)'}],{duration:3200,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'});drawPaths(el,100,2400);reveal(el,{paced:true,delay:.5})},
 why:()=>whyOf(D.rabbit.topic,D.rabbit)});
/* 6. Pamiętasz? quiz */
SC.push({id:'remember',inter:true,show:()=>D.remember.length>=1,mount(el){const Q=D.remember;STATE.quiz=STATE.quiz||{i:0,ans:{},auto:{}};const st=STATE.quiz;
 el.append(ey(T.ey.remember));const box=h('div',{style:'display:flex;flex-direction:column;gap:14px'});el.append(box);let think=0;
 const answer=(i,j,auto)=>{if(st.ans[i]!=null)return;st.ans[i]=j;if(auto)st.auto[i]=true;render(false);const ok=$('.opt.ok',box);if(ok&&!RM)ok.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:SPB()*1500,easing:'ease-in-out'});
  const q=Q[i],ans=q.options[q.answer],rv=q.reveal||'';if(NAR.on)narSay((auto?T.qAuto:j===q.answer?T.qOk:T.qNo)+' '+(rv.toLowerCase().startsWith(ans.toLowerCase())?'':ans+'. ')+rv,1)};
 const render=(anim)=>{const i=st.i,q=Q[i],a=st.ans[i];box.replaceChildren();
  box.append(h('p',{class:'note mono'},(i+1)+' / '+Q.length),h('h2',{class:'h2','data-r':''},q.q));const opts=h('div',{class:'opts','data-r':''});
  q.options.forEach((o,j)=>{const b=h('button',{class:'opt',type:'button','aria-pressed':String(a===j),'data-int':''},o);if(a!=null){b.disabled=true;if(j===q.answer)b.classList.add('ok');else b.classList.add('no')}
   b.addEventListener('click',()=>answer(i,j,false));opts.append(b)});box.append(opts);
  if(a==null&&think&&AUTO&&!NAR.on&&!(CUR&&CUR.touched))box.append(h('div',{class:'qtimer',style:'--qt:'+think.toFixed(2)+'s'}));
  if(a!=null){const rv=h('div',{class:'reveal'},h('p',{class:'lead'},st.auto[i]?T.qAuto:a===q.answer?T.qOk:T.qNo),q.reveal?h('p',{class:'txt'},q.reveal):null);box.append(rv);enter(rv,[{transform:'translateY(10px)'},{transform:'none'}],{duration:600});
   if(i<Q.length-1)box.append(h('div',{class:'row'},h('button',{class:'btn',type:'button','data-int':'',onclick:()=>{st.i++;think=0;render(true)}},T.qNext)))}
  if(anim)reveal(box)};
 let acc=.4;const plan=Q.map((q,i)=>{const th=Math.min(9,rt(q.q+' '+q.options.join(' '),2.6,.26)),rd=Math.min(7,rt(q.reveal||'',2.2,.3)),p={i,show:acc,rev:acc+th,th};acc+=th+rd;return p});
 think=plan[0].th;render(true);
 return{dur:acc+.4,say:Q[0].q+' '+Q[0].options.join(', '),tick(t){for(const p of plan){if(t>=p.show&&st.i<p.i){st.i=p.i;think=p.th;render(true);if(NAR.on)narSay(Q[p.i].q+' '+Q[p.i].options.join(', '),1)}if(t>=p.rev&&st.i===p.i&&st.ans[p.i]==null)answer(p.i,Q[p.i].answer,true)}}}},
 why:()=>D.remember.flatMap(q=>whyOf(q.q,q))});
/* 7. Poboczne misje: karteczki */
SC.push({id:'side',show:()=>D.side.length>=1,mount(el){const r=rng(hash(D.title+'side'));el.append(ey(T.ey.side));const box=h('div',{class:'notes'});
 D.side.forEach((q,i)=>{const rot=(r()*7-3.5).toFixed(1),n=h('div',{class:'qnote','data-r':'',style:`transform:rotate(${rot}deg);border-top:6px solid ${ACC(i)}`},h('b',{text:q.title}),q.line?h('span',{text:q.line}):null);box.append(n)});
 el.append(box);let acc=.3;if(!RM)$$('.qnote',box).forEach((n,i)=>{enter(n,[{translate:'0 60px',scale:'.6',rotate:(i%2?'-14deg':'12deg')},{translate:'0 0',scale:'1',rotate:'0deg'}],{duration:900,delay:acc*1000});acc+=Math.min(3,.6+wc(n.textContent)*.2)})},
 why:()=>D.side.flatMap(q=>whyOf(q.title,q))});
/* 8. Najzabawniejszy wzór */
SC.push({id:'funny',show:()=>!!D.funny,mount(el){const F=D.funny;el.classList.add('center');const q=h('div',{class:'quote','aria-hidden':'true'},'„');
 el.append(ey(T.ey.funny),F.title?h('h2',{class:'h3','data-r':''},F.title):null,q,h('p',{class:'funny-line','data-r':''},F.line),kindTag(F.kind));
 if(!RM)q.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(-5px) rotate(-4deg)'},{transform:'translateY(0) rotate(0)'}],{duration:SPB()*8000,iterations:Infinity,easing:'ease-in-out'});reveal(el,{paced:true})},
 why:()=>whyOf(D.funny.title||T.ey.funny,D.funny)});
/* 9. Plakat filmu albo okładka książki: grafika generatywna */
function posterArt(fmt){const r=rng(hash(D.poster.title+fmt)),W=200,H=fmt==='book'?287:300,svg=s('svg',{class:'art',viewBox:`0 0 ${W} ${H}`,preserveAspectRatio:'xMidYMid slice','aria-hidden':'true'});
 svg.append(s('rect',{width:W,height:H,fill:PAL.ink2}));const cy=fmt==='book'?H*.62:H*.36,R=fmt==='book'?62:70;
 const sun=s('g');for(let i=0;i<14;i++){const y=cy-R+i*(2*R/14);const half=Math.sqrt(Math.max(0,R*R-(y+R/28-cy)**2));sun.append(s('rect',{x:W/2-half,y,width:half*2,height:2*R/14-2.2,fill:i<7?PAL.a1:PAL.a2,opacity:1-i*.03}))}svg.append(sun);
 for(let l=0;l<4;l++){let d=`M0 ${H}`;const base=cy+R*.55+l*18,amp=8+l*4,f=.02+r()*.03,ph=r()*TAU;for(let x=0;x<=W;x+=5)d+=`L${x} ${(base+Math.sin(x*f+ph)*amp+Math.sin(x*f*2.3)*amp*.4).toFixed(1)}`;d+=`L${W} ${H}Z`;svg.append(s('path',{d,fill:l%2?PAL.ink2:'#0E0F13',opacity:.92}))}
 for(let i=0;i<40;i++)svg.append(s('circle',{cx:r()*W,cy:r()*cy*.9,r:r()*.9+.3,fill:'#F3F1EA',opacity:.5}));return svg}
SC.push({id:'poster',show:()=>!!D.poster,mount(el){const P=D.poster,book=P.format==='book';el.append(ey(book?T.ey.book:T.ey.film));
 const card=h('div',{class:'poster'+(book?' book':''),'data-r':''},posterArt(P.format),h('div',{class:'pt'},h('b',{text:P.title}),P.tagline?h('span',{class:'tag'},P.tagline):null,!book&&P.credits.length?h('span',{class:'cr'},P.credits.join(' · ')):null),
  book&&D.meta.name?h('span',{class:'by'},D.meta.name):null);el.append(card);
 if(P.genre)el.append(h('span',{class:'chip genre','data-r':''},P.genre));if(book&&P.credits.length)el.append(h('p',{class:'note','data-r':'',style:'text-align:center'},P.credits.join(' · ')));
 enter(card,[{transform:'rotateX(16deg) translateY(30px) scale(.94)'},{transform:'none'}],{duration:SPB()*2500,delay:qd(.12)*1000});
 $$('[data-r]',el).forEach(x=>{if(x===card)x.removeAttribute('data-r')});reveal(el)},
 why:()=>whyOf(D.poster.title,D.poster)});
/* 10. Znak firmowy */
SC.push({id:'signature',show:()=>!!D.signature,mount(el){const G=D.signature;let d='M4 14';for(let x=4;x<=316;x+=6)d+=`L${x} ${(14+Math.sin(x*.09)*7).toFixed(1)}`;
 el.append(ey(T.ey.signature),h('div',{class:'sig-name kin'},words(G.name)),s('svg',{class:'squig',viewBox:'0 0 320 28',preserveAspectRatio:'none','aria-hidden':'true'},s('path',{d,fill:'none',stroke:PAL.a1,'stroke-width':3,'stroke-linecap':'round','data-draw':''})),
  G.line?h('p',{class:'lead','data-r':''},G.line,kindTag(G.kind)):null,G.example?h('p',{class:'txt','data-r':''},T.sigEx+': '+G.example):null);kinetic($('.kin',el));drawPaths(el,700,1100);reveal(el,{paced:true,delay:1})},
 why:()=>whyOf(D.signature.name,D.signature)});
/* 11. Nieoczywiste połączenia */
SC.push({id:'connect',show:()=>D.connect.length>=1,mount(el){el.append(ey(T.ey.connect));
 D.connect.forEach((c,i)=>{const svg=s('svg',{viewBox:'0 0 320 112','aria-hidden':'true'});const ya=34,yb=74,cA=ACC(i),cB=ACC(i+1);
  svg.append(s('path',{d:`M40 ${ya} C 150 ${ya-10}, 170 ${yb+10}, 280 ${yb}`,fill:'none',stroke:PAL.paper,'stroke-width':1.6,'stroke-dasharray':null,opacity:.7,'data-draw':''}),
   s('circle',{cx:40,cy:ya,r:9,fill:cA}),s('circle',{cx:280,cy:yb,r:9,fill:cB}),s('text',{x:30,y:ya-16,'font-size':14,'font-weight':700,'font-family':'Bricolage Grotesque,Inter,sans-serif',fill:'#F3F1EA',text:c.a}),
   s('text',{x:290,y:yb+30,'text-anchor':'end','font-size':14,'font-weight':700,'font-family':'Bricolage Grotesque,Inter,sans-serif',fill:'#F3F1EA',text:c.b}));
  el.append(h('div',{class:'conn','data-r':''},svg,c.insight?h('p',{class:'lead'},c.insight,kindTag(c.kind)):null))});const ds=reveal(el,{paced:true});$$('path[data-draw]',el).forEach((p,i)=>{let L=1000;try{L=p.getTotalLength()}catch(e){}if(RM||CUE.quiet)return;p.style.strokeDasharray=L+' '+L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:1100,delay:((ds[i+1]||ds[i]||0)+.35)*1000,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'})})},
 why:()=>D.connect.flatMap(c=>whyOf(c.a+' + '+c.b,c))});
/* 12. Zwrot akcji */
SC.push({id:'twist',show:()=>!!D.twist,mount(el){const W=D.twist;el.classList.add('center');
 const ar=s('svg',{class:'tw-arrow',viewBox:'0 0 120 90','aria-hidden':'true'},s('path',{d:'M20 6 C 110 10, 110 70, 40 70 C 20 70, 18 54, 34 52',fill:'none',stroke:PAL.a2,'stroke-width':3,'stroke-linecap':'round','data-draw':''}),s('path',{d:'M48 60 L 34 52 L 46 42',fill:'none',stroke:PAL.a2,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round','data-draw':''}));
 el.append(ey(T.ey.twist),W.before?h('div',{'data-r':''},h('p',{class:'note mono'},T.before),h('div',{class:'tw-before'},h('span',null,W.before))):null,ar,W.after?h('div',{class:'twa'},h('p',{class:'note mono'},T.after),h('div',{class:'tw-after'},W.after)):null,W.line?h('p',{class:'lead','data-r':''},W.line):null);const tb=$('.tw-before',el),ta=$('.twa',el),tS=.4+rt(W.before,.6,.22);drawPaths(el,(tS+.5)*1000,700);reveal(el,{paced:true});if(RM||CUE.quiet){if(tb)tb.classList.add('strike');return}if(tb)setTimeout(()=>tb.classList.add('strike'),tS*1000);if(ta)enter(ta,[{transform:'scale(1.3) rotate(-3deg)',filter:'blur(10px)'},{transform:'none',filter:'blur(0px)'}],{duration:SPB()*1500,delay:(tS+1.1)*1000})},
 why:()=>whyOf(W2(D.twist),D.twist)});
const W2=t=>t.after||t.before;
/* 13. Małe zwycięstwa */
SC.push({id:'wins',show:()=>D.wins.length>=1,mount(el){el.append(ey(T.ey.wins));const ul=h('ul',{class:'wins'});
 D.wins.forEach((w,i)=>{const ck=s('svg',{viewBox:'0 0 36 36','aria-hidden':'true'},s('circle',{cx:18,cy:18,r:16,fill:'none',stroke:ACC(i),'stroke-width':2,opacity:.5}),s('path',{d:'M10 19 L16 25 L27 11',fill:'none',stroke:ACC(i),'stroke-width':3.2,'stroke-linecap':'round','stroke-linejoin':'round','data-draw':''}));
  ul.append(h('li',{'data-r':''},ck,h('div',null,h('b',{class:'h3'},w.win),w.why?h('p',{class:'txt'},w.why):null)))});el.append(ul);const ds=reveal(el,{paced:true});if(!RM&&!CUE.quiet)$$('path[data-draw]',el).forEach((p,i)=>{let L=60;try{L=p.getTotalLength()}catch(e){}p.style.strokeDasharray=L+' '+L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:450,delay:((ds[i+1]||0)+.35)*1000,easing:'cubic-bezier(.5,0,.2,1)',fill:'both'});const li=p.closest('li');if(li)li.animate([{transform:'none'},{transform:'scale(1.04)'},{transform:'none'}],{duration:380,delay:((ds[i+1]||0)+.7)*1000})})},
 why:()=>D.wins.flatMap(w=>whyOf(w.win,w))});
/* 14. Supermoce: karty kolekcjonerskie */
function emblem(name,c){const hs=hash(name),n=5+hs%4,inner=.38+((hs>>3)%30)/100,rot=((hs>>8)%60)-30;let d='';for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU+rot*Math.PI/180,r=i%2?inner:1;d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(3)+' '+(Math.sin(a)*r).toFixed(3)}
 return s('svg',{viewBox:'-1.3 -1.3 2.6 2.6','aria-hidden':'true'},s('circle',{r:1.18,fill:'none',stroke:c,'stroke-width':.03,opacity:.6}),s('path',{d:d+'Z',fill:c,opacity:.9}),s('circle',{r:inner*.55,fill:'#0E0F13'}))}
/* talia supermocy: przejazd do karty w 2 bity tą samą krzywą co kamera (przewija tylko talię, nie kadr) */
function deckGo(dk,b){const to=Math.max(0,Math.min(dk.scrollWidth-dk.clientWidth,b.offsetLeft-(dk.clientWidth-b.offsetWidth)/2)),from=dk.scrollLeft;cancelAnimationFrame(dk._r);if(RM||Math.abs(to-from)<1){dk.scrollLeft=to;return}
 dk.style.scrollSnapType='none';/* przyciąganie wyłączone na czas przejazdu, inaczej przeglądarka zatrzaskuje pośrednie pozycje */
 const T=SPB()*2000,t0=performance.now(),st=now=>{const k=clamp01((now-t0)/T);dk.scrollLeft=from+(to-from)*ezCam(k);$$('.pc',dk).forEach(vpAt);if(k<1&&dk.isConnected)dk._r=requestAnimationFrame(st);else dk.style.scrollSnapType=''};dk._r=requestAnimationFrame(st)}
SC.push({id:'powers',inter:true,show:()=>D.powers.length>=1,mount(el){STATE.flip=STATE.flip||{};const flip=(i,v)=>{STATE.flip[i]=v==null?!STATE.flip[i]:v;const b=$$('.pc',el)[i];if(b){vpAt(b);b.setAttribute('aria-pressed',String(STATE.flip[i]));if(v){const dk=b.closest('.deck');if(dk)deckGo(dk,b)}}};el.append(ey(T.ey.powers),h('p',{class:'note','data-r':''},T.flip));const deck=h('div',{class:'deck','data-r':''});
 D.powers.forEach((p,i)=>{const c=ACC(i),b=h('button',{class:'pc',type:'button','aria-pressed':String(!!STATE.flip[i]),'data-int':'',style:'--c:'+c},
   h('div',{class:'in'},h('div',{class:'f'},h('span',{class:'no'},'0'+(i+1)),emblem(p.name,c),h('b',{text:p.name})),h('div',{class:'b'},h('b',null,T.proof),h('p',{text:p.proof||p.name}),p.src?h('span',{class:'note',style:'color:#1b1b1b'},T.src+': '+p.src):null)));
  b.addEventListener('click',()=>flip(i));deck.append(b)});el.append(deck);
 $$('.pc',deck).forEach(vpAt);$$('.pc',deck).forEach((b,i)=>enter(b,[{transform:'translateY(40px) rotate(4deg)'},{transform:'none'}],{duration:900,delay:200+i*140}));$$('[data-r]',el).forEach(x=>{if(x===deck)x.removeAttribute('data-r')});reveal(el);
 let acc=2;const at=D.powers.map(p=>{const x=acc;acc+=Math.min(6.5,rt(p.name+' '+(p.proof||''),1.8,.3));return x});const done={};
 return{dur:acc+.6,say:T.ey.powers+'. '+D.powers.map(p=>p.name).join(', '),tick(t){at.forEach((x,i)=>{if(t>=x&&!done[i]){done[i]=1;/* na najbliższym bicie: przejazd talii i obrót karty razem */setTimeout(()=>{if(el.isConnected)flip(i,true)},qd(0)*1000);if(NAR.on)narSay(D.powers[i].name+'. '+(D.powers[i].proof||''),1)}})}}},
 why:()=>D.powers.flatMap(p=>whyOf(p.name,p))});
/* 15. Multiwersum: trzy drzwi */
SC.push({id:'futures',inter:true,show:()=>D.futures.length>=1,mount(el){STATE.doors=STATE.doors||{open:{},cur:-1};const st=STATE.doors,F=D.futures;
 el.append(ey(T.ey.futures(D.meta.year+1)),h('p',{class:'lead','data-r':''},T.doorHint));const row=h('div',{class:'doors','data-r':''}),panel=h('div',{class:'dpanel','aria-live':'polite'});
 const open=i=>{st.open[i]=true;st.cur=i;const d=$$('.door',el)[i];if(d){vpAt(d);d.setAttribute('aria-expanded','true')}show(i)};
 const show=i=>{const f=F[i];panel.style.setProperty('--c',ACC(i));panel.replaceChildren(h('span',{class:'eyebrow',style:'color:'+ACC(i)},T.doors[f.door]),h('b',{class:'h3'},f.title),f.why?h('p',{class:'txt'},f.why):null,f.firstStep?h('div',{class:'step'},h('span',{class:'note mono'},T.firstStep),h('p',{class:'lead',style:'font-size:16px'},f.firstStep)):null);
  enter(panel,[{transform:'translateY(12px)'},{transform:'none'}],{duration:SPB()*1500})};
 F.forEach((f,i)=>{const c=ACC(i),d=h('button',{class:'door',type:'button','aria-expanded':String(!!st.open[i]),'data-int':'',style:'--c:'+c,'aria-label':T.doors[f.door]+': '+f.title},h('div',{class:'fr'}),h('div',{class:'lf'},h('i'),h('span',null,T.doors[f.door])));
  d.addEventListener('click',()=>open(i));row.append(d)});
 el.append(row,panel);$$('.door',row).forEach(vpAt);if(st.cur>=0)show(st.cur);else panel.append(h('p',{class:'note'},' '));reveal(el);
 let acc=2.6;const at=F.map(f=>{const x=acc;acc+=Math.min(9,rt([f.title,f.why,f.firstStep].join(' '),2,.29));return x});const done={};
 return{dur:acc+.6,say:T.ey.futures(D.meta.year+1)+'. '+T.doorHint,tick(t){at.forEach((x,i)=>{if(t>=x&&!done[i]){done[i]=1;open(i);if(NAR.on){const f=F[i];narSay(T.doors[f.door]+'. '+f.title+'. '+(f.why||'')+' '+(f.firstStep?T.firstStep+': '+f.firstStep:''),1)}}})}}},
 why:()=>D.futures.map(f=>({label:f.title,src:f.src||'',kind:f.kind||'możliwość'}))});

/* 16. Między nami: wpadki, zaskoczenia i wspólne żarty jako czat; dymki wchodzą na bity, kropki „pisze…” w tempie */
SC.push({id:'between',inter:true,show:()=>D.between.length>=1,mount(el){const B=D.between,sb=SPB();STATE.btw=STATE.btw||{i:0};const st=STATE.btw;el.style.setProperty('--sb',sb.toFixed(3)+'s');
 el.append(ey(T.ey.between),h('h2',{class:'h2','data-r':''},T.btwH(B.length)));
 const stage=h('div',{class:'btw','data-int':'','data-r':''}),dots=h('div',{class:'bdots'});el.append(stage,dots);
 /* długość akcji w bitach: nagłówek, Twój dymek, „pisze…”, odpowiedź, puenta; każda część ma czas na przeczytanie */
 const rd=(t,k)=>Math.max(2,Math.ceil((.3+wc(t)*k)/sb));
 const plan=B.map(b=>{const p={};let t=0;p.head=t;t+=1;if(b.you){p.you=t;t+=rd(b.you,.21)}if(b.me){p.typ=t;t+=2;p.me=t;t+=rd(b.me,.21)}if(b.line){p.line=t;t+=rd(b.line,.23)}p.len=t;return p});
 const secs=plan.map(p=>p.len*sb+.8),at=[];let acc=0;secs.forEach(x=>{at.push(acc);acc+=x});
 let cur=-1;const pop=(n,beat,d0)=>enter(n,[{transform:'translateY(14px) scale(.96)'},{transform:'none'}],{duration:600,delay:d0+beat*sb*1000});
 const show=i=>{cur=i;st.i=i;[...dots.children].forEach((d,j)=>{d.classList.toggle('on',j===i);d.setAttribute('aria-current',String(j===i))});const b=B[i],p=plan[i];
  const head=h('div',{class:'bhead'},h('span',{class:'btag '+b.type},T.btw[b.type]),h('b',{class:'h3'},b.title)),
   you=b.you?h('div',{class:'bub you'},h('span',{class:'who'},T.you),h('p',null,b.you)):null,
   typ=b.me?h('div',{class:'bub me typing','aria-hidden':'true'},h('i'),h('i'),h('i')):null,
   me=b.me?h('div',{class:'bub me'},h('span',{class:'who'},D.meta.assistant),h('p',null,b.me)):null,
   line=b.line?h('p',{class:'lead bline'},b.line,kindTag(b.kind)):null;
  stage.replaceChildren(h('div',{class:'bitem'},head,you,b.me?h('div',{class:'mew'},typ,me):null,line));
  if(RM||CUE.quiet){if(typ)typ.hidden=true;return}const d0=qd(.05)*1000;pop(head,p.head,d0);pop(you,p.you,d0);pop(line,p.line,d0);
  if(typ){typ.animate([{opacity:0},{opacity:1}],{duration:sb*900,delay:d0+p.typ*sb*1000,easing:EZ.fade,fill:'backwards'});typ.animate([{opacity:1},{opacity:0}],{duration:sb*600,delay:d0+p.me*sb*1000-sb*500,easing:EZ.fade,fill:'forwards'});pop(me,p.me,d0)}};
 B.forEach((b,i)=>{const d=h('button',{type:'button','aria-label':T.btwN(i+1)+': '+b.title},h('i'));d.addEventListener('click',e=>{e.stopPropagation();show(i)});dots.append(d)});
 stage.addEventListener('click',()=>show((cur+1)%B.length));if(B.length<2)dots.hidden=true;show(st.i<B.length?st.i:0);reveal(el);
 /* lektor: nagłówek i pierwsza akcja od razu, kolejne w kolejce, gdy wchodzą na ekran (zegar karty stoi, dopóki mówi) */
 const itx=b=>[T.btw[b.type]+'. '+b.title,b.you,b.me?D.meta.assistant+': '+b.me:'',b.line].filter(Boolean).join('. ');
 return{dur:acc+.4,say:T.ey.between+'. '+T.btwH(B.length)+'. '+itx(B[0]),tick(t){if(CUR&&CUR.touched)return;let k=0;while(k<B.length-1&&t>=at[k+1])k++;if(k!==cur){show(k);if(k>0&&NAR.on)narSay(itx(B[k]),true)}}}},
 why:()=>D.between.map(b=>({label:b.title,src:b.src||'',kind:b.kind||''}))});

/* 17. Wiadomość od asystenta: animacja z matematyki (epicykle Fouriera + cząstki + fale) */
function dft(pts){const N=pts.length,o=[];for(let k=0;k<N;k++){let re=0,im=0;for(let n=0;n<N;n++){const a=-TAU*k*n/N,c=Math.cos(a),sn=Math.sin(a);re+=pts[n][0]*c-pts[n][1]*sn;im+=pts[n][0]*sn+pts[n][1]*c}
 re/=N;im/=N;o.push({re,im,f:k>N/2?k-N:k,amp:Math.hypot(re,im)})}return o.sort((a,b)=>b.amp-a.amp)}
function variant(){const a=D.meta.assistant.toLowerCase();return/claude/.test(a)?'burst':/chatgpt|gpt|openai/.test(a)?'rosette':/gemini|bard/.test(a)?'sparkle':'rose'}
function symbolCurve(v,seed){const r=rng(seed),M=384,P=[];
 if(v==='burst'){const N=11,rays=[];for(let k=0;k<N;k++)rays.push({a:TAU*k/N+(r()-.5)*.22,l:.42+r()*.58,w:.075+r()*.05});
  for(let j=0;j<M;j++){const th=TAU*j/M;let rr=.2;rays.forEach(q=>{let d=Math.abs(((th-q.a)%TAU+TAU)%TAU);d=Math.min(d,TAU-d);rr+=q.l*.8*Math.exp(-((d/q.w)**2))});P.push([rr*Math.cos(th),rr*Math.sin(th)])}}
 else if(v==='rosette'){for(let j=0;j<M;j++){const t=TAU*j/M;P.push([5*Math.cos(t)+3*Math.cos(5*t),5*Math.sin(t)-3*Math.sin(5*t)])}}
 else if(v==='sparkle'){for(let j=0;j<M;j++){const t=TAU*j/M,c=Math.cos(t),sn=Math.sin(t);P.push([Math.sign(c)*Math.abs(c)**3*.86,Math.sign(sn)*Math.abs(sn)**3*1.08])}}
 else{const k=[3,5,7,4,6][seed%5];for(let j=0;j<M;j++){const t=TAU*j/M,rr=Math.cos(k*t);P.push([rr*Math.cos(t),rr*Math.sin(t)])}}
 let mx=0;P.forEach(p=>mx=Math.max(mx,Math.hypot(p[0],p[1])));return P.map(p=>[p[0]/mx,p[1]/mx])}
function msgLines(){const m=D.message,L=[];if(m.hello)L.push({t:m.hello,k:'hello'});m.callbacks.forEach(c=>L.push({t:c,k:'cb'}));if(m.insight)L.push({t:m.insight,k:'insight'});if(m.closing)L.push({t:m.closing,k:'closing'});if(m.ps)L.push({t:m.ps,k:'ps'});return L}
function msgTimeline(L){const E0=4.2,TAIL=2.2;let d=L.map(l=>Math.min(6.5,Math.max(2.6,2.2+l.t.length*.045)));let S=d.reduce((a,b)=>a+b,0);
 const lo=20-E0-TAIL,hi=35-E0-TAIL;if(S<lo)d=d.map(x=>x*lo/S);else if(S>hi)d=d.map(x=>Math.max(2.2,x*hi/S));S=d.reduce((a,b)=>a+b,0);
 const st=[];let t=E0;d.forEach(x=>{st.push(t);t+=x});return{st,d,end:t,total:t+TAIL,E0}}
const GLY={open:(c,s)=>{c.beginPath();c.arc(0,0,s,0,TAU);c.stroke()},universe:(c,s)=>{for(let i=0;i<5;i++){const a=i/5*TAU*2-Math.PI/2;i?c.lineTo(Math.cos(a)*s,Math.sin(a)*s):(c.beginPath(),c.moveTo(Math.cos(a)*s,Math.sin(a)*s))}c.closePath();c.stroke()},
 rabbit:(c,s)=>{c.beginPath();for(let i=0;i<60;i++){const t=i/60*TAU*2.2,r=s*t/(TAU*2.2);i?c.lineTo(r*Math.cos(t),r*Math.sin(t)):c.moveTo(0,0)}c.stroke()},wins:(c,s)=>{c.beginPath();c.moveTo(-s*.7,0);c.lineTo(-s*.15,s*.6);c.lineTo(s*.8,-s*.6);c.stroke()},
 futures:(c,s)=>{c.beginPath();c.moveTo(-s*.6,s);c.lineTo(-s*.6,-s*.2);c.arc(0,-s*.2,s*.6,Math.PI,0);c.lineTo(s*.6,s);c.stroke()},powers:(c,s)=>{c.beginPath();c.rect(-s*.6,-s*.85,s*1.2,s*1.7);c.stroke()},
 eras:(c,s)=>{c.beginPath();c.moveTo(-s,0);c.lineTo(s,0);c.stroke();[-s,0,s].forEach(x=>{c.beginPath();c.arc(x,0,s*.2,0,TAU);c.stroke()})},poster:(c,s)=>{c.beginPath();c.arc(0,0,s*.7,Math.PI,0);c.stroke();c.beginPath();c.moveTo(-s,0);c.lineTo(s,0);c.stroke()}};
function wrap(c,text,font,maxW){c.font=font;const out=[];let line='';for(const w of text.split(' ')){const tt=line?line+' '+w:w;if(c.measureText(tt).width>maxW&&line){out.push(line);line=w}else line=tt}if(line)out.push(line);return out}
function makeMsg(){const L=msgLines(),TL=msgTimeline(L),v=variant(),seed=hash(D.meta.name+D.meta.assistant+D.meta.year),pts=symbolCurve(v,seed),co=dft(pts).slice(0,v==='burst'?110:60);
 const at=u=>{let x=0,y=0;for(const c of co){const a=TAU*c.f*u,cs=Math.cos(a),sn=Math.sin(a);x+=c.re*cs-c.im*sn;y+=c.re*sn+c.im*cs}return[x,y]};
 const TR=[];for(let j=0;j<=480;j++)TR.push(at(j/480));
 const r=rng(seed^0x9e3779b9),N=RM?0:1300,S={hx:new Float32Array(N),hy:new Float32Array(N),u:new Float32Array(N),off:new Float32Array(N),ph:new Float32Array(N),sz:new Float32Array(N),al:new Float32Array(N)};
 for(let i=0;i<N;i++){S.hx[i]=r()*720;S.hy[i]=r()*1280;S.u[i]=r();S.off[i]=r();S.ph[i]=r()*TAU;S.sz[i]=1.4+r()*r()*3.2;S.al[i]=.45+r()*.55}
 const gl=DECK.map(d=>d.id).filter(id=>GLY[id]);return{L,TL,v,co,TR,S,N,gl,lay:null}}
function msgLayout(M,c){const FF='"Bricolage Grotesque","Inter",system-ui,sans-serif',FB='Inter,system-ui,sans-serif',font=k=>k==='ps'?`italic 400 30px ${FB}`:k==='hello'?`700 46px ${FF}`:k==='insight'?`700 40px ${FF}`:`600 38px ${FF}`;
 return M.L.map(l=>{const f=font(l.k),lh=l.k==='ps'?40:l.k==='hello'?56:50,rows=wrap(c,l.t,f,560);return{f,lh,rows,hgt:rows.length*lh,k:l.k,col:l.k==='insight'?PAL.a1:l.k==='ps'?PAL.a2:PAL.paper}})}
function msgFrame(c,M,t,chip,solid){const W=720,H=1280,TL=M.TL,P=PAL;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowBlur=0;
 if(solid){c.fillStyle=P.ink;c.fillRect(0,0,W,H);const vg=c.createRadialGradient(W/2,H*.3,40,W/2,H*.3,H*.8);vg.addColorStop(0,P.tint);vg.addColorStop(1,P.ink);c.fillStyle=vg;c.fillRect(0,0,W,H)}
 else{c.clearRect(0,0,W,H);const vg=c.createRadialGradient(W/2,H*.3,40,W/2,H*.3,H*.8);vg.addColorStop(0,'rgba(14,15,19,.18)');vg.addColorStop(1,'rgba(14,15,19,.55)');c.fillStyle=vg;c.fillRect(0,0,W,H)}
 const mv=eio(clamp01((t-3.6)/1.2)),cx=W/2,cy=lerp(H*.42,H*.2,mv),R0=lerp(200,110,mv);
 /* impulsy: każda linijka startuje falą */
 let pulse=0;const rings=[];TL.st.forEach(st=>{const a=t-st;if(a>0){pulse+=Math.exp(-a*1.7);if(a<2.4)rings.push(a)}});
 const breath=t>4?1+.03*Math.sin((t-4)*TAU/3.6)+.04*Math.min(1,pulse):1,R=R0*breath;
 /* symbole wcześniejszych kart w tle (podczas callbacks) */
 const cbS=TL.st[M.L.findIndex(l=>l.k==='cb')],cbE=(()=>{let e=-1;M.L.forEach((l,i)=>{if(l.k==='cb')e=TL.st[i]+TL.d[i]});return e})();
 if(cbS!=null&&cbE>0&&t>cbS-1&&t<cbE+1.5){const fa=clamp01((t-cbS+1)/1.2)*clamp01((cbE+1.5-t)/1.2);c.save();c.lineWidth=2.2;c.lineCap='round';c.lineJoin='round';
  M.gl.forEach((id,i)=>{const x=70+((i*197+53)%580),y=H-((t-cbS+1)*34+i*163)%H,sc=16+(i%3)*7;c.save();c.translate(x,y);c.rotate(Math.sin(t*.4+i)*.3);c.globalAlpha=.22*fa;c.strokeStyle=[P.a1,P.a2,P.a3][i%3];GLY[id](c,sc);c.restore()});c.restore()}
 /* cząstki zbiegają się do krzywej znaku */
 const TRn=M.TR.length-1,S=M.S;if(M.N){c.globalCompositeOperation='lighter';const cols=[P.a1,P.a2,P.paper],fade=clamp01(t/1.2);
  for(let g=0;g<3;g++){c.fillStyle=cols[g];for(let i=g;i<M.N;i+=3){let x=S.hx[i]+Math.sin(t*.5+S.ph[i])*30,y=S.hy[i]+Math.cos(t*.4+S.ph[i]*1.3)*30;
   const cw=eio(clamp01((t-.5-S.off[i]*1.4)/2.2));if(cw>0){const u=((S.u[i]+t*.01*(1+S.off[i]))%1+1)%1,jj=u*TRn,j0=Math.floor(jj),pf=jj-j0,p0=M.TR[j0],p1=M.TR[Math.min(TRn,j0+1)],sp=1+(S.off[i]-.5)*.5;
    const ox=(p0[0]+(p1[0]-p0[0])*pf)*R*sp+Math.sin(t*1.1+S.ph[i])*5,oy=(p0[1]+(p1[1]-p0[1])*pf)*R*sp+Math.cos(t*.9+S.ph[i])*5;x=lerp(x,cx+ox,cw);y=lerp(y,cy+oy,cw)}
   for(const a of rings){const dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,e=(d-a*240)/34,pu=22*Math.exp(-e*e)*(1-a/2.4);x+=dx/d*pu;y+=dy/d*pu}
   c.globalAlpha=S.al[i]*fade*(.7+.3*Math.sin(t*2+S.ph[i]*3));c.fillRect(x,y,S.sz[i],S.sz[i])}}c.globalCompositeOperation='source-over';c.globalAlpha=1}
 /* fale dźwiękowe */
 rings.forEach(a=>{c.globalAlpha=.5*(1-a/2.4);c.strokeStyle=P.a2;c.lineWidth=2.5*(1-a/3);c.beginPath();c.arc(cx,cy,a*240,0,TAU);c.stroke()});c.globalAlpha=1;
 /* znak: epicykle rysują krzywą */
 const sd=clamp01((t-1)/3),n=Math.floor(sd*TRn),done=clamp01((t-4)/.8);
 if(n>1){c.save();c.lineCap='round';c.lineJoin='round';
  if(done>0){const gr=c.createRadialGradient(cx,cy,0,cx,cy,R*1.8);gr.addColorStop(0,P.a1+'50');gr.addColorStop(1,P.a1+'00');c.globalAlpha=done;c.fillStyle=gr;c.fillRect(cx-R*2,cy-R*2,R*4,R*4);c.globalAlpha=1}
  const path=(sc,rot)=>{c.beginPath();const cr=Math.cos(rot),sr=Math.sin(rot);for(let j=0;j<=n;j++){const p=M.TR[j],x=(p[0]*cr-p[1]*sr)*R*sc,y=(p[0]*sr+p[1]*cr)*R*sc;j?c.lineTo(cx+x,cy+y):c.moveTo(cx+x,cy+y)}};
  if(M.v==='rosette'&&done>0){path(.8,Math.PI/6);c.globalAlpha=.55*done;c.strokeStyle=P.a2;c.lineWidth=4;c.stroke();c.globalAlpha=1}
  path(1,0);if(done>0&&(M.v==='sparkle'||M.v==='burst')){const gf=c.createRadialGradient(cx,cy,0,cx,cy,R);gf.addColorStop(0,M.v==='sparkle'?P.paper:P.a1);gf.addColorStop(.55,P.a1);gf.addColorStop(1,M.v==='sparkle'?P.a3:P.a2);c.globalAlpha=(M.v==='sparkle'?.85:.5)*done;c.fillStyle=gf;c.fill();c.globalAlpha=1}
  c.strokeStyle=P.a1;c.lineWidth=Math.max(3,R*.028);c.shadowColor=P.a1;c.shadowBlur=done*R*.15+3;c.stroke();c.restore()}
 const ea=1-clamp01((t-4.2)/1);if(sd>0&&ea>0){c.save();let x=cx,y=cy;for(const k of M.co.slice(0,40)){const a=TAU*k.f*sd,cs=Math.cos(a),sn=Math.sin(a),dx=(k.re*cs-k.im*sn)*R,dy=(k.re*sn+k.im*cs)*R,rad=k.amp*R;
   if(rad>1.5){c.globalAlpha=.2*ea;c.strokeStyle=P.paper;c.lineWidth=1.1;c.beginPath();c.arc(x,y,rad,0,TAU);c.stroke()}c.globalAlpha=.45*ea;c.strokeStyle=P.a2;c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke();x+=dx;y+=dy}
  c.globalAlpha=ea;c.fillStyle=P.paper;c.beginPath();c.arc(x,y,5,0,TAU);c.fill();c.restore()}
 /* nazwa asystenta (zwykły tekst) */
 const na=eo(clamp01((t-3.2)/.9));if(na>0){const FF='"Bricolage Grotesque","Inter",system-ui,sans-serif',y=cy+R0+62;let fs=54;c.font=`800 ${fs}px ${FF}`;const ww=c.measureText(D.meta.assistant).width;if(ww>600){fs=Math.floor(fs*600/ww);c.font=`800 ${fs}px ${FF}`}
  c.textAlign='center';c.textBaseline='alphabetic';c.globalAlpha=na;c.fillStyle=P.paper;c.fillText(D.meta.assistant,cx,y+(1-na)*10);c.globalAlpha=na*.75;c.fillStyle=P.a2;c.font='500 19px "JetBrains Mono",ui-monospace,monospace';c.fillText(T.msgFor,cx,y+32);c.globalAlpha=1}
 /* fala pod nazwą */
 if(t>3.4){const wy=cy+R0+118,amp=4+20*Math.min(1.2,pulse);c.globalAlpha=.55*clamp01((t-3.4)/1);c.strokeStyle=P.a2;c.lineWidth=2;c.beginPath();for(let x=60;x<=660;x+=5){const e=Math.sin((x-60)/600*Math.PI),y=wy+Math.sin(x*.045+t*4.2)*Math.sin(x*.011-t*1.3)*amp*e;x>60?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.globalAlpha=1}
 /* napisy: bieżąca linijka + poprzednia przygaszona; na końcu zostają dwie ostatnie */
 if(!M.lay)M.lay=msgLayout(M,c);let k=-1;TL.st.forEach((st,i)=>{if(t>=st)k=i});
 if(k>=0){const y=770,cur=M.lay[k],pc=eio(clamp01((t-TL.st[k])/.6));c.textAlign='center';
  if(k>0){const pv=M.lay[k-1],pa=lerp(1,.36,pc),py=lerp(y,y-pv.hgt-16,pc);c.globalAlpha=pa;c.fillStyle=pv.col;c.font=pv.f;pv.rows.forEach((row,ri)=>{const yy=py+ri*pv.lh;if(yy>600-pv.lh*.2)c.fillText(row,360,yy)})}
  const off=k>0?(1-pc)*40:0;c.font=cur.f;c.textAlign='left';c.fillStyle=cur.col;let wi=0;const nW=cur.rows.join(' ').split(' ').length,stag=Math.min(.12,1/Math.max(1,nW));
  cur.rows.forEach((row,ri)=>{const rw=c.measureText(row).width;let x=360-rw/2;row.split(' ').forEach(wd=>{const a=eo(clamp01((t-TL.st[k]-wi*stag)/.45));c.globalAlpha=a;c.fillText(wd,x,y+off+ri*cur.lh+(1-a)*10);x+=c.measureText(wd+' ').width;wi++})});c.globalAlpha=1}
 /* końcowe przejście: ciepła poświata */
 const tf=clamp01((t-(TL.total-1.6))/1.6);if(tf>0){const gr=c.createRadialGradient(cx,cy,0,cx,cy,H);gr.addColorStop(0,P.a1+'33');gr.addColorStop(1,P.a1+'00');c.globalAlpha=tf;c.fillStyle=gr;c.fillRect(0,0,W,H);c.globalAlpha=1}
 if(chip&&D.meta.demo){c.fillStyle=P.a1;c.beginPath();c.roundRect?c.roundRect(40,40,120,40,20):c.rect(40,40,120,40);c.fill();c.fillStyle=P.ink;c.font='500 20px "JetBrains Mono",monospace';c.textAlign='center';c.fillText('DEMO',100,67)}
 c.restore()}
SC.push({id:'message',inter:true,show:()=>!!D.message,mount(el){el.classList.add('msg');el.setAttribute('data-int','');const W=720,H=1280,A=D.meta.assistant;
 const cv=h('canvas',{width:W,height:H,role:'img','aria-label':T.msgAria(A)}),ctx=cv.getContext('2d');
 const lines=msgLines(),letter=h('div',{class:'letter',hidden:true,role:'article'},lines.map(l=>h('p',{class:l.k==='ps'?'ps':''},l.t)),h('p',{class:'sg'},'— '+A));
 const B=(id,txt,pri)=>h('button',{class:'btn sm'+(pri?' pri':''),type:'button',id},txt);
 const bP=B('mp',T.pause),bS=B('ms',T.skip),bA=B('ma',T.again),bL=B('ml',T.letter),bH=B('mh',T.listen),bR=B('mr',T.rec),bF=B('mf',T.toFinale,true);bH.hidden=true;bR.hidden=true;bF.hidden=true;
 const ctl=h('div',{class:'mctl'},h('div',{class:'row'},bP,bS,bA,bF),h('div',{class:'row'},bL,bH,bR));el.append(cv,letter,ctl);
 let M=null,raf=0,tp=0,last=0,dead=false,running=false,ended=false,vis=true,recState='idle',recorder=null,chunks=[],blob=null,lastSec=-1,chip=false;
 const END=()=>M?M.TL.total:30,draw=t=>{if(M)msgFrame(ctx,M,t,chip,recState==='rec'||chip)};
 const setP=()=>{bP.textContent=running?T.pause:T.resume;bP.hidden=ended};
 function finish(){running=false;ended=true;cancelAnimationFrame(raf);tp=END();draw(tp);setP();bF.hidden=IDX>=DECK.length-1;
  if(recState==='rec')setTimeout(()=>{try{recorder.stop()}catch(e){recState='idle';bR.disabled=false;bR.textContent=T.rec;chip=false}},300)}
 function tick(now){if(dead||!running)return;tp+=Math.min(.1,(now-last)/1000);last=now;if(tp>=END()){finish();return}draw(tp);
  if(recState==='rec'){const sx=Math.ceil(END()-tp);if(sx!==lastSec){lastSec=sx;bR.textContent=T.recing(sx)}}raf=requestAnimationFrame(tick)}
 function run(){if(running||dead||ended||!vis||document.hidden||!M)return;running=true;last=performance.now();setP();raf=requestAnimationFrame(tick)}
 function halt(){running=false;cancelAnimationFrame(raf);setP()}
 function play(){halt();ended=false;tp=0;bF.hidden=true;run()}
 bP.addEventListener('click',()=>{if(recState==='rec')return;if(running)halt();else run();if(!running)setP()});
 bS.addEventListener('click',()=>{if(recState==='rec')return;finish()});
 bA.addEventListener('click',()=>{if(recState==='rec')return;play()});
 bF.addEventListener('click',()=>navBy(1));
 bL.addEventListener('click',()=>{const o=letter.hidden;letter.hidden=!o;bL.textContent=o?T.letterClose:T.letter;bL.setAttribute('aria-expanded',String(o));if(o&&running)halt()});
 const vc=()=>{if(document.hidden)halt();else if(!ended&&letter.hidden)run()};document.addEventListener('visibilitychange',vc);
 /* nagranie: dwa kroki (nagraj, potem pobierz) */
 const MIME=()=>{try{return['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(x=>MediaRecorder.isTypeSupported(x))||null}catch(e){return null}};
 bR.addEventListener('click',async()=>{if(recState==='ready'){await saveFile('ai-friend-wrapped-wiadomosc.webm',blob);return}if(recState!=='idle')return;
  try{const mime=MIME(),stream=cv.captureStream(30);chunks=[];recorder=new MediaRecorder(stream,Object.assign({videoBitsPerSecond:2500000},mime?{mimeType:mime}:{}));
   recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
   recorder.onstop=()=>{chip=false;if(dead)return;draw(END());blob=new Blob(chunks,{type:'video/webm'});bR.disabled=false;if(!blob.size){recState='idle';bR.textContent=T.rec;toast(T.recEmpty);return}
    recState='ready';bR.textContent=T.recDl((blob.size/1048576).toFixed(1).replace('.',D.meta.lang==='en'?'.':',')+' MB');window.__afwVideo={size:blob.size,type:blob.type,sec:END()};toast(T.recReady)};
   recorder.start(250);recState='rec';chip=true;bR.disabled=true;letter.hidden=true;play()}
  catch(e){recState='idle';bR.hidden=true;toast(T.recNo)}});
 /* posłuchaj: tts Claude, inaczej speechSynthesis; tylko z kliknięcia */
 const lang=D.meta.say,voice=()=>{try{return speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang))||null}catch(e){return null}};
 let speaking=false,useT=null;const setH=v=>{speaking=v;bH.textContent=v?T.stop:T.listen};
 bH.addEventListener('click',async()=>{const all=lines.map(l=>l.t);
  if(speaking){setH(false);try{if(useT)await useT.stop();else speechSynthesis.cancel()}catch(e){}return}
  try{setH(true);if(useT){useT.speak(all.map(text=>({text,language:lang}))).catch(()=>{}).finally(()=>setH(false))}
   else{const vv=voice();speechSynthesis.cancel();all.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(x);u.lang=ttsLoc(lang);if(vv)u.voice=vv;if(i===all.length-1)u.onend=()=>setH(false);speechSynthesis.speak(u)})}}catch(e){setH(false)}});
 (async()=>{const t=inClaude()?await ensureTTS():null;if(dead)return;if(t){useT=t;bH.hidden=false;try{t.onState(e=>{if(e&&e.state==='idle')setH(false)})}catch(e){}return}
  if('speechSynthesis'in window){if(voice())bH.hidden=false;else speechSynthesis.onvoiceschanged=()=>{if(!dead&&voice())bH.hidden=false}}})();
 let okRec=false;try{okRec=typeof MediaRecorder!=='undefined'&&!!cv.captureStream&&!!MIME()}catch(e){}if(okRec)canSave().then(ok=>{if(ok&&!dead)bR.hidden=false});
 const io='IntersectionObserver'in window?new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis&&!ended&&letter.hidden)run();else if(!vis)halt()},{threshold:.05}):null;if(io)io.observe(cv);
 const q0=CUE.quiet;fontsReady().then(()=>{if(dead)return;M=makeMsg();if(RM){letter.hidden=false;bL.textContent=T.letterClose;finish()}else if(q0)finish();else play()});
 return{say:lines.map(l=>l.t).join(' '),durFn:()=>M?M.TL.total+1.6:30,destroy(){dead=true;halt();document.removeEventListener('visibilitychange',vc);if(io)io.disconnect();try{if(recorder&&recorder.state==='recording')recorder.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}try{useT&&useT.stop&&useT.stop().catch(()=>{})}catch(e){}}}},
 why:()=>[]});
/* 18. Finał */
async function shareBlob(){await fontsReady();const W=1080,H=1920,cv=h('canvas',{width:W,height:H}),c=cv.getContext('2d');c.fillStyle=PAL.ink;c.fillRect(0,0,W,H);drawWorld(c,W,H,D.world,1,hash(D.title+D.world));
 const P=sigilPts();c.save();c.translate(W/2,560);c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]*300,p[1]*300):c.moveTo(p[0]*300,p[1]*300));c.strokeStyle=PAL.a1;c.lineWidth=7;c.shadowColor=PAL.a1;c.shadowBlur=30;c.stroke();c.restore();
 c.textAlign='center';c.fillStyle=PAL.a1;c.font='500 34px "JetBrains Mono",monospace';c.fillText(T.myYear(D.meta.year),W/2,1010);
 const rows=wrap(c,D.title,'800 84px "Bricolage Grotesque",Inter,sans-serif',900);c.fillStyle=PAL.paper;rows.slice(0,4).forEach((r,i)=>c.fillText(r,W/2,1110+i*92));
 let y=1110+Math.min(4,rows.length)*92+70;if(D.word){c.fillStyle=PAL.muted;c.font='400 34px Inter,sans-serif';c.fillText(T.word,W/2,y);c.fillStyle=PAL.a1;c.font='800 96px "Bricolage Grotesque",Inter,sans-serif';c.fillText(D.word,W/2,y+104)}
 c.fillStyle=PAL.muted;c.font='500 28px "JetBrains Mono",monospace';c.fillText('AI FRIEND WRAPPED '+D.meta.year,W/2,H-90);return new Promise(r=>cv.toBlob(r,'image/png'))}
SC.push({id:'finale',inter:true,show:()=>true,mount(el){el.classList.add('center','fin');
 const sv=sigilSVG();el.append(ey(T.ey.finale),h('div',{class:'sigwrap'},sv),h('p',{class:'fin-line kin'},words(D.finale?D.finale.line:D.title)));
 const bR=h('button',{class:'btn pri',type:'button','data-int':''},T.replay),bP=h('button',{class:'btn',type:'button','data-int':'',hidden:true},T.png),bO=INJ?null:h('button',{class:'btn',type:'button','data-int':''},T.other),bL=(API&&SRCJSON&&!SHARED&&!D.meta.demo)?h('button',{class:'btn',type:'button','data-int':''},T.link.btn):null;
 const sn=h('p',{class:'note fnote','data-r':'',hidden:true},T.shareNote);el.append(h('div',{class:'row','data-r':''},bR,bP,bL,bO),sn);
 bR.addEventListener('click',()=>nav(0));if(bO)bO.addEventListener('click',toStart);if(bL)bL.addEventListener('click',openLinkDlg);
 bP.addEventListener('click',async()=>{bP.disabled=true;try{const b=await shareBlob();await saveFile('moj-rok-'+D.meta.year+'.png',b)}finally{bP.disabled=false}});
 canSave().then(ok=>{if(ok){bP.hidden=false;sn.hidden=false}});
 {const p=$('path[data-draw]',sv);p.setAttribute('fill',PAL.a1);p.setAttribute('fill-opacity',RM||CUE.quiet?'.14':'0');if(!RM&&!CUE.quiet)p.animate([{fillOpacity:0},{fillOpacity:.14}],{duration:1500,delay:2000,fill:'forwards'})}
 kinetic($('.kin',el));drawPaths(el,100,2000);reveal(el)},
 why:()=>D.how?[{label:T.scope,src:D.how,kind:''}]:[]});

/* ================= TALIA I NAWIGACJA ================= */
const DUR=new Map();let loopRaf=0,el0=0,lastT=0;
function cardWhy(c){try{return(c.why?c.why():[]).filter(x=>x&&(x.src||x.kind))}catch(e){return[]}}
function go(i,o){if(!DECK.length)return;i=Math.max(0,Math.min(DECK.length-1,i));if(CUR&&CUR.i===i&&!(o&&o.force))return;const dir=CUR?(i>=CUR.i?1:-1):1,old=CUR;closeSheet();narStop();
 const card=DECK[i],tk=tid(card.id);clkCue(tk);musTo(tk);const sb=SPB();$('#frame').style.setProperty('--spb',sb.toFixed(3)+'s');
 const vel=!!(o&&o.veil)&&!RM,kD=drive(i),Rv=revBeats(kD,sb)*sb;if(!vel&&VE.ph!=='idle')veilOff();try{$('#frame').scrollTop=$('#frame').scrollLeft=0}catch(e){}
 const el=h('section',{class:'sc',tabindex:'-1','aria-label':T.card+' '+(i+1)+' '+T.of+' '+DECK.length});$('#card').append(el);let inst={};REV=0;
 CUE.land=RM?0:Rv;CUE.quiet=!RM&&!!old&&dir<0;
 try{inst=card.mount(el)||{}}catch(e){console.error(e);el.replaceChildren(h('p',{class:'lead'},'—'))}
 CUE.land=0;CUE.quiet=false;wdTo(card.id==='message'?.5:1);
 CUR={i,el,inst,card,touched:false,cap:0,said:false};IDX=i;el0=0;
 /* jedno przejście dla wszystkich kart: ruch jednej kamery (3 bity od „raz”), rack focus ze starej karty na nową, kolor przechodzi dalej w chmurach */
 const fx=!RM;let Tc=0;
 if(old){try{old.inst.destroy&&old.inst.destroy()}catch(e){}old.el.style.pointerEvents='none';old.el.setAttribute('aria-hidden','true');old.el.style.zIndex='0';if(!fx||vel){old.el.remove();CAM.L=CAM.L.filter(l=>l.el!==old.el)}}
 if(fx){Tc=camGo(vel?null:old&&old.el,el,dir,Rv,kD,vel);if(vel){VE.ph='out';VE.t=0;VE.Ro=Rv*(kD>.66?.5:.62)}}flCard(i,Tc);
 DUR.set(i,inst.dur||Math.min(24,Math.max(6.5,2.6+wc(el.textContent)*.34,REV+2.4)));
 const nx=DECK[i+1];if(nx&&MUS.ok)trk(tid(nx.id));
 if(NAR.on&&!GATE){const say=inst.say||sayOf(el);setTimeout(()=>{if(CUR&&CUR.i===i&&NAR.on&&!GATE){CUR.said=true;narSay(say)}},fx?700:250)}
 try{history.replaceState(null,'','#karta-'+(i+1))}catch(e){}
 $('#prev').disabled=i===0;$('#next').disabled=i===DECK.length-1;const w=cardWhy(card);$('#why').disabled=!w.length;
 prog();updMini();bgTo(DECK.length>1?i/(DECK.length-1):1,Tc);try{el.focus({preventScroll:true})}catch(e){}startLoop()}
function curDur(){if(!CUR)return 8;const d=CUR.inst.durFn?CUR.inst.durFn():DUR.get(IDX)||8;return CUR.cap&&!CUR.inst.tick?Math.min(d,CUR.cap):d}
function prog(){const P=$('#prog');if(P.children.length!==DECK.length){P.replaceChildren(...DECK.map(()=>h('i',null,h('b'))))}
 [...P.children].forEach((x,j)=>{x.classList.toggle('done',j<IDX);x.classList.toggle('cur',j===IDX);const b=x.firstChild;b.style.transform=j<IDX?'none':j>IDX?'scaleX(0)':(AUTO?'scaleX('+clamp01(el0/curDur()).toFixed(4)+')':'none');b.style.opacity=j===IDX&&!AUTO?'.55':''});
 P.classList.toggle('held',!!(CUR&&CUR.touched&&AUTO))}
/* karta „żyje” (zegar i auto-kroki), gdy nic jej nie wstrzymuje; z lektorem zegar stoi, dopóki mówi */
function canRun(){return AUTO&&!GATE&&!HELD&&!SHEET&&!document.hidden&&CUR&&!CUR.touched}
function startLoop(){cancelAnimationFrame(loopRaf);lastT=performance.now();let wasBusy=false;
 const st=now=>{const dt=Math.min(.5,(now-lastT)/1000);lastT=now;lvl();MUS.amb+=(MUS.lvl-MUS.amb)*(1-Math.exp(-dt/2));
  const ev=GATE?0:clkStep(dt);
  /* scena: obrót liczony w bitach (tempo wygładzone ~2,5 s), kamera, bokeh, chmury; nic nie pulsuje na bicie */
  if(!RM){ROT.bpm+=((CLK.b||120)-ROT.bpm)*(1-Math.exp(-dt/8));ROT.b+=dt*ROT.bpm/60}camStep(dt);wdStep(dt);fxStep();flFrame(dt);if(veilStep(dt))return;
  if(CUR&&wasBusy&&!NAR.busy&&CUR.said)CUR.cap=el0+1.4;wasBusy=NAR.busy;
  if(canRun()&&!(NAR.on&&NAR.busy)){el0+=dt;if(CUR.inst.tick){try{CUR.inst.tick(el0)}catch(e){console.error(e)}}
   const d=curDur(),b=$('#prog').children[IDX]&&$('#prog').children[IDX].firstChild;if(b)b.style.transform='scaleX('+clamp01(el0/d).toFixed(4)+')';
   /* czas minął: z muzyką czekamy na najbliższe „raz” (najwyżej takt), bez muzyki od razu */
   if(el0>=d&&IDX<DECK.length-1&&!NAR.busy&&VE.ph==='idle'){const sb=SPB(),Lw=leadFor(IDX+1,sb),bd=((((CLK.d-CLK.pos)%4)+4)%4)*sb;
    if(RM){if(!CLK.live||ev===2||el0>=d+4*sb+.1){go(IDX+1);return}}else if(bd<=Lw+.008||el0>=d+4*sb+.1)nav(IDX+1,{lead:bd<=Lw+.008?bd:Lw})}}
  loopRaf=requestAnimationFrame(st)};loopRaf=requestAnimationFrame(st)}
function setAuto(v){AUTO=v;const b=$('#autobtn');b.setAttribute('aria-pressed',String(v));b.setAttribute('aria-label',v?T.autoOn:T.autoOff);b.title=v?T.autoOn:T.autoOff;
 b.innerHTML=v?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>';if(v&&CUR)CUR.touched=false;prog()}
function openSheet(){if(!CUR)return;const w=cardWhy(CUR.card);if(!w.length)return;SHEET=true;$('#shh').textContent=T.why;$('#shx').textContent=T.close;
 $('#shl').replaceChildren(...w.map(x=>h('li',null,h('b',{text:x.label}),x.src?h('span',{class:'note'},T.src+': '+x.src):null,x.kind?h('span',{class:'kind'},T.kind[x.kind]||x.kind):null)));
 $('#shs').textContent=[D.meta.scope?T.scope+': '+D.meta.scope:'',D.how].filter(Boolean).join(' · ');$('#sheet').hidden=false;$('#shx').focus()}
function closeSheet(){if(!SHEET)return;SHEET=false;$('#sheet').hidden=true;$('#linkdlg').hidden=true;try{$('#why').focus({preventScroll:true})}catch(e){}}
function buildDeck(){DECK=SC.filter(c=>{try{return c.show()}catch(e){return false}})}
function startDeck(data,opts){D=data;T=I18N[D.meta.lang]||I18N.pl;document.documentElement.lang=D.meta.say;SIGD='';STATE={};palette();buildDeck();
 /* warianty utworów: przy każdym kolejnym seansie w tej karcie przeglądarki druga połowa */try{VAR=(+sessionStorage.getItem('afwv')||0)+1;sessionStorage.setItem('afwv',String(VAR))}catch(e){VAR=Math.random()<.5?0:1}
 document.title='AI Friend Wrapped '+D.meta.year+(D.meta.name?' · '+D.meta.name:'');$('#start').hidden=true;$('#deck').hidden=false;$('#demochip').hidden=!D.meta.demo;$('#brandchip').textContent='AI Friend Wrapped '+D.meta.year;
 $('#prev').setAttribute('aria-label',T.prev);$('#next').setAttribute('aria-label',T.next);$('#why').textContent=T.why;$('#exitbtn').setAttribute('aria-label',T.exit);$('#exitbtn').title=T.exit;$('#exitbtn').hidden=INJ;
 $('#mini').replaceChildren();setAuto(AUTO);$('#card').replaceChildren();CUR=null;IDX=-1;BG.prog=0;bgDraw();camReset();ROT.b=0;ROT.bpm=CLK.b||120;
 const m=/^#karta-(\d+)$/.exec(location.hash);GSTART=opts&&opts.resume&&m?Math.min(DECK.length,+m[1])-1:0;
 GATE=true;$('#gate').hidden=false;$('#gey').textContent=T.gate.ey(D.meta.year);$('#gh').textContent=T.gate.h(D.meta.name);$('#gl').textContent=T.gate.lead;$('#gplayt').textContent=T.gate.play;$('#gmute').textContent=T.gate.mute;$('#gnart').textContent=T.gate.nar;
 $('#prog').replaceChildren();musBtn();narBtn();clkCue(tid(DECK[GSTART].id));ROT.bpm=CLK.b||120;$('#frame').style.setProperty('--spb',SPB().toFixed(3)+'s');flSeed();fxSeed();flInit();flSize();flClear();flWarm(75);camLayers();veilSize();veilOff();trk(tid(DECK[GSTART].id));startLoop();narInit().then(ok=>{$('#gnarw').hidden=!ok;narBtn()});
 enter($('#gate .gin'),[{transform:'translateY(24px)'},{transform:'none'}],{duration:900,delay:150});setTimeout(()=>{try{$('#gplay').focus({preventScroll:true})}catch(e){}},60)}
function gateGo(sound){if(!GATE)return;GATE=false;MUS.on=sound;NAR.on=!!(sound&&NAR.ok&&$('#gnar').checked);if(sound)musUnlock();musBtn();narBtn();const g=$('#gate');
 /* bramka gaśnie przez 2 bity (światła w górę), w tym czasie kamera już wjeżdża w pierwszą kartę */
 if(RM)g.hidden=true;else{g.style.pointerEvents='none';g.animate([{opacity:1},{opacity:0}],{duration:Math.round(SPB()*2000),easing:'ease-in-out'}).onfinish=()=>{g.hidden=true;g.style.pointerEvents=''}}go(GSTART,{force:true})}
function toStart(){if(INJ)return;if(CUR){try{CUR.inst.destroy&&CUR.inst.destroy()}catch(e){}}cancelAnimationFrame(loopRaf);musStop(.4);narStop();GATE=false;$('#gate').hidden=true;fxClear();flClear();veilOff();$('#card').replaceChildren();camReset();CUR=null;DECK=[];$('#deck').hidden=true;$('#start').hidden=false;
 SHARED=false;SRCJSON=null;try{history.replaceState(null,'',stripW())}catch(e){}try{sessionStorage.removeItem('afw')}catch(e){}$('#paste').focus()}

/* wejście: tap lewo/prawo, swipe, przytrzymanie = pauza, klawiatura */
const isInt=t=>!!(t&&t.closest&&t.closest('button,a,input,textarea,summary,details,[data-int],[role=button]'));
let pd=null,holdT=0;
$('#card').addEventListener('pointerdown',e=>{if(isInt(e.target))return;pd={x:e.clientX,y:e.clientY,t:performance.now()};clearTimeout(holdT);holdT=setTimeout(()=>{HELD=true},260)});
window.addEventListener('pointerup',e=>{clearTimeout(holdT);const wasHeld=HELD;HELD=false;if(!pd)return;const dx=e.clientX-pd.x,dy=e.clientY-pd.y;const p=pd;pd=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){navBy(dx<0?1:-1);return}
 if(wasHeld||Math.hypot(dx,dy)>12||isInt(e.target))return;const r=$('#frame').getBoundingClientRect();if(p.x-r.left<r.width*.33)navBy(-1);else navBy(1)});
window.addEventListener('pointercancel',()=>{clearTimeout(holdT);HELD=false;pd=null});
document.addEventListener('keydown',e=>{if($('#deck').hidden)return;if(e.key==='Escape'){closeSheet();return}if(SHEET)return;const tg=e.target,tag=tg&&tg.tagName;if(tag==='TEXTAREA'||tag==='INPUT')return;
 if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();navBy(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();navBy(-1)}
 else if(e.key===' '&&!isInt(tg)){e.preventDefault();navBy(1)}else if(e.key==='Home'){nav(0)}else if(e.key==='End'){nav(DECK.length-1)}});
$('#prev').addEventListener('click',()=>navBy(-1));$('#next').addEventListener('click',()=>navBy(1));$('#why').addEventListener('click',openSheet);
$('#shx').addEventListener('click',closeSheet);$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});$('#linkdlg').addEventListener('click',e=>{if(e.target.id==='linkdlg')closeSheet()});$('#ldx').addEventListener('click',closeSheet);
$('#autobtn').addEventListener('click',()=>setAuto(!AUTO));$('#exitbtn').addEventListener('click',toStart);
$('#mutebtn').addEventListener('click',musToggle);
$('#narbtn').addEventListener('click',()=>{NAR.on=!NAR.on;if(!NAR.on)narStop();else if(CUR){CUR.said=true;narSay(CUR.inst.say||sayOf(CUR.el))}narBtn()});
$('#gplay').addEventListener('click',()=>gateGo(true));$('#gmute').addEventListener('click',()=>gateGo(false));
$('#card').addEventListener('click',e=>{const t=e.target;if(!CUR||CUR.touched||!AUTO)return;if(isInt(t)||(t.closest&&t.closest('.star'))){CUR.touched=true;prog();toast(T.held)}},true);
document.addEventListener('visibilitychange',()=>{lastT=performance.now()});
/* skala: stała ramka 450×800 dopasowana do okna; na telefonie pełny ekran */
function fit(){const W=innerWidth,H=innerHeight,ph=W<=600&&H>=W*1.15;document.documentElement.classList.toggle('phone',ph);const f=$('#frame');if(ph){f.style.transform='';return}
 const k=Math.min(W/450,H/800,1.15);f.style.transform='translate(-50%,-50%) scale('+k.toFixed(4)+')'}
fit();window.addEventListener('resize',()=>{fit();if(D){bgDraw();flSize();fxSize();veilSize();camLayers()}});

/* ================= START ================= */
const rdP=id=>(($(id)||{}).textContent||'').replace(/<\\\/script/gi,'<'+'/script').trim(),HVS={pl:rdP('#harvest'),en:rdP('#harvest-en')},HVK={pl:rdP('#short-pl'),en:rdP('#short-en')};let PLANG='pl',PVER='short',HV=HVS.pl;const HV_OK=HV&&!/^<!--ZBIERACZ/.test(HV);
/* wybór platformy: w sekcji „Wynik” zostaje tylko linia dla niej (krótszy prompt); „Inny / nie wiem” zostawia wszystkie */
let PLAT='';const PL_RE=/^ {3}- (Claude|ChatGPT|Gemini|Inna platforma|Other platform): /;
const promptFor=p=>PVER==='short'&&HVK[PLANG]&&!/^<!--/.test(HVK[PLANG])?HVK[PLANG]:p?HV.split('\n').filter(l=>{const m=PL_RE.exec(l);return!m||m[1]===p}).join('\n'):HV;
function setPlat(p){PLAT=p;$$('#plat button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.p===p)));$('#hv').textContent=HV_OK?promptFor(p):'(Prompt nie został jeszcze wstawiony do tej strony.)'}
$$('#plat button').forEach(b=>b.addEventListener('click',()=>setPlat(b.dataset.p)));setPlat('');
/* język promptu: angielska wersja ustawia meta.lang "en", więc karty też będą po angielsku */
$$('#plang button').forEach(b=>b.addEventListener('click',()=>{const l=b.dataset.l;if(!HVS[l]||/^<!--ZBIERACZ/.test(HVS[l]))return;PLANG=l;HV=HVS[l];$$('#plang button').forEach(x=>x.setAttribute('aria-checked',String(x===b)));setPlat(PLAT)}));
/* wersja: krótka (asystent czyta instrukcję ze strony) albo pełna (zapas dla czatów bez internetu; wtedy wybór platformy) */
$$('#pver button').forEach(b=>b.addEventListener('click',()=>{PVER=b.dataset.v;$$('#pver button').forEach(x=>x.setAttribute('aria-checked',String(x===b)));$('#plat').hidden=PVER==='short';setPlat(PLAT)}));
$('#copy').addEventListener('click',async()=>{if(!HV_OK){toast('Prompt nie został jeszcze wstawiony.');return}const HV2=promptFor(PLAT);
 try{await navigator.clipboard.writeText(HV2);toast('Skopiowano. Wklej w swoim czacie.');return}catch(e){}
 try{const ta=h('textarea',{style:'position:fixed;opacity:0;top:0;left:0'});ta.value=HV2;document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();if(ok){toast('Skopiowano. Wklej w swoim czacie.');return}}catch(e){}
 $('#hvd').open=true;toast('Nie mogę skopiować automatycznie. Zaznacz tekst poniżej i skopiuj ręcznie.')});
function showErr(m){const box=$('#err');box.replaceChildren(m?h('div',{class:'box'},m):'')}
function showBoot(m,retry){$('#err').replaceChildren(h('div',{class:'box'},m,retry?h('button',{class:'btn sm',type:'button',style:'margin-left:10px',onclick:retry},BOOTT.retry):null))}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){}
 try{const ta=h('textarea',{style:'position:fixed;opacity:0;top:0;left:0'});ta.value=t;document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return !!ok}catch(e){}return false}
/* okno „Utwórz krótki link”: zgoda przed zapisem; adres pokazujemy tylko z odpowiedzi 201 */
function openLinkDlg(){if(!API||!SRCJSON)return;SHEET=true;const L=T.link;
 $('#ldh').textContent=L.h;$('#ldx').textContent=T.close;$('#ldp1').textContent=L.p1;$('#ldp2').textContent=L.p2(SAVE_DAYS);
 $('#ldres').hidden=true;$('#lderr').textContent='';$('#ldjson').hidden=true;$('#lddata').hidden=true;$('#lddata').textContent=L.data;
 $('#ldgo').hidden=false;$('#ldgo').disabled=false;$('#ldgo').textContent=L.go;$('#ldcopy').textContent=L.copy;$('#ldopen').textContent=L.open;
 $('#linkdlg').hidden=false;try{$('#ldgo').focus()}catch(e){}}
async function createLink(){if(LINKBUSY)return;const L=T.link,go=$('#ldgo'),er=$('#lderr');er.textContent='';$('#ldjson').hidden=true;
 let body;try{body=JSON.stringify(SRCJSON)}catch(e){er.textContent=L.err;return}
 if(new Blob([body]).size>SAVE_MAX){er.textContent=L.big;$('#lddata').hidden=false;return}
 LINKBUSY=true;go.disabled=true;go.textContent=L.busy;const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),15000);let ok=false;
 try{const r=await fetch(API+'/v1/wraps',{method:'POST',headers:{'Content-Type':'application/json'},body,signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(r.status===201){const j=await r.json(),u=typeof j.url==='string'?j.url:'';if(!/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:/])[^\s]+\?w=[A-Za-z0-9_-]{16,64}$/.test(u))throw new Error('url');
   $('#ldurl').value=u;$('#ldopen').href=u;const ex=j.expires_at?new Date(j.expires_at):null;$('#lduntil').textContent=ex&&isFinite(ex)?L.until(ex.toLocaleDateString(D.meta.say||undefined,{day:'numeric',month:'long',year:'numeric'})):'';
   $('#ldres').hidden=false;go.hidden=true;$('#lddata').hidden=true;ok=true;try{$('#ldurl').focus();$('#ldurl').select()}catch(e){}}
  else{er.textContent=r.status===413?L.big:r.status===429?L.rate:r.status===503?L.cap:r.status===403?L.origin:L.err}}
 catch(e){er.textContent=L.net}
 finally{clearTimeout(to);LINKBUSY=false;if(!ok){go.disabled=false;go.textContent=L.retry;$('#lddata').hidden=false}}}
$('#ldgo').addEventListener('click',createLink);
$('#ldcopy').addEventListener('click',async()=>{if(await copyText($('#ldurl').value))toast(T.link.copied);else{$('#ldurl').focus();$('#ldurl').select()}});
$('#lddata').addEventListener('click',async()=>{const t=JSON.stringify(SRCJSON);if(await copyText(t)){toast(T.link.dataOk)}else{const ta=$('#ldjson');ta.value=t;ta.hidden=false;ta.focus();ta.select();$('#lderr').textContent=T.link.dataManual}});
/* link do konkretnej talii: ?w=<id>; ma pierwszeństwo przed danymi poprzedniego seansu */
async function loadShared(id){const B=BOOTT;showBoot(B.loading);const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),12000);let r,txt;
 try{r=await fetch(API+'/v1/wraps/'+id,{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});if(r.ok)txt=await r.text()}
 catch(e){clearTimeout(to);showBoot(B.net,()=>loadShared(id));return}
 clearTimeout(to);
 if(r.status===410){showBoot(B.expired);return}if(r.status===404){showBoot(B.gone);return}if(!r.ok){showBoot(B.srv,()=>loadShared(id));return}
 let o,d;try{o=JSON.parse(txt);d=normalize(o)}catch(e){showBoot(B.bad);return}
 showErr('');SHARED=true;SRCJSON=o;try{sessionStorage.setItem('afw',JSON.stringify(o))}catch(e){}startDeck(d,{resume:true})}
if(API)$('#privsave').textContent=' Wyjątek: jeśli sam klikniesz „Utwórz krótki link” albo asystent zapisze dane za Twoją zgodą, talia trafia na serwer. Każdy, kto ma link, odtworzy karty, a po '+SAVE_DAYS+' dniach dane są usuwane.';
function loadFrom(raw,opts){let o,d;try{o=extract(raw);d=normalize(o)}catch(e){showErr(errText(e));return false}showErr('');
 SRCJSON=o;try{sessionStorage.setItem('afw',JSON.stringify(o))}catch(e){}startDeck(d,opts);return true}
$('#go').addEventListener('click',()=>loadFrom($('#paste').value));
function demoData(){try{return JSON.parse($('#demo-data').textContent)}catch(e){return null}}
$('#demo').addEventListener('click',()=>{const d=demoData();if(d)startDeck(normalize(d))});
(function boot(){let inj=null;const raw=($('#wrapped-data').textContent||'').trim();try{inj=JSON.parse(raw)}catch(e){inj=null;if(raw&&raw!=='null'){try{inj=extract(raw)}catch(e2){$('#paste').value=raw;showErr(errText(e2))}}}
 if(inj&&typeof inj==='object'){try{const d=normalize(inj);INJ=true;SRCJSON=inj;startDeck(d,{resume:true});return}catch(e){console.error(e);showErr(errText(e))}}
 /* jawny link do talii (?w=) ma pierwszeństwo przed #karta-N z poprzedniego seansu i przed lokalnym zapisem */
 const wid=wParam();if(wid){if(!API){showBoot(BOOTT.noapi);return}loadShared(wid);return}
 /* link pełnoekranowy z czatu: dane w części po # (nie trafia na serwer); #d= base64url(deflate-raw(JSON)), #j= base64url(JSON) */
 const lm=/^#([dj])=([A-Za-z0-9_\-]+={0,2})$/.exec(location.hash);
 if(lm){(async()=>{try{const s64=lm[2].replace(/=+$/,''),b=atob(s64.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s64.length+3)%4)),u=Uint8Array.from(b,c=>c.charCodeAt(0));
   const txt=lm[1]==='j'?new TextDecoder().decode(u):await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
   try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(!loadFrom(txt)){$('#paste').value=txt}}catch(e){console.error(e);showErr('Ten link jest ucięty albo uszkodzony. Poproś czat o nowy link albo o same dane do wklejenia poniżej.')}})();return}
 if(/^#demo\b/.test(location.hash)||/[?&]demo\b/.test(location.search)){const d=demoData();if(d){startDeck(normalize(d));return}}
 if(/^#karta-\d+$/.test(location.hash)){try{const sv=sessionStorage.getItem('afw');if(sv){startDeck(normalize(JSON.parse(sv)),{resume:true});return}}catch(e){}}
 document.documentElement.style.setProperty('--tint','#16181f')})();
window.__afw={get dbg(){return{AUTO,HELD,SHEET,GATE,el0,dur:curDur(),touched:CUR&&CUR.touched,hidden:document.hidden,mus:{on:MUS.on,ok:MUS.ok,cur:MUS.cur,lvl:MUS.lvl,amb:MUS.amb,raw:MUS.raw,flux:MUS.flux,beats:CLK.n,clk:{b:CLK.b,pos:+CLK.pos.toFixed(2),live:CLK.live,d:CLK.d},fluid:!!FL.gl},nar:{on:NAR.on,ok:NAR.ok,busy:NAR.busy},fx:FX.p.length,cam:{x:+CAM.x.toFixed(2),z:+CAM.z.toFixed(2),k:+CAM.k.toFixed(3),on:CAM.on,E:!!CAM.E,L:CAM.L.length},veil:{ph:VE.ph,c:+VE.c.toFixed(3),v:VE.v,k:+VE.k.toFixed(2),L:+VE.L.toFixed(3),Ro:+VE.Ro.toFixed(3)},rot:+ROT.b.toFixed(2)}},gate:s=>gateGo(s!==false),_nar:NAR,normalize,extract,get D(){return D},get DECK(){return DECK.map(c=>c.id)},go:i=>nav(i),goNow:i=>go(i),get IDX(){return IDX}};
})();

}
function run(){
 var host=document.getElementById('wrapped-data'),raw=host?(host.textContent||''):'';
 if(!raw.trim()&&window.AIWRAPPED)raw=JSON.stringify(window.AIWRAPPED);
 if(host)host.removeAttribute('id');
 var w=document.getElementById('afw-wait');if(w&&w.parentNode)w.parentNode.removeChild(w);
 var hd=document.head||document.documentElement,b=document.body;
 if(!document.querySelector('meta[name=viewport]')){var v=document.createElement('meta');v.name='viewport';v.content='width=device-width,initial-scale=1';hd.appendChild(v)}
 var l=document.createElement('link');l.rel='stylesheet';l.href=FONTS;hd.appendChild(l);
 if(!window.gsap){var g=document.createElement('script');g.src=GSAP;g.async=true;hd.appendChild(g)}
 var st=document.createElement('style');st.textContent=CSS;hd.appendChild(st);
 b.removeAttribute('style');
 var box=document.createElement('div');box.innerHTML=HTML;
 var fr=document.createDocumentFragment();while(box.firstChild)fr.appendChild(box.firstChild);
 b.insertBefore(fr,b.firstChild);
 var mine=document.getElementById('wrapped-data');if(mine&&raw.trim())mine.textContent=raw.trim();
 MAIN();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
