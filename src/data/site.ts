// All visible copy lives here.
// Assumptions to verify (also listed in DESIGN.md):
// - Case-study paragraphs (context / idea / details / outcome) are rewritten from the CV lines
//   only: no metrics, no clients beyond those already named. Each project has `draft: true`
//   until the owner reads and approves it.
// - Screenshots are captures of the live public sites (Dec 2026). CGS and Kivato
//   have no capturable public page: they show their schema instead.
// - Project schemas (projectSchemas below) are simplified, illustrative data models written
//   from each project's description, not exports of the real databases.
import type { ImageMetadata } from 'astro';
import hydraDesk from '../assets/work/hydralabs-desk.jpg';
import hydraMob from '../assets/work/hydralabs-mob.jpg';
import labeldooDesk from '../assets/work/labeldoo-desk.jpg';
import labeldooMob from '../assets/work/labeldoo-mob.jpg';
import molihostDesk from '../assets/work/molihost-desk.jpg';
import molihostMob from '../assets/work/molihost-mob.jpg';
import noleggioDesk from '../assets/work/noleggioexpress-desk.jpg';
import noleggioMob from '../assets/work/noleggioexpress-mob.jpg';

export const site = {
  name: 'Vasyl Halushchak',
  first: 'Vasyl',
  last: 'Halushchak',
  role: 'Senior full-stack engineer',
  url: 'https://vasyl.cc',
  email: 'info@vasyl.pw',
  linkedin: 'https://www.linkedin.com/in/vasyl-halushchak-b8113631/',
  city: 'Isernia',
  available: true,
  description:
    'Vasyl Halushchak, senior full-stack engineer a Isernia. Gestionali cloud, SaaS, e‑commerce e integrazioni su Laravel, dallo schema del database al deploy.',
  intro:
    'Costruisco gestionali cloud, SaaS ed e‑commerce per aziende italiane, dallo schema del database al deploy.',
} as const;

export const nav = [
  { href: '/#lavori', label: 'Lavori', key: 'lavori' },
  { href: '/#profilo', label: 'Profilo', key: 'profilo' },
  { href: '/#contatti', label: 'Contatti', key: 'contatti' },
] as const;

export type Shot = { desk?: ImageMetadata; mob?: ImageMetadata };

