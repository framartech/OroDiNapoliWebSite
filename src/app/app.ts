import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Piatto { titolo: string; testo: string; foto: string; alt: string; tag?: string; }
interface Promo { nome: string; prezzo: string; testo: string; top?: boolean; }
interface Reel { src: string; alt: string; titolo: string; }
interface Punto { x: number; y: number; nome: string; }

const TEL = '081 595 30 40';
const TEL_HREF = 'tel:+390815953040';
const SHOP = 'https://panzarotto.sumupstore.com';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Panzarotto+Via+Provinciale+Ripuaria+133+Pompei';
const MAIL = 'info@panzarottofood.com';

@Component({
  selector: 'app-root',
  imports: [NgTemplateOutlet],
  template: `
<!-- Il Pollosauro: T-rex fatto di pollo allo spiedo, con la pelle vera del pollo di Panzarotto come texture -->
<ng-template #dino>
  <div class="pollo-vero dino-box">
    <div class="alone"></div>
    <svg class="dino-svg" viewBox="0 0 400 300" aria-hidden="true">
    <defs>
      <pattern id="pelle" patternUnits="userSpaceOnUse" x="60" y="70" width="230" height="214"><image href="pelle.jpg" width="230" height="214" preserveAspectRatio="none"/></pattern>
      <pattern id="pelle2" patternUnits="userSpaceOnUse" x="40" y="30" width="120" height="111"><image href="pelle.jpg" width="120" height="111" preserveAspectRatio="none" style="filter: brightness(.72) saturate(1.2)"/></pattern>
      <radialGradient id="occhio" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#fff6b0"/><stop offset=".5" stop-color="#ffb400"/><stop offset="1" stop-color="#c22a00"/></radialGradient>
      <linearGradient id="foglia" x1="0" x2="1"><stop offset="0" stop-color="#2c5c1c"/><stop offset=".5" stop-color="#5d9a38"/><stop offset="1" stop-color="#244d16"/></linearGradient>
      <filter id="vol" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/>
        <feSpecularLighting in="b" surfaceScale="7" specularConstant="1" specularExponent="16" lighting-color="#fff0c0" result="spec"><fePointLight class="luce" x="150" y="-40" z="170"/></feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn"/>
        <feComposite in="SourceAlpha" in2="b" operator="arithmetic" k2="1.6" k3="-1.6" result="bordo"/>
        <feFlood flood-color="#3a1204"/><feComposite in2="bordo" operator="in" result="ombraBordo"/>
        <feMerge result="base"><feMergeNode in="SourceGraphic"/><feMergeNode in="ombraBordo"/></feMerge>
        <feComposite in="base" in2="specIn" operator="arithmetic" k2="1" k3=".8"/>
      </filter>
      <filter id="bagliore" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g class="ombra"><ellipse cx="205" cy="288" rx="120" ry="10" fill="rgba(0,0,0,.28)"/></g>
    <g class="gamba g2" filter="url(#vol)">
      <ellipse cx="228" cy="200" rx="22" ry="30" fill="url(#pelle2)"/>
      <g transform="translate(0 0)"><path d="M222 226 L234 226 L233 258 L223 258 Z" fill="#e4d2b0"/><path d="M216 262 Q226 252 240 256 Q252 258 262 266 L266 272 L254 268 L256 276 L244 270 L242 278 L232 270 Q220 272 214 268 Z" fill="url(#pelle2)"/><g fill="#f3e6cc"><path d="M262 266 l7 7 l-6 -1z"/><path d="M254 270 l4 8 l-5 -2z"/><path d="M242 272 l2 8 l-4 -3z"/></g></g>
    </g>
    <g class="corpo"><g class="carne-v" filter="url(#vol)">
      <path class="coda" d="M178 128 Q120 112 30 150 Q60 168 120 178 Q160 182 182 176 Z" fill="url(#pelle)"/>
      <g class="cresta" fill="url(#foglia)">
        <ellipse cx="70" cy="140" rx="11" ry="3.5" transform="rotate(-50 70 140)"/>
        <ellipse cx="100" cy="128" rx="12" ry="3.5" transform="rotate(-60 100 128)"/>
        <ellipse cx="132" cy="118" rx="13" ry="4" transform="rotate(-70 132 118)"/>
        <ellipse cx="165" cy="106" rx="14" ry="4" transform="rotate(-80 165 106)"/>
        <ellipse cx="198" cy="100" rx="14" ry="4" transform="rotate(-90 198 100)"/>
        <ellipse cx="228" cy="96" rx="13" ry="4" transform="rotate(-100 228 96)"/>
      </g>
      <ellipse cx="205" cy="152" rx="78" ry="56" transform="rotate(-14 205 152)" fill="url(#pelle)"/>
      
      <path class="braccio" d="M262 150 Q282 156 286 170 L280 172 Q276 162 262 160 Z" fill="url(#pelle2)"/>
      <g class="testa">
        <path d="M232 112 Q236 70 268 60 Q300 50 340 58 Q362 63 360 80 L358 92 L252 112 Z" fill="url(#pelle)"/>
        
        <g class="denti" fill="#fff8e8">
          <path d="M300 96 l5 10 l5 -11z"/><path d="M318 94 l5 10 l5 -11z"/><path d="M336 92 l4 9 l5 -10z"/><path d="M282 99 l5 9 l5 -10z"/>
        </g>
        <g class="mascella">
          <path d="M250 112 L350 98 Q356 112 340 120 L262 128 Z" fill="url(#pelle2)"/><path d="M262 116 L344 106 L338 114 L266 122 Z" fill="#3a0c04"/>
          <g fill="#fff8e8"><path d="M300 104 l4 -8 l5 8z"/><path d="M320 102 l4 -8 l5 8z"/></g>
        </g>
        <circle cx="302" cy="74" r="9" fill="#2a0a02"/><circle class="iride" cx="302" cy="74" r="7" fill="url(#occhio)" filter="url(#bagliore)"/><ellipse class="pupilla" cx="303" cy="74" rx="1.8" ry="6" fill="#120804"/><circle cx="299" cy="71" r="1.8" fill="#fff"/>
        <path d="M290 63 L314 66" stroke="#5e230a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="352" cy="74" r="2.5" fill="#5e230a"/>
      </g>
    </g></g>
    <g class="gamba g1" filter="url(#vol)">
      <ellipse cx="190" cy="202" rx="25" ry="33" fill="url(#pelle)"/>
      
      <g transform="translate(-38 4)"><path d="M222 226 L234 226 L233 258 L223 258 Z" fill="#f2e4c8"/><path d="M216 262 Q226 252 240 256 Q252 258 262 266 L266 272 L254 268 L256 276 L244 270 L242 278 L232 270 Q220 272 214 268 Z" fill="url(#pelle2)"/><g fill="#f3e6cc"><path d="M262 266 l7 7 l-6 -1z"/><path d="M254 270 l4 8 l-5 -2z"/><path d="M242 272 l2 8 l-4 -3z"/></g></g>
    </g>
  </svg>
    <svg class="vapore" viewBox="0 0 200 160" aria-hidden="true">
      <path d="M60 150 C40 120 80 100 60 70 C45 45 75 30 65 5"/>
      <path d="M100 150 C120 120 80 95 105 65 C125 40 90 25 100 0"/>
      <path d="M140 150 C125 118 160 100 140 72 C125 50 155 30 145 8"/>
    </svg>
    <div class="braci"></div>
  </div>
</ng-template>

<div class="avviso">Anteprima di proposta, non è il sito ufficiale di Panzarotto. I dati segnati <em>da verificare</em> vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="Panzarotto Food & Bracery, torna su">
    <img src="logo.png" alt="" width="44" height="60">
    <span><b>Panzarotto</b><small>Food &amp; Bracery</small></span>
  </a>
  <nav aria-label="Sezioni">
    <a href="#panaro">Il Panaro</a>
    <a href="#pollosauro">Pollosauro</a>
    <a href="#patate">L'or 'e Napule</a>
    <a href="#menu">Menù</a>
    <a href="#sedi">Sedi</a>
  </nav>
  <a class="btn piccolo" [href]="shop" target="_blank" rel="noopener">Ordina</a>
</header>

<main id="top">
  <section class="hero oro">
    <div class="scintille" aria-hidden="true">
      @for (s of scintille; track $index) { <i [style.left.%]="s.x" [style.width.px]="s.s" [style.height.px]="s.s" [style.animation-delay.s]="s.d" [style.animation-duration.s]="s.t" [style.--dx]="s.dx + 'px'"></i> }
    </div>
    <div class="hero-testo">
      <p class="sticker giallo ruota-2">Girarrosto · Braceria · Pompei</p>
      <h1 class="mega">
        <span class="riga">Il re dello</span>
        <span class="riga rosso-street">street food</span>
      </h1>
      <p class="firma">parola di Vittorio
        <svg viewBox="0 0 120 50" aria-hidden="true"><path d="M4 8 C40 4 80 14 100 40 M100 40 l-14 -2 M100 40 l2 -14"/></svg>
      </p>
      <p class="sotto">Il <b>Panaro artigianale</b>: un cesto di impasto di pizza pieno di pollo allo spiedo, patate, salsicce e wurstel. Da quasi 20 anni in Via Ripuaria 133.</p>
      <div class="azioni">
        <a class="btn" [href]="shop" target="_blank" rel="noopener">Clicca e ritira, salta la fila</a>
        <a class="btn nero" [href]="telHref">Chiama {{ tel }}</a>
      </div>
    </div>
    <div class="hero-foto">
      <div class="raggi" aria-hidden="true"></div>
      <svg class="fumo" viewBox="0 0 200 160" aria-hidden="true">
        <path d="M50 160 C30 120 70 100 50 60 S60 10 50 0"/>
        <path d="M100 160 C80 120 120 100 100 60 S110 10 100 0"/>
        <path d="M150 160 C130 120 170 100 150 60 S160 10 150 0"/>
      </svg>
      <div class="polaroid ruota3">
        <span class="nastrino n1"></span><span class="nastrino n2"></span>
        <img src="panaro-due.jpg" alt="Vittorio Cascone regge un Panaro fumante pieno di pollo, salsicce e patate" width="402" height="541">
      </div>
      <img class="tondo" src="panaro-bianco.jpg" alt="Il Panaro da vicino: cesto di impasto, patate, cheddar, salsicce e wurstel" width="580" height="564">
      <span class="sticker rosso adesivo1">Fino a tappo!</span>
      <span class="sticker nero adesivo2">#Artijanal</span>
    </div>
    <ul class="numeri">
      <li><b><span class="conta" data-to="68">68</span>,3k</b><span>follower di Vittorio</span></li>
      <li><b>4,5★</b><span>su <span class="conta" data-to="350">350</span> recensioni Google</span></li>
      <li><b><span class="conta" data-to="50">50</span> mln</b><span>visualizzazioni <em>da verificare</em></span></li>
    </ul>
  </section>

  <div class="caution" aria-hidden="true">
    <div class="scorre">
      @for (r of [1, 2, 3]; track r) { <span>Attenzione: Panaro in arrivo</span><span>Abbondanza fino a tappo</span><span>Pollosauro in libertà</span> }
    </div>
  </div>

  <section id="panaro" class="sezione nero-sez punti-oro">
    <div class="testa rivela">
      <p class="sticker giallo ruota-2">La specialità della casa</p>
      <h2 class="mega medio"><span class="bianco">'O</span> <span class="giallo-t">Panaro</span></h2>
    </div>
    <div class="panaro-griglia">
      <div class="storia rivela">
        <p class="grande">In napoletano il <b>panaro</b> è il cesto di vimini che si calava dal balcone per ricevere pane, verdure e pizze.</p>
        <p>Da Panzarotto il cesto diventa <b>impasto di pizza</b> e si riempie fino all'orlo: pollo arrosto intero, patate, bacon, wurstel, salsicce, spiedini e cheddar fuso. Un piatto da dividere, scenico e senza limiti, diventato un'icona di Pompei e dei social.</p>
        <ul class="taglie">
          <li class="ruota-2"><b>2</b><span>persone per un Panaro</span></li>
          <li class="ruota2"><b>12</b><span>persone per il Panaro gigante</span></li>
          <li class="ruota-1"><b>1</b><span>challenge: finirlo da soli</span></li>
        </ul>
        <p class="nota">Taglie e prezzi del Panaro: <em>da verificare</em> con il locale.</p>
      </div>
      <div class="anatomia rivela">
        <img src="panaro-bianco.jpg" alt="Il Panaro: cesto di impasto di pizza ripieno, con salsicce e wurstel in piedi" width="580" height="564">
        @for (p of punti; track p.nome) {
          <span class="punto" [style.left.%]="p.x" [style.top.%]="p.y">{{ p.nome }}</span>
        }
      </div>
    </div>
    <div class="striscia">
      @for (f of panaroFoto; track f.src; let i = $index) {
        <figure class="scatto" [class.ruota-2]="i % 2 === 0" [class.ruota2]="i % 2 === 1"><span class="nastrino"></span><img [src]="f.src" [alt]="f.alt" loading="lazy" width="402" height="541"><figcaption>{{ f.titolo }}</figcaption></figure>
      }
    </div>
  </section>

  <section id="pollosauro" class="sezione rosso-sez">
    <div class="graffi" aria-hidden="true">
      <svg viewBox="0 0 300 400" preserveAspectRatio="none"><path d="M60 10 Q90 200 40 390"/><path d="M140 0 Q170 210 120 400"/><path d="M220 10 Q250 200 200 390"/></svg>
    </div>
    <div class="sauro-griglia">
      <div class="sauro-testo rivela">
        <p class="sticker giallo ruota-2">Ossessione attuale</p>
        <h2 class="mega medio"><span class="bianco">Il</span> <span class="giallo-t">Pollosauro</span></h2>
        <p class="grande">Lo spiedo gira, il pollo esce dorato e così grande che sembra preistorico. Vittorio lo alza col forchettone e il locale ruggisce.</p>
        <p>Pollo intero allo spiedo, cotto per ore, con le patate sotto che prendono tutto il sugo. Si mangia da solo o finisce dentro il Panaro.</p>
        <button type="button" class="btn nero ruggisci" (click)="ruggisci()">Fallo ruggire</button>
        <p class="nota chiara">Nome scherzoso preso dalla bio di Vittorio ("Ossessione attuale: 🦖🍗"): <em>da confermare</em> se vogliono usarlo.</p>
      </div>
      <div class="sauro-palco rivela">
        <div class="onde" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="fumetto grande-f">ROAAAR!</div>
        <div class="dino-fermo"><ng-container [ngTemplateOutlet]="dino"></ng-container></div>
      </div>
    </div>
    <div class="sauro-foto">
      @for (f of sauroFoto; track f.src; let i = $index) {
        <figure class="scatto" [class.ruota2]="i % 2 === 0" [class.ruota-2]="i % 2 === 1"><span class="nastrino"></span><img [src]="f.src" [alt]="f.alt" loading="lazy" width="402" height="541"><figcaption>{{ f.titolo }}</figcaption></figure>
      }
    </div>
  </section>

  <section id="patate" class="sezione oro patatoso">
    <div class="patate-griglia">
      <div class="patate-foto rivela">
        <img src="abbondanza.jpg" alt="Vittorio riempie i Panari di patate al forno davanti allo spiedo" width="402" height="541" loading="lazy">
        <img class="seconda" src="panaro-patate.jpg" alt="Panaro con patate dorate, bacon e wurstel" width="402" height="541" loading="lazy">
        <span class="sticker rosso adesivo3">100% oro</span>
      </div>
      <div class="patate-testo rivela">
        <p class="sticker nero ruota-2">Le patate della casa</p>
        <h2 class="mega medio"><span class="nero-t">L'or 'e</span> <span class="rosso-street">Napule</span></h2>
        <p class="grande">Dorate, cotte sotto lo spiedo nel sugo del pollo, versate nel Panaro a palate.</p>
        <p>Le chiamano <b>l'oro di Napoli</b>, e nei video lo dicono ogni sera: "Patate. L'oro di Napoli. Abbondante. Fino a tappo."</p>
        <div class="metro" aria-label="Indicatore di abbondanza">
          <div class="metro-testa"><span>Abbondanza</span><b><span class="metro-num">100</span>%</b></div>
          <div class="metro-barra"><i class="metro-pieno"></i></div>
          <p class="metro-fine">Fino a tappo!</p>
        </div>
        <p class="nota">Nome scritto come lo pronuncia il cliente; grafia ufficiale <em>da verificare</em> (nei video si sente anche "L'oro di Napoli").</p>
      </div>
    </div>
  </section>

  <section id="menu" class="sezione nero-sez">
    <div class="testa rivela">
      <p class="sticker giallo ruota2">Spiedo, forno, friggitoria</p>
      <h2 class="mega medio"><span class="bianco">Menù</span> <span class="giallo-t">e specialità</span></h2>
    </div>
    <div class="piatti">
      @for (p of piatti; track p.titolo; let i = $index) {
        <article class="piatto rivela" [class.ruota-1]="i % 3 === 0" [class.ruota1]="i % 3 === 2">
          <span class="nastrino"></span>
          <div class="piatto-foto"><img [src]="p.foto" [alt]="p.alt" loading="lazy" width="402" height="541">@if (p.tag) { <span class="sticker rosso tag">{{ p.tag }}</span> }</div>
          <h3>{{ p.titolo }}</h3>
          <p>{{ p.testo }}</p>
        </article>
      }
    </div>

    <div class="promo-testa rivela">
      <h3 class="mega piccolo"><span class="giallo-t">Le promo</span></h3>
      <p>Prenoti online, passi a ritirare, salti la fila.</p>
    </div>
    <div class="promo">
      @for (p of promo; track p.nome) {
        <a class="cartellino rivela" [class.top]="p.top" [href]="shop" target="_blank" rel="noopener">
          <span class="buco" aria-hidden="true"></span>
          <span class="promo-nome">{{ p.nome }}</span>
          <span class="promo-prezzo">{{ p.prezzo }}</span>
          <span class="promo-testo">{{ p.testo }}</span>
          <span class="promo-cta">Ordina e ritira →</span>
        </a>
      }
    </div>
    <p class="nota centro">Promo e prezzi presi dallo shop online del locale il 20/12/2026. Menù completo con prezzi <em>da verificare</em>.</p>
  </section>

  <section id="ordina" class="sezione arancio-sez">
    <div class="delivery-griglia">
      <div class="rivela">
        <p class="sticker nero ruota-2">Delivery e asporto</p>
        <h2 class="mega medio"><span class="bianco">O'Panaro</span> <span class="nero-t">a casa tua</span></h2>
        <p class="grande">Il Panaro viaggia nella sua box arancione, chiuso e caldo, pronto da aprire a tavola.</p>
        <ol class="passi">
          <li><b>1</b>Scegli la promo sullo shop</li>
          <li><b>2</b>Paghi online in pochi secondi</li>
          <li><b>3</b>Passi a ritirare, senza fila</li>
        </ol>
        <div class="azioni">
          <a class="btn nero" [href]="shop" target="_blank" rel="noopener">Vai allo shop</a>
          <a class="btn bianco-b" [href]="telHref">Domicilio: {{ tel }}</a>
        </div>
        <p class="nota scura">Zone e orari della consegna a domicilio: <em>da verificare</em>.</p>
      </div>
      <div class="box-foto rivela"><span class="nastrino"></span><img src="box-arrivando.jpg" alt="Vittorio mostra la box arancione O'Panaro a casa tua" width="402" height="541" loading="lazy"></div>
    </div>
  </section>

  <section class="sezione oro reel" aria-label="Dai video di Vittorio">
    <div class="testa rivela">
      <p class="sticker nero ruota-2">Lo spettacolo è dal vivo</p>
      <h2 class="mega medio"><span class="nero-t">Visti su</span> <span class="rosso-street">Instagram</span></h2>
    </div>
    <div class="binario-vista">
      <div class="binario">
        @for (r of reels; track r.src; let i = $index) {
          <figure class="reel-card" [class.ruota-2]="i % 2 === 0" [class.ruota2]="i % 2 === 1"><img [src]="r.src" [alt]="r.alt" loading="lazy" width="402" height="541"><figcaption>{{ r.titolo }}</figcaption></figure>
        }
      </div>
    </div>
  </section>

  <section id="sedi" class="sezione nero-sez punti-oro">
    <div class="testa rivela">
      <p class="sticker giallo ruota2">Dove trovarci</p>
      <h2 class="mega medio"><span class="bianco">Sedi</span> <span class="giallo-t">e orari</span></h2>
    </div>
    <div class="sedi-griglia">
      <article class="sede rivela principale">
        <span class="sticker giallo">Sede storica</span>
        <h3>Pompei · Via Ripuaria</h3>
        <p>Via Provinciale Ripuaria 133, 80045 Pompei (NA)</p>
        <a class="tel" [href]="telHref">{{ tel }}</a>
        <table class="orari">
          <tr><th>Lunedì – Sabato</th><td>19:30 – 23:00</td></tr>
          <tr><th>Domenica</th><td>10:00 – 14:30</td></tr>
        </table>
        <p class="nota">Orari letti su Google Maps: <em>da verificare</em>.</p>
        <a class="btn piccolo" [href]="maps" target="_blank" rel="noopener">Apri su Maps</a>
      </article>
      <article class="sede rivela">
        <span class="sticker giallo">Seconda sede</span>
        <h3>Pompei · Via Pignatelli</h3>
        <p>Via Pignatelli 155, Pompei (NA)</p>
        <a class="tel" href="tel:+390815583040">081 558 30 40</a>
        <p class="nota">Indirizzo e telefono letti sulle box: <em>da verificare</em> se è una sede aperta al pubblico.</p>
      </article>
      <article class="sede rivela arrivo">
        <img src="scafati.jpg" alt="Vittorio nel cantiere della nuova sede di Scafati" width="402" height="541" loading="lazy">
        <div>
          <span class="sticker rosso">Stiamo arrivando</span>
          <h3>Scafati</h3>
          <p>Nuova sede in costruzione. Indirizzo e data di apertura <em>da verificare</em>.</p>
        </div>
      </article>
    </div>
  </section>

  <section class="sezione nero-sez franchising">
    <div class="franchising-box rivela">
      <div>
        <p class="sticker giallo ruota-2">Franchising</p>
        <h2 class="mega piccolo"><span class="bianco">Apri il tuo</span> <span class="giallo-t">Panzarotto</span></h2>
        <p>Il format del Panaro cerca nuovi locali. Scrivi per sapere se hai i requisiti per aprire a costo zero.</p>
      </div>
      <a class="btn" [href]="'mailto:' + mail + '?subject=Franchising%20Panzarotto'">Scrivi a {{ mail }}</a>
    </div>
  </section>

  <section id="social" class="sezione oro">
    <div class="testa rivela">
      <p class="sticker nero ruota2">Segui lo spiedo</p>
      <h2 class="mega medio"><span class="rosso-street">Social</span></h2>
    </div>
    <div class="social-griglia">
      <a class="social-card rivela ruota-1" href="https://www.instagram.com/vittoriocascone1926/" target="_blank" rel="noopener">
        <img src="avatar.jpg" alt="" width="60" height="60"><span><b>@vittoriocascone1926</b><small>Instagram · 68,3k follower</small></span>
      </a>
      <a class="social-card rivela ruota1" href="https://www.instagram.com/panzarottofood/" target="_blank" rel="noopener">
        <img src="logo.png" alt="" width="60" height="60"><span><b>@panzarottofood</b><small>Instagram del locale</small></span>
      </a>
      <a class="social-card rivela ruota-1" href="https://www.tiktok.com/@panzarottobracery" target="_blank" rel="noopener">
        <span class="ico">♪</span><span><b>@panzarottobracery</b><small>TikTok <em>da verificare</em></small></span>
      </a>
      <a class="social-card rivela ruota1" href="https://www.facebook.com/panzarottofood/" target="_blank" rel="noopener">
        <span class="ico">f</span><span><b>Panzarotto</b><small>Facebook</small></span>
      </a>
    </div>
  </section>

  <section id="contatti" class="sezione rosso-sez">
    <div class="contatti-box rivela">
      <h2 class="mega medio"><span class="bianco">Hai fame?</span> <span class="giallo-t">Chiama.</span></h2>
      <a class="tel-grande" [href]="telHref">{{ tel }}</a>
      <div class="azioni centro">
        <a class="btn nero" [href]="shop" target="_blank" rel="noopener">Ordina online</a>
        <a class="btn bianco-b" [href]="maps" target="_blank" rel="noopener">Indicazioni</a>
        <a class="btn bianco-b" [href]="'mailto:' + mail">{{ mail }}</a>
      </div>
    </div>
    <div class="palco" aria-hidden="true">
      <div class="impronte"></div>
      <div class="dino-cammina">
        <div class="fumetto">Ci vediamo da Panzarotto!</div>
        <ng-container [ngTemplateOutlet]="dino"></ng-container>
      </div>
    </div>
  </section>
</main>

<footer class="piede">
  <div class="piede-marchio"><img src="logo.png" alt="" width="44" height="60"><span><b>Panzarotto</b> Food &amp; Bracery · Panzarotto s.r.l.s. · Via Provinciale Ripuaria 133, Pompei</span></div>
  <p>Anteprima realizzata da <b>Framartech Cloud Solutions</b>. Foto e marchio appartengono a Panzarotto e a Vittorio Cascone.</p>
</footer>

<a class="fab" [href]="telHref" aria-label="Chiama Panzarotto">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>
</a>
  `,
})
export class App implements AfterViewInit, OnDestroy {
  private host = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;
  private mm?: gsap.MatchMedia;
  private calmo = false;

