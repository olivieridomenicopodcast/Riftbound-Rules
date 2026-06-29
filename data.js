window.RIFTBOUND_DATA = [];

// ============================================================
// SEZIONE 1 — Regole d'Oro e d'Argento (000-053)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"golden-silver",
  domain:"order",
  num:"000",
  range:"000–053",
  title:"Regole d'Oro e d'Argento",
  desc:"I due principi che governano ogni conflitto tra il testo di una carta e queste regole.",
  blocks:[
    {
      num:"001", title:"Regola d'Oro", open:true,
      html:`<p><strong>002.</strong> Il testo di una carta <span class="kw">supera</span> il testo delle regole. Quando una carta contraddice fondamentalmente le regole, è l'indicazione della carta a essere vera.</p>`
    },
    {
      num:"050", title:"Regola d'Argento",
      html:`
        <p><strong>051.</strong> Il testo delle carte usa una terminologia diversa da quella delle regole. Il testo delle carte va interpretato secondo queste regole, non come se fosse testo interno alle regole stesse.</p>
        <p><strong>052.</strong> "Card" (carta), quando scritto negli effetti delle carte, è un'abbreviazione di "carta del Main Deck". <span class="kw">Rune</span>, <span class="kw">Legends</span> e <span class="kw">Battlefields</span> non sono considerate carte quando si eseguono le abilità e gli effetti degli oggetti di gioco. Sono però considerate carte ai fini di queste regole.</p>
        <p><strong>053.</strong> Le carte si riferiscono a sé stesse in prima persona.</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="sn">053.1</span> Units e Legends dicono "io", "me", ecc.</div>
          <div class="rule-sub-item"><span class="sn">053.2</span> Gear e Spells dicono "questo".</div>
          <div class="rule-sub-item"><span class="sn">053.3</span> I Battlefields dicono "qui".</div>
        </div>
      `
    }
  ]
});