export type Project = {
  slug: string;
  name: string;
  what: string; // one line, shown in the index
  years: string;
  status: 'online' | 'in arrivo';
  url?: string;
  role: string;
  stack: string[];
  summary: string;
  shots: Shot;
  body: { heading: string; text: string }[];
  draft?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'labeldoo',
    name: 'Labeldoo',
    what: 'Preventivatore online per etichette adesive',
    years: 'dal 2019',
    status: 'online',
    url: 'https://labeldoo.com',
    role: 'Full stack e webmaster',
    stack: ['Laravel', 'VueJS', 'WooCommerce', 'Livewire', 'TailwindCSS'],
    summary:
      'Il negozio online di una tipografia di Isernia: il cliente configura la sua etichetta e vede il prezzo cambiare mentre sceglie carta, forma e quantità.',
    shots: { desk: labeldooDesk, mob: labeldooMob },
    draft: true,
    body: [
      { heading: 'Contesto', text: 'Una tipografia che stampa etichette in bobina e a foglio riceveva le richieste di preventivo a mano, una per una. Ogni prezzo dipende da materiale, formato, finitura e tiratura.' },
      { heading: 'Idea', text: 'Tenere WooCommerce per catalogo, carrello e ordini, e affiancargli un backend Laravel che calcola il preventivo in tempo reale. Il front‑end in VueJS aggiorna il prezzo a ogni scelta, senza ricaricare la pagina.' },
      { heading: 'Dettagli', text: 'Il backend ibrido divide il lavoro: WooCommerce resta il punto di verità per ordini e clienti, Laravel le regole di prezzo. Attorno al sito ho costruito anche il gestionale ordini interno e l’infrastruttura cloud dell’azienda.' },
      { heading: 'Esito', text: 'Il preventivatore è online dal 2019 e lo sviluppo continua: nuove funzioni, integrazioni e lavoro sulle prestazioni, anno dopo anno.' },
    ],
  },
  {
    slug: 'noleggioexpress',
    name: 'Noleggio Express',
    what: 'Gestionale cloud per autonoleggi',
    years: 'dal 2022',
    status: 'online',
    url: 'https://noleggioexpress.com',
    role: 'Full stack e architetto',
    stack: ['Laravel', 'Filament', 'Inertia', 'Stripe', 'MapLibre'],
    summary:
      'Un SaaS multi-tenant per chi noleggia veicoli: preventivi, contratti, flotta, clienti, multe e GPS in un unico gestionale.',
    shots: { desk: noleggioDesk, mob: noleggioMob },
    draft: true,
    body: [
      { heading: 'Contesto', text: 'Le società di noleggio lavorano tra fogli di calcolo, contratti in Word e un localizzatore GPS con la sua app separata. Ogni noleggio passa da tre strumenti diversi.' },
      { heading: 'Idea', text: 'Un solo gestionale, multi-tenant, dove ogni società ha la sua flotta e i suoi listini. Il prezzo è dinamico, il contratto PDF si genera dai dati del noleggio, l’abbonamento si paga con Stripe.' },
      { heading: 'Dettagli', text: 'Contratti firmati con codice OTP, cauzione bloccata sulla carta, dati inviati a CaRGOS dalla scheda del noleggio, GPS in tempo reale su mappe MapLibre e una API REST pubblica di prenotazione per siti e app dei clienti.' },
      { heading: 'Esito', text: 'Nato come NeGestionale nel 2022, oggi è Noleggio Express: online, con prova gratuita di 30 giorni. In anteprima, fatture allo SDI dal noleggio.' },
    ],
  },
  {
    slug: 'molihost',
    name: 'Molihost',
    what: 'Hosting cloud gestito per Laravel e WordPress',
    years: 'dal 2022',
    status: 'online',
    url: 'https://molihost.com',
    role: 'Fondatore e DevOps',
    stack: ['Linux', 'Docker', 'Nginx', 'Cloudflare', 'MySQL'],
    summary:
      'La piattaforma di hosting dove girano le app Laravel e i siti WordPress dei miei clienti, progettata e gestita da me.',
    shots: { desk: molihostDesk, mob: molihostMob },
    draft: true,
    body: [
      { heading: 'Contesto', text: 'Un gestionale su misura vale quanto il server su cui gira. Gli hosting condivisi non lasciano controllo su versioni, code, backup e cache.' },
      { heading: 'Idea', text: 'Server Linux con ogni servizio in un container Docker, Nginx davanti e Cloudflare come CDN. Deploy e backup automatici, uguali per ogni cliente.' },
      { heading: 'Dettagli', text: 'La configurazione è tarata per Laravel (code, scheduler, cache) e per WordPress. Le stesse ricette servono per il mio lavoro e per quello dei clienti che ospitano lì i loro siti.' },
      { heading: 'Esito', text: 'Molihost è online dal 2022 e ospita i progetti che sviluppo, oltre a siti di aziende e privati.' },
    ],
  },
  {
    slug: 'hydralabs',
    name: 'HydraLabs',
    what: 'La software house che ho fondato',
    years: 'dal 2022',
    status: 'online',
    url: 'https://hydralabs.it',
    role: 'Fondatore e full stack',
    stack: ['Laravel', 'VueJS', 'TailwindCSS', 'Docker', 'Linux'],
    summary:
      'Lo studio con cui lavoro dal 2022: sviluppo su misura, gestionali cloud ed e‑commerce, dall’analisi dei requisiti alla produzione.',
    shots: { desk: hydraDesk, mob: hydraMob },
    draft: true,
    body: [
      { heading: 'Contesto', text: 'Dopo anni da dipendente volevo seguire i progetti dall’inizio alla fine: parlare con chi usa il software, scegliere l’architettura, restare responsabile della produzione.' },
      { heading: 'Idea', text: 'Uno studio piccolo, con un solo stack fatto bene: Laravel, Livewire, Filament e VueJS, su un’infrastruttura gestita in casa.' },
      { heading: 'Dettagli', text: 'Da HydraLabs passano CRM, ERP industriali che parlano Modbus e OPC-UA, SaaS per spedizioni, noleggio e magazzino, e integrazioni con SDI, corrieri e pagamenti.' },
      { heading: 'Esito', text: 'HydraLabs è la casa di tutti i progetti di questa pagina.' },
    ],
  },
  {
    slug: 'cgs',
    name: 'CGS',
    what: 'Spedizioni con sei corrieri da un solo pannello',
    years: 'dal 2022',
    status: 'in arrivo',
    role: 'Full stack',
    stack: ['Laravel', 'Filament', 'Guzzle', 'Sentry'],
    summary:
      'Una piattaforma che unisce GLS, BRT, SDA, DPD, DHL e Amazon: lettere di vettura, etichette e tracking da un solo pannello.',
    shots: {},
    draft: true,
    body: [
      { heading: 'Contesto', text: 'Chi spedisce con più corrieri apre un portale per ognuno, copia indirizzi da Excel e stampa etichette in formati diversi.' },
      { heading: 'Idea', text: 'Un solo pannello Filament che parla con le API di GLS, BRT, SDA, DPD, DHL e Amazon tramite client Guzzle dedicati, uno per corriere.' },
      { heading: 'Dettagli', text: 'Generazione automatica di lettere di vettura e manifest in PDF, etichette con QR code, tracking unificato e conversione dei dati tra Excel e XML. Gli errori delle API dei corrieri finiscono in Sentry prima che il cliente se ne accorga.' },
      { heading: 'Esito', text: 'La piattaforma è in uso dal 2022. Non ha un sito pubblico.' },
    ],
  },
  {
    slug: 'kivato',
    name: 'Kivato',
    what: 'Gestionale modulare per piccole aziende',
    years: 'in sviluppo',
    status: 'in arrivo',
    role: 'Fondatore e full stack',
    stack: ['Laravel 12', 'Filament 4', 'Livewire', 'MySQL'],
    summary:
      'Una piattaforma di gestione a moduli indipendenti: magazzino, CRM, documenti e fatturazione, da attivare solo quando servono.',
    shots: {},
    draft: true,
    body: [
      { heading: 'Contesto', text: 'Una piccola azienda compra un gestionale intero per usarne un quarto, e paga il resto in complessità.' },
      { heading: 'Idea', text: 'Moduli indipendenti che condividono lo stesso nucleo: si parte dal magazzino o dalla fatturazione e si aggiunge il resto quando serve.' },
      { heading: 'Dettagli', text: 'Costruito su Laravel 12 e Filament 4. Ogni modulo ha le sue migrazioni, i suoi permessi e le sue pagine di amministrazione.' },
      { heading: 'Esito', text: 'In sviluppo. Il lancio pubblico è previsto a breve.' },
    ],
  },
];