  scintille = Array.from({ length: 26 }, () => ({
    x: Math.random() * 100, s: 3 + Math.random() * 6, d: -Math.random() * 8,
    t: 5 + Math.random() * 6, dx: (Math.random() - 0.5) * 160,
  }));

  tel = TEL; telHref = TEL_HREF; shop = SHOP; maps = MAPS; mail = MAIL;

  punti: Punto[] = [
    { x: 10, y: 12, nome: 'Wurstel' },
    { x: 64, y: 28, nome: 'Cheddar fuso' },
    { x: 36, y: 52, nome: 'Cesto di impasto' },
    { x: 4, y: 74, nome: 'Salsicce' },
    { x: 60, y: 80, nome: 'Patate' },
  ];

  panaroFoto: Reel[] = [
    { src: 'panaro-live.jpg', alt: 'Vittorio presenta un Panaro durante una diretta', titolo: 'Panaro live' },
    { src: 'panaro-12.jpg', alt: 'Panaro gigante per dodici persone', titolo: 'Per 12 persone' },
    { src: 'impasto.jpg', alt: 'Cesti di impasto appena sfornati pronti da riempire', titolo: 'Il cesto appena sfornato' },
    { src: 'panaro-challenge.jpg', alt: 'Vittorio lancia la Panaro challenge a un ragazzo', titolo: 'Panaro challenge' },
  ];

