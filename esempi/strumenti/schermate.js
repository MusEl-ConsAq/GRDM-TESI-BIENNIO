/* Fotografa il laboratorio e PGE-ui con Chromium. Lo lancia schermate.py, che
 * avvia i due server e passa tutto nell'ambiente:
 *   PLAYWRIGHT  il modulo `playwright`      CLONE     il clone di mare-nostrum
 *   LAB, UI     gli indirizzi dei server    USCITA    dove vanno i ritagli */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT);
const { LAB, UI, CLONE, USCITA } = process.env;
const STREAM = "stream2";
const MINUTI = 60 * 1000;

const file = (nome) => path.join(USCITA, nome + ".png");

/* Una schermata non deve contenere percorsi del computer né avvisi. */
async function pulita(pagina, zona) {
  const testo = await pagina.locator(zona).innerText();
  for (const vietato of [CLONE, "/Users/", "/private/", "/tmp/", "Diagnostic", "never rendered", "stale"]) {
    if (testo.includes(vietato)) throw new Error(`nella schermata si leggerebbe «${vietato}»`);
  }
}

async function laboratorio(browser) {
  const p = await browser.newPage({ viewport: { width: 1300, height: 1300 }, deviceScaleFactor: 3 });
  // Chromium non decodifica l'AIFF: gli si dà lo stesso audio in WAV.
  await p.route(/\.aif(\?|$)/, async (richiesta) => {
    const risposta = await richiesta.fetch();
    const aif = path.join(USCITA, "ascolto.aif"), wav = path.join(USCITA, "ascolto.wav");
    fs.writeFileSync(aif, await risposta.body());
    execFileSync("sox", [aif, wav]);
    await richiesta.fulfill({ status: 200, contentType: "audio/wav", body: fs.readFileSync(wav) });
  });
  await p.goto(LAB);
  await p.waitForFunction((s) => document.getElementById("fFile").textContent.includes(s), STREAM + ".yml");
  await p.click("#labRender");
  await p.waitForFunction(() => / colonne$/.test(document.getElementById("status").textContent.trim()),
                          null, { timeout: 5 * MINUTI });
  await p.evaluate((clone) => {
    document.querySelectorAll("audio").forEach((a) => a.pause());
    const info = document.getElementById("labInfo");
    info.textContent = info.textContent.replace(clone + "/", "");   // il percorso, dalla radice del repository
  }, CLONE);
  await p.locator("#res button", { hasText: /^2048$/ }).click();
  await p.waitForTimeout(1500);
  await pulita(p, "body");

  // A sinistra i comandi, fino all'elenco dei breakpoint.
  const sinistra = await p.locator("#left").boundingBox();
  const elenco = await p.locator("#labYaml").boundingBox();
  await p.screenshot({ path: file("lab_comandi"),
    clip: { x: 0, y: 12, width: sinistra.width, height: elenco.y + elenco.height } });
  // A destra le viste: se ne tengono tre, con le loro legende.
  for (const [nome, id] of [["sonogramma", "#specView"], ["inviluppi", "#envView"],
                            ["inviluppi_legenda", "#envLeg"], ["grani", "#graniRow"],
                            ["grani_legenda", "#graniLeg"]]) {
    await p.locator(id).screenshot({ path: file("lab_" + nome) });
  }
  await p.close();
}

/* Un giro di rotella sulla timeline. L'evento si costruisce qui, perche' quello
 * di Playwright cambia ampiezza con la densita' dello schermo. */
async function rotella(p, deltaY, shiftKey = false) {
  await p.evaluate(([deltaY, shiftKey]) => {
    const corpo = document.querySelector(".lanes-body");
    corpo.dispatchEvent(new WheelEvent("wheel", { deltaY, shiftKey, bubbles: true, cancelable: true,
      clientX: corpo.getBoundingClientRect().left }));
  }, [deltaY, shiftKey]);
  await p.waitForTimeout(200);
}

/* Porta la timeline a mostrare `secondi` in tutta la larghezza. Un passo di
 * rotella moltiplica lo zoom per exp(-deltaY * 0,0008). */
async function mostra(p, secondi, durata) {
  const misure = await p.evaluate(() => {
    const clip = [...document.querySelectorAll(".clip")].find((c) => c.innerText.startsWith("stream2 "));
    return { clip: clip.getBoundingClientRect().width, corpo: document.querySelector(".lanes-body").clientWidth };
  });
  const attuale = misure.clip / durata, voluto = misure.corpo / secondi;
  await rotella(p, -Math.log(voluto / attuale) / 0.0008);
  await p.evaluate(() => { document.querySelector(".lanes-body").scrollLeft = 0; });
  await p.waitForTimeout(3000);            // le forme d'onda si ridisegnano
}

async function editor(browser) {
  const p = await browser.newPage({ viewport: { width: 940, height: 860 }, deviceScaleFactor: 3 });
  await p.goto(UI);
  await p.waitForSelector(".clip");
  await p.getByText("Render", { exact: true }).first().click();
  await p.waitForFunction(() => /✓ \d+ stems · all fresh/.test(document.body.innerText), null, { timeout: 25 * MINUTI });
  await p.reload();                        // toglie gli avvisi e carica gli stem
  await p.waitForSelector(".clip");
  await p.waitForTimeout(6000);
  const durata = await p.evaluate(async (s) => {
    const clip = [...document.querySelectorAll(".clip")].find((c) => c.innerText.startsWith(s + " "));
    return clip.getBoundingClientRect().width / 36;      // 36 px/s e' lo zoom di partenza
  }, STREAM);
  const totale = await p.evaluate(() => Number(/([\d.]+)s · \d+ bpm/.exec(document.body.innerText)[1]));
  await p.keyboard.press("Meta+.");        // chiude l'elenco dei campioni
  await p.keyboard.press("o");             // e il pannello degli inviluppi
  for (let i = 0; i < 4; i++) await rotella(p, 100, true);   // tracce piu' basse, per vederle tutte
  await mostra(p, totale * 1.01, durata);
  await p.mouse.move(600, 20);
  await pulita(p, "body");
  await p.screenshot({ path: file("ui_timeline") });

  await p.locator(".clip", { hasText: STREAM + " ·" }).click({ position: { x: 30, y: 20 } });
  await p.keyboard.press("z");             // il cursore torna a zero
  await p.keyboard.press("o");
  await p.setViewportSize({ width: 940, height: 660 });
  await p.waitForTimeout(600);
  await mostra(p, durata * 1.02, durata);
  await p.mouse.move(600, 20);
  await p.waitForTimeout(1000);
  await pulita(p, "body");
  await p.screenshot({ path: file("ui_inviluppi") });
  await p.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    await laboratorio(browser);
    await editor(browser);
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