// ============================================================
// SEZIONE 2 — Costruzione del Mazzo (100-118)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"deck-construction",
  domain:"calm",
  num:"100",
  range:"100–118",
  title:"Costruzione del Mazzo",
  desc:"Cosa serve per scendere al tavolo: Champion Legend, Main Deck, Rune Deck e Battlefields.",
  blocks:[
    {
      num:"102", title:"Cosa serve per giocare", open:true,
      html:`<p>Riftbound è un Trading Card Game in cui ogni giocatore deve fornire le proprie carte per giocare contro altri giocatori.</p>
      <p><strong>103.</strong> Per giocare a Riftbound, un giocatore deve avere due Deck, una <span class="kw">Champion Legend</span> e un numero di <span class="kw">Battlefields</span> determinato dalla Modalità di Gioco.</p>`
    },
    {
      num:"103.1", title:"La Champion Legend",
      html:`
        <p>Esattamente 1 Champion Legend.</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="sn">a.</span> Viene posizionata nella <span class="kw">Legend Zone</span> all'inizio della partita.</div>
          <div class="rule-sub-item"><span class="sn">b.</span> Determina la <span class="kw">Domain Identity</span> del Main Deck — cioè quali domini, tipi, tag o altri attributi sono ammessi nel mazzo.</div>
          <div class="rule-sub-item"><span class="sn">b.3</span> Se una carta ha un singolo Domain, è ammessa nella Domain Identity corrispondente a quel Domain.</div>
          <div class="rule-sub-item"><span class="sn">b.4</span> Se una carta ha più Domain, è ammessa solo in una Domain Identity che li contenga tutti.</div>
        </div>
      `
    },
    {
      num:"103.2", title:"Il Main Deck (almeno 40 carte)",
      html:`
        <p>Il Main Deck contiene: 1 <span class="kw">Chosen Champion</span> Unit, Units, Gear e Spells.</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="sn">a.1</span> Il Chosen Champion viene posizionato nella <span class="kw">Champion Zone</span> all'inizio della partita.</div>
          <div class="rule-sub-item"><span class="sn">a.2</span> Deve essere una champion unit il cui champion tag corrisponde al tag della tua Champion Legend.</div>
        </div>
        <div class="rule-example">
          <span class="ex-label">Esempio</span>
          Loose Cannon ha il tag Jinx. Un giocatore potrebbe quindi scegliere Jinx, Rebel oppure Jinx, Demolitionist come Chosen Champion, perché condividono il tag Jinx.
        </div>
        <div class="rule-example">
          <span class="ex-label">Esempio</span>
          Tibbers ha il tag Annie, ma è una signature unit, non una champion unit: non può essere il tuo Chosen Champion, anche se la tua Champion Legend ha il tag Annie.
        </div>
        <p><strong>103.2.b.</strong> Il Main Deck può includere fino a <span class="badge badge-order">3 copie</span> della stessa carta con lo stesso nome (incluso il Chosen Champion).</p>
        <div class="rule-example">
          <span class="ex-label">Esempio</span>
          Un mazzo può includere Volibear, Furious come Chosen Champion e altre 2 copie dello stesso Volibear, Furious.
        </div>
        <div class="rule-example">
          <span class="ex-label">Esempio</span>
          Un mazzo può includere 3 copie di Yasuo, Remorseful e 3 copie di Yasuo, Windrider: nomi diversi anche se rappresentano lo stesso personaggio.
        </div>
        <p><strong>103.2.d.</strong> Il mazzo può contenere al massimo <span class="badge badge-order">3 carte Signature</span> totali con lo stesso Champion tag della Champion Legend.</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="sn">d.1</span> Il limite di 3 è un totale complessivo, indipendente dal nome.</div>
          <div class="rule-sub-item"><span class="sn">d.2</span> Tutte devono avere il Champion tag corrispondente alla Champion Legend.</div>
          <div class="rule-sub-item"><span class="sn">d.3</span> Le carte Signature non sono champion units e non possono andare nella Champion Zone.</div>
        </div>
        <p><strong>103.2.e.</strong> Durante la partita il Main Deck è <span class="kw">Private Information</span>: non può essere consultato o rivelato salvo istruzione di un effetto.</p>
      `
    },
    {
      num:"103.3", title:"Il Rune Deck",
      html:`
        <p>Esattamente <span class="badge badge-calm">12 Rune Cards</span>, tutte della Domain Identity del tuo Chosen Champion.</p>
        <p>Deve essere mischiato e mantenuto separato dal Main Deck.</p>
      `
    },
    {
      num:"103.4", title:"Battlefields",
      html:`<p>Il numero è dettato dalla Modalità di Gioco e soggetto alla Domain Identity del mazzo.</p>`
    },
    {
      num:"106", title:"Il Tabellone (The Board)",
      html:`
        <p>L'area di gioco include uno spazio per gli oggetti di gioco chiamato <span class="kw">The Board</span>, diviso in più Zone.</p>
        <p><strong>106.2 The Base</strong> — uno spazio per giocatore, sempre accessibile per giocare Units e Gear. Ogni Base è una Location e ospita anche le Rune sul tabellone.</p>
        <p><strong>106.3 The Battlefield Zone</strong> — lo spazio dove risiedono i Battlefields, tipicamente uno per giocatore. Ogni Battlefield è individualmente una Location.</p>
        <p><strong>106.4 Facedown Zones</strong> — una sotto-zona per Battlefield, capacità massima 1 carta. Solo chi controlla il Battlefield associato può posizionarvi carte. Se il controllore perde il controllo del Battlefield, la carta nella Facedown Zone viene rimossa al prossimo <span class="kw">Cleanup</span>. Le Facedown Zones non sono Location.</p>
        <p><strong>106.5 The Legend Zone</strong> — lo spazio per la Champion Legend di ogni giocatore. Non è una Location. La Champion Legend qui presente non può essere rimossa, spostata o sostituita.</p>
      `
    },
    {
      num:"107", title:"Zone fuori dal Tabellone",
      html:`
        <p><strong>107.1 The Trash</strong> — dove vanno le carte uccise, scartate, dopo essere state eseguite come spell, ecc. Ogni giocatore ha un Trash separato; le carte qui sono <span class="kw">Public Information</span> e non ordinate.</p>
        <p><strong>107.2 The Champion Zone</strong> — dove si posiziona il Chosen Champion a inizio partita. Non può tornarvi per mezzi normali, ma può essere giocato da lì come da regole standard.</p>
        <p><strong>107.3 The Main Deck Zone</strong> — l'ordine delle carte qui è <span class="kw">Secret Information</span> durante il gioco.</p>
        <p><strong>107.4 The Rune Deck Zone</strong> — l'ordine delle rune qui è <span class="kw">Secret Information</span>.</p>
        <p><strong>107.5 Banishment</strong> — dove vanno le carte bandite da spell o effetti. Ogni giocatore ha un Banishment separato; le carte qui sono <span class="kw">Public Information</span> e non ordinate.</p>
        <p><strong>107.6 The Hand</strong> — le carte di un giocatore sono <span class="kw">Private Information</span>; il numero di carte in mano è invece <span class="kw">Public Information</span>.</p>
      `
    },
    {
      num:"108-109", title:"Informazione pubblica e modifiche temporanee",
      html:`
        <p><strong>108.</strong> Tutti gli oggetti di gioco nell'area di gioco collettiva sono <span class="kw">Public Information</span> — chiunque può vederne il testo e lo stato (es. se una Unit è Buffed o un Gear è Exhausted).</p>
        <p><strong>109.</strong> Quando un oggetto di gioco cambia zona da/verso una Non-Board Zone, tutte le modifiche temporanee su di esso cessano di essere tracciate: il danno viene azzerato, i Buffs rimossi, le keyword temporanee non più concesse.</p>
      `
    },
    {
      num:"110-118", title:"Processo di Setup",
      html:`
        <ol style="padding-left:18px; display:flex; flex-direction:column; gap:8px;">
          <li>Ogni giocatore separa la propria Champion Legend e la posiziona nella Legend Zone.</li>
          <li>Ogni giocatore separa il proprio Chosen Champion e lo posiziona nella Champion Zone.</li>
          <li>Ogni giocatore prepara i propri Battlefields (la Modalità di Gioco ne detta l'uso).</li>
          <li>Ogni giocatore mischia separatamente i propri mazzi e li posiziona nelle rispettive zone.</li>
          <li>Si determina l'ordine di turno con un metodo casuale equo; in assenza di indicazioni, decide la disposizione a tavolo, procedendo in senso orario dal primo giocatore.</li>
          <li>Ogni giocatore pesca 4 carte.</li>
          <li>In ordine di turno, ogni giocatore effettua il proprio <span class="kw">Mulligan</span>: può mettere da parte fino a 2 carte, pescarne altrettante, poi <span class="kw">Recycle</span> quelle messe da parte.</li>
          <li>Il primo giocatore inizia il proprio turno.</li>
        </ol>
      `
    }
  ]
});
// ============================================================
// SEZIONE 3 — Oggetti di Gioco e Carte (119-183)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"game-objects",
  domain:"mind",
  num:"119",
  range:"119–183",
  title:"Oggetti di Gioco e Carte",
  desc:"Cosa sono i Game Object, come funzionano le carte, i Domini, Units, Gear, Spells, Rune, Battlefields, Legends, Tokens e il Controllo.",
  blocks:[
    {
      num:"120", title:"Cos'è un Game Object", open:true,
      html:`
        <p>Un <span class="kw">Game Object</span> è qualsiasi elemento di gioco che può produrre uno o più effetti di gioco, o fungere da prerequisito per azioni di gioco.</p>
        <p>Può essere letterale o logico. Includono: carte del Main Deck in qualsiasi zona, Rune in qualsiasi zona, Legends, Battlefields, Tokens, abilità di qualsiasi tipo sulla Chain, Buffs e altri marker di stato.</p>
      `
    },
    {
      num:"126-129", title:"Possesso, Privacy, Retro e Fronte",
      html:`
        <p><strong>126. Ownership</strong> — ai fini di gioco, il <span class="kw">Owner</span> di una carta è il giocatore che l'ha portata in partita (come Champion Legend, Battlefield o parte del Main/Rune Deck). Il proprietario legale non conta durante il gioco.</p>
        <p><strong>127. Privacy</strong> — ogni carta ha un livello di privacy in base alla zona in cui si trova:</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="kw">Secret</span> — nessun giocatore può guardarne il fronte.</div>
          <div class="rule-sub-item"><span class="kw">Private</span> — solo il controllore (sul tabellone) o il proprietario (altrove) può guardarla.</div>
          <div class="rule-sub-item"><span class="kw">Public</span> — qualsiasi giocatore può guardarla.</div>
        </div>
        <p><strong>128. Back Side</strong> — il retro porta il logo Riftbound; esiste un pattern unico per ciascuna delle tre categorie: Main Deck, Rune Deck, Battlefields/Champion Legends.</p>
        <p><strong>129. Front Side</strong> — il fronte è identificabile dalla presenza del costo in alto a sinistra. Le carte giocate mostrano sempre il fronte e sono considerate Public Information anche se sovrapposte (es. nel Trash).</p>
      `
    },
    {
      num:"130-136", title:"Costo, Nome, Categoria, Domain, Testo, Illustrazione",
      html:`
        <p><strong>130. Cost</strong> — le carte del Main Deck hanno un costo in alto a sinistra: un <span class="kw">Energy Cost</span> (numero) e un <span class="kw">Power cost</span> (simboli verticali, non sempre presente).</p>
        <p><strong>131. Name</strong> — ogni carta ha un nome univoco. Versioni in lingue diverse della stessa carta hanno lo stesso nome ai fini di deckbuilding e gameplay.</p>
        <p><strong>132. Category</strong> — categorie e sotto-categorie principali:</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><strong>Permanents</strong> — Main Deck objects che restano sul tabellone dopo essere giocati (Units e Gear).</div>
          <div class="rule-sub-item"><strong>Spells</strong> — carte del Main Deck di tipo spell, che non restano sul tabellone.</div>
          <div class="rule-sub-item"><strong>Runes</strong> — iniziano nel Rune Deck, vengono channeled non giocate; restano sul tabellone ma non sono permanents.</div>
          <div class="rule-sub-item"><strong>Battlefields</strong> e <strong>Legends</strong> — Non-Deck Cards, non vengono giocate né channeled, iniziano già sul tabellone (Legends nella Legend Zone, dove restano per sempre).</div>
        </div>
        <p><strong>133. Domain</strong> — la maggior parte delle carte appartiene a uno o più dei sei Domini, ciascuno con colore e simbolo:</p>
        <div class="domain-grid" style="margin:14px 0;">
          <div class="domain-card" style="background:var(--fury-dim); border-color:rgba(230,57,70,0.3);">
            <svg class="dc-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#E63946"/><path d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z" fill="#E63946" opacity="0.45"/></svg>
            <div class="dc-name" style="color:#E63946;">Fury</div>
            <div class="dc-meta">Rosso · punte radiali</div>
          </div>
          <div class="domain-card" style="background:var(--calm-dim); border-color:rgba(82,183,136,0.3);">
            <svg class="dc-icon" viewBox="0 0 24 24"><path d="M12 2 C18 6 18 16 12 22 C6 16 6 6 12 2 Z" fill="#52B788"/></svg>
            <div class="dc-name" style="color:#52B788;">Calm</div>
            <div class="dc-meta">Verde · foglia</div>
          </div>
          <div class="domain-card" style="background:var(--mind-dim); border-color:rgba(72,149,239,0.3);">
            <svg class="dc-icon" viewBox="0 0 24 24"><circle cx="9" cy="12" r="6" fill="#4895EF" opacity="0.55"/><path d="M19 6 C16 6 14 9 14 12 C14 15 16 18 19 18 C17 16 16 14 16 12 C16 10 17 8 19 6 Z" fill="#4895EF"/></svg>
            <div class="dc-name" style="color:#4895EF;">Mind</div>
            <div class="dc-meta">Blu · sole e luna</div>
          </div>
          <div class="domain-card" style="background:var(--body-dim); border-color:rgba(244,162,89,0.3);">
            <svg class="dc-icon" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="#F4A259" transform="rotate(45 12 12)"/></svg>
            <div class="dc-name" style="color:#F4A259;">Body</div>
            <div class="dc-meta">Arancio · diamante</div>
          </div>
          <div class="domain-card" style="background:var(--chaos-dim); border-color:rgba(155,93,229,0.3);">
            <svg class="dc-icon" viewBox="0 0 24 24"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#9B5DE5"/></svg>
            <div class="dc-name" style="color:#9B5DE5;">Chaos</div>
            <div class="dc-meta">Viola · esagono con vortici</div>
          </div>
          <div class="domain-card" style="background:var(--order-dim); border-color:rgba(242,193,78,0.3);">
            <svg class="dc-icon" viewBox="0 0 24 24"><path d="M12 3 L20 9 L16 21 L8 21 L4 9 Z" fill="#F2C14E"/></svg>
            <div class="dc-name" style="color:#F2C14E;">Order</div>
            <div class="dc-meta">Giallo · ali angolari</div>
          </div>
        </div>
        <p><strong>134. Rules Text</strong> — può contenere Abilities, Instructions, Keywords (con o senza reminder text) e può anche essere vuoto.</p>
        <p><strong>134.2.d.</strong> Il <span class="kw">Reminder Text</span> appare in corsivo tra parentesi: riassume regole rilevanti ma la sua presenza, assenza o formulazione esatta non ha effetto sul gioco.</p>
        <p><strong>135. Flavor Text</strong> — testo estetico in fondo alla carta, senza alcuna informazione di gioco.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>La carta Void Seeker presenta una citazione del personaggio Kai'Sa, ma non ha il tag Kai'Sa né alcun collegamento di gameplay con la champion unit Kai'Sa.</div>
        <p><strong>136. Illustration</strong> — ogni carta ha un'illustrazione, senza informazioni di gioco.</p>
      `
    },
    {
      num:"137-141", title:"Units",
      html:`
        <p>Una <span class="kw">Unit</span> è sia un Game Object sia un Card Type.</p>
        <p><strong>Sul Tabellone</strong> — le Units si trovano in una Location (Battlefield o Base), sono Public Information e possono essere <span class="kw">Killed</span>.</p>
        <p><strong>Nel Trash</strong> — sono trattate come carte (come in mano): conservano la proprietà di Unit ma non possono agire né essere colpite da effetti che bersagliano Units sul tabellone.</p>
        <p><strong>139. Proprietà intrinseche:</strong></p>
        <div class="rule-sub">
          <div class="rule-sub-item"><strong>Tag</strong> — zero o più tag che rappresentano champion, regioni, fazioni o specie. Nessuna regola intrinseca propria.</div>
          <div class="rule-sub-item"><strong>Might</strong> — statistica di combattimento. Se il danno marcato eguaglia o supera il Might, la Unit è <span class="kw">Killed</span>. Il Might non scende mai sotto 0.</div>
          <div class="rule-sub-item">Il danno marcato si rimuove a fine turno di ciascun giocatore e a fine di ogni Combat.</div>
          <div class="rule-sub-item">Le Units entrano sul tabellone <span class="badge badge-fury">Exhausted</span>, salvo <span class="kw">Accelerate</span> o effetti simili.</div>
        </div>
        <p><strong>140. Standard Move</strong> — abilità intrinseca di ogni Unit:</p>
        <div class="rule-sub">
          <div class="rule-sub-item">Eseguibile solo durante l'Action Phase del proprio turno, mai in Closed State né durante uno Showdown.</div>
          <div class="rule-sub-item">Costo: <span class="badge badge-fury">Exhaust</span> la Unit.</div>
          <div class="rule-sub-item">Più Units possono muoversi simultaneamente verso la stessa destinazione (origini libere).</div>
          <div class="rule-sub-item">Da Base a Battlefield (non se già occupato da Units di 2 altri giocatori), o da Battlefield a Base.</div>
          <div class="rule-sub-item"><span class="kw">Ganking</span> permette il movimento da Battlefield a Battlefield. <button class="see-also-btn" data-jump="keywords" data-rule="722">Vedi Ganking →</button></div>
        </div>
        <p><strong>141. Activated Abilities</strong> — eseguibili in qualsiasi momento dell'Action Phase del controllore, durante un Open State, non durante uno Showdown.</p>
      `
    },
    {
      num:"142-145", title:"Gear",
      html:`
        <p>Il <span class="kw">Gear</span> è giocabile solo nella Base del giocatore. È Public Information sul tabellone e può essere Killed.</p>
        <p>Entra in gioco <span class="badge badge-calm">Ready</span>. Se un Gear si trova a un Battlefield per qualsiasi motivo, viene immediatamente <span class="kw">Recalled</span> alla Base del controllore come azione correttiva.</p>
        <p>Può avere Activated Abilities, eseguibili durante l'Action Phase del controllore in Open State, non durante uno Showdown.</p>
      `
    },
    {
      num:"146-152", title:"Spells",
      html:`
        <p>Lo <span class="kw">Spell</span> è un card type giocabile in Open State fuori da uno Showdown, nel turno del controllore.</p>
        <p>Crea un effetto secondo le sue istruzioni e poi va nel Trash del proprietario. Eseguire il testo dello spell si chiama <span class="kw">Resolving</span>: dall'alto verso il basso, applicando eventuali Replacement Effect successivi alle parti precedenti.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Uno spell dice "Scegli una unit. Uccidila la prossima volta che subisce danno questo turno" e "[Legion] — Uccidila ora invece. (Ottieni l'effetto se hai già giocato un'altra carta questo turno.)" Se la condizione Legion è soddisfatta, la unit viene uccisa immediatamente e l'istruzione successiva viene ignorata.</div>
        <p>Mentre uno spell sta risolvendosi, nulla può intromettersi, comprese le triggered abilities causate dalla sua esecuzione: si completa tutto l'effetto dello spell prima di gestire ciò che ha innescato.</p>
        <p><strong>152. Keyword intrinseche degli Spell</strong> (non testo eseguibile, ma proprietà):</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="badge badge-mind">Action</span> — può essere giocato anche durante Open State negli Showdown.</div>
          <div class="rule-sub-item"><span class="badge badge-mind">Reaction</span> — concede tutto ciò che concede Action, e inoltre può essere giocato durante qualsiasi Closed State; risolve prima di spell e abilità già sulla Chain.</div>
        </div>
      `
    },
    {
      num:"153-161", title:"Rune e Rune Pool",
      html:`
        <p>La <span class="kw">Rune</span> è un Card Type, non è una carta del Main Deck. Resta sul tabellone finché non viene <span class="kw">Recycled</span> o rimossa, ma non è un Permanent.</p>
        <p>Le Rune producono le risorse per pagare i costi: <strong>Energy</strong> (nessun Domain, nessun tipo) e <strong>Power</strong> (ha un Domain, salvo Power Universale che paga costi di qualsiasi Domain).</p>
        <p><strong>157. Basic Runes</strong> — sei, una per Domain (Fury, Calm, Mind, Body, Chaos, Order). Hanno sempre due abilità:</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="badge badge-order">[T]</span>: Add [1] (Energy).</div>
          <div class="rule-sub-item">Recycle this: Add [C] del Domain della Runa riciclata.</div>
        </div>
        <p><strong>158-161. Rune Pool</strong> — collezione concettuale di Energy e Power disponibili. Energy e Power vanno prima aggiunti al Rune Pool per poter essere spesi. Il Rune Pool si azzera alla fine della draw phase e alla fine del turno di ciascun giocatore: ogni risorsa non spesa è persa.</p>
      `
    },
    {
      num:"162-169", title:"Battlefields e Legends",
      html:`
        <p><strong>Battlefields</strong> — Game Object posseduti da un giocatore, non vengono mischiati nei mazzi né giocati durante il gioco regolare; sono stabiliti a inizio partita e restano fissi. Non possono essere Killed né Moved. Sono Location, possono essere bersagliati e avere Passive/Triggered Abilities. Non sono Permanents.</p>
        <p><strong>Legends</strong> — analoghe ai Battlefields: posseduti da un giocatore, non mischiati né giocati, stabiliti a inizio partita. Non possono essere Killed né Moved, possono essere bersagliati e avere Passive, Triggered e Activated Abilities. Non sono Permanents. Le Legends possono avere uno o più Domain, che determinano la Domain Identity del mazzo.</p>
      `
    },
    {
      num:"170-178", title:"Tokens",
      html:`
        <p>I <span class="kw">Token</span> sono Game Object creati da spell e abilità durante la partita; possono essere rappresentati da qualsiasi oggetto fisico.</p>
        <p>Il <strong>controllore</strong> di un token è il controllore dello spell/abilità che lo ha creato (salvo diversa specifica); il <strong>proprietario</strong> è il giocatore che controllava l'effetto creatore.</p>
        <p>I token non sono carte, ma condividono alcune proprietà: vengono giocati seguendo i passaggi standard, hanno Might se sono token unit, possono avere tag e seguono le regole del proprio tipo. Differiscono dalle carte: non hanno costi né Domain.</p>
        <p><strong>177.</strong> I token esistono solo sul tabellone: se finiscono in una Non-Board Zone, cessano di esistere immediatamente dopo essere entrati in quella zona.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Un "1[S] Recruit token" è un token unit senza Domain, con 1 Might e il tag Recruit. Un "3[S] Sprite token con Temporary" è un token senza Domain con 3 Might, tag Fae e la keyword Temporary.</div>
      `
    },
    {
      num:"179-183", title:"Control (Controllo)",
      html:`
        <p>Il <span class="kw">Control</span> è il concetto di influenza su un Game Object e si applica diversamente per tipo di carta.</p>
        <p><strong>181. Battlefields</strong> — Control è uno stato binario: un Battlefield è Controlled da un giocatore specifico, o Uncontrolled. Può diventare <span class="kw">Contested</span> (temporaneo) quando una Unit di un giocatore che non controlla quel Battlefield vi diventa presente o si muove lì.</p>
        <div class="rule-sub">
          <div class="rule-sub-item">Il controllo si stabilisce con la presenza di Units di un giocatore (fuori da Combat).</div>
          <div class="rule-sub-item">Un giocatore mantiene il controllo mentre è Contested da un avversario.</div>
          <div class="rule-sub-item">Il controllo cambia immediatamente se, a fine Combat, le Units presenti sono di un giocatore diverso da prima.</div>
          <div class="rule-sub-item">Senza Units presenti, nessun controllo.</div>
        </div>
        <p><strong>182. Tutto il resto</strong> — quando un giocatore gioca una carta, diventa il Controller del relativo Game Object (per Spells: scelta dei target, delle modalità, pagamento dei costi; per Permanents e Rune: decisioni sulle Abilities all'ingresso sul tabellone).</p>
      `
    }
  ]
});
// ============================================================
// SEZIONE 4 — Il Turno (500-526)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"the-turn",
  domain:"body",
  num:"500",
  range:"500–526",
  title:"Il Turno",
  desc:"Le fasi rigide del turno, gli stati (Neutral/Showdown, Open/Closed), Priority, Focus e i Cleanup.",
  blocks:[
    {
      num:"502-506", title:"Struttura generale del turno", open:true,
      html:`
        <p>Il gioco prosegue ciclicamente finché un giocatore non vince. Le fasi del turno sono rigide, ma le azioni svolte al loro interno possono avvenire in qualsiasi ordine, salvo diversa indicazione.</p>
        <p>Le azioni di gioco sono eseguite una alla volta e completamente: non possono mai avvenire simultaneamente. Se più azioni si attivano simultaneamente, l'ordine di turno organizza la sequenza.</p>
        <p>Il <span class="kw">Turn Player</span> è chi sta giocando il turno corrente. Cambia quando il Turn Player raggiunge la fine di tutte le fasi del proprio turno.</p>
      `
    },
    {
      num:"507-510", title:"I quattro Stati del Turno",
      html:`
        <p>In ogni momento il turno si trova in una combinazione di due assi:</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><strong>Neutral / Showdown</strong> — se è in corso uno Showdown, lo stato è Showdown; altrimenti Neutral.</div>
          <div class="rule-sub-item"><strong>Open / Closed</strong> — se esiste una Chain, lo stato è Closed; altrimenti Open.</div>
        </div>
        <p>I quattro stati combinati:</p>
        <div class="rule-sub">
          <div class="rule-sub-item"><span class="badge badge-order">Neutral Open</span> — nessuno Showdown, nessuna Chain. Le carte si giocano normalmente solo con Priority.</div>
          <div class="rule-sub-item"><span class="badge badge-mind">Neutral Closed</span> — nessuno Showdown, una Chain esiste.</div>
          <div class="rule-sub-item"><span class="badge badge-fury">Showdown Open</span> — Showdown in corso, nessuna Chain.</div>
          <div class="rule-sub-item"><span class="badge badge-chaos">Showdown Closed</span> — Showdown in corso, una Chain esiste.</div>
        </div>
      `
    },
    {
      num:"511-513", title:"Priority e Focus",
      html:`
        <p><strong>Priority</strong> — il permesso di compiere Discretionary Actions. Al massimo un giocatore alla volta ha Priority. Si riceve quando: il turno è in Neutral Open durante la propria Action Phase; quando si guadagna Focus in uno Showdown; quando si controlla il prossimo elemento sulla Chain in Closed State; oppure quando si è il prossimo Relevant Player e chi ha Priority la passa.</p>
        <p><strong>Focus</strong> — il permesso di compiere Discretionary Actions tempestive durante uno Showdown Open. Chi guadagna Focus guadagna anche Priority. Chi passa la Priority mantiene il Focus. In stato Neutral, nessuno ha Focus.</p>
      `
    },
    {
      num:"515", title:"Inizio Turno: Awaken, Beginning, Channel, Draw",
      html:`
        <p><strong>Awaken Phase</strong> — il Turn Player rende Ready tutti i Game Object che controlla in grado di esserlo.</p>
        <p><strong>Beginning Phase</strong> — Beginning Step (effetti di inizio fase) e <span class="kw">Scoring Step</span>, dove avviene il <span class="kw">Hold</span>.</p>
        <div class="rule-example"><span class="ex-label">Promemoria</span>Nelle Modalità di Gioco a squadre, i Battlefields tenuti da un compagno di squadra durante questa fase sono esclusi dal punteggio del Turn Player in questo turno.</div>
        <p><strong>Channel Phase</strong> — il Turn Player guadagna le rune aggiuntive per il turno: <span class="badge badge-calm">channela 2 rune</span> dal proprio Rune Deck (o tutte quelle restanti se meno di 2).</p>
        <p><strong>Draw Phase</strong> — il Turn Player guadagna la carta aggiuntiva per il turno: pesca 1 carta. Se il Main Deck è vuoto, prima esegue un <span class="kw">Burn Out</span> e poi pesca comunque 1. Al termine della Draw Phase, il Rune Pool di ogni giocatore si azzera.</p>
      `
    },
    {
      num:"516", title:"Action Phase, Combat e Showdown",
      html:`
        <p>Conclusi tutti i passaggi di inizio turno, inizia l'<span class="kw">Action Phase</span>, senza struttura definita: il giocatore può compiere qualsiasi numero di Discretionary Actions. È uno stato Neutral Open, e solo il Turn Player può giocare spell o attivare abilità (eccetto compagni di squadra nelle modalità a team, che possono giocare spell e attivare abilità anche senza Action/Reaction).</p>
        <p><strong>Combat</strong> — avviene quando Units di giocatori opposti sono presenti allo stesso Battlefield, a seguito di Standard Move, spell o altro effetto. Può avvenire solo fra due giocatori, e includerà sempre uno Showdown.</p>
        <p><strong>Showdown</strong> — una finestra strutturata in cui i Relevant Players possono giocare carte e attivare abilità con <span class="badge badge-mind">Action</span> o <span class="badge badge-chaos">Reaction</span>. Avviene a seguito di un Combat (come sotto-fase) oppure quando una o più Units si muovono verso un Battlefield vuoto (come fase autonoma, senza creare Combat).</p>
        <p>Quando il giocatore non ha più Discretionary Actions da eseguire, deve indicare la fine del turno: termina l'Action Phase e si procede alla End of Turn Phase.</p>
      `
    },
    {
      num:"517", title:"End of Turn Phase",
      html:`
        <p><strong>Ending Step</strong> — effetti di fine turno.</p>
        <p><strong>Expiration Step</strong> — si rimuove tutto il danno marcato dalle Units in tutte le Location; tutti gli effetti "questo turno" scadono simultaneamente; il Rune Pool di tutti i giocatori si azzera.</p>
        <p><strong>Cleanup Step</strong> — si esegue un Cleanup. Se nel frattempo sono stati applicati danni o generati altri effetti "questo turno", si ritorna all'Expiration Step e si ripete il processo. Infine il Turn Player passa al successivo nell'ordine di turno.</p>
      `
    },
    {
      num:"518-526", title:"Cleanups",
      html:`
        <p>Un <span class="kw">Cleanup</span> avviene dopo: la risoluzione di un elemento sulla Chain, il completamento di un Move, di uno Showdown, o di un Combat. Durante un Cleanup si eseguono in sequenza:</p>
        <div class="rule-sub">
          <div class="rule-sub-item">Tutte le Units con danno non-zero ≥ Might vengono <span class="kw">Killed</span> e mandate nel Trash del proprietario.</div>
          <div class="rule-sub-item">Si rimuove lo stato Attacker/Defender dalle Units non più presenti dove il Combat è in corso.</div>
          <div class="rule-sub-item">Si riconoscono ed eseguono tutti gli effetti state-based (frasi "While" o "As long as").</div>
          <div class="rule-sub-item">Si rimuovono tutte le Hidden cards dai Battlefields senza una Unit dello stesso controllore presente, mandandole nel Trash del proprietario.</div>
          <div class="rule-sub-item">Si marca un Combat come Pending in ogni Battlefield con Units di due giocatori opposti.</div>
          <div class="rule-sub-item">In Neutral Open con Battlefield Contested senza controllore corrente, il Turn Player ne scegli uno: inizia uno Showdown.</div>
          <div class="rule-sub-item">In Neutral Open con Combat Pending, il Turn Player scegli un Battlefield: inizia il Combat.</div>
        </div>
      `
    }
  ]
});

