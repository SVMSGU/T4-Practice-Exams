const { bank } = require("./bank.js");
const { order, pos } = require("./order.json");
const qs = order.map((bi, i) => {
  const q = bank[bi], p = pos[i];
  const idx = [1, 2, 3, 4]; idx.splice(p, 0, 0);
  const wrong = {}; idx.forEach((o, n) => { if (o) wrong[n] = q.wrong[o - 1]; });
  return { ...q, key: bi, options: idx.map((o) => q.options[o]), correct: p, wrong };
});
module.exports = { qs };
