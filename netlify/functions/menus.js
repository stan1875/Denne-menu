const RESTAURANTS = [
  // TOP — Praha 7
  { id: 'phillscorner', name: "Phill's Corner", url: 'https://www.phillscorner.cz/menu/', city: 'praha7', tier: 'top', type: 'webnode', phone: '+420731836988' },
  { id: 'ctyrka',       name: 'Čtyrka',         url: 'https://www.ctyr-ka.cz',           city: 'praha7', tier: 'top', type: 'webnode', phone: '+420736644881' },
  { id: 'vnitroblock',  name: 'Vnitroblock',     url: 'https://www.vnitroblock.cz/obedove-menu', city: 'praha7', tier: 'top', type: 'link', phone: '+420732373069' },
  { id: 'mexicka',      name: 'Mexická',          url: 'https://www.mexickaholesovice.cz/menu/', city: 'praha7', tier: 'top', type: 'link', phone: '+420241952157' },
  // OSTATNI — Praha 7
  { id: 'kolkovna',    name: 'Kolkovna',      url: 'https://argentinska.kolkovna.cz/#poledni-menu',                          city: 'praha7', tier: 'ostatni', type: 'kolkovna', phone: '+420277008884' },
  { id: 'podparou',    name: 'Pod Párou',     url: 'https://podparou.eu/denni-menu/',                                        city: 'praha7', tier: 'ostatni', type: 'podparou', phone: '+420771155446' },
  { id: 'homekitchen', name: 'Home Kitchen',  url: 'https://home-kitchen.cz',                                               city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420605263812' },
  { id: 'uholise',     name: 'U Holíše',      url: 'https://www.restauraceuholise.cz/denni-menu',                           city: 'praha7', tier: 'ostatni', type: 'uholise',  phone: '+420724100440' },
  { id: 'osada',       name: 'Osada',         url: 'https://osada.choiceqr.com/section:odpoledni-nabidka/odpoledni-nabidka', city: 'praha7', tier: 'ostatni', type: 'link',    phone: '+420777509973' },
  { id: 'puglia',      name: 'Puglia',        url: 'https://www.czechotel.com/puglia-menu/',                                city: 'praha7', tier: 'ostatni', type: 'puglia',   phone: '+420725067949' },
  { id: 'marinemare',  name: 'Marinemare',    url: 'https://www.instagram.com/marine.mare/',                                city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420773654573' },
  { id: 'polepsovna',  name: 'Polepšovna',    url: 'https://www.pivnicepolepsovna.cz/menu',                                 city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420777700208' },
  { id: 'sko',         name: 'Sko',           url: 'https://sko.ambi.cz/menu',                                              city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420733744866' },
  { id: 'ema',         name: 'EMA',           url: 'https://www.emaespressobar.cz/komunardu-praha-7',                       city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420739797767' },
  { id: 'eatery',      name: 'The Eatery',    url: 'https://www.theeatery.cz/cz/#/',                                        city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420603945236' },
  { id: 'futfack',     name: 'FutFack',       url: 'https://jankovcova.ftfck.cz/section:dishes-drinks/main',               city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420605493123' },
  { id: 'pru58',       name: 'Pru58',         url: 'https://pru58.cz/obed/',                                                city: 'praha7', tier: 'ostatni', type: 'link',     phone: '+420606980612' },
  // TOP — Martin
  { id: 'pasaz',        name: 'Pasáž',         url: 'https://pasazmt.sk/denne-menu/',              city: 'martin', tier: 'top',     type: 'link',    phone: '+421917501501' },
  { id: 'ceskahospoda', name: 'Česká hospoda', url: 'https://ceska-hospoda.sk/denne-menu/',        city: 'martin', tier: 'top',     type: 'link',    phone: '+421917987500' },
  { id: 'kesta',        name: 'Kesta',          url: 'https://www.kesta.sk',                        city: 'martin', tier: 'top',     type: 'link',    phone: '+421910544159' },
  // OSTATNI — Martin
  { id: 'ujakuba',     name: 'U Jakuba',       url: 'https://hostinecujakuba.sk/denne-menu/',      city: 'martin', tier: 'ostatni', type: 'ujakuba',      phone: '+421918111010' },
  { id: 'martinn',     name: 'MartINN',        url: 'https://www.penzionmartinn.sk/denne-menu/',   city: 'martin', tier: 'ostatni', type: 'link',         phone: '+421917941500' },
  { id: 'bistromex',   name: 'BistroMEX',      url: 'https://bistromex.sk/',                       city: 'martin', tier: 'ostatni', type: 'link',         phone: '+421907800701' },
  { id: 'megusta',     name: 'meGusta',         url: 'https://megusta.sk/#denne-menu',              city: 'martin', tier: 'ostatni', type: 'link',         phone: '' },
  { id: 'laviebel',   name: 'La Vie Bel',      url: 'https://www.laviebel.sk/restauracja/la-vie-bel', city: 'martin', tier: 'ostatni', type: 'restaumatic', phone: '+421948789052' },
  { id: 'insomnia',   name: 'Insomnia',         url: 'https://www.obedujte.sk/prevadzka/insomnia-martin/', city: 'martin', tier: 'ostatni', type: 'link', phone: '+421914222600' },
  { id: 'hotelturiec', name: 'Hotel Turiec',   url: 'https://www.obedujte.sk/prevadzka/hotel-turiec/', city: 'martin', tier: 'ostatni', type: 'link',    phone: '+421434012077' },
]

function htmlToLines(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function stripHtml(html) {
  return htmlToLines(html).replace(/\s{2,}/g, ' ')
}

function extractWebnode(html) {
  const text = htmlToLines(html)
  const start = text.search(/Polévka|polévka/)
  if (start === -1) return null
  const enders = ['Snídaně', 'Na čepu', 'Breakfast', 'Předkrmy', 'Saláty', 'Sendviče', '© 20', 'Košík']
  let end = start + 2000
  for (const e of enders) {
    const pos = text.indexOf(e, start + 60)
    if (pos > 0 && pos < end) end = pos
  }
  return text.slice(start, end)
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 2 && l.length < 220)
    .slice(0, 12)
}

function extractPodParou(html) {
  const items = []
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi
  let match
  while ((match = liRegex.exec(html)) !== null) {
    const text = stripHtml(match[1]).trim().replace(/\s+/g, ' ')
    if (text.match(/\d+,-/) && text.length > 15 && text.length < 250) {
      items.push(text)
    }
  }
  return items.length > 0 ? items.slice(0, 12) : null
}

function extractKolkovna(html) {
  const text = htmlToLines(html)
  const start = text.search(/Polévka|polévka/)
  if (start === -1) return null
  const enders = ['Dezerty', 'Nápoje', 'Drinks', 'Na čepu', 'Rezervace', '© 20']
  let end = start + 2000
  for (const e of enders) {
    const pos = text.indexOf(e, start + 60)
    if (pos > 0 && pos < end) end = pos
  }
  return text.slice(start, end)
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 2 && l.length < 220)
    .slice(0, 14)
}

// U Holíše — Joomla, daily menu. Allergen icon alt texts become separate lines (e.g. "1a Obiloviny...", "7 Mléko")
// — these must be filtered out; keep price lines like "49 Kč", "195 Kč"
function extractUholise(html) {
  const text = htmlToLines(html)
  const start = text.search(/POLÉVKA|Polévka|polévka/)
  if (start === -1) return null
  const enders = ['DEZERT', 'Dezert', 'NÁPOJ', 'Nápoje', 'Rezervace', '© 20', 'Kontakt']
  let end = start + 2500
  for (const e of enders) {
    const pos = text.indexOf(e, start + 50)
    if (pos > 0 && pos < end) end = pos
  }
  return text.slice(start, end)
    .split('\n')
    .map(l => l.trim())
    .filter(l => {
      if (l.length < 2 || l.length > 220) return false
      // Skip allergen lines: start with digit(s) + optional lowercase letter + space (but keep "49 Kč" prices)
      if (/^\d+[a-z]?\s+/.test(l) && !l.includes('Kč')) return false
      // Skip weight/volume only lines
      if (/^\d[\d,/]*\s*(g|l|kg|ml)\s*$/.test(l)) return false
      return true
    })
    .slice(0, 16)
}

// Puglia — WordPress, full week Mon–Fri; find today's section by Czech day name
function extractPuglia(html) {
  const text = htmlToLines(html)
  const czechDays = ['Neděle', 'Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota']
  const todayName = czechDays[new Date().getDay()]
  const start = text.indexOf(todayName)
  if (start === -1) return null
  let end = start + 1500
  for (const d of czechDays) {
    if (d === todayName) continue
    const pos = text.indexOf(d, start + 10)
    if (pos > 0 && pos < end) end = pos
  }
  return text.slice(start, end)
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 2 && l.length < 220)
    .slice(0, 10)
}

// Idylika/meGusta CMS — Pasáž, Česká hospoda, MartINN, BistroMEX
// Today's section is marked with "Dnes" (standalone or in heading "Dnes štvrtok...")
function extractIdylika(html) {
  const text = htmlToLines(html)
  const dnesIdx = text.search(/\bDnes\b/)
  if (dnesIdx === -1) return null

  // Find end: next day name after a newline (handles both upper and lower case Slovak day names)
  const after = text.slice(dnesIdx + 4)
  const nextDayMatch = after.search(/\n(Pondelok|pondelok|Utorok|utorok|Streda|streda|Štvrtok|štvrtok|Piatok|piatok|Sobota|sobota|Nedeľa|nedeľa)[\s\n]/)
  const end = (nextDayMatch > 50) ? dnesIdx + 4 + nextDayMatch : dnesIdx + 2500

  return text.slice(dnesIdx, end)
    .split('\n')
    .map(l => l.trim())
    .filter(l => {
      if (l.length < 5 || l.length > 220) return false
      // Skip "Dnes" and "Dnes štvrtok..." headings
      if (/^Dnes/.test(l)) return false
      // Skip day headings like "Štvrtok 3. decembra"
      if (/^(Pondelok|Utorok|Streda|Štvrtok|Piatok|Sobota|Nedeľa|pondelok|utorok|streda|štvrtok|piatok|sobota|nedeľa)\s+\d/.test(l)) return false
      // Skip section labels
      if (/^(Polievky|Polievka|Hlavné jedlá|Špeciálne menu|Špeciálne jedlá|Menu)$/.test(l)) return false
      // Skip "Vypredané", "Celý týždeň"
      if (/^Vypredané$|^Celý týždeň$/.test(l)) return false
      // Skip standalone numbers (item numbers)
      if (/^\d+$/.test(l)) return false
      // Skip allergen lines
      if (/^Alergìn\s+\d+$|^Alergény:\s*[\d,\s]+$/.test(l)) return false
      // Skip weight-only lines like "0,25 l" or "120/80/200 g"
      if (/^\d[\d,]*\s+l$|^\d+\/[\d/]+\s*g$/.test(l)) return false
      return true
    })
    .slice(0, 14)
}

// U Jakuba — WordPress, full weekly menu (all days at once); extract today's soup + all main courses
function extractUjakuba(html) {
  const text = htmlToLines(html)
  const menuStart = text.search(/Denné menu/)
  if (menuStart === -1) return null
  const enders = ['OBJEDNAŤ ONLINE', 'Objednávaj online', 'Rovzoz jedla', '© 20']
  let menuEnd = menuStart + 3000
  for (const e of enders) {
    const pos = text.indexOf(e, menuStart + 100)
    if (pos > 0 && pos < menuEnd) menuEnd = pos
  }

  const section = text.slice(menuStart, menuEnd)
  const lines = section.split('\n').map(l => l.trim()).filter(l => l)
  const slovakDays = ['Nedeľa', 'Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok', 'Sobota']
  const todayDay = slovakDays[new Date().getDay()]

  const result = []
  for (const line of lines) {
    if (/^Denné menu$|^OBJEDNAŤ|^Polievky \(/.test(line)) continue
    // Soup line: "Pondelok: X (a) // Utorok: Y // ..."
    if (/Pondelok:|Utorok:|Streda:|Štvrtok:|Piatok:/.test(line)) {
      const pattern = new RegExp(todayDay + ':\\s*([^(]+?)(?:\\s*\\(|\\s*\\/\\/|$)')
      const m = line.match(pattern)
      if (m) result.push('Polievka: ' + m[1].trim())
      continue
    }
    // Numbered main dishes: "1. Pizza Piccante Sandwich..."
    if (/^\d+\.\s+/.test(line) && line.length > 15 && line.length < 220) {
      result.push(line)
    }
  }
  return result.length > 0 ? result.slice(0, 12) : null
}

// La Vie Bel — Restaumatic platform; daily menu by Slovak day name
// Section heading: "Obedové menu - Štvrtok"
function extractRestaumatic(html) {
  const text = htmlToLines(html)
  const slovakDays = ['Nedeľa', 'Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok', 'Sobota']
  const todayName = slovakDays[new Date().getDay()]
  const marker = 'Obedové menu - ' + todayName
  const start = text.indexOf(marker)
  if (start === -1) return null
  // End at the next "Obedové menu" section
  const nextSection = text.indexOf('Obedové menu', start + marker.length + 10)
  const end = nextSection > start ? nextSection : start + 2000
  return text.slice(start, end)
    .split('\n')
    .map(l => l.trim())
    .filter(l => {
      if (l.length < 2 || l.length > 220) return false
      // Skip allergen lines (digit + optional letter + space + uppercase), but keep prices with €
      if (/^\d+[a-z]?\s+[A-ZÁČĎÉĚÍŇÓŘŠE�ÚŮÝŽ]/.test(l) && !l.includes('€')) return false
      if (/^Alerg/.test(l)) return false
      if (/^\d[\d,/]*\s*(g|l|kg|ml|ks)\s*$/.test(l)) return false
      return true
    })
    .slice(0, 12)
}

async function fetchSite(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' },
    signal: AbortSignal.timeout(7000),
  })
  return res.text()
}

exports.handler = async function () {
  const scrapable = RESTAURANTS.filter(r =>
    ['webnode', 'podparou', 'kolkovna', 'uholise', 'puglia', 'ujakuba', 'restaumatic'].includes(r.type)
  )

  const scraped = await Promise.allSettled(
    scrapable.map(async (r) => {
      const html = await fetchSite(r.url)
      let menu = null
      if (r.type === 'webnode')      menu = extractWebnode(html)
      if (r.type === 'podparou')     menu = extractPodParou(html)
      if (r.type === 'kolkovna')     menu = extractKolkovna(html)
      if (r.type === 'uholise')      menu = extractUholise(html)
      if (r.type === 'puglia')       menu = extractPuglia(html)
      if (r.type === 'ujakuba')      menu = extractUjakuba(html)
      if (r.type === 'restaumatic')  menu = extractRestaumatic(html)
      return { id: r.id, menu }
    })
  )

  const menuMap = {}
  scraped.forEach((result) => {
    if (result.status === 'fulfilled' && result.value.menu) {
      menuMap[result.value.id] = result.value.menu
    }
  })

  const data = RESTAURANTS.map(r => ({ ...r, menu: menuMap[r.id] || null }))

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    body: JSON.stringify(data),
  }
}
