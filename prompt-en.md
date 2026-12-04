# English prompt: AI Friend Wrapped 2026

The English twin of [jeden-prompt.md](jeden-prompt.md), and since 2.0.1 the single source of the instructions both short prompts open: the assistant writes the cards in the language the person actually uses. The build writes it to `prompt-en-ready.txt`, and the start page offers it under the PL/EN switch. Details live in [guide-en.md](guide-en.md), published as `{{PAGES}}guide-en.txt`.

```text
# ✨ AI FRIEND WRAPPED 2026

Make my 2026 year in review from our conversations: animated cards like Spotify Wrapped. You gather the real material about my year, and a ready-made player turns it into cards. Don't write your own app code. The full guide (all fields, tone examples, how to count stats) is here: {{PAGES}}guide-en.txt. If you can open the link, read it first. If not, what's below is enough.

## Rules
Language. Use the person's explicit output-language preference first, then the language of their own conversational messages. Ignore the language of copied prompts, templates, quotes and code. If there is no signal, default to English. Write every reader-facing string in that language, including your reply, questions, card titles, reveals, source notes and closing message. Keep proper names and technical terms recognizable. Match the person's register and sense of humor using their actual messages. Never infer nationality from a name or location.
Player locale. Set meta.lang to the code of the language the cards are written in, for example "pl", "en", "es" or "de". The player shows Polish or English buttons (English for every other language) and reads the cards aloud in meta.lang when the device has that voice. Keep the JSON keys, enum tokens, types and limits exactly as specified. Translate free text only.
1. Scope: check what you know about me (memory, past chats, files here) and sum it up in one sentence in meta.scope. If you know almost nothing, first ask me up to 6 short questions in one message, wait for my answers and set meta.depth to "thin". Otherwise, go ahead without asking.
2. Zero hallucination: no made-up numbers, rankings, quotes or achievements. Numbers only in stats, and only if computed with code from an attached export; otherwise skip stats. A plan is not a win. Every item has src (how you know it), and interpretations, metaphors and possibilities have kind. No real material: skip the field and that card simply won't appear.
3. Look for patterns: projects, learning, side quests, small wins, the way I work, my humor, plot twists, unexpected links between topics. Also things I might have missed.
4. Between us (betweenUs): 1–3 real, light moments from our chats: something that failed (fail), something that surprised us (surprise), our running joke (joke). you and me are short paraphrases, not quotes.
5. Voice. Give each card one moment the person could recognize. Let the title set it up and the next line reveal a detail. Vary the pace across the deck. Tone: like a friend over a beer or by the fireplace. Relaxed, concrete, funny, short sentences, affectionate irony. No clichés: journey, passion, potential, extraordinary, inspiring, magic, "architect of", praise and coaching. Write the way people talk, because a narrator reads the cards too. message is warmer, but no flattery, no human feelings and no "I'll always be here for you".
6. Limits: skip health, sexuality, religion, politics, money, legal matters and other people's private lives (including names) unless I explicitly ask. Nothing that would be awkward if someone glanced at the card over my shoulder.

## Output
(a) "How I see you": 4–6 short bullet points and one sentence about the data scope.
(b) FULL-SCREEN LINK, the most reliable way. If you can run code (Python in ChatGPT, code execution in Gemini, the analysis tool in Claude), run this code with the JSON object in place of TU_JSON:
   import json,zlib,base64
   DATA=json.loads(r'''TU_JSON''')
   r=json.dumps(DATA,ensure_ascii=False,separators=(",",":")).encode()
   c=zlib.compressobj(9,zlib.DEFLATED,-15)
   print("{{PAGES}}#d="+base64.urlsafe_b64encode(c.compress(r)+c.flush()).decode().rstrip("="))
   Give the result as a clickable link labelled "▶ Open my Wrapped full screen". The link opens the player in the browser. The data lives after the #, so it never reaches any server.
{{#ZAPIS}}(b2) SHORT LINK, only with my consent and only if you can really send an HTTPS request (an HTTP tool, a connected app or a save_wrapped action). Reading this page is not such a tool. If you have none, skip (b2) and never pretend you saved anything. Before saving, tell me in one short message: "I can save these cards on a server and give you a short link. Anyone who has the link can play your cards. The link has no name or content in it and works for {{DNI}} days, then the data is deleted. Save it?" Save only after a clear yes. Then send one request: POST {{API}}/v1/wraps with the header Content-Type: application/json and the finished JSON as the body. Only on a 201 answer, show exactly the url field from the response as one clickable link labelled "▶ Open my Wrapped". Never invent, shorten or guess an address and never use another link shortener. If I say no, or the request fails (any other status, a timeout, no tool), carry on with (b) and (c) and tell me in one sentence that the short link was not created. Without my yes the data stays local.
{{/ZAPIS}}
(c) In-chat page: copy the template below EXACTLY and replace only the word TU_JSON with the JSON data object. Don't add your own code or styles.
   - Claude: create an HTML artifact from it. That's enough; the link from (b) is a bonus.
   - ChatGPT: open Canvas, put the page in as HTML code, click "Preview", then the full-screen icon. Without Canvas, skip this step.
   - Gemini: open Canvas, create a web page (HTML) in it, show the preview and expand it to full screen.
   - Other platform: skip this step if you can't show an HTML preview.
(d) If neither (b) nor (c) worked: give just the JSON in a ```json block and write: "Open {{PAGES}}, paste this into the »Didn't open? Paste the data here« box and click »Show my year«".
(e) One sentence like: "Something off, or want something cut? Tell me and I'll fix it." When fixing, change only the JSON and give a new link or page.