// ============================================================
// SEZIONE 5 — Catene e Showdown (527-553)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"chains-showdowns",
  domain:"chaos",
  num:"527",
  range:"527–553",
  title:"Catene e Showdown",
  desc:"Come funziona la Chain, chi sono i Relevant Players e il flusso completo di uno Showdown.",
  blocks:[
    {
      num:"528-531", title:"Relevant Players", open:true,
      html:`
        <p>I <span class="kw">Relevant Players</span> sono i giocatori che possono agire durante una Chain o uno Showdown. Una volta diventato Relevant, un giocatore lo resta finché non termina la finestra che lo ha definito (la più ampia tra le due, se annidate).</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Se un giocatore diventa Relevant durante una Chain dentro a uno Showdown, resta Relevant finché finisce lo Showdown, non solo la Chain.</div>
        <p>Sono Relevant: i giocatori coinvolti nel Combat in corso (se non c'è Combat, tutti i giocatori); e i giocatori <span class="kw">Invited</span> — l'Active Player può invitare un altro giocatore non Relevant a interagire al posto suo (Limited Action). L'invitato può rifiutare; se accetta, deve giocare una carta o attivare un'abilità al timing corrente e diventa Active Player.</p>
      `
    },
    {
      num:"532-535", title:"La Chain",
      html:`
        <p>La <span class="kw">Chain</span> è una Non-Board Zone temporanea che esiste quando una carta viene giocata o un'abilità attivata. Solo una Chain può esistere alla volta; se una carta inizia a essere giocata mentre esiste già, viene posta sulla Chain esistente.</p>
        <p>Se la Chain esiste, il turno è in stato <span class="kw">Closed</span>: per default, nessuna carta o abilità può essere giocata/attivata (eccetto quelle con keyword permissive).</p>
      `
    },
    {
      num:"536-544", title:"Passi per risolvere una Chain",
      html:`
        <ol style="padding-left:18px; display:flex; flex-direction:column; gap:10px;">
          <li>Quando una carta/token è giocata o un'abilità attivata, si crea una Chain; chi la crea diventa il primo <span class="kw">Active Player</span>.</li>
          <li>Se la carta che ha avviato la Chain era un Permanent, nessuno riceve Priority prima della sua risoluzione: si salta direttamente alla risoluzione.</li>
          <li>Si definiscono o ridefiniscono i Relevant Players.</li>
          <li>L'Active Player può: giocare uno spell legalmente sincronizzato; attivare abilità legalmente sincronizzate; invitare un giocatore ad agire; oppure <span class="kw">Passare</span>.</li>
          <li>Le Triggered Abilities innescate durante una Chain in corso vengono aggiunte come elemento più recente, senza alterare l'ordine dell'Active Player.</li>
          <li>Se tutti i Relevant Players passano in sequenza, nulla può essere aggiunto e la Chain termina: si risolve.</li>
          <li><strong>Risoluzione:</strong> si identifica l'ultimo elemento aggiunto e si esegue il suo effetto. Spells vanno nel Trash del proprietario; Permanents entrano sul tabellone nella Location scelta; le Abilities cessano di esistere.</li>
          <li>Si attivano eventuali Triggered Abilities "quando gioco questa carta"; si esegue un Cleanup; il controllore dell'elemento più recente diventa il nuovo Active Player. Si ripete finché la Chain è vuota.</li>
        </ol>
      `
    },
    {
      num:"545-553", title:"Showdowns: come iniziano e procedono",
      html:`
        <p>Uno <span class="kw">Showdown</span> è una finestra in cui i Relevant Players possono giocare Spells in modo alternato; ogni spell crea una Chain normale. Mentre è in corso, il turno è in stato <span class="kw">Showdown</span>: per default nessuna carta o abilità può essere giocata, salvo Action/Reaction.</p>
        <p>Inizia quando il controllo di un Battlefield diventa Contested in uno stato Neutral Open: se contestato tra due giocatori, si apre come parte di un Combat; se il Battlefield era incontrollato, si apre durante il Cleanup a fine Move.</p>
        <p>Chi ha applicato lo stato Contested guadagna <span class="kw">Focus</span>. Se lo Showdown è parte di un Combat, Attaccante e Difensore sono i Relevant Players iniziali (altri possono diventarlo); altrimenti tutti i giocatori sono Relevant.</p>
        <p>Può iniziare con una <span class="kw">Initial Chain</span> di triggered abilities "When I attack"/"When I defend", ordinate da chi ha Focus seguendo l'ordine di turno.</p>
        <p>Quando l'ultimo elemento sulla Chain si risolve durante uno Showdown, il Focus passa al prossimo Relevant Player, che guadagna anche Priority. Chi ha Focus può: giocare uno spell sincronizzato, attivare un'abilità sincronizzata, invitare un altro giocatore, oppure passare. Se tutti i Relevant Players passano in sequenza, lo Showdown termina e si esegue un Cleanup.</p>
      `
    }
  ]
});
// ============================================================
// SEZIONE 6 — Giocare le Carte (554-563)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"playing-cards",
  domain:"fury",
  num:"554",
  range:"554–563",
  title:"Giocare le Carte",
  desc:"Il processo completo: dalla Chain alle scelte, dal calcolo del costo al pagamento, fino alla risoluzione finale.",
  blocks:[
    {
      num:"555-557", title:"Cos'è 'giocare una carta'", open:true,
      html:`
        <p>Giocare una carta è l'atto di un giocatore che la utilizza; è considerata <span class="kw">Played</span> solo a processo completato. I Token non sono carte ma possono comunque essere Played.</p>
        <p>I Permanents diventano Game Object quando giocati; gli Spells creano un effetto eseguito e poi vanno nel Trash.</p>
      `
    },
    {
      num:"558", title:"Passo 1 — Rimuovi e metti sulla Chain",
      html:`<p>Si rimuove la carta dalla zona da cui viene giocata e si pone sulla Chain. Questo chiude lo stato (<span class="badge badge-mind">Closed State</span>).</p>`
    },
    {
      num:"559", title:"Passo 2 — Fai le scelte necessarie",
      html:`
        <p>Se è uno spell, o ha un effetto "As I am played", le scelte si fanno ora. Per le Units si scegli la Location controllata sul tabellone dove la Unit sarà posizionata. Se richiesto, si scelgono ora uno o più Game Object specifici.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Stordisci una unit a un battlefield" è una Scelta (Choosing). "Uccidi tutto il gear" non lo è, perché si basa su un criterio, non su una scelta specifica.</div>
        <p><strong>Targeting</strong> — quando una carta scegli specificamente uno o più Game Object da influenzare, è <span class="kw">Targeted</span>. Se tutti i target di un'istruzione diventano invalidi o non disponibili prima che lo spell finisca di essere giocato, quell'istruzione non si esegue. Se solo alcuni lo diventano, l'istruzione si esegue sui target ancora validi. Questo fenomeno si chiama <span class="kw">mistargeting</span>.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Uno spell ha l'istruzione "Infliggi 2 a una unit a un battlefield." Prima che possa eseguirsi, la unit scelta si muove alla propria base. L'istruzione non si esegue, perché specifica che la unit deve essere a un Battlefield e, al momento dell'esecuzione, non lo era più.</div>
        <div class="rule-example"><span class="ex-label">Esempio</span>Un giocatore gioca uno spell che infligge 2 a una unit nemica a un battlefield, scegliendola come target. Controlla anche una unit con l'abilità "Quando giochi uno spell, dammi +1 [S] questo turno." Prima della risoluzione, la unit bersaglio viene spostata alla sua base con una Reaction. Lo spell si risolve e la sua unica istruzione non può eseguirsi, ma l'abilità si attiva comunque e concede il bonus.</div>
        <p><strong>Splitting</strong> — se una carta specifica che del danno può essere diviso tra più Units, ciascuna scelta è Targeted indipendentemente. Il numero di target non può eccedere il danno iniziale disponibile; ogni target deve riceve almeno 1 danno valido. Se a risoluzione ci sono più target che danno disponibile, chi controlla l'effetto decide quali target cessano di esserlo.</p>
      `
    },
    {
      num:"560", title:"Passo 3 — Determina il Costo Totale",
      html:`
        <p>Se un'abilità permette di "ignorare" un costo, il Costo Base relativo viene impostato a zero (Energy e/o Power, secondo quanto specificato). Costi aggiuntivi o aumenti successivi possono comunque riportare il Costo Totale sopra zero.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Legion Rearguard è una unit Fury che costa 2 Energy e ha Accelerate. Un giocatore la gioca ignorando i costi ma scegli di pagare il costo di Accelerate [1][C]. Il Costo Base di 2 Energy viene ignorato, ma il costo aggiuntivo opzionale di 1 Energy e 1 Power Fury va comunque pagato.</div>
        <p><strong>Costi Aggiuntivi Obbligatori</strong> — usano la frase "come costo aggiuntivo" senza la parola "puoi": vanno sempre pagati per completare l'azione di gioco. La keyword <span class="kw">Deflect</span> impone un costo di questo tipo.</p>
        <p><strong>Costi Aggiuntivi Opzionali</strong> — usano "come costo aggiuntivo" insieme a "puoi": vanno pagati solo se il giocatore lo scegli nel Passo 2.</p>
        <p><strong>Sconti</strong> — possono essere applicati in qualsiasi ordine, dalla stessa carta o da altre. "Costa [X] meno" o "ridotto di [X]"; se uno sconto applica un minimo, quel minimo vale solo per quello sconto specifico.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Eager Apprentice dice "Mentre sono a un battlefield, i costi Energy degli spell che giochi sono ridotti di [1], a un minimo di [1]." Un giocatore con Eager Apprentice e una unit da 7 Might gioca Sky Splitter (costo 8 Energy, "Il costo Energy di questo spell è ridotto del Might più alto tra le unit che controlli"). Applicando prima lo sconto di Eager Apprentice, il costo scende a 7, poi quello di Sky Splitter lo porta a 0. Nell'ordine inverso, il costo finale sarebbe 1.</div>
        <p>I costi Energy e Power non possono mai scendere sotto 0. Gli sconti possono ridurre anche i costi aggiuntivi, fino a 0: un costo aggiuntivo opzionale è considerato "pagato" se il giocatore ha scelto di pagarlo nel Passo 2, indipendentemente da quanto abbia effettivamente versato.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Clockwork Keeper costa 2 Energy e dice "Mentre mi giochi, puoi pagare [C] come costo aggiuntivo. Se lo fai, pesca 1." Un giocatore con un effetto che riduce di [A] il costo delle unit la gioca e scegli di pagare il costo opzionale di [C], ora ridotto a 0: pescherà comunque una carta.</div>
      `
    },
    {
      num:"561", title:"Passo 4 — Paga i costi",
      html:`<p>Si paga in totale il costo Energy e Power combinato, più qualsiasi costo non standard determinato nel passo precedente, in qualsiasi ordine. Durante questo passo, il controllore può attivare abilità con <span class="badge badge-chaos">Reaction</span> che aggiungono risorse per pagare i costi dello spell.</p>`
    },
    {
      num:"562", title:"Passo 5 — Verifica la legalità",
      html:`
        <p>Si verifica che tutti i target scelti siano legali e che l'esito dell'effetto non crei uno stato illegale (es. un Battlefield con Units di 3 giocatori diversi). Se la carta, se proseguisse, creerebbe uno stato illegale, l'intero processo viene annullato e le azioni svolte revocate.</p>
      `
    },
    {
      num:"563", title:"Passo 6 — Procedi secondo la categoria",
      html:`
        <p><strong>Permanent</strong> — lascia la Chain e diventa un Game Object: il testo statico si attiva, si esegue il testo dall'alto al basso; se Unit entra Exhausted nella Location scelta, se Gear entra Ready alla Base.</p>
        <p><strong>Spell</strong> — resta sulla Chain; altri giocatori hanno l'opportunità di giocare Reaction prima della risoluzione, poi si esegue l'effetto dall'alto al basso e la carta va nel Trash del proprietario.</p>
        <p><strong>Target illegali alla risoluzione di uno spell:</strong> lo spell si risolve comunque, anche se alcuni o tutti i target sono diventati illegali (non più conformi ai requisiti, o cambiati zona da/verso una Non-Board Zone).</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Uno spell bersaglia "una unit a un battlefield." Un giocatore reagisce muovendola alla base, un altro reagisce rimuovendola lì, poi lo spell originale si risolve: la unit è ancora un target legale, perché è tornata al suo stato originale prima della risoluzione.</div>
        <div class="rule-example"><span class="ex-label">Esempio</span>Void Seeker dice "Infliggi 4 a una unit a un battlefield. Pesca 1." Il controllore della unit la sposta alla base con una Reaction. Non essendo più un target legale, non subisce danno, ma il controllore di Void Seeker pesca comunque 1 carta.</div>
        <div class="rule-example"><span class="ex-label">Esempio</span>Last Breath dice "Rendi Ready una unit amica. Infligge danno pari al suo Might a una unit nemica a un battlefield." Mentre Last Breath è sulla Chain, un avversario reagisce rimandando la unit amica in mano. Non essendo più un target legale, non viene reso Ready e il suo Might è trattato come 0: Last Breath non infligge danno.</div>
        <p>Le istruzioni che non possono essere seguite (per target illegali o altre circostanze) vengono ignorate; quelle parzialmente eseguibili si eseguono il più possibile.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Un giocatore con 1 carta in mano gioca uno spell che dice "Scarta 2, poi pesca 2." Scarterà la sola carta disponibile e pescherà comunque 2.</div>
      `
    }
  ]
});
// ============================================================
// SEZIONE 7 — Abilità (564-585)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"abilities",
  domain:"mind",
  num:"564",
  range:"564–585",
  title:"Abilità",
  desc:"Passive, Replacement Effects, Activated e Triggered Abilities: le quattro strutture che danno vita alle carte.",
  blocks:[
    {
      num:"565-566", title:"Le quattro strutture", open:true,
      html:`
        <p>Un'<span class="kw">Ability</span> è la struttura organizzata delle regole e capacità di Game Object o Spells. Esistono quattro strutture: <strong>Passive</strong>, <strong>Replacement Effects</strong>, <strong>Activated</strong>, <strong>Triggered</strong>. Una carta può averne più di una, anche di tipo diverso.</p>
      `
    },
    {
      num:"567-570", title:"Passive Abilities",
      html:`
        <p>Condizioni, regole, vincoli o affermazioni che influenzano il corso del gioco. Si riconoscono come affermazioni di fatto.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Ottengo +1[S] mentre hai 2 o più carte in mano." / "Le Yordle amiche al mio battlefield hanno [Shield]."</div>
        <p>Possono essere condizionali, riconoscibili da "se" o "mentre".</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Mentre attacco o difendo da solo, ho +2 [S]." / "Se un avversario controlla un battlefield, entro Ready."</div>
        <p>Le Passive Abilities dei Permanents sono tipicamente attive solo sul tabellone. Quelle su carte fuori dal tabellone si auto-descrivono il proprio contesto e possono alterare i costi delle carte mentre vengono giocate.</p>
      `
    },
    {
      num:"571-575", title:"Replacement Effects",
      html:`
        <p>Un'abilità che altera l'applicazione di un altro effetto o regola di gioco. Si identificano dalla presenza del termine "invece" (instead).</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Zhonya's Hourglass: "La prossima volta che una unit amica morirebbe, uccidi questo invece. Richiama quella unit esausta." — un Replacement Effect che altera l'esecuzione di qualsiasi effetto che ucciderebbe una unit amica.</div>
        <p>Se più Replacement Effects si applicano allo stesso evento, l'ordine è deciso dal proprietario dell'oggetto interessato (o dal Turn Player se l'oggetto è un Battlefield non controllato).</p>
      `
    },
    {
      num:"576-581", title:"Activated Abilities",
      html:`
        <p>Effetti ripetibili con un costo, identificati dalla presenza di ":" precedeuto da un costo e seguito da un effetto.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"[2]: Pesca 1" — il costo è 2 Energy, l'effetto è pescare 1 carta.</div>
        <p>Usano la Chain: si dichiara l'attivazione (l'abilità va sulla Chain senza carta a rappresentarla, quindi si è in Closed State), si seguono gli stessi passi del giocare una carta (sostituendo "gioca" con "attiva" e "carta" con "abilità"), poi si esegue la Chain.</p>
        <p>Possono essere attivate solo durante il turno del controllore e in Open State.</p>
      `
    },
    {
      num:"582-585", title:"Triggered Abilities",
      html:`
        <p>Effetti ripetibili che avvengono quando una condizione è soddisfatta. Si riconoscono dalle parole "quando" o "quando/al" (when/at).</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Quando conquisti qui, puoi spendere un Buff per pescare 1." / "Alla fine del tuo turno, rendi Ready 2 rune."</div>
        <p>Hanno una Condizione (segue il "quando") e un Effetto (l'istruzione dopo la virgola). Quando la condizione è soddisfatta, l'abilità si comporta come un'Activated Ability e va sulla Chain. Se più Triggered Abilities si attivano simultaneamente, il loro controllore decide l'ordine sulla Chain (partendo dal Turn Player, in ordine di turno, se controllate da giocatori diversi).</p>
        <p>Sui Permanents, le condizioni sono valutabili solo sul tabellone. Fuori dal tabellone, si auto-descrivono il contesto.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Quando conquisti, puoi scartare 1 per riportare questo dal tuo trash alla mano" si attiva mentre la carta è nel trash, non altrove.</div>
      `
    }
  ]
});