  sauroFoto: Reel[] = [
    { src: 'torna-panaro.jpg', alt: 'Vittorio alza un pollo intero sul forchettone', titolo: 'Sganciato dallo spiedo' },
    { src: 'spiedo-forchetta.jpg', alt: 'Pollo arrosto dorato sul forchettone accanto a Vittorio', titolo: 'Taglia XXL' },
    { src: 'padre-figlio.jpg', alt: 'Un bambino guarda il pollo allo spiedo alzato da Vittorio', titolo: 'Anche i piccoli lo vogliono' },
  ];

  piatti: Piatto[] = [
    { titolo: 'Il Panaro', tag: 'Signature', foto: 'geolier.jpg', alt: 'Panaro pieno di pollo e salsicce tenuto da due persone', testo: 'Cesto di impasto, pollo allo spiedo intero, patate, salsicce, wurstel, bacon e cheddar.' },
    { titolo: 'Pollo allo spiedo', foto: 'pollo-tagliato.jpg', alt: 'Vittorio davanti alle file di polli allo spiedo', testo: 'Girato per ore sulla brace, tagliato al momento "in 2 secondi". Intero o a metà, con patate.' },
    { titolo: 'Panuozzo porchetta', tag: 'Artigianale', foto: 'porchetta.jpg', alt: 'Vittorio regge una teglia di porchetta artigianale', testo: 'Porchetta fatta in casa dentro il panuozzo caldo.' },
    { titolo: 'Panuozzo Snoopy', tag: 'Artigianale', foto: 'snoopy.jpg', alt: 'Panuozzo lungo con wurstel e patatine', testo: 'Wurstel, patatine e tutto quello che ci sta. Ingredienti esatti da verificare.' },
    { titolo: 'Friggitoria', foto: 'aggressiva.jpg', alt: 'Vittorio con una Pepsi e un vassoio di fritti', testo: 'Crocchè, arancini e frittatine, anche in formato maxi.' },
    { titolo: 'Pizzeria', foto: 'serata-full.jpg', alt: 'Il locale pieno durante una serata', testo: 'Dal forno della casa: margherita e pizze classiche. Carta delle pizze da verificare.' },
  ];