export const facts = [
  { value: '10+', label: 'anni di sviluppo in produzione' },
  { value: '50+', label: 'siti ospitati e mantenuti' },
  { value: '10+', label: 'integrazioni con API esterne' },
] as const;

export const path = [
  {
    years: '2022, oggi',
    role: 'Full stack developer, freelance',
    org: 'HydraLabs, Isernia',
    text: 'Gestionali cloud su misura: CRM, ERP industriali, SaaS per spedizioni, noleggio e magazzino. Stack TALL, Industria 4.0 con Modbus e OPC-UA, infrastruttura cloud gestita in autonomia.',
  },
  {
    years: '2019, oggi',
    role: 'Webmaster e full stack',
    org: 'Grafica Isernina s.r.l., Isernia',
    text: 'Labeldoo e il suo preventivatore, il gestionale ordini e l’infrastruttura cloud dell’azienda. Laravel, FilamentPHP, Livewire, WooCommerce.',
  },
  {
    years: '2015, 2019',
    role: 'Full stack developer e software engineer',
    org: 'Novus Studios s.r.l., Isernia',
    text: 'ERP e CRM, siti Laravel su misura, API per app mobili e più di quindici siti WordPress. Un hosting Linux dockerizzato con oltre cinquanta siti.',
  },
] as const;