// ============================================================
// SEZIONE 8 — Azioni di Gioco (586-619)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"game-actions",
  domain:"body",
  num:"586",
  range:"586–619",
  title:"Azioni di Gioco",
  desc:"Discretionary e Limited Actions: Draw, Exhaust, Ready, Recycle, Play, Move, Hide, Discard, Stun, Reveal, Counter, Buff, Banish, Kill, Add, Channel, Burn Out, Recalls.",
  blocks:[
    {
      num:"589", title:"Discretionary vs Limited Actions", open:true,
      html:`
        <p><span class="kw">Discretionary Action</span> — può essere eseguita in qualsiasi momento durante un Neutral Open State nel proprio turno, tante volte quante si vuole, purché condizioni e costi siano soddisfatti.</p>
        <p><span class="kw">Limited Action</span> — un'azione che una carta, abilità o la progressione del turno impone di compiere; non si può scegliere di eseguirla liberamente, solo quando istruito o nel momento specifico previsto.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Un giocatore può pescare durante il Draw Step della Beginning Phase, o quando istruito da uno spell/abilità. Non può scegliere di pescare in nessun altro momento.</div>
      `
    },
    {
      num:"591", title:"Draw (Pescare)",
      html:`<p>Prende la carta in cima al Main Deck e la aggiunge alla mano. È una Limited Action: 1 carta a testa nel Draw Step, oppure quando istruito. Se un giocatore tenta di pescare più carte di quante disponibili, pesca il possibile, esegue un <span class="kw">Burn Out</span>, poi pesca le rimanenti.</p>`
    },
    {
      num:"592-593", title:"Exhaust e Ready",
      html:`
        <p><span class="kw">Exhaust</span> — segna un Game Object non-spell come "spent" (ruotato 90°). Una Unit già Exhausted non può essere Exhausted di nuovo; se istruita a farlo, non accade nulla in più.</p>
        <p><span class="kw">Ready</span> — segna un Game Object non-spell come disponibile per agire (orientamento verticale). Si rende Ready tutto ciò che si controlla durante il Ready Step della Beginning Phase, o quando istruito.</p>
      `
    },
    {
      num:"594", title:"Recycle",
      html:`
        <p>Si prendono una o più carte da una zona specifica e si pongono in fondo al mazzo corrispondente (Main Deck o Rune Deck). È una Limited Action: si Recycla quando istruito da effetti o costi, e si deve riciclare tante carte quante possibili.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Garbage Grabber: "Recycle 3 dal tuo trash, [1], [T]: Pesca 1." Per attivare l'abilità, il controllore scegli 3 carte dal trash e le pone in fondo al Main Deck in ordine casuale (per il Rune Deck, l'ordine è a scelta del proprietario).</div>
      `
    },
    {
      num:"595", title:"Play (Giocare)",
      html:`<p>Si gioca una carta pagando i costi associati. È una Discretionary Action, salvo quando un effetto la rende una Limited Action (es. "puoi giocare una carta da..."): in tal caso, se non ci sono carte eleggibili, non accade nulla.</p>`
    },
    {
      num:"596", title:"Move (Muovere)",
      html:`<p>L'atto di un Game Object che si muove tra due Location sul tabellone. È una Limited Action: si muove solo quando istruito o tramite lo Standard Move (Discretionary, costo: Exhaust una o più Units, effetto: il loro movimento).</p>`
    },
    {
      num:"597", title:"Hide (Nascondere)",
      html:`<p>L'atto di porre una carta a faccia in giù a un Battlefield controllato. È una Discretionary Action concessa dalla keyword <span class="kw">Hidden</span>. Se una carta facedown finirebbe in una zona Private o Secret, o la partita finisse, il proprietario la rivela a tutti.</p>`
    },
    {
      num:"598", title:"Discard (Scartare)",
      html:`
        <p>Spostare una carta dalla mano direttamente nel trash senza eseguirne il testo. Il giocatore che esegue l'azione scegli quali carte scartare, anche basandosi su informazioni private. È una Limited Action.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Undercover Agent: "[Deathknell] — Scarta 2, poi pesca 2." Se il controllore ha 2+ carte in mano, scarta 2. Se ne ha 1, scarta quella e il resto dell'istruzione si ignora. Se ne ha 0, l'intera istruzione di scarto si ignora. Pesca comunque 2.</div>
      `
    },
    {
      num:"599", title:"Stun (Stordire)",
      html:`<p>Rende Stunned una o più Units. È uno stato binario: una Unit Stunned non può essere stordita di nuovo. Una Unit Stunned non contribuisce il proprio Might al danno in combattimento, ma deve comunque ricevere danno pari o superiore al suo Might pieno per essere uccisa. Si perde lo stato all'inizio del successivo Ending Step. È una Limited Action.</p>`
    },
    {
      num:"600", title:"Reveal (Rivelare)",
      html:`
        <p>Presentare una carta a tutti i giocatori da una zona non accessibile a tutti. Revealed è uno stato temporaneo, non una zona: la carta resta nella zona di origine. È una Limited Action.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Rivela 2 carte dalla cima del tuo Main Deck" si esegue prendendo le due carte, mostrandole a tutti, poi rimettendole in cima nello stesso ordine.</div>
        <p>Mostrare volontariamente informazioni Private ad altri giocatori durante la partita non conta come Reveal e non innesca alcun effetto legato al rivelare.</p>
      `
    },
    {
      num:"601", title:"Counter (Contrastare)",
      html:`<p>Negare l'esecuzione, attivazione o il gioco di una carta da parte di un giocatore. Una carta Countered non fa nulla e va nel Trash; non è considerata giocata. Il Counter non rimborsa alcun costo pagato. È una Limited Action.</p>`
    },
    {
      num:"602", title:"Buff",
      html:`
        <p>L'azione di porre un Buff Counter su una Unit. Se la unit ne ha già uno, non lo riceve di nuovo. È una Limited Action.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Buffa una unit. Poi, se è stata buffata in questo modo, pesca 1." — se la unit scelta aveva già un Buff, la carta non si pesca.</div>
      `
    },
    {
      num:"603", title:"Banish (Bandire)",
      html:`<p>Porre una carta da qualsiasi zona nel Banishment. Banish non è un sottoinsieme di Kill né di Discard. È una Limited Action; carte ed effetti diversi che bandiscono separatamente non si riferiscono a vicenda, anche se nominalmente identici.</p>`
    },
    {
      num:"604", title:"Kill (Uccidere)",
      html:`
        <p>L'azione di un Permanent che va nel trash dal tabellone. Può essere Attiva (per istruzione/costo) o Passiva (danno letale o altro stato). È considerato Killed solo se l'origine era una zona sul tabellone. È una Limited Action.</p>
      `
    },
    {
      num:"605", title:"Add (Aggiungere risorse)",
      html:`
        <p>Porre risorse nel Rune Pool. Spell e Activated Abilities che aggiungono risorse si risolvono immediatamente e non possono essere contrastati con una reazione. Quelle con <span class="badge badge-chaos">Reaction</span> possono attivarsi durante il pagamento dei costi di altri spell/abilità. È una Limited Action.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Add [2]" = aggiungi 2 Energy. "[T]: Add [Y]" = aggiungi 1 Power del Domain Order. "Add [1][G]" = aggiungi 1 Energy e 1 Power Calm.</div>
      `
    },
    {
      num:"606", title:"Channel",
      html:`<p>Prendere una o più Rune dalla cima del Rune Deck e porle sul tabellone. L'effetto che istruisce il Channel può specificare le condizioni d'ingresso (es. esausta invece che ready). È una Limited Action.</p>`
    },
    {
      num:"607", title:"Burn Out",
      html:`
        <p>Un giocatore deve Burn Out se, con il Main Deck vuoto, tenta di pescare, guardare/rivelare carte dal Main Deck, o mandarvi carte nel trash. La sequenza: mischia il proprio trash nel Main Deck, scegli un avversario che guadagna 1 punto, poi esegue l'azione originale.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Un giocatore tenta di pescare a Main Deck vuoto: mischia il trash nel Main Deck, un avversario guadagna 1 punto, poi pesca.</div>
        <p>Se anche il trash è vuoto, il processo si ripete a ogni tentativo, dando punti agli avversari, finché qualcuno raggiunge il Victory Score. È una Limited Action ed è un Replacement Effect.</p>
      `
    },
    {
      num:"608-615", title:"Movement: Origine e Destinazione",
      html:`
        <p>Il movimento è definito da Origine (dove parte) e Destinazione (dove arriva). È istantaneo: non esiste uno stato intermedio. Non usa la Chain e non può essere reagito.</p>
        <p>In modalità con più di 2 giocatori, i Battlefields con Combat Pending o in corso sono destinazioni invalide per Units di giocatori che non hanno già permanents lì: se un'azione lo richiederebbe, la Unit viene <span class="kw">Recalled</span> invece.</p>
        <p>Solo le Units possono muoversi. Non possono muoversi verso un Battlefield già occupato da Units di 2 altri giocatori. Il movimento può causare uno Showdown (se il Battlefield diventa Contested senza altre Units presenti) o un Combat (se diventa Contested con Units di giocatori opposti). Al termine di un Move, si esegue un Cleanup.</p>
      `
    },
    {
      num:"616-619", title:"Recalls",
      html:`
        <p>Un <span class="kw">Recall</span> è quando un Permanent cambia Location senza che sia un Move: non innesca Triggered Abilities legate al movimento, e non può essere impedito da effetti che bloccano il movimento.</p>
        <p>Il Gear può essere Recalled: se creato, giocato o altrimenti presente a un Battlefield, viene richiamato alla Base del controllore durante il prossimo Cleanup.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Zhonya's Hourglass è un gear con Hidden, giocabile da nascosto a quel Battlefield. Verrà richiamato alla Base del controllore al prossimo Cleanup.</div>
      `
    }
  ]
});
// ============================================================
// SEZIONE 9 — Combattimento (620-628)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"combat",
  domain:"fury",
  num:"620",
  range:"620–628",
  title:"Combattimento",
  desc:"I tre passi del Combat: Showdown, Combat Damage e Resolution. Come si assegna il danno e come si Conquista un Battlefield.",
  blocks:[
    {
      num:"621-623", title:"Quando avviene il Combat", open:true,
      html:`
        <p>Un <span class="kw">Combat</span> avviene quando si esegue un Cleanup, non ci sono elementi sulla Chain, e un Battlefield ha Units di due giocatori opposti. È considerato <span class="kw">Pending</span> se le Units sono presenti ma i passi del Combat non sono ancora iniziati. Se più Battlefields qualificano, il Turn Player decide quale risolvere prima.</p>
        <p>Il Combat può avvenire solo tra esattamente due giocatori. In modalità con più giocatori, i Battlefields con Combat Pending o in corso sono destinazioni o location di gioco invalide per giocatori non coinvolti.</p>
      `
    },
    {
      num:"625", title:"Passo 1 — La Showdown Step",
      html:`
        <p>Si apre uno Showdown: si stabilisce chi è <span class="kw">Attacker</span> (chi ha applicato lo stato Contested) e chi <span class="kw">Defender</span> (l'altro). Si modula il Might delle Units secondo abilità statiche di combattimento: <span class="kw">Assault</span> per gli attaccanti, <span class="kw">Shield</span> per i difensori.</p>
        <p>Si crea l'Initial Chain (se presente) con le triggered abilities "When I attack"/"When I defend". Se creata, lo stato si chiude; altrimenti lo Showdown prosegue Open. L'Attaccante diventa l'Active Player e si procede normalmente sulla Chain.</p>
      `
    },
    {
      num:"626", title:"Passo 2 — La Combat Damage Step",
      html:`
        <p>Alla chiusura dello Showdown, Attaccanti e Difensori risolvono il danno usando il Might corrente. Avviene solo se entrambi i lati hanno ancora Units presenti alla Location (altrimenti, nessun Combat è avvenuto).</p>
        <p>Si somma il Might di tutte le Units attaccanti e di tutte le difensive. A partire dall'Attaccante, ciascun giocatore distribuisce danno pari al proprio Might totale tra le Units dell'altro.</p>
        <div class="rule-sub">
          <div class="rule-sub-item">Le Units con <span class="kw">Tank</span> devono ricevere danno letale prima di qualsiasi altra unit.</div>
          <div class="rule-sub-item">Ogni unit deve ricevere danno letale completo prima di passare a un'altra.</div>
        </div>
        <div class="rule-example"><span class="ex-label">Esempio</span>Con 5 danni da distribuire tra quattro unit da 3 Might ciascuna, non si può assegnare 2 danni a una e 1 a testa alle altre tre: bisogna assegnarne almeno 3 a una, poi i restanti 2 a un'altra.</div>
        <div class="rule-example"><span class="ex-label">Esempio</span>Assegnando danno a una unit con Tank ("devo ricevere danno per primo"), Caitlyn Patrolling ("devo riceverne per ultima") e una unit senza abilità: si assegna prima alla unit con Tank, poi a quella senza abilità, infine a Caitlyn.</div>
        <div class="rule-example"><span class="ex-label">Esempio</span>Con due unit Tank e una senza abilità, si scegli liberamente quale Tank colpire prima, poi obbligatoriamente l'altra Tank, infine quella senza abilità.</div>
      `
    },
    {
      num:"627-628", title:"Passo 3 — La Resolution Step",
      html:`
        <p>Si rimuovono le Units con danno letale marcato. Se entrambi i lati hanno ancora Units presenti, le Units attaccanti vengono <span class="kw">Recalled</span>. Il Battlefield è <span class="kw">Conquistato</span> se non restano Units difensive ma quelle attaccanti sì — questo causa un cambio di controllo e un successivo Conquer.</p>
        <p>Si rimuove lo stato Contested dal Battlefield e si azzera tutto il danno marcato su tutte le Units in tutte le Location. Si esegue infine un Cleanup.</p>
      `
    }
  ]
});

