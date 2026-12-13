const bank = [1, 2, 3, 4].flatMap((m) => require("./q" + m + ".js"));
module.exports = { bank };