export const skills = [
  { label: 'Backend', items: ['Laravel', 'Livewire', 'FilamentPHP', 'Inertia', 'Rust', 'REST API', 'Code e job'] },
  { label: 'Dati', items: ['MySQL', 'PostgreSQL', 'Redis', 'TimescaleDB', 'Schemi relazionali'] },
  { label: 'Frontend', items: ['VueJS', 'TypeScript', 'Alpine.js', 'Astro', 'TailwindCSS'] },
  { label: 'Infrastruttura', items: ['Linux', 'Docker', 'Nginx', 'Cloudflare', 'CI/CD', 'Deploy senza downtime'] },
  { label: 'Integrazioni', items: ['SDI', 'GLS, BRT, SDA', 'Stripe', 'Modbus', 'OPC-UA', 'WooCommerce'] },
  { label: 'Qualità e AI', items: ['Pest', 'Larastan', 'TDD', 'MCP', 'RAG', 'Agenti su misura'] },
] as const;

// ───────── Schemas ─────────
// The site's image: database diagrams. The hero is the schema of this portfolio; each project
// shows a simplified model of its own data (illustrative, written from the project description).
type Col = { n: string; t: string; k?: 'pk' | 'fk' };
export type Table = { name: string; cols: Col[]; x: number; y: number; ghost?: boolean };
export type Schema = { w: number; h: number; tables: Table[]; rels: [string, string][] };

const TW = 176; // table width in the plane (keep in sync with .tbl width)
const cols = (spec: string): Col[] =>
  spec.split(',').map((s) => {
    const [n, t = '', k] = s.trim().split(' ');
    return { n, t, k: k as Col['k'] };
  });

/** A row of tables, staggered, left to right in creation order. */
function row(tables: [string, string][], rels: [string, string][]): Schema {
  const gap = 64;
  const ts = tables.map(([name, spec], i) => ({ name, cols: cols(spec), x: 16 + i * (TW + gap), y: i % 2 ? 84 : 16 }));
  const rows = Math.max(...ts.map((t) => t.cols.length));
  return { w: 16 + ts.length * (TW + gap) - gap + 40, h: 84 + 34 + rows * 24 + 24, tables: ts, rels };
}

/** The first n tables of a schema and the relations between them (small thumbnails). */
export function crop(s: Schema, n: number): Schema {
  const tables = s.tables.slice(0, n);
  const names = new Set(tables.map((t) => t.name));
  const rels = s.rels.filter(([a, b]) => names.has(a.split('.')[0]) && names.has(b.split('.')[0]));
  return { ...s, w: Math.max(...tables.map((t) => t.x)) + TW + 30, tables, rels };
}

export const heroSchema: Schema = {
  w: 676,
  h: 540,
  tables: [
    { name: 'vasyl', cols: cols('id bigint pk, nome varchar, città varchar, dal year'), x: 16, y: 16 },
    { name: 'stack', cols: cols('id bigint pk, nome varchar, versione varchar'), x: 16, y: 352 },
    { name: 'progetti', cols: cols('id bigint pk, vasyl_id bigint fk, nome varchar, stato enum, dal year'), x: 248, y: 150 },
    { name: 'progetto_stack', cols: cols('progetto_id bigint fk, stack_id bigint fk'), x: 248, y: 410 },
    { name: 'integrazioni', cols: cols('id bigint pk, nome varchar, protocollo varchar'), x: 480, y: 352 },
    { name: 'progetto_integrazione', cols: cols('progetto_id bigint fk, integrazione_id bigint fk'), x: 480, y: 150 },
  ],
  rels: [
    ['progetti.vasyl_id', 'vasyl.id'],
    ['progetto_stack.progetto_id', 'progetti.id'],
    ['progetto_stack.stack_id', 'stack.id'],
    ['progetto_integrazione.progetto_id', 'progetti.id'],
    ['progetto_integrazione.integrazione_id', 'integrazioni.id'],
  ],
};
// The years each table was "migrated": the years the work started.
export const heroMigrations = ['2015', '2015', '2019', '2019', '2022', '2022'].map(
  (y, i) => `${y}_01_01_00000${i % 2}_create_${heroSchema.tables[i].name}_table`,
);