// ============================================================
// SEZIONE 10 — Punteggio (629-633)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"scoring",
  domain:"order",
  num:"629",
  range:"629–633",
  title:"Punteggio",
  desc:"Conquer e Hold, come si guadagnano i Punti, il Final Point e la vittoria.",
  blocks:[
    {
      num:"630-631", title:"Conquer e Hold", open:true,
      html:`
        <p>Un giocatore <span class="kw">Scores</span> (segna punto) in due modi: <span class="badge badge-order">Conquer</span> — guadagna il controllo di un Battlefield che non aveva ancora segnato in questo turno; <span class="badge badge-order">Hold</span> — controlla un Battlefield durante la propria Beginning Phase.</p>
        <p>Un giocatore può segnare, con uno dei due metodi, solo una volta per Battlefield per turno.</p>
      `
    },
    {
      num:"632", title:"Cosa succede quando si Score",
      html:`
        <p>Si guadagna fino a 1 Punto, in base al punteggio corrente. Il <span class="kw">Final Point</span> ha restrizioni aggiuntive: se il punteggio è 1 punto dal Victory Score:</p>
        <div class="rule-sub">
          <div class="rule-sub-item">Se si è segnato tramite Hold, si guadagna il Final Point.</div>
          <div class="rule-sub-item">Se si è segnato tramite Conquer e si è segnato ogni Battlefield questo turno con qualsiasi metodo, si guadagna il Final Point.</div>
          <div class="rule-sub-item">Se si è segnato tramite Conquer ma non ogni Battlefield questo turno, si pesca 1 carta invece.</div>
        </div>
        <p>Si attivano inoltre le abilità di Score al Battlefield interessato (Conquer abilities o Hold abilities), una sola volta per turno per giocatore.</p>
      `
    },
    {
      num:"633", title:"Vittoria",
      html:`<p>Quando un giocatore accumula Punti pari al <span class="kw">Victory Score</span> della Modalità di Gioco, vince immediatamente la partita.</p>`
    }
  ]
});