  promo: Promo[] = [
    { nome: 'Promo Artigianale', prezzo: '20 €', testo: '1 pollo con patate, 2 wurstel, 2 arancini, 2 crocchè, 2 frittatine e a scelta una Pepsi grande o una bottiglia di vino rosso.' },
    { nome: 'Promo Aggressiva', prezzo: '25 €', top: true, testo: 'La promo dei video. Cosa contiene: da verificare sullo shop.' },
    { nome: 'Promo Popolo', prezzo: '50 €', testo: '1 Panaro, 15 pezzi di friggitoria maxi (5 crocchè, 5 arancini, 5 frittatine), 1 margherita, 1 Pepsi grande, 1 bottiglia di vino.' },
  ];

  reels: Reel[] = [
    { src: 'sono-io.jpg', alt: 'Vittorio indica la camera in polo rossa', titolo: 'Sono io' },
    { src: 're-street-food.jpg', alt: 'Vittorio con le pinze davanti allo spiedo', titolo: 'Il re dello street food' },
    { src: 'numero-1.jpg', alt: 'Vittorio davanti ai polli allo spiedo', titolo: 'Numero 1' },
    { src: 'ruota.jpg', alt: 'Vittorio vestito da giostraio davanti allo spiedo', titolo: 'Ruota panoramica' },
    { src: 'del-pollo.jpg', alt: 'Vittorio in polo rossa con un cesto di impasto', titolo: 'Del pollo' },
    { src: 'live-ep2.jpg', alt: 'Vittorio taglia il pollo durante una serata live', titolo: 'Serata live' },
    { src: 'settore.jpg', alt: 'Vittorio al banco con un vassoio di carne', titolo: 'Questo settore' },
  ];

