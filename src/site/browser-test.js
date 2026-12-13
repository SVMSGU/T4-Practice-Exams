const { chromium } = require("playwright");
const PAGES = [["module-1.html", "m1", 60], ["module-2.html", "m2", 60], ["module-3.html", "m3", 60], ["module-4.html", "m4", 60], ["final.html", "final", 100]];
let bad = 0;
const fail = (m) => { bad++; console.log("FAIL", m); };
(async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  for (const scheme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme });
    await ctx.route(/^https?:|^\/\//, (r) => r.abort());
    await ctx.addInitScript(() => { window.__ev = []; window.goatcounter = { count: (o) => window.__ev.push(o.path) }; window.alert = () => {}; window.confirm = () => true; });
    const page = await ctx.newPage();
    const errs = []; page.on("pageerror", (e) => errs.push(e.message));
    // index
    await page.goto("file:///home/claude/t4site/index.html");
    const links = await page.$$eval("a.exam", (as) => as.map((a) => a.getAttribute("href")));
    if (links.join() !== "module-1.html,module-2.html,module-3.html,module-4.html,final.html") fail("index links " + links);
    if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) fail("index overflow " + scheme);
    if (scheme === "light") await page.screenshot({ path: "/tmp/t4shots/index.png", fullPage: true });
    for (const [file, id, n] of PAGES) {
      await page.goto("file:///home/claude/t4site/" + file);
      await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
      await page.reload();
      const h2 = await page.textContent("h2");
      if (h2 !== "Before you start") fail(file + " first screen " + h2);
      if (!(await page.isDisabled("#cont"))) fail(file + " continue enabled before checkbox");
      if (await page.isVisible("#timerBox")) fail(file + " timer visible on disclaimer");
      if (scheme === "light" && id === "m3") await page.screenshot({ path: "/tmp/t4shots/disclaimer.png", fullPage: true });
      await page.check("#agree");
      await page.click("#cont");
      await page.click("#begin");
      const timer = await page.textContent("#timer");
      const mins = id === "final" ? "120:00" : "90:00";
      if (timer !== mins && timer !== (id === "final" ? "119:59" : "89:59")) fail(file + " timer " + timer);
      // answer: correct for first half of questions, option 0 otherwise via data
      const QS = await page.evaluate(() => QS.map((q) => q.correct));
      for (let i = 0; i < n; i++) {
        const pick = i < n * 0.6 ? QS[i] : (QS[i] + 1) % 5;
        await page.click(`[data-opt="${pick}"]`);
        if (i === 2) await page.click("#flag");
        if (i === 3 && scheme === "light" && id === "m3") await page.screenshot({ path: "/tmp/t4shots/question.png", fullPage: true });
        if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) fail(file + " overflow q" + i);
        if (i < n - 1) await page.click("#next");
      }
      await page.click("#sub2");
      await page.click("#confirmSubmit");
      const big = await page.textContent(".big");
      const exp = Math.round(n * 0.6);
      if (!big.startsWith(exp + " / " + n)) fail(file + " score " + big);
      const weekRows = await page.$$eval("h3", (hs) => hs.map((h) => h.textContent));
      if (!weekRows.includes("Score by week") || !weekRows.includes("Score by lecture")) fail(file + " sections " + weekRows);
      if (id === "final" && !["Score by module", "Score by discipline", "Score by species", "Cross-module questions"].every((t) => weekRows.includes(t))) fail("final sections");
      if (id !== "final" && weekRows.some((t) => /discipline|species/i.test(t))) fail(file + " has disc/species");
      const tips = await page.$$eval("tr.tip", (t) => t.length);
      const lowWeeks = await page.$$eval("tr.low", (t) => t.length);
      if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) fail(file + " results overflow");
      if (scheme === "light" && (id === "m3" || id === "final")) await page.screenshot({ path: `/tmp/t4shots/results-${id}.png`, fullPage: true });
      await page.click("#revMiss");
      const misses = await page.evaluate(() => missed().length);
      if (misses !== n - exp) fail(file + " missed " + misses);
      const why = await page.$$eval(".why", (w) => w.length), pick = await page.$$eval(".pick", (w) => w.length);
      if (why !== 1 || pick !== 1) fail(file + " review blocks");
      if (scheme === "light" && id === "m3") await page.screenshot({ path: "/tmp/t4shots/review.png", fullPage: true });
      if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) fail(file + " review overflow");
      await page.uncheck("#mo");
      const ev = await page.evaluate(() => window.__ev);
      const band = exp / n * 100 >= 85 ? "85-up" : exp / n * 100 >= 70 ? "70-84" : exp / n * 100 >= 50 ? "50-69" : "under-50";
      const want = [id + "-disclaimer-ok", id + "-start", id + "-submit", id + "-score-" + band];
      if (JSON.stringify(ev) !== JSON.stringify(want)) fail(file + " events " + JSON.stringify(ev));
      // reload: disclaimer again, then resume shows last results
      await page.reload(); await page.check("#agree"); await page.click("#cont");
      const resumeTxt = await page.textContent("#resume").catch(() => null);
      if (resumeTxt !== "See last results") fail(file + " resume " + resumeTxt);
      console.log(scheme, file, "score", big.trim(), "low-week rows", lowWeeks, "tips", tips, "events", ev.join(" "));
    }
    if (errs.length) fail("page errors " + errs.join(" | "));
    await ctx.close();
  }
  await browser.close();
  console.log(bad ? "BROWSER FAILURES " + bad : "BROWSER CHECKS PASS");
})();