// ============================================================
// SEZIONE 11 — Layer (634-639)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"layers",
  domain:"mind",
  num:"634",
  range:"634–639",
  title:"Layer (Strati)",
  desc:"Come si organizza l'applicazione degli effetti: Trait-Altering, Ability-Altering, Arithmetic, e la gestione delle Dipendenze.",
  blocks:[
    {
      num:"635-636", title:"Cosa sono i Layer", open:true,
      html:`<p>I <span class="kw">Layer</span> sono il meccanismo con cui gli effetti di gioco alterano Tratti, Abilità Intrinseche o altre proprietà dei Game Object. Sono una struttura organizzativa senza regole intrinseche proprie: servono solo a strutturare l'ordine di applicazione, per garantire coerenza.</p>`
    },
    {
      num:"637.1", title:"Layer 1 — Trait-Altering Effects",
      html:`
        <p>Effetti che concedono, rimuovono o sostituiscono tratti inerenti: Nome, Super Type, Type, Tags, Controller, Cost, Domain. L'assegnazione del Might è gestita qui.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Il Might di una unit diventa 4 questo turno" — il Might viene impostato a 4 in questo layer.</div>
        <p>Identificabile dalle parole "diventa(no)", "dai/concedi", "è/sono".</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Le altre unit amiche sono Yordle" — le altre unit amiche ottengono il tag Yordle in questo layer.</div>
        <p>Anche una carta che diventa copia di un'altra (tratti e testo regole inclusi) viene gestita qui.</p>
      `
    },
    {
      num:"637.2", title:"Layer 2 — Ability-Altering Effects",
      html:`
        <p>Effetti che concedono, rimuovono o sostituiscono abilità o testo regole: Keywords, Passive Abilities, testo aggiunto o rimosso, duplicazione di testo regole tra Game Object.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Le altre unit amiche hanno [Vision]" — ottengono la keyword Vision in questo layer.</div>
      `
    },
    {
      num:"637.3", title:"Layer 3 — Arithmetic",
      html:`<p>La matematica dell'aumento e della diminuzione numerica dei tratti: Might, Energy Cost, Power Cost. Tutte le applicazioni sono aritmetiche (somme/sottrazioni dirette).</p>`
    },
    {
      num:"638-639", title:"Dipendenze e Timestamp",
      html:`
        <p>Se più effetti si applicano allo stesso Game Object nello stesso Layer, e tra loro si influenzano, entrambi si applicano ma l'ordine è determinato dalla <span class="kw">Dipendenza</span>: se applicare uno altera l'esistenza dell'altro, il numero di oggetti che può influenzare, o l'esito della sua applicazione.</p>
        <p>Senza dipendenza stabilita, si usa l'ordine <span class="kw">Timestamp</span>: il primo effetto giocato si applica per primo, il più recente per ultimo.</p>
      `
    }
  ]
});