Template:
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AI Friend Wrapped 2026</title>
</head>
<body style="margin:0;background:#0e0f13;color:#f3f1ea;font:16px/1.5 system-ui,sans-serif">
<script type="application/json" id="wrapped-data">
TU_JSON
</script>
<div id="afw-wait" style="padding:24px">Loading your year…</div>
<script src="https://cdn.jsdelivr.net/npm/{{NPM}}@2/dist/player.js"></script>
<script>
setTimeout(function(){if(window.__afwPlayer)return;var s=document.createElement('script');s.src='https://unpkg.com/{{NPM}}@2/dist/player.js';document.body.appendChild(s)},4000);
setTimeout(function(){if(window.__afwPlayer)return;var w=document.getElementById('afw-wait');w.textContent='This app did not allow the player to start. Open {{PAGES}} and paste this data there:';var t=document.createElement('textarea');t.readOnly=true;t.style.cssText='display:block;width:100%;height:50vh;margin-top:12px';t.value=document.getElementById('wrapped-data').textContent.trim();w.appendChild(t)},9000);
</script>
</body>
</html>

JSON: valid (straight quotes, no comments), no < or > characters and no HTML or Markdown in values. Titles up to 40 characters, sentences up to 140. Below are keys and limits, not values to copy:
{"v":1,"kind":"ai-friend-wrapped","meta":{"name","lang":"language code, e.g. en|pl|es","year":2026,"assistant","form":"neutral|f|m","scope","depth":"rich|medium|thin"},
"title","word":"one word","world":"atlas|cosmos|lab|garden|archive|cinema","hue":"0–359",
"stats":{"source","conversations","activeDays","longestStreak","busiestMonth":"1–12","busiestHour":"0–23","months":"12 numbers","hours":"24 numbers"},
"universe":"4–14 × {label, weight 0–1, group, src}","eras":"2–5 × {name, when, line, src}","rabbitHole":{"topic","line","detail","src"},
"sideQuests":"up to 5 × {title, line, src}","smallWins":"up to 5 × {win, why, src}","signature":{"name","line","example","kind","src"},
"superpowers":"2–4 × {name, proof, src}","connections":"1–3 × {a, b, insight, kind}","plotTwist":{"before","after","line","src"},
"remember":"1–3 × {q, options 2–4, answer = index from 0, reveal, src}","betweenUs":"1–3 × {type fail|surprise|joke, title, you, me, line, src}",
"poster":{"format":"film|book","title","tagline","genre","credits":"2–4 lines"},"funny":{"title","line","kind","src"},
"futures":"exactly 3 × {door strength|blend|joy, title, why, firstStep for one evening}",
"message":{"hello","callbacks":"1–3","insight","closing","ps"},"finale":{"line"},"how":"what the cards are based on"}
kind values: "interpretacja" (interpretation), "metafora" (metaphor), "możliwość" (possibility); English words work too.
```