export const lostSchema: Schema = {
  w: 520,
  h: 250,
  tables: [
    { name: 'richieste', cols: cols('id bigint pk, url varchar, pagina_id bigint fk'), x: 16, y: 24 },
    { name: 'pagine', cols: cols('id bigint pk'), x: 320, y: 110, ghost: true },
  ],
  rels: [['richieste.pagina_id', 'pagine.id']],
};

export const projectSchemas: Record<string, Schema> = {
  labeldoo: row(
    [
      ['materiali', 'id bigint pk, nome varchar, costo_mq decimal'],
      ['preventivi', 'id bigint pk, materiale_id bigint fk, formato_id bigint fk, quantita int, prezzo decimal'],
      ['formati', 'id bigint pk, forma enum, larghezza int, altezza int'],
      ['ordini', 'id bigint pk, preventivo_id bigint fk, wc_order_id bigint, stato enum'],
    ],
    [['preventivi.materiale_id', 'materiali.id'], ['preventivi.formato_id', 'formati.id'], ['ordini.preventivo_id', 'preventivi.id']],
  ),
  noleggioexpress: row(
    [
      ['tenant', 'id bigint pk, ragione_sociale varchar, piano enum'],
      ['veicoli', 'id bigint pk, tenant_id bigint fk, targa varchar, km int'],
      ['noleggi', 'id bigint pk, veicolo_id bigint fk, dal date, al date, prezzo decimal'],
      ['contratti', 'id bigint pk, noleggio_id bigint fk, pdf varchar'],
      ['posizioni', 'id bigint pk, veicolo_id bigint fk, lat decimal, lng decimal'],
    ],
    [['veicoli.tenant_id', 'tenant.id'], ['noleggi.veicolo_id', 'veicoli.id'], ['contratti.noleggio_id', 'noleggi.id'], ['posizioni.veicolo_id', 'veicoli.id']],
  ),
  molihost: row(
    [
      ['server', 'id bigint pk, host varchar, regione varchar'],
      ['container', 'id bigint pk, server_id bigint fk, immagine varchar, stato enum'],
      ['siti', 'id bigint pk, container_id bigint fk, dominio varchar'],
      ['backup', 'id bigint pk, sito_id bigint fk, eseguito_at timestamp'],
    ],
    [['container.server_id', 'server.id'], ['siti.container_id', 'container.id'], ['backup.sito_id', 'siti.id']],
  ),
  hydralabs: row(
    [
      ['clienti', 'id bigint pk, ragione_sociale varchar, piva varchar'],
      ['progetti', 'id bigint pk, cliente_id bigint fk, nome varchar'],
      ['ticket', 'id bigint pk, progetto_id bigint fk, stato enum'],
      ['deploy', 'id bigint pk, progetto_id bigint fk, commit char, at timestamp'],
    ],
    [['progetti.cliente_id', 'clienti.id'], ['ticket.progetto_id', 'progetti.id'], ['deploy.progetto_id', 'progetti.id']],
  ),
  cgs: row(
    [
      ['corrieri', 'id bigint pk, nome enum, api_key varchar'],
      ['spedizioni', 'id bigint pk, corriere_id bigint fk, destinatario varchar, peso decimal'],
      ['etichette', 'id bigint pk, spedizione_id bigint fk, qr varchar, pdf varchar'],
      ['tracking', 'id bigint pk, spedizione_id bigint fk, stato enum, at timestamp'],
    ],
    [['spedizioni.corriere_id', 'corrieri.id'], ['etichette.spedizione_id', 'spedizioni.id'], ['tracking.spedizione_id', 'spedizioni.id']],
  ),
  kivato: row(
    [
      ['moduli', 'id bigint pk, nome varchar, attivo bool'],
      ['articoli', 'id bigint pk, sku varchar, nome varchar'],
      ['giacenze', 'id bigint pk, articolo_id bigint fk, magazzino varchar, qta int'],
      ['documenti', 'id bigint pk, tipo enum, numero varchar'],
      ['righe', 'id bigint pk, documento_id bigint fk, articolo_id bigint fk, qta int'],
    ],
    [['giacenze.articolo_id', 'articoli.id'], ['righe.documento_id', 'documenti.id'], ['righe.articolo_id', 'articoli.id']],
  ),
};