// ============================================================
// SEZIONE 12 — Modalità di Gioco (640-652)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"modes-of-play",
  domain:"calm",
  num:"640",
  range:"640–652",
  title:"Modalità di Gioco",
  desc:"1v1 Duel, 1v1 Match, FFA3, FFA4, 2v2 Magma Chamber e le regole per concedere la partita.",
  blocks:[
    {
      num:"642", title:"Variabili definite da ogni Modalità", open:true,
      html:`
        <p>Ogni Modalità di Gioco deve definire: Numero di Giocatori, Formazione (solo o in squadra), Victory Score (punteggio per vincere), Battlefield Count, Setup, Format (condizioni di vittoria/regole aggiuntive), First Turn Process e Unique Rules.</p>
      `
    },
    {
      num:"644", title:"1v1 (Duel)",
      html:`
        <p>2 giocatori, 1 avversario ciascuno, nessuna squadra. <span class="badge badge-order">Victory Score: 8</span>. Battlefield Count: 2 (ogni giocatore porta 3 Battlefields, ne usa 1 scelto a caso in setup).</p>
        <p><strong>Format:</strong> Best of 1 — il primo a raggiungere il Victory Score vince il Match.</p>
        <p><strong>First Turn Process:</strong> chi gioca secondo channela una Runa extra al primo Channel Phase.</p>
      `
    },
    {
      num:"645", title:"1v1 (Match)",
      html:`
        <p>2 giocatori, identico al Duel per setup base. <span class="badge badge-order">Victory Score: 8</span>.</p>
        <p><strong>Format:</strong> Best of 3 — chi raggiunge il Victory Score vince la partita e guadagna un Set Point. Si resetta lo stato, si rimuovono i Battlefields usati, si scelgono nuovi Battlefields dai rimanenti. Il primo a 2 Set Point vince il Match.</p>
        <p><strong>First Turn Process:</strong> identico al Duel.</p>
      `
    },
    {
      num:"646", title:"FFA3 (Skirmish)",
      html:`
        <p>3 giocatori, 2 avversari ciascuno, nessuna squadra. <span class="badge badge-order">Victory Score: 8</span>. Battlefield Count: 3, posizionati tra i tre giocatori.</p>
        <p><strong>First Turn Process:</strong> chi gioca primo non pesca al primo Draw Phase; chi gioca ultimo channela una Runa extra al primo Channel Phase.</p>
      `
    },
    {
      num:"647", title:"FFA4 (War)",
      html:`
        <p>4 giocatori, 3 avversari ciascuno, nessuna squadra. <span class="badge badge-order">Victory Score: 8</span>. Battlefield Count: 3 — chi gioca primo rimuove i propri Battlefields dal proprio mazzo, non verranno usati.</p>
        <p><strong>First Turn Process:</strong> identico a FFA3.</p>
      `
    },
    {
      num:"648", title:"2v2 (Magma Chamber)",
      html:`
        <p>4 giocatori, 2 squadre da 2. <span class="badge badge-order">Victory Score: 11</span>. Battlefield Count: 3. L'ordine di turno alterna le squadre (giocatore, avversario, compagno, avversario del compagno...).</p>
        <p><strong>Regole Unique:</strong></p>
        <div class="rule-sub">
          <div class="rule-sub-item">I giocatori possono lanciare spell durante il turno del compagno.</div>
          <div class="rule-sub-item">I Battlefields controllati dal compagno durante la sua Beginning Phase sono esclusi dal punteggio della squadra in quel turno.</div>
          <div class="rule-sub-item">Il controllo non è condiviso: non si può Hide a Battlefields del compagno, né dare Standard Move alle sue Units.</div>
          <div class="rule-sub-item"><span class="kw">Friendly</span> descrive Game Object controllati da te o dal tuo compagno.</div>
          <div class="rule-sub-item">Le mani restano Private, ma è permesso comunicare liberamente (anche in modo criptico) col compagno. Revealing resta comunque un'azione di gioco regolata.</div>
        </div>
      `
    },
    {
      num:"649-652", title:"Conceding (Abbandonare) e Rimozione",
      html:`
        <p>Un giocatore può abbandonare in qualsiasi momento e viene rimosso dalla partita. Se resta solo un altro giocatore, vince immediatamente. Se restano più giocatori, si procede con la <span class="kw">Rimozione del Giocatore</span>:</p>
        <div class="rule-sub">
          <div class="rule-sub-item">Si bandiscono tutti i permanents e le rune che controlla/possiede.</div>
          <div class="rule-sub-item">Si rimuove il suo Battlefield se in uso, sostituendolo con un token battlefield senza abilità.</div>
          <div class="rule-sub-item">Si rimuovono tutte le sue carte dal gioco.</div>
          <div class="rule-sub-item">Si Counter tutti i suoi spell e abilità di qualsiasi tipo.</div>
          <div class="rule-sub-item">Il turno, il Focus e la Priority passano al prossimo Relevant Player disponibile.</div>
        </div>
      `
    }
  ]
});
// ============================================================
// SEZIONE 13 — Buff e Mighty (700-711)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"buffs-mighty",
  domain:"calm",
  num:"700",
  range:"700–711",
  title:"Buff e Mighty",
  desc:"Come funzionano i contatori Buff e la soglia 'Mighty' (Might ≥ 5).",
  blocks:[
    {
      num:"701-705", title:"Buffs", open:true,
      html:`
        <p>I <span class="kw">Buff</span> sono oggetti posti sulle Units. Possono essere aggiunti o spesi. Per Buffare una Unit, si pone un Buff Counter su di essa se non lo ha già — se lo ha, non lo ottiene di nuovo. Una Unit con un Buff può essere comunque scelta da effetti che Buffano, ma non verrà buffata di nuovo come parte dell'esecuzione.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>"Buffa una unit. Poi, se è stata buffata in questo modo, pesca 1." — se si scegli una unit con già un Buff, la carta non viene pescata.</div>
        <p>Spendere un Buff rimuove un singolo Buff Counter; non si può spendere un Buff da una unit che non ne ha, e si possono spendere solo Buff di unit che si controlla. Esiste solo un Buff per Unit alla volta. Ogni Buff contribuisce <span class="badge badge-calm">+1 Might</span>. Se una Unit lascia il gioco, perde tutti i Buff (i Champion non li mantengono nella Champion Zone nemmeno se vi ritornano).</p>
      `
    },
    {
      num:"706-711", title:"Mighty",
      html:`
        <p>Una Unit "è Mighty" quando il suo Might è <span class="badge badge-fury">5 o superiore</span>. "Diventa Mighty" nel momento esatto in cui il suo Might passa da meno di 5 a 5 o più.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Una Unit con Might 4 che ottiene +1[S] diventa Mighty.</div>
        <div class="rule-example"><span class="ex-label">Esempio</span>Una Unit con Might 5 che ottiene +1[S] non diventa Mighty di nuovo, perché lo era già.</div>
        <p>Sul tabellone, le Units si valutano secondo il Might corrente; fuori dal tabellone, secondo il Might intrinseco (stampato), ignorando effetti che lo avevano alterato mentre erano in gioco.</p>
      `
    }
  ]
});

