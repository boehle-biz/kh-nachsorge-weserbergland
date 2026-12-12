/* =====================================================================
   Info-Assistent „Sicher nach Hause“ (Krankenhaus-Nachsorge)
   - läuft komplett im Browser: keine KI, kein Server, kein Speichern
   - fragt keine Gesundheits- oder Kontaktdaten ab
   - bei allem Konkreten: Verweis auf Anruf beim Case Management
   Einbinden auf jeder Website mit:
   <script src="https://kh-nachsorge-weserbergland.de/assets/chatbot.js" defer></script>
   ===================================================================== */
(function () {
  if (window.__gzbChat) return; window.__gzbChat = true;

  var BASIS = 'https://kh-nachsorge-weserbergland.de/';
  var TEL = '05531 / 127 35 34', TEL_LINK = 'tel:+4955311273534', FAX = '05531 / 127 35 31';

  var ORTE = ['Albaxen','Allersheim','Amelungsborn','Arholzen','Bevern','Bodenwerder','Braak','Breitenkamp','Bremke','Brevörde','Brökeln','Buchhagen','Daspe','Deensen','Dielmissen','Dohnsen','Dölme','Eimen','Eschershausen','Fohlenplacken','Forst','Golmbach','Grave','Grohnde','Hajen','Halle','Hehlen','Heinade','Heinsen','Heyen','Hohe','Holenberg','Holzen','Holzminden','Höxter','Hunzen','Kemnade','Kirchbrak','Kreipke','Lenne','Linnenkamp','Linse','Lobach','Lüchtringen','Lüerdissen','Lütgenade','Mühlenberg','Negenborn','Neuhaus im Solling','Oelkassen','Pegestorf','Polle','Reileifzen','Rühle','Scharfoldendorf','Schorborn','Silberborn','Stadtoldendorf','Stahle','Tuchtfeld','Vorwohle','Wangelnstedt','Warbsen','Wegensen','Westerbrak'];

  var ANRUF = 'Für Ihre persönliche Situation rufen Sie bitte unser Case Management an – rund um die Uhr, immer mit einer Pflegedienstleitung besetzt: <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a>';

  // ---------- Wissensbasis (Texte hier pflegen) ----------
  var THEMEN = [
    { id: 'angebot', knopf: 'Was bieten Sie an?', worte: ['angebot','leistung','was mach','was bieten','grundpflege','behandlungspflege','hauswirtschaft','betreuung','pflege','hilfe','unterstütz','medikament','spritze','verband','wunde','einkauf','wäsche','putzen','reinig','peg','port','katheter','infusion','stoma','tracheo','insulin','blutzucker','kompression','drainage','thrombose','operation','op ','fäden','lvad','kunstherz','driveline','pleurx','pleura','dialyse','parenteral','picc','zvk','pumpe','parkinson','duodopa','apomorphin','stoma','nephrostom','suprapubisch','vac','vakuum','sauerstoff','inhalation','cgm','sensor'],
      text: 'Wir sind ein ambulanter Pflegedienst. Nach dem Krankenhaus übernehmen wir zu Hause vier Bereiche:<ul><li><b>Grundpflege</b> – Waschen, Anziehen, Essen und Trinken, Aufstehen</li><li><b>Behandlungspflege</b> – Medikamente, Spritzen (auch Thrombosespritzen), Infusionen, Verbände, Wundversorgung, Drainagen – auch Spezialversorgung wie LVAD, Pleurx-Drainage, Heimdialyse, parenterale Ernährung, Schmerz- und Parkinson-Pumpen, Stoma, VAC-Therapie oder Maskenbeatmung (keine 24-h-Versorgung zu Hause) (auf ärztliche Verordnung)</li><li><b>Hauswirtschaft</b> – Einkaufen, Wäsche, Reinigen</li><li><b>Betreuung</b> – Gespräche, Begleitung, Entlastung der Angehörigen</li></ul>Außerdem organisieren wir Hilfsmittel, Essen auf Rädern und den Antrag auf einen Pflegegrad.' },
    { id: 'ohnepg', knopf: 'Hilfe ohne Pflegegrad?', worte: ['ohne pflegegrad','kein pflegegrad','keinen pflegegrad','unterstützungspflege','allein','alleine','37'],
      text: 'Ja, das geht. <b>Behandlungspflege</b> zahlt die Krankenkasse unabhängig vom Pflegegrad. Wer nach dem Krankenhaus vorübergehend Hilfe braucht und keinen Pflegegrad 2–5 hat, kann außerdem <b>Unterstützungspflege</b> (Grundpflege und Hauswirtschaft) bekommen – in der Regel bis zu vier Wochen, auf ärztliche Verordnung und mit Genehmigung der Krankenkasse.<br><br>Wenn ein Pflegegrad sinnvoll ist, helfen wir beim Antrag.' },
    { id: 'checkliste', knopf: 'Checkliste Entlassung', worte: ['checkliste','vorbereit','woran denken','was brauche','mitnehmen','entlassbrief','medikationsplan','rezept','wochenende','freitag'],
      text: 'Vor der Entlassung wichtig: Entlassbrief, Medikationsplan und Medikamente bis zum Hausarzttermin, Verordnung für häusliche Krankenpflege, Hilfsmittel, Verbandmaterial, Fahrt nach Hause und ein Termin in der Hausarztpraxis.<br><br>Die ganze <a href="' + BASIS + 'nach-dem-krankenhaus.html#checkliste">Checkliste zum Ausdrucken</a> finden Sie in unserem Ratgeber.' },
    { id: 'kosten', knopf: 'Was kostet das?', worte: ['kost','zahl','bezahl','preis','geld','kasse','krankenkasse','pflegekasse','zuzahlung','pflegegrad','eigenanteil','verordnung','entlastung','131','45b'],
      text: 'Meist zahlt die <b>Krankenkasse</b> auf ärztliche Verordnung (häusliche Krankenpflege). Das Krankenhaus darf dafür bis zu sieben Tage verordnen, danach übernimmt Ihre Hausarztpraxis. Es kann eine gesetzliche Zuzahlung anfallen. Mit Pflegegrad übernimmt die <b>Pflegekasse</b> weitere Leistungen – beim Antrag helfen wir. Ab Pflegegrad 1 gibt es außerdem den <b>Entlastungsbetrag</b> von bis zu 131 € im Monat, z. B. für Hauswirtschaft und Betreuung durch unsere Pflegedienste. Unsere Beratung ist kostenlos.' },
    { id: 'anmeldung', knopf: 'Wie melde ich mich an?', worte: ['anmeld','anfrag','aufnahme','beginn','start','entlass','sozialdienst','krankenhaus','klinik','wie geht','ablauf','frei wählen','wechsel','schnell','sofort','morgen','heute'],
      text: 'So einfach geht\'s:<ol><li>Sagen Sie dem Entlassmanagement oder Sozialdienst im Krankenhaus, dass Sie von uns versorgt werden möchten – Sie haben die freie Wahl Ihres Pflegedienstes.</li><li>Wir klären alles mit Familie, Krankenhaus, Hausarztpraxis und Kasse.</li><li>Am Tag Ihrer Entlassung sind wir da.</li></ol>Je früher wir Bescheid wissen, desto besser. Sie oder Ihre Angehörigen können uns auch direkt anrufen: <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a>' },
    { id: 'nicht', knopf: 'Physio / Ergo?', worte: ['physio','ergo','logo','krankengymnast','massage','therapie','therapeut','arzt','ärzt'],
      text: '<b>Physiotherapie, Ergotherapie, Logopädie und ärztliche Behandlung bieten wir nicht an.</b> Diese Therapien verordnet Ihre Ärztin oder Ihr Arzt; Sie erhalten sie bei einer Praxis Ihrer Wahl.<br><br>Gern unterstützen wir Sie aber bei der Suche nach passenden Therapeutinnen und Therapeuten in Ihrer Nähe.' },
    { id: 'reha', knopf: 'Danach in die Reha?', worte: ['reha','anschlussheilbehandlung','ahb','kur'],
      text: 'Wenn Sie nach dem Krankenhaus erst in die Reha gehen, sind wir danach für Sie da – mit unserem Angebot <a href="https://reha-nachsorge-weserbergland.de/">„Gut zurück nach Hause“</a>. Gleiche Ansprechpartner, gleiche Telefonnummer.' },
    { id: 'orte', knopf: 'Kommen Sie auch zu mir?', worte: ['ort','gebiet','wohne','kommen sie','einzugsgebiet','versorgungsgebiet','region','umgebung','wo '],
      text: 'Wir sind im Landkreis Holzminden und im Weserbergland in über 60 Orten unterwegs, z. B. Bevern, Holzminden, Bodenwerder, Halle, Stadtoldendorf, Eschershausen, Polle und Höxter – egal, in welchem Krankenhaus Sie waren.<br><br>Tippen Sie einfach den <b>Namen Ihres Ortes</b> ein (bitte keine Straße oder Hausnummer), dann sage ich Ihnen, ob er auf unserer Liste steht.' },
    { id: 'erreichbar', knopf: 'Wann erreiche ich Sie?', worte: ['erreich','nacht','sonntag','feiertag','24','uhrzeit','öffnungszeit','wann'],
      text: 'Unser <b>Case Management</b> für Entlassungen und Anmeldungen ist <b>rund um die Uhr</b> erreichbar – auch nachts und am Wochenende – und immer mit einer Pflegedienstleitung besetzt: <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a> · Fax ' + FAX + '<br><br>Bei einem medizinischen Notfall wählen Sie bitte die <b>112</b>, außerhalb der Praxiszeiten erreichen Sie den ärztlichen Bereitschaftsdienst unter <b>116 117</b>.' },
    { id: 'wg', knopf: 'Intensivpflege-WG', worte: ['intensiv','wg','wohngemeinschaft','beatm','trachea','heimbeatm','weaning'],
      text: 'Wir betreiben eine eigene <b>24-Stunden-Intensivpflege-WG</b> (außerklinische Intensivpflege). Zu Hause unterstützen wir bei Maskenbeatmung, zum Beispiel beim Anlegen der Maske – eine 24-Stunden-Versorgung zu Hause bieten wir nicht an. Ob gerade ein Platz frei ist, sehen Sie in der <a href="' + BASIS + 'entlassmanagement.html#wg-bereich">Kapazitäts-Übersicht</a>. Verbindlich klären wir das am Telefon.' },
    { id: 'kapazitaet', knopf: 'Haben Sie Kapazität?', worte: ['kapazität','frei','platz','plätze','ampel','auslast','warteliste'],
      text: 'Die aktuelle <a href="' + BASIS + 'entlassmanagement.html#ampel-bereich">Kapazitäts-Ampel</a> zeigt nach Gebiet und Leistung, wo wir freie Kapazität haben. Eine verbindliche Zusage bekommen Sie zeitnah im Case Management: <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a>' },
    { id: 'klinik', knopf: 'Für Kliniken', worte: ['unterlagen','anmeldebogen','formular','fax','pdf','entlassmanagement','überleitung','muster 12'],
      text: 'Für die Anmeldung brauchen wir: Verordnung häusliche Krankenpflege (Entlassverordnung), Entlassbrief, Medikationsplan, ggf. Wunddokumentation, Hilfsmittel-Verordnung und Keimstatus.<br><br>Den <a href="' + BASIS + 'downloads/anmeldebogen.pdf" target="_blank" rel="noopener">Anmeldebogen (PDF)</a> bitte ausgefüllt an Fax <b>' + FAX + '</b>. Patientendaten bitte nicht per E-Mail.' },
    { id: 'wer', knopf: 'Wer steckt dahinter?', worte: ['wer seid','wer sind','de boer','deboer','fachpflegedienst','firma','träger','adresse','kontakt','e-mail','mail','telefon','nummer'],
      text: '„Sicher nach Hause“ ist ein Angebot von:<br><b>deBoer – Ihre Ambulante Krankenpflege</b>, Holzmindener Str. 1, 37639 Bevern, Tel. 05531 / 127 35 30 · <a href="https://www.deboer-pflegedienst.de">Website</a><br><b>Fachpflegedienst Weserbergland</b>, Große Str. 45, 37619 Bodenwerder, Tel. 05533 / 93150 · <a href="https://www.fachpflegedienst-weserbergland.de">Website</a><br><br>Für Entlassungen und Anmeldungen: Case Management <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a>' }
  ];

  // Hinweise auf Gesundheits- oder persönliche Daten -> nicht verarbeiten, sondern auf Anruf verweisen
  var SENSIBEL = /\b(diagnose|befund|krebs|tumor|schlaganfall|herzinfarkt|demenz|alzheimer|parkinson|diabetiker|dekubitus|ulcus|amputiert|amputation|fraktur|gebrochen|operiert|copd|depression|depressiv|suchterkrankung|hiv|chemo|dialyse|erkrankt|erkrankung|leide an|leidet an)\b/i;
  var KONTAKT = /(@|\b\d{4,}\b|\b\d{1,2}\.\d{1,2}\.(19|20)?\d{2}\b|straße|str\.|weg \d|geboren|geb\.)/i;

  // ---------- Oberfläche ----------
  var css = '#gzb-knopf{position:fixed;right:16px;bottom:96px;z-index:60;width:60px;height:60px;border-radius:50%;border:0;background:#F6C79A;color:#1C5A2D;box-shadow:0 6px 18px rgba(0,0,0,.2);cursor:pointer;display:grid;place-items:center}' +
    '#gzb-knopf:focus-visible{outline:3px solid #1C5A2D;outline-offset:3px}' +
    '#gzb-fenster{position:fixed;right:16px;bottom:168px;z-index:61;width:min(380px,calc(100vw - 32px));max-height:min(560px,calc(100vh - 200px));display:none;flex-direction:column;background:#FFF8F1;border-radius:22px;box-shadow:0 12px 40px rgba(0,0,0,.25);overflow:hidden;font:400 15.5px/1.5 "Nunito Sans",system-ui,sans-serif;color:#2B2A28}' +
    '#gzb-fenster.offen{display:flex}' +
    '.gzb-kopf{background:#1C5A2D;color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px}' +
    '.gzb-kopf b{font:800 16px "Nunito",system-ui,sans-serif;display:block}.gzb-kopf small{opacity:.85;font-size:12.5px}' +
    '.gzb-zu{background:none;border:0;color:#fff;font-size:26px;line-height:1;cursor:pointer;width:44px;height:44px}' +
    '.gzb-verlauf{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}' +
    '.gzb-bot,.gzb-ich{max-width:88%;padding:10px 13px;border-radius:16px}' +
    '.gzb-bot{background:#fff;border-bottom-left-radius:4px;align-self:flex-start}.gzb-bot ul,.gzb-bot ol{margin:.4em 0;padding-left:1.2em}' +
    '.gzb-bot a{color:#1C5A2D;font-weight:700}' +
    '.gzb-ich{background:#E9F1EC;align-self:flex-end;border-bottom-right-radius:4px}' +
    '.gzb-hinweis{background:#FCE3CC;font-size:13px;border-radius:12px;padding:8px 11px}' +
    '.gzb-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px;max-height:118px;overflow-y:auto}' +
    '.gzb-chips button{border:1.5px solid #1C5A2D;background:#fff;color:#1C5A2D;border-radius:999px;padding:6px 11px;font:700 13px "Nunito",system-ui,sans-serif;cursor:pointer;min-height:36px}' +
    '.gzb-chips button:hover{background:#E9F1EC}' +
    '.gzb-form{display:flex;gap:6px;padding:10px;border-top:1px solid #f0e4d7;background:#fff}' +
    '.gzb-form input{flex:1;min-width:0;border:1.5px solid #CDBBA9;border-radius:12px;padding:10px;font-size:16px}' +
    '.gzb-form button{border:0;background:#1C5A2D;color:#fff;border-radius:12px;padding:0 14px;font-weight:700;cursor:pointer;min-height:44px}' +
    '@media(max-width:640px){.gzb-chips{flex-wrap:nowrap;overflow-x:auto;max-height:none}.gzb-chips button{flex:none}#gzb-knopf{bottom:88px;right:12px}#gzb-fenster{right:12px;left:12px;width:auto;bottom:156px;max-height:calc(100vh - 180px)}}' +
    '@media print{#gzb-knopf,#gzb-fenster{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var knopf = document.createElement('button');
  knopf.id = 'gzb-knopf'; knopf.type = 'button';
  knopf.setAttribute('aria-label', 'Info-Assistent öffnen: Fragen zur Pflege nach dem Krankenhaus');
  knopf.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

  var fenster = document.createElement('div');
  fenster.id = 'gzb-fenster'; fenster.setAttribute('role', 'dialog'); fenster.setAttribute('aria-label', 'Info-Assistent Krankenhaus-Nachsorge');
  fenster.innerHTML =
    '<div class="gzb-kopf"><div><b>Fragen zur Zeit nach dem Krankenhaus?</b><small>Info-Assistent · keine Speicherung</small></div><button class="gzb-zu" type="button" aria-label="Schließen">×</button></div>' +
    '<div class="gzb-verlauf" aria-live="polite"></div>' +
    '<div class="gzb-chips"></div>' +
    '<form class="gzb-form"><label class="gzb-sr" for="gzb-eingabe" style="position:absolute;left:-9999px">Ihre Frage</label><input id="gzb-eingabe" autocomplete="off" maxlength="200" placeholder="Allgemeine Frage oder Ihr Ort …"><button type="submit">Senden</button></form>';
  document.body.appendChild(knopf); document.body.appendChild(fenster);

  var verlauf = fenster.querySelector('.gzb-verlauf'), chips = fenster.querySelector('.gzb-chips'),
      form = fenster.querySelector('form'), eingabe = fenster.querySelector('input');

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bot(html, klasse) { var d = document.createElement('div'); d.className = 'gzb-bot' + (klasse ? ' ' + klasse : ''); d.innerHTML = html; verlauf.appendChild(d); verlauf.scrollTop = verlauf.scrollHeight; }
  function ich(text) { var d = document.createElement('div'); d.className = 'gzb-ich'; d.textContent = text; verlauf.appendChild(d); }

  function zeigeChips(ausser) {
    chips.innerHTML = '';
    THEMEN.forEach(function (t) {
      if (t.id === ausser) return;
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t.knopf;
      b.onclick = function () { ich(t.knopf); bot(t.text); zeigeChips(t.id); };
      chips.appendChild(b);
    });
  }

  function norm(s) { return s.toLowerCase().normalize('NFC'); }

  function antworte(frage) {
    var f = norm(frage);
    if (KONTAKT.test(frage) || SENSIBEL.test(f)) {
      bot('<b>Bitte geben Sie hier keine Gesundheits- oder persönlichen Daten ein.</b> Ich kann nur allgemeine Fragen beantworten und speichere nichts.<br><br>' + ANRUF, 'gzb-hinweis');
      return;
    }
    var ort = ORTE.filter(function (o) { return f.indexOf(norm(o)) >= 0; });
    if (ort.length) {
      bot('Ja – <b>' + esc(ort.join(', ')) + '</b> gehört zu unserem Versorgungsgebiet. Ob in Ihrem Fall gerade Kapazität frei ist, sehen Sie in der <a href="' + BASIS + 'entlassmanagement.html#ampel-bereich">Kapazitäts-Ampel</a> – verbindlich am Telefon: <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a>');
      return;
    }
    var m = frage.match(/\b(?:nach|in|bis)\s+([A-ZÄÖÜ][a-zäöüß]+(?:[ -][A-ZÄÖÜa-zäöüß]+)?)/);
    if (m && !/^(Ihre|Ihrer|Ihrem|der|die|das|den)$/i.test(m[1]) && /komm|versorg|fahr|gebiet|auch/i.test(f)) {
      bot('„' + esc(m[1]) + '“ steht nicht auf unserer Ortsliste. Rufen Sie trotzdem gern an – oft finden wir eine Lösung: <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a>');
      return;
    }
    if (/(ohne|kein|keinen) pflegegrad/.test(f)) { var o = THEMEN.filter(function (t) { return t.id === 'ohnepg'; })[0]; bot(o.text); zeigeChips('ohnepg'); return; }
    if (/\b(wg|intensiv)/i.test(f)) { var wg = THEMEN.filter(function (t) { return t.id === 'wg'; })[0]; bot(wg.text); zeigeChips('wg'); return; }
    var best = null, punkte = 0;
    THEMEN.forEach(function (t) {
      var p = t.worte.reduce(function (s, w) { return s + (f.indexOf(w) >= 0 ? 1 : 0); }, 0);
      if (p > punkte) { punkte = p; best = t; }
    });
    if (best) { bot(best.text); zeigeChips(best.id); return; }
    if (/^[a-zäöüß\- ]{3,30}$/i.test(frage.trim())) {
      bot('„' + esc(frage.trim()) + '“ steht nicht auf unserer Ortsliste – oder ich habe Ihre Frage nicht verstanden. Rufen Sie gern an, oft finden wir eine Lösung: <a href="' + TEL_LINK + '"><b>' + TEL + '</b></a>');
      return;
    }
    bot('Das kann ich leider nicht beantworten. ' + ANRUF);
  }

  var gestartet = false;
  function oeffnen() {
    fenster.classList.add('offen'); knopf.setAttribute('aria-expanded', 'true');
    if (!gestartet) {
      gestartet = true;
      bot('Hallo! Ich beantworte allgemeine Fragen zur Pflege nach dem Krankenhaus – „Sicher nach Hause“.');
      bot('<b>Datenschutz:</b> Bitte geben Sie hier keine Namen, Kontakt- oder Gesundheitsdaten ein. Ihre Eingaben bleiben auf Ihrem Gerät und werden nicht gespeichert. Für Ihren konkreten Fall rufen Sie uns bitte an.', 'gzb-hinweis');
      zeigeChips();
    }
    setTimeout(function () { eingabe.focus(); }, 50);
  }
  function schliessen() { fenster.classList.remove('offen'); knopf.setAttribute('aria-expanded', 'false'); knopf.focus(); }

  knopf.onclick = function () { fenster.classList.contains('offen') ? schliessen() : oeffnen(); };
  fenster.querySelector('.gzb-zu').onclick = schliessen;
  fenster.addEventListener('keydown', function (e) { if (e.key === 'Escape') schliessen(); });
  form.onsubmit = function (e) {
    e.preventDefault();
    var t = eingabe.value.trim(); if (!t) return;
    eingabe.value = '';
    ich(t); antworte(t);
  };
})();