  /** Il Pollosauro grande ruggisce: carica, scatto, onde sonore, schizzi di sugo, graffi e scossa. */
  ruggisci(): void {
    if (this.calmo) return;
    const root = this.host.nativeElement as HTMLElement;
    const palco = root.querySelector('.sauro-palco');
    if (!palco) return;
    const corpo = palco.querySelector('.dino-svg');
    this.schizzi(palco.querySelector<HTMLElement>('.pollo-vero')!, 22);
    gsap.timeline()
      .to(corpo, { scale: 0.92, rotate: 3, transformOrigin: '50% 90%', duration: 0.12, ease: 'power2.in' })
      .to(corpo, { scale: 1.1, rotate: -4, duration: 0.18, ease: 'back.out(4)' })
      .to(palco.querySelector('.mascella'), { rotate: 30, svgOrigin: '252 112', duration: 0.15, ease: 'power2.out' }, 0.12)
      .to(palco.querySelector('.testa'), { rotate: -12, svgOrigin: '240 110', duration: 0.15 }, 0.12)
      .to(palco.querySelectorAll('.iride'), { attr: { r: 9 }, duration: 0.12 }, 0.12)
      .to(palco.querySelector('.mascella'), { rotate: 0, duration: 0.4, ease: 'bounce.out' }, 1.1)
      .to(palco.querySelector('.testa'), { rotate: 0, duration: 0.4 }, 1.1)
      .to(palco.querySelectorAll('.iride'), { attr: { r: 7 }, duration: 0.3 }, 1.1)
      .to(palco.querySelector('.alone'), { opacity: 1, scale: 1.35, duration: 0.2 }, 0.12)
      .fromTo(palco.querySelector('.grande-f'), { scale: 0, rotate: -20, opacity: 0 }, { scale: 1, rotate: -6, opacity: 1, duration: 0.4, ease: 'back.out(3)' }, 0.12)
      .fromTo(palco.querySelectorAll('.onde i'), { scale: 0.2, opacity: 0.9 }, { scale: 2.4, opacity: 0, stagger: 0.15, duration: 0.9, ease: 'power2.out' }, 0.12)
      .fromTo(corpo, { x: -4 }, { x: 4, duration: 0.04, repeat: 15, yoyo: true, ease: 'none' }, 0.3)
      .fromTo('#pollosauro', { x: -8 }, { x: 8, duration: 0.05, repeat: 9, yoyo: true, ease: 'none', clearProps: 'x' }, 0.12)
      .fromTo('#pollosauro .graffi path', { strokeDashoffset: 500 }, { strokeDashoffset: 0, stagger: 0.08, duration: 0.35, ease: 'power3.in' }, 0.2)
      .to(corpo, { scale: 1, rotate: 0, x: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 1.1)
      .to(palco.querySelector('.alone'), { opacity: 0.75, scale: 1, duration: 0.6 }, 1.1)
      .to(palco.querySelector('.grande-f'), { scale: 0, opacity: 0, duration: 0.3 }, 1.5);
  }

  /** Gocce di sugo e scintille che schizzano dal pollo. */
  private schizzi(box: HTMLElement, n: number): void {
    const b = box.querySelector<HTMLElement>('.braci');
    if (!b) return;
    for (let k = 0; k < n; k++) {
      const i = document.createElement('i');
      i.className = k % 3 ? 'goccia' : 'scintilla';
      b.appendChild(i);
      const ang = gsap.utils.random(-170, -10) * Math.PI / 180, d = gsap.utils.random(90, 220);
      gsap.fromTo(i, { x: 0, y: 0, scale: gsap.utils.random(0.6, 1.4), opacity: 1 },
        { x: Math.cos(ang) * d, y: Math.sin(ang) * d + 120, opacity: 0, duration: gsap.utils.random(0.7, 1.2), ease: 'power2.out', onComplete: () => i.remove() });
    }
  }

  /** Braci che salgono di continuo dietro al pollo. */
  private braci(box: HTMLElement): void {
    const b = box.querySelector<HTMLElement>('.braci');
    if (!b) return;
    gsap.to({}, { duration: 0.28, repeat: -1, onRepeat: () => {
      const i = document.createElement('i'); i.className = 'brace';
      b.appendChild(i);
      gsap.fromTo(i, { x: gsap.utils.random(-90, 90), y: 40, opacity: 0, scale: gsap.utils.random(0.5, 1.2) },
        { x: '+=' + gsap.utils.random(-40, 40), y: gsap.utils.random(-260, -160), opacity: 1, duration: gsap.utils.random(1.6, 2.6), ease: 'sine.out',
          keyframes: { opacity: [0, 1, 1, 0] }, onComplete: () => i.remove() });
    } });
  }

  ngAfterViewInit(): void {
    const root = this.host.nativeElement as HTMLElement;
    this.calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.ctx = gsap.context(() => {
      this.mm = gsap.matchMedia();
      this.mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from('.hero .mega .riga', { yPercent: 120, rotate: () => gsap.utils.random(-8, 8), opacity: 0, stagger: 0.12, duration: 1 })
          .from('.hero .sticker.giallo', { scale: 0, rotate: -30, duration: 0.6, ease: 'back.out(3)' }, 0.2)
          .from('.firma', { opacity: 0, x: -20, duration: 0.6 }, 0.8)
          .from('.firma path', { strokeDashoffset: 200, duration: 0.8, ease: 'power2.out' }, 0.9)
          .from('.hero .sotto, .hero .azioni, .hero .numeri', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8 }, 0.7)
          .from('.polaroid', { y: -200, rotate: -25, opacity: 0, duration: 1.1, ease: 'back.out(1.3)' }, 0.3)
          .from('.tondo', { scale: 0, rotate: -180, duration: 1.1, ease: 'back.out(1.6)' }, 0.8)
          .from('.adesivo1, .adesivo2', { scale: 3, opacity: 0, stagger: 0.2, duration: 0.5, ease: 'power4.in' }, 1.1);

        gsap.utils.toArray<SVGPathElement>('.fumo path').forEach((p, i) => {
          const l = p.getTotalLength();
          gsap.set(p, { strokeDasharray: `${l * 0.35} ${l}`, strokeDashoffset: l * 1.35, opacity: 0 });
          gsap.timeline({ repeat: -1, delay: 1 + i * 0.6 })
            .to(p, { opacity: 0.85, duration: 0.4 })
            .to(p, { strokeDashoffset: 0, duration: 2.6, ease: 'none' }, 0)
            .to(p, { opacity: 0, duration: 0.8 }, 1.8);
        });
        gsap.to('.raggi', { rotate: 360, duration: 60, repeat: -1, ease: 'none' });
        gsap.to('.tondo', { rotate: 360, duration: 40, repeat: -1, ease: 'none' });
        gsap.to('.adesivo1', { rotate: 10, scale: 1.06, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });

        root.querySelectorAll<HTMLElement>('.conta').forEach((el) => {
          const to = Number(el.dataset['to']); const o = { v: 0 };
          gsap.to(o, { v: to, duration: 2, delay: 0.9, ease: 'power3.out', onUpdate: () => (el.textContent = String(Math.round(o.v))) });
        });

        this.passeggiata(root);
        this.idle(root.querySelector('.dino-fermo')!);

        gsap.utils.toArray<HTMLElement>('.rivela').forEach((el) => {
          gsap.from(el, { y: 70, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
        });
        gsap.utils.toArray<HTMLElement>('.mega.medio, .mega.piccolo').forEach((el) => {
          gsap.from(el.children, { scale: 1.8, opacity: 0, rotate: () => gsap.utils.random(-12, 12), stagger: 0.12, duration: 0.6, ease: 'power4.in',
            scrollTrigger: { trigger: el, start: 'top 85%' } });
        });

        gsap.from('.anatomia .punto', { scale: 0, rotate: -40, opacity: 0, stagger: 0.2, duration: 0.6, ease: 'back.out(2.5)',
          scrollTrigger: { trigger: '.anatomia', start: 'top 65%' } });

        gsap.utils.toArray<HTMLElement>('.striscia, .sauro-foto').forEach((g) => {
          gsap.from(g.children, { y: 100, rotate: (i) => (i % 2 ? 14 : -14), opacity: 0, stagger: 0.1, duration: 0.9, ease: 'back.out(1.4)',
            scrollTrigger: { trigger: g, start: 'top 85%' } });
        });

        ScrollTrigger.create({ trigger: '.sauro-palco', start: 'top 60%', once: true, onEnter: () => this.ruggisci() });

        const num = root.querySelector<HTMLElement>('.metro-num')!; const m = { v: 0 };
        gsap.timeline({ scrollTrigger: { trigger: '.metro', start: 'top 80%' } })
          .fromTo('.metro-pieno', { scaleX: 0 }, { scaleX: 1, duration: 2.2, ease: 'power2.inOut' })
          .fromTo(m, { v: 0 }, { v: 100, duration: 2.2, ease: 'power2.inOut', onUpdate: () => (num.textContent = String(Math.round(m.v))) }, 0)
          .from('.metro-fine', { scale: 3, rotate: -20, opacity: 0, duration: 0.5, ease: 'power4.in' });

        gsap.from('.patate-foto .seconda', { x: 90, rotate: 16, ease: 'none', scrollTrigger: { trigger: '.patatoso', start: 'top bottom', end: 'center center', scrub: true } });
        gsap.to('.caution .scorre', { xPercent: -33.33, duration: 18, repeat: -1, ease: 'none' });
      });

      this.mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const binario = root.querySelector<HTMLElement>('.binario')!;
        const dist = () => binario.scrollWidth - window.innerWidth + 48;
        gsap.to(binario, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: '.binario-vista', start: 'center center', end: () => '+=' + dist(), pin: '.reel', scrub: 0.6, invalidateOnRefresh: true } });
      });
    }, root);
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  /** Il Pollosauro attraversa il fondo pagina: cammina, lascia impronte, si ferma, ruggisce, riparte. */
  private passeggiata(root: HTMLElement): void {
    const dino = root.querySelector<HTMLElement>('.dino-cammina')!;
    const impronte = root.querySelector<HTMLElement>('.impronte')!;
    const palco = root.querySelector<HTMLElement>('.palco')!;
    const g1 = dino.querySelector('.g1'), g2 = dino.querySelector('.g2'), corpo = dino.querySelector('.corpo');
    const passo = gsap.timeline({ repeat: -1, paused: true })
      .fromTo(g1, { rotate: 24 }, { rotate: -24, svgOrigin: '190 185', duration: 0.3, ease: 'sine.inOut' })
      .fromTo(g2, { rotate: -24 }, { rotate: 24, svgOrigin: '228 185', duration: 0.3, ease: 'sine.inOut' }, 0)
      .to(corpo, { y: -8, rotate: -2, svgOrigin: '200 200', duration: 0.15, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0)
      .call(() => this.impronta(dino, impronte, palco), [], 0.28)
      .to(g1, { rotate: 24, duration: 0.3, ease: 'sine.inOut' })
      .to(g2, { rotate: -24, duration: 0.3, ease: 'sine.inOut' }, '<')
      .to(corpo, { y: -8, rotate: 2, duration: 0.15, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<')
      .call(() => this.impronta(dino, impronte, palco), [], '>-0.02');
    const w = () => palco.clientWidth;
    gsap.timeline({ repeat: -1, paused: true, scrollTrigger: { trigger: palco, start: 'top 95%', toggleActions: 'play pause resume pause' } })
      .set(dino, { x: () => w() + 40 })
      .call(() => { passo.play(); })
      .to(dino, { x: () => w() * 0.42, duration: 5.5, ease: 'none' })
      .call(() => { passo.pause(); })
      .to(corpo, { y: 0, rotate: 0, duration: 0.12 })
      .to(dino.querySelector('.mascella'), { rotate: 28, svgOrigin: '252 112', duration: 0.15 })
      .to(dino.querySelector('.testa'), { rotate: -10, svgOrigin: '240 110', duration: 0.15 }, '<')
      .call(() => this.schizzi(dino.querySelector<HTMLElement>('.pollo-vero')!, 10), [], '<')
      .fromTo(dino.querySelector('.fumetto'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(3)' }, '<')
      .fromTo('#contatti', { x: -5 }, { x: 5, duration: 0.05, repeat: 7, yoyo: true, ease: 'none', clearProps: 'x' }, '<')
      .to(dino.querySelector('.mascella'), { rotate: 0, duration: 0.3, ease: 'bounce.out' }, '+=0.9')
      .to(dino.querySelector('.testa'), { rotate: 0, duration: 0.3 }, '<')
      .to(dino.querySelector('.fumetto'), { scale: 0, opacity: 0, duration: 0.25 }, '<')
      .call(() => { passo.play(); })
      .to(dino, { x: -260, duration: 5.5, ease: 'none' })
      .call(() => { passo.pause(); })
      .to({}, { duration: 2.5 });
  }

  private impronta(dino: HTMLElement, impronte: HTMLElement, palco: HTMLElement): void {
    const x = Number(gsap.getProperty(dino, 'x')) + dino.offsetWidth * 0.5;
    if (x < 0 || x > palco.clientWidth) return;
    const i = document.createElement('i');
    i.style.left = x + 'px';
    impronte.appendChild(i);
    gsap.fromTo(i, { scale: 1.6, opacity: 0.9 }, { scale: 1, opacity: 0, duration: 2.4, ease: 'power2.in', onComplete: () => i.remove() });
    for (let k = 0; k < 3; k++) {
      const p = document.createElement('b'); p.className = 'polvere'; p.style.left = x + 'px';
      impronte.appendChild(p);
      gsap.fromTo(p, { x: 0, y: 0, scale: 0.4, opacity: 0.7 }, { x: gsap.utils.random(-50, 50), y: gsap.utils.random(-30, -10), scale: gsap.utils.random(1.4, 2.2), opacity: 0, duration: 0.9, ease: 'power2.out', onComplete: () => p.remove() });
    }
  }

  /** Il Pollosauro grande respira, muove la coda, sbatte l'occhio; la luce scorre sulla pelle e salgono le braci. */
  private idle(box: HTMLElement): void {
    gsap.to(box.querySelector('.corpo'), { scaleY: 1.03, svgOrigin: '200 200', duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to(box.querySelector('.coda'), { rotate: -6, svgOrigin: '180 150', duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to(box.querySelector('.pupilla'), { attr: { ry: 0.6 }, duration: 0.08, repeat: -1, repeatDelay: 3.2, yoyo: true });
    gsap.to(box.querySelector('.alone'), { opacity: 0.95, scale: 1.08, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.fromTo(document.querySelector('#vol .luce'), { attr: { x: 60 } }, { attr: { x: 340 }, duration: 3.5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    this.braci(box);
  }

  ngOnDestroy(): void { this.mm?.revert(); this.ctx?.revert(); }
}
