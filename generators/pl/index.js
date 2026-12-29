const wiktionary = require("wiktionary");

async function getData ()
{
    const wiktionaryEntry = await wiktionary('Indeks:Polski - Imiona', 'pl');
    return wiktionaryEntry.html
        .match(/<li>\w*( – [\w, ]*)?<\/li>/g)
        .map(li => li.replace(/<\/?li>/g, ''))
        .map(line => line.split(/ – |, /))
        .map(names => [...new Set(names)]);
}

module.exports = getData;