// ============================================================
// SEZIONE 14 — Glossario delle Keyword (712-729)
// ============================================================
window.RIFTBOUND_DATA.push({
  id:"keywords",
  domain:"chaos",
  num:"712",
  range:"712–729",
  title:"Glossario delle Parole Chiave",
  desc:"Tutte le Keyword del regolamento base, con la loro forma breve e il testo funzionale completo.",
  isGlossary:true,
  blocks:[
    {
      num:"712-715", title:"Cos'è una Keyword", open:true,
      html:`<p>Una <span class="kw">Keyword</span> è un termine specifico sulle carte che funge da scorciatoia per un effetto o abilità più estesa. Si riconosce dall'evidenziazione colorata dietro al testo (il colore non ha effetto di gioco). Una carta può avere qualsiasi numero di Keyword; si eseguono nell'ordine in cui appaiono leggendo la carta dall'alto in basso.</p>`
    },
    {
      num:"717", title:"Accelerate", anchor:"717",
      html:`
        <p>Abilità di Unit. Forma breve di: <em>"Mentre mi giochi, puoi pagare 1[C] come costo aggiuntivo. Se lo fai, entro Ready."</em> Il [C] corrisponde sempre al Domain della unit.</p>
        <p>È un Costo Aggiuntivo Opzionale, pagabile solo come parte del giocare la carta, non mentre è già sul tabellone. Non ha funzione mentre è in gioco. Istanze multiple sono ridondanti.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Legion Rearguard (Fury, 2 Energy, Accelerate) viene giocata ignorando i costi, ma il giocatore scegli di pagare comunque [1][C] per l'Accelerate: il costo base viene ignorato, ma il costo opzionale resta e va pagato.</div>
      `
    },
    {
      num:"718", title:"Action", anchor:"718",
      html:`
        <p>Keyword Permissiva. Presente su Spells, Units, Rune/Legend/Permanent Abilities. Concede il permesso di essere giocato/attivato durante Showdown anche fuori dal proprio turno.</p>
        <p>Non altera la funzione della carta: è solo un permesso aggiuntivo, inclusivo di tutte le altre opzioni di timing già disponibili.</p>
      `
    },
    {
      num:"719", title:"Assault [X]", anchor:"719",
      html:`
        <p>Keyword di Passive Ability su Units. Forma breve di: <em>"Mentre sono attaccante, ho +X [S]."</em> Se X è omesso, si presume 1.</p>
        <p>Se una unit ha Assault e ne viene concesso ancora da una fonte aggiuntiva, i valori si sommano.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Petty Officer ha Assault [1]. Diventa target di Cleave ("Dai a una unit [Assault 3] questo turno"): dopo la risoluzione ha Assault [4] questo turno.</div>
      `
    },
    {
      num:"720", title:"Deathknell — [Effetto]", anchor:"720",
      html:`
        <p>Keyword di Triggered Ability su Permanents. Forma breve di: <em>"Quando muoio, [Effetto]."</em> Il trigger è il Permanent che viene Killed e mandato nel Trash. Se invece viene Recalled (es. tramite Replacement Effect), il Deathknell non si attiva.</p>
        <p>Ogni istanza di Deathknell su un Permanent si attiva separatamente; il controllore decide l'ordine sulla Chain.</p>
      `
    },
    {
      num:"721", title:"Deflect [X]", anchor:"721",
      html:`
        <p>Keyword di Passive Ability su Permanents. Forma breve di: <em>"Spell e abilità di un avversario che mi scelgono costano [X] Power in più da pagare come costo aggiuntivo."</em> Se X è omesso, si presume 1. Il Power usato per pagare può essere di qualsiasi Domain.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Uno spell Fury bersaglia una unit Order con Deflect: il Power per pagare il costo extra può essere di qualsiasi Domain, non necessariamente Fury o Order.</div>
        <p>Più fonti di Deflect sulla stessa unit si sommano.</p>
      `
    },
    {
      num:"722", title:"Ganking", anchor:"722",
      html:`<p>Keyword di Passive Ability su Units. Forma breve di: <em>"Posso muovermi a un battlefield da un altro battlefield."</em> Aggiunge solo permessi allo Standard Move, senza restringerne le opzioni esistenti né concedere movimenti aggiuntivi. Nessun costo di attivazione proprio. Istanze multiple sono ridondanti.</p>`
    },
    {
      num:"723", title:"Hidden", anchor:"723",
      html:`
        <p>Su Spells, Units e Gear. Forma breve di: <em>"Invece di giocarmi, puoi pagare [C] per nascondermi a faccia in giù a un battlefield che controlli e che non ha già una carta nascosta lì. A partire dal turno successivo, ottengo [Reaction] e puoi giocarmi ignorando il mio costo base. Tutte le scelte devono provenire solo da target validi al battlefield associato."</em></p>
        <p>Il costo [C] corrisponde sempre alla Domain Identity del mazzo, non necessariamente al Domain della carta nascosta. Concede la Discretionary Action <span class="kw">Hide</span> (che non apre una Chain; giocare da Hidden invece sì). Una carta non può essere giocata da Hidden se non ci sono target validi. Istanze multiple sono ridondanti.</p>
        <p>Una carta con Hidden può comunque essere giocata normalmente per il suo costo, senza alcuna restrizione di targeting.</p>
      `
    },
    {
      num:"724", title:"Legion — [Testo]", anchor:"724",
      html:`
        <p>Keyword Condizionale su Spells, Units, Rune/Legend/Permanent Abilities. Forma breve di: <em>"Se hai già giocato un'altra carta del Main Deck prima di questa, questo turno, applica [Testo]."</em></p>
        <p>Tutte le istanze di Legion sulle carte di un giocatore sono soddisfatte dal giocarne una singola.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Una carta con tre diverse abilità Legion: tutte e tre si applicano non appena il controllore ha giocato un'altra carta nello stesso turno.</div>
      `
    },
    {
      num:"725", title:"Reaction", anchor:"725",
      html:`
        <p>Keyword Permissiva su Spells, Units, Rune/Legend/Permanent Abilities. Concede tutti i permessi di <span class="badge badge-mind">Action</span> e in più: può essere giocata/attivata durante qualsiasi Closed State, in qualsiasi turno. Risolve prima di spell e abilità già sulla Chain.</p>
        <p>Non altera la funzione della carta: è solo permesso aggiuntivo.</p>
      `
    },
    {
      num:"726", title:"Shield [X]", anchor:"726",
      html:`
        <p>Keyword di Static Ability su Units. Forma breve di: <em>"Mentre sono difensore, ho +X [S]."</em> Se X è omesso, si presume 1. Fonti multiple sommano i valori.</p>
        <div class="rule-example"><span class="ex-label">Esempio</span>Stalwart Poro ha Shield [1]. Diventa target di Block ("Dai a una unit [Shield 3] e [Tank] questo turno"): dopo la risoluzione ha Shield [4] questo turno.</div>
      `
    },
    {
      num:"727", title:"Tank", anchor:"727",
      html:`<p>Keyword di Passive Ability su Units. Forma breve di: <em>"Devo ricevere danno letale prima di qualsiasi altra unit dello stesso controllore senza [Tank] durante la risoluzione del combattimento."</em> Con più Units Tank dello stesso controllore, il danno può andare a qualsiasi di esse, ma tutte devono ricevere danno letale prima che si possa colpire le Units senza Tank. Istanze multiple sono ridondanti.</p>`
    },
    {
      num:"728", title:"Temporary", anchor:"728",
      html:`<p>Keyword di Triggered Ability su Permanents. Forma breve di: <em>"All'inizio della Beginning Phase del mio controllore, prima dello scoring, uccidi questo."</em> Istanze multiple sono ridondanti.</p>`
    },
    {
      num:"729", title:"Vision", anchor:"729",
      html:`
        <p>Keyword di Triggered Ability su Permanents. Forma breve di: <em>"Quando questo viene giocato, guarda la prima carta del tuo Main Deck. Puoi riciclarla."</em> Il trigger è il Permanent che entra sul tabellone.</p>
        <p>Istanze multiple si attivano separatamente: il giocatore decide per ciascuna se riciclare o no. Se non viene riciclata e nulla accade nel frattempo, ogni istanza successiva vede la stessa carta.</p>
      `
    }
  ]
});
