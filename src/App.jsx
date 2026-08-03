import React, { useState, useEffect, useRef, useCallback } from 'react'

// ===========================================================================
// DATA
// ===========================================================================

const CITIES = [
  { id: 'starharbor', name: 'Star Harbor', unlockRep: 0 },
  { id: 'neonheights', name: 'Neon Heights', unlockRep: 120 },
  { id: 'oldport', name: 'Old Port Colony', unlockRep: 300 },
  { id: 'sunspire', name: 'Sunspire Valley', unlockRep: 550 },
  { id: 'riverside', name: 'Riverside Junction', unlockRep: 850 },
  { id: 'crownpoint', name: 'Crown Point', unlockRep: 1200 },
]

const GENRES = ['Action', 'Drama', 'Comedy', 'Horror', 'Romance', 'Sci-Fi']

const LOCATIONS = [
  { id: 'sh-backlot', name: 'Backlot Studio Streets', cityId: 'starharbor', costPerTick: 9000, genre: 'Comedy' },
  { id: 'sh-docks', name: 'Harbor Docks', cityId: 'starharbor', costPerTick: 11000, genre: 'Action' },
  { id: 'nh-skyline', name: 'Neon Skyline Rooftops', cityId: 'neonheights', costPerTick: 16000, genre: 'Sci-Fi' },
  { id: 'nh-cathedral', name: 'Old Cathedral Quarter', cityId: 'neonheights', costPerTick: 14000, genre: 'Horror' },
  { id: 'op-oldtown', name: 'Colonial Old Town', cityId: 'oldport', costPerTick: 15000, genre: 'Drama' },
  { id: 'op-pier', name: 'Fog Pier', cityId: 'oldport', costPerTick: 13000, genre: 'Horror' },
  { id: 'ss-mesa', name: 'Desert Mesa', cityId: 'sunspire', costPerTick: 21000, genre: 'Action' },
  { id: 'ss-vineyard', name: 'Vineyard Hills', cityId: 'sunspire', costPerTick: 18000, genre: 'Romance' },
  { id: 'rj-market', name: 'River Market', cityId: 'riverside', costPerTick: 19000, genre: 'Comedy' },
  { id: 'rj-factory', name: 'Abandoned Factory', cityId: 'riverside', costPerTick: 20000, genre: 'Horror' },
  { id: 'cp-palace', name: 'Royal Palace Set', cityId: 'crownpoint', costPerTick: 27000, genre: 'Romance' },
  { id: 'cp-dome', name: 'Space Dome Facility', cityId: 'crownpoint', costPerTick: 30000, genre: 'Sci-Fi' },
]

const PLOTS = [
  { id: 'p-heist', name: 'The Midnight Heist', genre: 'Action', appeal: 7, rightsCost: 20000 },
  { id: 'p-lastwar', name: 'Last War Standing', genre: 'Action', appeal: 8, rightsCost: 35000 },
  { id: 'p-motherhouse', name: 'Mother\u2019s House', genre: 'Drama', appeal: 6, rightsCost: 15000 },
  { id: 'p-quietgrief', name: 'A Quiet Grief', genre: 'Drama', appeal: 8, rightsCost: 28000 },
  { id: 'p-wedcrash', name: 'Wedding Crashers Inc.', genre: 'Comedy', appeal: 7, rightsCost: 18000 },
  { id: 'p-officefools', name: 'Office of Fools', genre: 'Comedy', appeal: 6, rightsCost: 12000 },
  { id: 'p-hollowhome', name: 'The Hollow Home', genre: 'Horror', appeal: 7, rightsCost: 16000 },
  { id: 'p-nightcrawl', name: 'Nightcrawl', genre: 'Horror', appeal: 8, rightsCost: 26000 },
  { id: 'p-onelastdance', name: 'One Last Dance', genre: 'Romance', appeal: 6, rightsCost: 14000 },
  { id: 'p-lettersnotsent', name: 'Letters Never Sent', genre: 'Romance', appeal: 8, rightsCost: 24000 },
  { id: 'p-farhorizon', name: 'Far Horizon Protocol', genre: 'Sci-Fi', appeal: 8, rightsCost: 32000 },
  { id: 'p-lastcolony', name: 'The Last Colony', genre: 'Sci-Fi', appeal: 9, rightsCost: 45000 },
]

const WRITERS = [
  { id: 'w-junior', name: 'Talia Novak', skill: 3, fee: 18000 },
  { id: 'w-steady', name: 'Marcus Feld', skill: 5, fee: 32000 },
  { id: 'w-sharp', name: 'Renee Okafor', skill: 6, fee: 48000 },
  { id: 'w-veteran', name: 'Ismail Grant', skill: 8, fee: 72000 },
  { id: 'w-legend', name: 'Priya Deshmukh', skill: 9, fee: 95000 },
  { id: 'w-wildcard', name: 'Cole Ashby', skill: 7, fee: 55000 },
]

const DIRECTORS = [
  { id: 'd-newcomer', name: 'Sasha Wren', skill: 4, genre: 'Comedy', fee: 45000 },
  { id: 'd-actionman', name: 'Victor Kane', skill: 7, genre: 'Action', fee: 120000 },
  { id: 'd-dramatist', name: 'Elena Marsh', skill: 8, genre: 'Drama', fee: 150000 },
  { id: 'd-scarehouse', name: 'Ilya Volkov', skill: 6, genre: 'Horror', fee: 90000 },
  { id: 'd-romantic', name: 'Colette Vane', skill: 7, genre: 'Romance', fee: 110000 },
  { id: 'd-visionary', name: 'Amara Solis', skill: 9, genre: 'Sci-Fi', fee: 220000 },
]

const ACTORS = [
  { id: 'a-rookie1', name: 'Devon Ashworth', fame: 3, genre: 'Comedy', fee: 25000, scandalChance: 0.01 },
  { id: 'a-rookie2', name: 'Nina Castellan', fame: 3, genre: 'Drama', fee: 25000, scandalChance: 0.01 },
  { id: 'a-midtier1', name: 'Jared Bloom', fame: 5, genre: 'Action', fee: 90000, scandalChance: 0.02 },
  { id: 'a-midtier2', name: 'Lucia Ferran', fame: 5, genre: 'Romance', fee: 90000, scandalChance: 0.02 },
  { id: 'a-star1', name: 'Marcus Steele', fame: 7, genre: 'Action', fee: 220000, scandalChance: 0.04 },
  { id: 'a-star2', name: 'Odalys Reyes', fame: 7, genre: 'Horror', fee: 200000, scandalChance: 0.04 },
  { id: 'a-legend1', name: 'Corinne Ashby', fame: 9, genre: 'Drama', fee: 400000, scandalChance: 0.06 },
  { id: 'a-legend2', name: 'Theodore Wilkes', fame: 9, genre: 'Sci-Fi', fee: 420000, scandalChance: 0.06 },
  { id: 'a-comic1', name: 'Petra Lindqvist', fame: 6, genre: 'Comedy', fee: 150000, scandalChance: 0.03 },
  { id: 'a-icon1', name: 'Aurelio Vance', fame: 10, genre: 'Sci-Fi', fee: 550000, scandalChance: 0.07 },
]

const MUSIC_DIRECTORS = [
  { id: 'm-newcomer', name: 'Fenn Ariyoshi', skill: 4, fee: 12000 },
  { id: 'm-steady', name: 'Basil Thorne', skill: 6, fee: 22000 },
  { id: 'm-sharp', name: 'Ingrid Solberg', skill: 7, fee: 34000 },
  { id: 'm-legend', name: 'Rutger Cassin', skill: 9, fee: 58000 },
]

const BRANDS = [
  { id: 'b-fizz', name: 'Fizzcola', genre: 'Comedy', dealFee: 60000 },
  { id: 'b-motor', name: 'Velmar Motors', genre: 'Action', dealFee: 140000 },
  { id: 'b-tech', name: 'Cortex Devices', genre: 'Sci-Fi', dealFee: 180000 },
  { id: 'b-jewel', name: 'Aurelle Jewelers', genre: 'Romance', dealFee: 90000 },
  { id: 'b-outdoor', name: 'Ridgeline Outdoor', genre: 'Drama', dealFee: 70000 },
  { id: 'b-energy', name: 'Voltbite Energy', genre: 'Horror', dealFee: 80000 },
]

const BUDGET_TIERS = [
  { id: 'indie', name: 'Indie', shootTicks: 2, setCost: 90000, boxOfficeCeiling: 1300000, qualityCap: 1.0 },
  { id: 'studio', name: 'Studio', shootTicks: 4, setCost: 320000, boxOfficeCeiling: 5200000, qualityCap: 1.15 },
  { id: 'blockbuster', name: 'Blockbuster', shootTicks: 6, setCost: 950000, boxOfficeCeiling: 19000000, qualityCap: 1.3 },
]

const MARKETING_TIERS = [
  { id: 'none', name: 'None', cost: 0, awareness: 0 },
  { id: 'local', name: 'Local Buzz', cost: 60000, awareness: 20 },
  { id: 'national', name: 'National Push', cost: 180000, awareness: 45 },
  { id: 'global', name: 'Global Blitz', cost: 480000, awareness: 75 },
]

const EXECUTIVES = [
  { id: 'ex-prod-jr', dept: 'production', name: 'Hana Fitz', salary: 4000, desc: 'Trims one tick off every shoot.', value: 1 },
  { id: 'ex-prod-sr', dept: 'production', name: 'Warrick Lowe', salary: 9000, desc: 'Trims one tick off every shoot, tighter set discipline.', value: 1 },
  { id: 'ex-mkt-jr', dept: 'marketing', name: 'Suki Tanner', salary: 4500, desc: 'Marketing spend costs 20% less.', value: 0.2 },
  { id: 'ex-mkt-sr', dept: 'marketing', name: 'Dalton Reyes', salary: 10000, desc: 'Marketing spend costs 20% less, +10 awareness.', value: 0.2 },
  { id: 'ex-dist-jr', dept: 'distribution', name: 'Priya Anand', salary: 5000, desc: '+10 points revenue kept on release.', value: 0.10 },
  { id: 'ex-dist-sr', dept: 'distribution', name: 'Omar Al-Sayed', salary: 11000, desc: '+10 points revenue kept on release.', value: 0.10 },
  { id: 'ex-fin-jr', dept: 'finance', name: 'Greta Lindholm', salary: 4800, desc: 'Loan interest reduced by 30%.', value: 0.3 },
  { id: 'ex-fin-sr', dept: 'finance', name: 'Boyd Harrelson', salary: 10500, desc: 'Loan interest reduced by 30%, better limit.', value: 0.3 },
  { id: 'ex-cast-jr', dept: 'casting', name: 'Rosalind Pike-Anders', salary: 4200, desc: 'Actor fees reduced by 15%.', value: 0.15 },
  { id: 'ex-cast-sr', dept: 'casting', name: 'Tomas Herrero', salary: 9500, desc: 'Actor fees reduced by 15%, VIP casting access.', value: 0.15 },
]

const THEATRE_TEMPLATES = [
  { id: 't-starharbor', name: 'Star Harbor Grand Cinema', cityId: 'starharbor', cost: 600000, capacity: 900, ticketPrice: 12 },
  { id: 't-neonheights', name: 'Neon Heights IMAX Tower', cityId: 'neonheights', cost: 1400000, capacity: 1600, ticketPrice: 15 },
  { id: 't-oldport', name: 'Old Port Colony Playhouse', cityId: 'oldport', cost: 900000, capacity: 1100, ticketPrice: 11 },
  { id: 't-sunspire', name: 'Sunspire Desert Multiplex', cityId: 'sunspire', cost: 1800000, capacity: 2000, ticketPrice: 14 },
  { id: 't-riverside', name: 'Riverside Junction Palace', cityId: 'riverside', cost: 1600000, capacity: 1700, ticketPrice: 13 },
  { id: 't-crownpoint', name: 'Crown Point Royal Screens', cityId: 'crownpoint', cost: 2600000, capacity: 2400, ticketPrice: 17 },
]

const REAL_ESTATE_TEMPLATES = [
  { id: 're-sh-flat', name: 'Star Harbor Studio Flat', cityId: 'starharbor', cost: 220000, rentPerTick: 2600, collateralValue: 240000, kind: 'apartment' },
  { id: 're-sh-land', name: 'Star Harbor Backlot Land', cityId: 'starharbor', cost: 400000, rentPerTick: 0, collateralValue: 460000, kind: 'land' },
  { id: 're-nh-loft', name: 'Neon Heights Sky Loft', cityId: 'neonheights', cost: 520000, rentPerTick: 5200, collateralValue: 560000, kind: 'apartment' },
  { id: 're-op-house', name: 'Old Port Colony Townhouse', cityId: 'oldport', cost: 380000, rentPerTick: 3800, collateralValue: 400000, kind: 'apartment' },
  { id: 're-ss-ranch', name: 'Sunspire Valley Ranch Land', cityId: 'sunspire', cost: 650000, rentPerTick: 0, collateralValue: 720000, kind: 'land' },
  { id: 're-rj-complex', name: 'Riverside Junction Complex', cityId: 'riverside', cost: 700000, rentPerTick: 7200, collateralValue: 760000, kind: 'apartment' },
  { id: 're-cp-mansion', name: 'Crown Point Hillside Mansion', cityId: 'crownpoint', cost: 1500000, rentPerTick: 0, collateralValue: 1650000, kind: 'mansion' },
]

const UNDERWORLD_TEMPLATES = [
  { id: 'u-blackmarket', name: 'Ticket Black-Marketing Ring', cost: 180000, dirtyPerTick: 9000, heatPerTick: 3 },
  { id: 'u-shell', name: 'Shell Production Company Network', cost: 320000, dirtyPerTick: 16000, heatPerTick: 5 },
  { id: 'u-censor', name: 'Censor Board Bribery Line', cost: 260000, dirtyPerTick: 12000, heatPerTick: 6 },
]

const STOCKS = [
  { symbol: 'ORB', name: 'Orbital Pictures', type: 'studio', basePrice: 42, vol: 0.05, totalShares: 10000, mergeThreshold: 5100 },
  { symbol: 'GLM', name: 'Glimmer Bros. Studios', type: 'studio', basePrice: 65, vol: 0.045, totalShares: 10000, mergeThreshold: 5100 },
  { symbol: 'VRT', name: 'Vertex Motion Pictures', type: 'studio', basePrice: 30, vol: 0.06, totalShares: 10000, mergeThreshold: 5100 },
  { symbol: 'HLW', name: 'Hollow Light Studios', type: 'studio', basePrice: 24, vol: 0.065, totalShares: 10000, mergeThreshold: 5100 },
  { symbol: 'NTV', name: 'Nightview Broadcasting', type: 'channel', basePrice: 55, vol: 0.04, totalShares: 10000, mergeThreshold: 5100 },
  { symbol: 'PLX', name: 'Plexus Channel Group', type: 'channel', basePrice: 48, vol: 0.045, totalShares: 10000, mergeThreshold: 5100 },
  { symbol: 'STM', name: 'Streamora OTT', type: 'ott', basePrice: 70, vol: 0.055, totalShares: 10000, mergeThreshold: 5100 },
  { symbol: 'ADW', name: 'AdWorks Marketing Corp', type: 'marketing', basePrice: 20, vol: 0.05, totalShares: 10000, mergeThreshold: 5100 },
]

const TICK_MS = 4000
const SAVE_PREFIX = 'silverreel-save-'
const LAUNDER_FEE = 0.35
const OFFSHORE_DEPOSIT_FEE = 0.05
const OFFSHORE_WITHDRAW_FEE = 0.10
const BASE_LOAN_LIMIT = 800000
const LOAN_RATE_PER_TICK = 0.0018
const OTT_FOUND_COST = 2200000
const CHANNEL_FOUND_COST = 3000000
const MARKETING_CO_COST = 1300000
const RELEASE_TICKS_TOTAL = 5
const BOX_OFFICE_DECAY = [1, 0.75, 0.5, 0.32, 0.18]
const OTT_DECAY = [1, 0.85, 0.7, 0.55, 0.4]

// ===========================================================================
// HELPERS
// ===========================================================================

function fmt(n) {
  const sign = n < 0 ? '-' : ''
  n = Math.abs(Math.round(n))
  return sign + '$' + n.toLocaleString('en-US')
}

function fmtNum(n) {
  return Math.round(n).toLocaleString('en-US')
}

function byId(list, id) {
  return list.find((x) => x.id === id)
}

function pushLog(state, msg) {
  return [{ t: Date.now(), msg }, ...state.log].slice(0, 80)
}

function loadSave(username) {
  try {
    const raw = localStorage.getItem(SAVE_PREFIX + username)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
function writeSave(username, state) {
  try {
    localStorage.setItem(SAVE_PREFIX + username, JSON.stringify(state))
  } catch {
    /* ignore */
  }
}

let instanceCounter = 1
function nextInstanceId() {
  instanceCounter += 1
  return 'inst-' + instanceCounter + '-' + Date.now().toString(36)
}

function freshState(username) {
  const stockPrices = {}
  STOCKS.forEach((s) => (stockPrices[s.symbol] = s.basePrice))
  return {
    username,
    createdAt: Date.now(),
    cash: 2000000,
    dirtyCash: 0,
    offshore: 0,
    reputation: 0,
    heat: 0,
    loan: 0,
    movies: [],
    theatresOwned: [],
    properties: [],
    illegalOwned: [],
    executives: { production: null, marketing: null, distribution: null, finance: null, casting: null },
    ott: null,
    channelsOwned: 0,
    hasMarketingCo: false,
    playerStock: null,
    stockHoldings: {},
    stockPrices,
    acquired: [],
    marketHeat: 0,
    moviesReleasedCount: 0,
    log: [{ t: Date.now(), msg: 'Founded the studio with $2,000,000 in launch capital.' }],
  }
}

// ===========================================================================
// GAME LOGIC HELPERS
// ===========================================================================

function execValue(state, dept) {
  const id = state.executives[dept]
  if (!id) return 0
  const ex = byId(EXECUTIVES, id)
  return ex ? ex.value : 0
}

function loanRate(state) {
  return LOAN_RATE_PER_TICK * (1 - execValue(state, 'finance'))
}

function loanLimit(state) {
  const collateral = state.properties
    .filter((p) => p.collateral)
    .reduce((sum, p) => {
      const tpl = byId(REAL_ESTATE_TEMPLATES, p.templateId)
      return sum + (tpl ? tpl.collateralValue : 0)
    }, 0)
  return BASE_LOAN_LIMIT + state.reputation * 1500 + collateral * 0.6
}

function actorFee(state, actor) {
  return actor.fee * (1 - execValue(state, 'casting'))
}

function marketingCost(tier, state) {
  let discount = execValue(state, 'marketing')
  if (state.hasMarketingCo) discount += 0.1
  return Math.round(tier.cost * (1 - discount))
}

function computeBaseQuality({ writer, director, actors, musicDirector, plot, location, tier }) {
  const writerScore = writer.skill * 10
  const directorScore = director.skill * 10 * (director.genre === plot.genre ? 1.25 : 1)
  const avgFame = actors.reduce((s, a) => s + a.fame, 0) / actors.length
  const genreMatch = actors.some((a) => a.genre === plot.genre)
  const actorScore = avgFame * 10 * (genreMatch ? 1.15 : 1)
  const musicScore = musicDirector.skill * 10
  const locationBonus = location.genre === plot.genre ? 1.15 : 1
  const plotScore = plot.appeal * 10
  let q = (writerScore * 0.2 + directorScore * 0.25 + actorScore * 0.25 + musicScore * 0.1 + plotScore * 0.2) * locationBonus * tier.qualityCap
  return Math.max(1, Math.min(100, q))
}

function ownedTheatresInCity(state, cityId) {
  return state.theatresOwned.filter((t) => byId(THEATRE_TEMPLATES, t.templateId)?.cityId === cityId).length
}

// One tick of simulated time: advances every movie's stage, applies interest,
// stock drift, executive salaries, passive income, and random flavor events.
function advanceTick(prevState) {
  let state = { ...prevState }
  let cash = state.cash
  let log = state.log
  let reputation = state.reputation
  let heat = state.heat

  // --- executive salaries ---
  Object.values(state.executives).forEach((id) => {
    if (!id) return
    const ex = byId(EXECUTIVES, id)
    if (ex) cash -= ex.salary
  })

  // --- loan interest ---
  let loan = state.loan
  if (loan > 0) loan += loan * loanRate(state)

  // --- illegal ops ---
  let dirtyCash = state.dirtyCash
  state.illegalOwned.forEach((op) => {
    const tpl = byId(UNDERWORLD_TEMPLATES, op.templateId)
    if (!tpl) return
    dirtyCash += tpl.dirtyPerTick
    heat += tpl.heatPerTick
  })
  if (heat > 100 && Math.random() < 0.08) {
    const seized = Math.round(dirtyCash * 0.5)
    dirtyCash -= seized
    heat = Math.max(0, heat - 40)
    log = pushLog({ log }, `Regulators raided a shell operation and seized ${fmt(seized)} in dirty cash.`)
  }
  heat = Math.max(0, heat - 0.4)

  // --- market heat decay (rival competition transient) ---
  let marketHeat = Math.max(0, state.marketHeat * 0.7)

  // --- rival flavor events ---
  const rivalStudios = STOCKS.filter((s) => s.type === 'studio' && !state.acquired.includes(s.symbol))
  if (rivalStudios.length && Math.random() < 0.25) {
    const rival = rivalStudios[Math.floor(Math.random() * rivalStudios.length)]
    marketHeat = Math.min(1, marketHeat + 0.4)
    log = pushLog({ log }, `${rival.name} rushes a new release into theaters, crowding the box office this week.`)
  }
  if (Math.random() < 0.12) {
    const releasedMovies = state.movies.filter((m) => m.stage === 'released')
    if (releasedMovies.length) {
      const m = releasedMovies[Math.floor(Math.random() * releasedMovies.length)]
      const director = byId(DIRECTORS, m.directorId)
      const roles = [
        () => `${director?.name || 'The director'} does a press run for "${m.title}", talking up its ${m.genre.toLowerCase()} thrills.`,
      ]
      const actorIds = m.actorIds || []
      if (actorIds.length) {
        const a = byId(ACTORS, actorIds[Math.floor(Math.random() * actorIds.length)])
        if (a) roles.push(() => `${a.name} hits the late-night circuit to promote "${m.title}".`)
      }
      const music = byId(MUSIC_DIRECTORS, m.musicDirectorId)
      if (music) roles.push(() => `${music.name}'s score for "${m.title}" is trending on playlists.`)
      const pick = roles[Math.floor(Math.random() * roles.length)]
      log = pushLog({ log }, pick())
    }
  }

  // --- stock price drift ---
  const stockPrices = { ...state.stockPrices }
  STOCKS.forEach((s) => {
    const cur = stockPrices[s.symbol]
    const drift = (Math.random() - 0.48) * s.vol * cur
    stockPrices[s.symbol] = Math.max(1, cur + drift)
  })

  // --- merged/acquired rival passive income ---
  state.acquired.forEach((symbol) => {
    cash += 2200
  })

  // --- player stock drift (if public) ---
  let playerStock = state.playerStock
  if (playerStock) {
    const trend = (reputation / 20000) + (state.moviesReleasedCount * 0.002)
    const drift = (Math.random() - 0.45 + trend) * 0.05 * playerStock.price
    playerStock = { ...playerStock, price: Math.max(1, playerStock.price + drift) }
  }

  // --- ott platform ---
  let ott = state.ott
  if (ott) {
    const revenue = ott.subscribers * 0.02 * 0.6
    cash += revenue - 22000
    ott = { ...ott, subscribers: Math.max(0, ott.subscribers * 0.995) }
  }

  // --- marketing co passive contract income ---
  if (state.hasMarketingCo) {
    cash += 9000 * (1 + state.moviesReleasedCount * 0.05)
  }

  // --- theatres passive rental income (renting screens to rival films) ---
  if (state.theatresOwned.length) {
    state.theatresOwned.forEach((t) => {
      const tpl = byId(THEATRE_TEMPLATES, t.templateId)
      if (tpl) cash += tpl.capacity * 1.4
    })
  }

  // --- real estate rent ---
  state.properties.forEach((p) => {
    const tpl = byId(REAL_ESTATE_TEMPLATES, p.templateId)
    if (tpl) cash += tpl.rentPerTick
  })

  // --- movie pipeline progression ---
  const movies = state.movies.map((m) => ({ ...m }))
  movies.forEach((m) => {
    if (m.stage === 'production') {
      m.ticksLeft -= 1
      if (m.ticksLeft <= 0) {
        m.stage = 'post'
        m.postTicksLeft = 2
        log = pushLog({ log }, `Principal photography wraps on "${m.title}".`)
      }
    } else if (m.stage === 'post') {
      m.postTicksLeft -= 1
      if (m.postTicksLeft <= 0) {
        m.stage = 'ready'
        log = pushLog({ log }, `"${m.title}" is locked and ready for marketing & release.`)
      }
    } else if (m.stage === 'released') {
      const w = m.weekIndex
      const decay = BOX_OFFICE_DECAY[Math.min(w, BOX_OFFICE_DECAY.length - 1)]
      const ottDecay = OTT_DECAY[Math.min(w, OTT_DECAY.length - 1)]
      const tier = byId(BUDGET_TIERS, m.budgetTierId)
      const competitionFactor = 1 - marketHeat * 0.35
      const rand = 0.85 + Math.random() * 0.3
      let gross = 0
      let keepRate = 0.5
      const distExecBonus = execValue(state, 'distribution')
      if (m.distribution === 'theatrical' || m.distribution === 'hybrid') {
        const base = tier.boxOfficeCeiling * (m.audienceRating / 100) * decay * competitionFactor * rand
        const ownCity = ownedTheatresInCity(state, m.cityId) > 0
        keepRate = 0.5 + (ownCity ? 0.25 : 0) + distExecBonus
        gross += base * (m.distribution === 'hybrid' ? 0.65 : 1)
      }
      if (m.distribution === 'ott' || m.distribution === 'hybrid') {
        const base = tier.boxOfficeCeiling * 0.55 * (m.audienceRating / 100) * ottDecay * competitionFactor * rand
        const ottRate = ott ? 0.8 : 0.45
        keepRate = m.distribution === 'ott' ? ottRate + distExecBonus : (keepRate + ottRate) / 2 + distExecBonus
        gross += base * (m.distribution === 'hybrid' ? 0.55 : 1)
        if (ott) ott = { ...ott, subscribers: ott.subscribers + (w === 0 ? m.audienceRating * 400 : 0) }
      }
      const earned = gross * Math.min(0.95, keepRate)
      cash += earned
      m.boxOfficeTotal += gross
      m.cashEarned = (m.cashEarned || 0) + earned
      m.weekIndex += 1
      if (m.weekIndex >= m.releaseTicksTotal) {
        m.stage = 'library'
        reputation += Math.round(m.audienceRating / 2)
        log = pushLog({ log }, `"${m.title}" closes its theatrical run with ${fmt(m.boxOfficeTotal)} total gross and heads to the library.`)
      }
    } else if (m.stage === 'library') {
      const residual = (m.audienceRating / 100) * 4500 * (1 + state.channelsOwned * 0.5) * (state.hasMarketingCo ? 1.1 : 1)
      cash += residual
      m.cashEarned = (m.cashEarned || 0) + residual
    }
  })

  return {
    ...state,
    cash,
    dirtyCash,
    loan,
    heat,
    reputation,
    marketHeat,
    stockPrices,
    playerStock,
    ott,
    movies,
    log,
  }
}

// ===========================================================================
// LOGIN
// ===========================================================================

function LoginScreen({ onEnter }) {
  const [name, setName] = useState('')
  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-mark">{'\u2730'}</div>
        <h1>SILVER REEL</h1>
        <p className="login-sub">Every great studio starts with one script.</p>
        <input
          autoFocus
          placeholder="Enter your studio chief name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && name.trim() && onEnter(name.trim())}
        />
        <button className="btn-primary" disabled={!name.trim()} onClick={() => onEnter(name.trim())}>
          Enter the Lot
        </button>
        <p className="login-note">Your progress saves locally under this name on this device.</p>
      </div>
    </div>
  )
}

// ===========================================================================
// MAIN APP
// ===========================================================================

const MAIN_TABS = [
  { id: 'dashboard', name: 'Dashboard', cityScoped: false },
  { id: 'develop', name: 'Develop', cityScoped: true },
  { id: 'slate', name: 'Slate & Release', cityScoped: false },
  { id: 'theatres', name: 'Theatres', cityScoped: true },
  { id: 'media', name: 'Media Co.', cityScoped: false },
  { id: 'realestate', name: 'Real Estate', cityScoped: true },
  { id: 'bank', name: 'Bank', cityScoped: false },
  { id: 'exchange', name: 'Exchange', cityScoped: false },
  { id: 'underworld', name: 'Underworld', cityScoped: false },
  { id: 'executives', name: 'Executives', cityScoped: false },
]

export default function App() {
  const [username, setUsername] = useState(null)
  const [state, setState] = useState(null)
  const [tab, setTab] = useState('dashboard')
  const [cityId, setCityId] = useState('starharbor')
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    const saved = localStorage.getItem(SAVE_PREFIX + 'lastuser')
    if (saved) {
      const s = loadSave(saved)
      if (s) {
        setUsername(saved)
        setState(s)
      }
    }
  }, [])

  useEffect(() => {
    if (!state) return
    const id = setInterval(() => {
      setState((prev) => (prev ? advanceTick(prev) : prev))
    }, TICK_MS)
    return () => clearInterval(id)
  }, [!!state])

  useEffect(() => {
    if (username && state) writeSave(username, state)
  }, [username, state])

  function notify(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }

  function handleEnter(name) {
    const existing = loadSave(name)
    localStorage.setItem(SAVE_PREFIX + 'lastuser', name)
    setUsername(name)
    setState(existing || freshState(name))
  }

  function handleLogout() {
    localStorage.removeItem(SAVE_PREFIX + 'lastuser')
    setUsername(null)
    setState(null)
  }

  const update = useCallback((fn) => setState((prev) => (prev ? fn(prev) : prev)), [])

  // ---------------- Movie production ----------------

  function greenlightMovie(cfg) {
    update((prev) => {
      const plot = byId(PLOTS, cfg.plotId)
      const writer = byId(WRITERS, cfg.writerId)
      const director = byId(DIRECTORS, cfg.directorId)
      const actors = (cfg.actorIds || []).map((id) => byId(ACTORS, id)).filter(Boolean)
      const musicDirector = byId(MUSIC_DIRECTORS, cfg.musicDirectorId)
      const location = byId(LOCATIONS, cfg.locationId)
      const tier = byId(BUDGET_TIERS, cfg.tierId)
      if (!plot || !writer || !director || !actors.length || !musicDirector || !location || !tier) {
        notify('Fill in every role before greenlighting.')
        return prev
      }
      const actorFees = actors.reduce((s, a) => s + actorFee(prev, a), 0)
      const prodBonus = prev.executives.production ? 1 : 0
      const shootTicks = Math.max(1, tier.shootTicks - prodBonus)
      const upfront = writer.fee + director.fee + actorFees + musicDirector.fee + plot.rightsCost + tier.setCost + location.costPerTick * shootTicks
      if (prev.cash < upfront) {
        notify(`Not enough cash — need ${fmt(upfront)}.`)
        return prev
      }
      const baseQuality = computeBaseQuality({ writer, director, actors, musicDirector, plot, location, tier })
      const movie = {
        instanceId: nextInstanceId(),
        title: cfg.title?.trim() || plot.name,
        genre: plot.genre,
        plotId: plot.id,
        writerId: writer.id,
        directorId: director.id,
        actorIds: cfg.actorIds,
        musicDirectorId: musicDirector.id,
        cityId: location.cityId,
        locationId: location.id,
        budgetTierId: tier.id,
        stage: 'production',
        ticksLeft: shootTicks,
        postTicksLeft: 0,
        releaseTicksTotal: RELEASE_TICKS_TOTAL,
        weekIndex: 0,
        baseQuality,
        criticRating: null,
        audienceRating: null,
        distribution: null,
        marketingTierId: null,
        brandIds: [],
        marketingAwareness: 0,
        boxOfficeTotal: 0,
        cashEarned: 0,
      }
      notify(`Greenlit "${movie.title}"`)
      return {
        ...prev,
        cash: prev.cash - upfront,
        movies: [...prev.movies, movie],
        log: pushLog(prev, `Greenlit "${movie.title}" (${plot.genre}) — a ${tier.name} shoot at ${location.name}.`),
      }
    })
  }

  function releaseMovie(instanceId, opts) {
    update((prev) => {
      const movies = prev.movies.map((m) => ({ ...m }))
      const m = movies.find((x) => x.instanceId === instanceId)
      if (!m || m.stage !== 'ready') return prev
      const marketingTier = byId(MARKETING_TIERS, opts.marketingTierId) || MARKETING_TIERS[0]
      const cost = marketingCost(marketingTier, prev)
      if (prev.cash < cost) {
        notify(`Not enough cash for the ${marketingTier.name} campaign.`)
        return prev
      }
      let cash = prev.cash - cost
      let quality = m.baseQuality
      const brandIds = opts.brandIds || []
      let brandIncome = 0
      brandIds.forEach((bid) => {
        const b = byId(BRANDS, bid)
        if (!b) return
        brandIncome += b.dealFee
        if (b.genre !== m.genre) quality -= 4
      })
      cash += brandIncome
      const awareness = marketingTier.awareness + (prev.executives.marketing ? 10 : 0)
      const criticRating = Math.round(Math.max(1, Math.min(100, quality * (0.9 + Math.random() * 0.2))))
      const audienceRating = Math.round(Math.max(1, Math.min(100, (quality * 0.6 + awareness * 0.4) * (0.9 + Math.random() * 0.2))))
      m.distribution = opts.distribution
      m.marketingTierId = marketingTier.id
      m.brandIds = brandIds
      m.marketingAwareness = awareness
      m.criticRating = criticRating
      m.audienceRating = audienceRating
      m.stage = 'released'
      m.weekIndex = 0
      notify(`"${m.title}" is now in release!`)
      return {
        ...prev,
        cash,
        movies,
        moviesReleasedCount: prev.moviesReleasedCount + 1,
        log: pushLog(prev, `"${m.title}" releases via ${opts.distribution} — critics say ${criticRating}/100.`),
      }
    })
  }

  // ---------------- Theatres / Real Estate ----------------

  function buyTheatre(tpl) {
    update((prev) => {
      if (prev.cash < tpl.cost) { notify('Not enough cash.'); return prev }
      return {
        ...prev,
        cash: prev.cash - tpl.cost,
        theatresOwned: [...prev.theatresOwned, { instanceId: nextInstanceId(), templateId: tpl.id }],
        log: pushLog(prev, `Acquired ${tpl.name}.`),
      }
    })
  }

  function buyProperty(tpl) {
    update((prev) => {
      if (prev.cash < tpl.cost) { notify('Not enough cash.'); return prev }
      return {
        ...prev,
        cash: prev.cash - tpl.cost,
        properties: [...prev.properties, { instanceId: nextInstanceId(), templateId: tpl.id, collateral: false }],
        log: pushLog(prev, `Purchased ${tpl.name}.`),
      }
    })
  }

  function toggleCollateral(instanceId) {
    update((prev) => ({
      ...prev,
      properties: prev.properties.map((p) => (p.instanceId === instanceId ? { ...p, collateral: !p.collateral } : p)),
    }))
  }

  function sellProperty(instanceId, tpl) {
    update((prev) => ({
      ...prev,
      cash: prev.cash + tpl.cost * 0.85,
      properties: prev.properties.filter((p) => p.instanceId !== instanceId),
      log: pushLog(prev, `Sold ${tpl.name}.`),
    }))
  }

  // ---------------- Bank ----------------

  function takeLoan(amount) {
    update((prev) => {
      const limit = loanLimit(prev)
      if (prev.loan + amount > limit) { notify('That exceeds your loan limit.'); return prev }
      return { ...prev, cash: prev.cash + amount, loan: prev.loan + amount, log: pushLog(prev, `Borrowed ${fmt(amount)} from the bank.`) }
    })
  }
  function repayLoan(amount) {
    update((prev) => {
      const amt = Math.min(amount, prev.loan, prev.cash)
      if (amt <= 0) return prev
      return { ...prev, cash: prev.cash - amt, loan: prev.loan - amt, log: pushLog(prev, `Repaid ${fmt(amt)} on the loan.`) }
    })
  }

  // ---------------- Underworld ----------------

  function buyIllegal(tpl) {
    update((prev) => {
      if (prev.cash < tpl.cost) { notify('Not enough cash.'); return prev }
      return {
        ...prev,
        cash: prev.cash - tpl.cost,
        illegalOwned: [...prev.illegalOwned, { instanceId: nextInstanceId(), templateId: tpl.id }],
        log: pushLog(prev, `Set up a ${tpl.name}.`),
      }
    })
  }
  function launder(amount) {
    update((prev) => {
      const amt = Math.min(amount, prev.dirtyCash)
      if (amt <= 0) return prev
      return {
        ...prev,
        dirtyCash: prev.dirtyCash - amt,
        cash: prev.cash + amt * (1 - LAUNDER_FEE),
        heat: prev.heat + amt / 8000,
        log: pushLog(prev, `Laundered ${fmt(amt)} through fronts.`),
      }
    })
  }
  function moveOffshore(amount) {
    update((prev) => {
      if (prev.cash < amount) return prev
      return {
        ...prev,
        cash: prev.cash - amount,
        offshore: prev.offshore + amount * (1 - OFFSHORE_DEPOSIT_FEE),
        heat: Math.max(0, prev.heat - 5),
        log: pushLog(prev, `Moved ${fmt(amount)} to an offshore account.`),
      }
    })
  }
  function withdrawOffshore(amount) {
    update((prev) => {
      const amt = Math.min(amount, prev.offshore)
      if (amt <= 0) return prev
      return {
        ...prev,
        offshore: prev.offshore - amt,
        cash: prev.cash + amt * (1 - OFFSHORE_WITHDRAW_FEE),
        log: pushLog(prev, `Withdrew ${fmt(amt)} from offshore.`),
      }
    })
  }

  // ---------------- Stocks / IPO ----------------

  function buyStock(symbol, qty) {
    update((prev) => {
      const price = prev.stockPrices[symbol]
      const cost = price * qty
      if (prev.cash < cost) { notify('Not enough cash.'); return prev }
      return {
        ...prev,
        cash: prev.cash - cost,
        stockHoldings: { ...prev.stockHoldings, [symbol]: (prev.stockHoldings[symbol] || 0) + qty },
        log: pushLog(prev, `Bought ${qty} shares of ${symbol}.`),
      }
    })
  }
  function sellStock(symbol, qty) {
    update((prev) => {
      const held = prev.stockHoldings[symbol] || 0
      const amt = Math.min(qty, held)
      if (amt <= 0) return prev
      const price = prev.stockPrices[symbol]
      return {
        ...prev,
        cash: prev.cash + amt * price,
        stockHoldings: { ...prev.stockHoldings, [symbol]: held - amt },
        log: pushLog(prev, `Sold ${amt} shares of ${symbol}.`),
      }
    })
  }
  function acquireStock(symbol) {
    update((prev) => {
      const stock = byId2(STOCKS, symbol)
      const held = prev.stockHoldings[symbol] || 0
      if (!stock || held < stock.mergeThreshold || prev.acquired.includes(symbol)) return prev
      return {
        ...prev,
        acquired: [...prev.acquired, symbol],
        reputation: prev.reputation + 150,
        log: pushLog(prev, `Acquired majority control of ${stock.name} — folded into the studio group.`),
      }
    })
  }

  function goPublic() {
    update((prev) => {
      if (prev.playerStock || prev.reputation < 500 || prev.moviesReleasedCount < 3) {
        notify('Need 500+ reputation and 3+ releases to IPO.')
        return prev
      }
      const price = 25 + prev.reputation * 0.05
      const totalShares = 10000
      const founderShares = 6000
      const floatShares = totalShares - founderShares
      const cashGain = floatShares * price * 0.9
      return {
        ...prev,
        cash: prev.cash + cashGain,
        playerStock: { price, totalShares, founderShares, splitCount: 0 },
        log: pushLog(prev, `Went public in a blockbuster IPO, raising ${fmt(cashGain)}.`),
      }
    })
  }
  function splitShares() {
    update((prev) => {
      if (!prev.playerStock) return prev
      const ps = prev.playerStock
      return {
        ...prev,
        playerStock: { ...ps, totalShares: ps.totalShares * 2, founderShares: ps.founderShares * 2, price: ps.price / 2, splitCount: ps.splitCount + 1 },
        log: pushLog(prev, `Executed a 2-for-1 stock split.`),
      }
    })
  }

  // ---------------- Media Co ----------------

  function foundOtt() {
    update((prev) => {
      if (prev.ott || prev.cash < OTT_FOUND_COST) { notify('Not enough cash, or already founded.'); return prev }
      return { ...prev, cash: prev.cash - OTT_FOUND_COST, ott: { subscribers: 5000 }, log: pushLog(prev, `Launched a streaming OTT platform.`) }
    })
  }
  function foundChannel() {
    update((prev) => {
      if (prev.channelsOwned >= 3 || prev.cash < CHANNEL_FOUND_COST) { notify('Not enough cash, or channel cap reached.'); return prev }
      return { ...prev, cash: prev.cash - CHANNEL_FOUND_COST, channelsOwned: prev.channelsOwned + 1, log: pushLog(prev, `Launched a TV syndication channel.`) }
    })
  }
  function foundMarketingCo() {
    update((prev) => {
      if (prev.hasMarketingCo || prev.cash < MARKETING_CO_COST) { notify('Not enough cash, or already founded.'); return prev }
      return { ...prev, cash: prev.cash - MARKETING_CO_COST, hasMarketingCo: true, log: pushLog(prev, `Founded an in-house marketing agency.`) }
    })
  }

  // ---------------- Executives ----------------

  function hireExecutive(dept, id) {
    update((prev) => {
      const ex = byId(EXECUTIVES, id)
      if (!ex) return prev
      return { ...prev, executives: { ...prev.executives, [dept]: id }, log: pushLog(prev, `Hired ${ex.name} as Head of ${dept[0].toUpperCase() + dept.slice(1)}.`) }
    })
  }
  function fireExecutive(dept) {
    update((prev) => ({ ...prev, executives: { ...prev.executives, [dept]: null } }))
  }

  if (!username || !state) {
    return <LoginScreen onEnter={handleEnter} />
  }

  const unlockedCities = CITIES.filter((c) => state.reputation >= c.unlockRep)
  const activeCity = byId(CITIES, cityId) || CITIES[0]
  const activeTabDef = MAIN_TABS.find((t) => t.id === tab)

  return (
    <div className="app">
      <TopBar state={state} username={username} onLogout={handleLogout} />
      <nav className="main-tabs">
        {MAIN_TABS.map((t) => (
          <button key={t.id} className={'main-tab' + (tab === t.id ? ' active' : '')} onClick={() => setTab(t.id)}>
            {t.name}
          </button>
        ))}
      </nav>
      {activeTabDef?.cityScoped && (
        <div className="city-tabs">
          {CITIES.map((c) => {
            const unlocked = state.reputation >= c.unlockRep
            return (
              <button
                key={c.id}
                className={'city-tab' + (cityId === c.id ? ' active' : '') + (!unlocked ? ' locked' : '')}
                disabled={!unlocked}
                onClick={() => unlocked && setCityId(c.id)}
              >
                {c.name} {!unlocked && <span className="lock-tag">{'\u{1F512}'} {c.unlockRep} rep</span>}
              </button>
            )
          })}
        </div>
      )}

      {tab === 'dashboard' && <DashboardTab state={state} />}
      {tab === 'develop' && <DevelopTab state={state} city={activeCity} greenlightMovie={greenlightMovie} />}
      {tab === 'slate' && <SlateTab state={state} releaseMovie={releaseMovie} />}
      {tab === 'theatres' && <TheatresTab state={state} city={activeCity} buyTheatre={buyTheatre} />}
      {tab === 'media' && (
        <MediaTab state={state} foundOtt={foundOtt} foundChannel={foundChannel} foundMarketingCo={foundMarketingCo} />
      )}
      {tab === 'realestate' && (
        <RealEstateTab state={state} city={activeCity} buyProperty={buyProperty} toggleCollateral={toggleCollateral} sellProperty={sellProperty} />
      )}
      {tab === 'bank' && <BankTab state={state} takeLoan={takeLoan} repayLoan={repayLoan} />}
      {tab === 'exchange' && (
        <ExchangeTab state={state} buyStock={buyStock} sellStock={sellStock} acquireStock={acquireStock} goPublic={goPublic} splitShares={splitShares} />
      )}
      {tab === 'underworld' && (
        <UnderworldTab state={state} buyIllegal={buyIllegal} launder={launder} moveOffshore={moveOffshore} withdrawOffshore={withdrawOffshore} />
      )}
      {tab === 'executives' && <ExecutivesTab state={state} hireExecutive={hireExecutive} fireExecutive={fireExecutive} />}

      <section className="panel log-panel" style={{ marginTop: 18 }}>
        <h2>Trade News & Studio Log</h2>
        <ul className="log-list">
          {state.log.map((entry, i) => (
            <li key={i}>
              <span className="log-time">{new Date(entry.t).toLocaleTimeString()}</span>
              <span>{entry.msg}</span>
            </li>
          ))}
        </ul>
      </section>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function byId2(list, symbol) {
  return list.find((x) => x.symbol === symbol)
}

// ===========================================================================
// TOP BAR
// ===========================================================================

function TopBar({ state, username, onLogout }) {
  return (
    <div className="topbar">
      <div className="brand">
        <span className="brand-mark">{'\u2730'}</span>
        <span className="brand-name">SILVER REEL</span>
        <span className="brand-sub">— {username}'s Studio</span>
      </div>
      <div className="currencies">
        <div className="currency">
          <span className="currency-label">Cash</span>
          <span className="currency-value pos">{fmt(state.cash)}</span>
        </div>
        <div className="currency">
          <span className="currency-label">Dirty Cash</span>
          <span className="currency-value neg">{fmt(state.dirtyCash)}</span>
        </div>
        <div className="currency">
          <span className="currency-label">Offshore</span>
          <span className="currency-value">{fmt(state.offshore)}</span>
        </div>
        <div className="currency">
          <span className="currency-label">Reputation</span>
          <span className="currency-value">{fmtNum(state.reputation)}</span>
        </div>
        <div className="currency">
          <span className="currency-label">Heat</span>
          <span className="currency-value neg">{Math.round(state.heat)}</span>
        </div>
        <div className="currency">
          <span className="currency-label">Loan</span>
          <span className="currency-value neg">{fmt(state.loan)}</span>
        </div>
      </div>
      <div className="operator">
        {username} <button onClick={onLogout}>switch operator</button>
      </div>
    </div>
  )
}

// ===========================================================================
// TAB: Dashboard
// ===========================================================================

function stageLabel(m) {
  switch (m.stage) {
    case 'production': return `Shooting — ${m.ticksLeft} week(s) left`
    case 'post': return `Post-production — ${m.postTicksLeft} week(s) left`
    case 'ready': return 'Ready for release'
    case 'released': return `In release — week ${m.weekIndex + 1}/${m.releaseTicksTotal}`
    case 'library': return 'In the library (syndication)'
    default: return m.stage
  }
}

function DashboardTab({ state }) {
  const activeMovies = state.movies.filter((m) => m.stage !== 'library')
  const libraryMovies = state.movies.filter((m) => m.stage === 'library')
  const totalGross = state.movies.reduce((s, m) => s + (m.boxOfficeTotal || 0), 0)
  return (
    <>
      <div className="layout">
        <section className="panel">
          <h2>Studio Overview</h2>
          <div className="stat-row"><span>Movies produced</span><span>{state.movies.length}</span></div>
          <div className="stat-row"><span>Movies released</span><span>{state.moviesReleasedCount}</span></div>
          <div className="stat-row"><span>Lifetime box office</span><span className="pos">{fmt(totalGross)}</span></div>
          <div className="stat-row"><span>Theatres owned</span><span>{state.theatresOwned.length}</span></div>
          <div className="stat-row"><span>TV channels owned</span><span>{state.channelsOwned}</span></div>
          <div className="stat-row"><span>OTT platform</span><span>{state.ott ? `${fmtNum(state.ott.subscribers)} subs` : 'None'}</span></div>
          <div className="stat-row"><span>Marketing company</span><span>{state.hasMarketingCo ? 'Founded' : 'None'}</span></div>
          <div className="stat-row"><span>Public stock</span><span>{state.playerStock ? `$${state.playerStock.price.toFixed(2)}/sh` : 'Private'}</span></div>
        </section>
        <section className="panel">
          <h2>Active Slate</h2>
          {activeMovies.length === 0 && <p className="empty-note">No movies in production. Head to Develop to greenlight one.</p>}
          {activeMovies.map((m) => (
            <div key={m.instanceId} className="stat-row">
              <span>{m.title} <span style={{ opacity: 0.6 }}>({m.genre})</span></span>
              <span>{stageLabel(m)}</span>
            </div>
          ))}
        </section>
      </div>
      <section className="panel wide-panel" style={{ marginTop: 18 }}>
        <h2>Library — Syndication & Reruns</h2>
        {libraryMovies.length === 0 && <p className="empty-note">Movies enter the library after their theatrical run ends, earning steady residuals from TV re-telecast rights.</p>}
        <div className="card-grid cols-3">
          {libraryMovies.map((m) => (
            <div className="item-card" key={m.instanceId}>
              <div className="item-head"><span className="item-name">{m.title}</span><span className="type-badge gold">{m.genre}</span></div>
              <div className="stat-row"><span>Audience rating</span><span>{m.audienceRating}/100</span></div>
              <div className="stat-row"><span>Lifetime earned</span><span className="pos">{fmt(m.cashEarned)}</span></div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

// ===========================================================================
// TAB: Develop (greenlight wizard)
// ===========================================================================

function DevelopTab({ state, city, greenlightMovie }) {
  const [genre, setGenre] = useState(GENRES[0])
  const [plotId, setPlotId] = useState(null)
  const [locationId, setLocationId] = useState(null)
  const [writerId, setWriterId] = useState(null)
  const [directorId, setDirectorId] = useState(null)
  const [actorIds, setActorIds] = useState([])
  const [musicDirectorId, setMusicDirectorId] = useState(null)
  const [tierId, setTierId] = useState('indie')
  const [title, setTitle] = useState('')

  const plotsForGenre = PLOTS.filter((p) => p.genre === genre)
  const locationsHere = LOCATIONS.filter((l) => l.cityId === city.id)
  const plot = plotId ? byId(PLOTS, plotId) : null
  const location = locationId ? byId(LOCATIONS, locationId) : null
  const writer = writerId ? byId(WRITERS, writerId) : null
  const director = directorId ? byId(DIRECTORS, directorId) : null
  const actors = actorIds.map((id) => byId(ACTORS, id)).filter(Boolean)
  const musicDirector = musicDirectorId ? byId(MUSIC_DIRECTORS, musicDirectorId) : null
  const tier = byId(BUDGET_TIERS, tierId)

  function toggleActor(id) {
    setActorIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 3) return prev
      return [...prev, id]
    })
  }

  const ready = plot && location && writer && director && actors.length > 0 && musicDirector && tier
  let estCost = 0
  let estQuality = null
  if (ready) {
    const actorFees = actors.reduce((s, a) => s + actorFee(state, a), 0)
    const prodBonus = state.executives.production ? 1 : 0
    const shootTicks = Math.max(1, tier.shootTicks - prodBonus)
    estCost = writer.fee + director.fee + actorFees + musicDirector.fee + plot.rightsCost + tier.setCost + location.costPerTick * shootTicks
    estQuality = Math.round(computeBaseQuality({ writer, director, actors, musicDirector, plot, location, tier }))
  }

  return (
    <>
      <section className="panel wide-panel">
        <h2>Develop a New Picture — {city.name}</h2>
        <p className="tab-intro">Pick a genre and plot, cast your crew, choose a shoot location, and set the budget. Everything is paid up front when you greenlight.</p>

        <div className="field-label">1. Genre</div>
        <div className="select-row">
          {GENRES.map((g) => (
            <button key={g} className={'pill' + (genre === g ? ' active' : '')} onClick={() => { setGenre(g); setPlotId(null) }}>{g}</button>
          ))}
        </div>

        <div className="field-label">2. Plot / Screenplay</div>
        <div className="select-row">
          {plotsForGenre.map((p) => (
            <button key={p.id} className={'pill' + (plotId === p.id ? ' active' : '')} onClick={() => setPlotId(p.id)}>
              {p.name} (appeal {p.appeal}/10 · {fmt(p.rightsCost)})
            </button>
          ))}
        </div>

        <div className="field-label">3. Shoot Location</div>
        <div className="select-row">
          {locationsHere.map((l) => (
            <button key={l.id} className={'pill' + (locationId === l.id ? ' active' : '')} onClick={() => setLocationId(l.id)}>
              {l.name} {l.genre === genre ? '★ genre match' : ''} — {fmt(l.costPerTick)}/wk
            </button>
          ))}
        </div>

        <div className="field-label">4. Screenwriter</div>
        <div className="select-row">
          {WRITERS.map((w) => (
            <button key={w.id} className={'pill' + (writerId === w.id ? ' active' : '')} onClick={() => setWriterId(w.id)}>
              {w.name} (skill {w.skill}/10 · {fmt(w.fee)})
            </button>
          ))}
        </div>

        <div className="field-label">5. Director</div>
        <div className="select-row">
          {DIRECTORS.map((d) => (
            <button key={d.id} className={'pill' + (directorId === d.id ? ' active' : '')} onClick={() => setDirectorId(d.id)}>
              {d.name} (skill {d.skill}/10, specializes in {d.genre} · {fmt(d.fee)})
            </button>
          ))}
        </div>

        <div className="field-label">6. Cast (up to 3 actors)</div>
        <div className="select-row">
          {ACTORS.map((a) => (
            <button key={a.id} className={'pill' + (actorIds.includes(a.id) ? ' active' : '')} disabled={!actorIds.includes(a.id) && actorIds.length >= 3} onClick={() => toggleActor(a.id)}>
              {a.name} (fame {a.fame}/10, {a.genre} · {fmt(actorFee(state, a))})
            </button>
          ))}
        </div>

        <div className="field-label">7. Music Director</div>
        <div className="select-row">
          {MUSIC_DIRECTORS.map((m) => (
            <button key={m.id} className={'pill' + (musicDirectorId === m.id ? ' active' : '')} onClick={() => setMusicDirectorId(m.id)}>
              {m.name} (skill {m.skill}/10 · {fmt(m.fee)})
            </button>
          ))}
        </div>

        <div className="field-label">8. Budget Tier</div>
        <div className="select-row">
          {BUDGET_TIERS.map((t) => (
            <button key={t.id} className={'pill' + (tierId === t.id ? ' active' : '')} onClick={() => setTierId(t.id)}>
              {t.name} ({t.shootTicks} wk shoot · set cost {fmt(t.setCost)})
            </button>
          ))}
        </div>

        <div className="field-label">Working Title (optional)</div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={plot ? plot.name : 'Untitled Project'}
          style={{ width: '100%', maxWidth: 420, padding: 10, background: 'var(--ink)', border: '1px solid var(--panel-line)', borderRadius: 8, color: 'var(--text)' }}
        />

        {ready && (
          <div className="summary-box">
            <div className="stat-row"><span>Estimated upfront cost</span><span>{fmt(estCost)}</span></div>
            <div className="stat-row"><span>Estimated base quality</span><span>{estQuality}/100</span></div>
            <div className="stat-row"><span>Cash on hand</span><span className={state.cash >= estCost ? 'pos' : 'neg'}>{fmt(state.cash)}</span></div>
          </div>
        )}

        <div className="btn-row" style={{ marginTop: 16 }}>
          <button
            className="btn-primary"
            disabled={!ready || state.cash < estCost}
            onClick={() => greenlightMovie({ title, plotId, locationId, writerId, directorId, actorIds, musicDirectorId, tierId })}
          >
            Greenlight Picture — {ready ? fmt(estCost) : 'select all roles'}
          </button>
        </div>
      </section>
    </>
  )
}

// ===========================================================================
// TAB: Slate & Release
// ===========================================================================

function ReleaseCard({ state, m, releaseMovie }) {
  const [distribution, setDistribution] = useState('theatrical')
  const [marketingTierId, setMarketingTierId] = useState('local')
  const [brandIds, setBrandIds] = useState([])

  function toggleBrand(id) {
    setBrandIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 2) return prev
      return [...prev, id]
    })
  }

  const marketingTier = byId(MARKETING_TIERS, marketingTierId)
  const cost = marketingCost(marketingTier, state)
  const brandIncome = brandIds.reduce((s, id) => s + (byId(BRANDS, id)?.dealFee || 0), 0)

  return (
    <div className="item-card">
      <div className="item-head"><span className="item-name">{m.title}</span><span className="type-badge gold">{m.genre}</span></div>
      <div className="stat-row"><span>Base quality</span><span>{Math.round(m.baseQuality)}/100</span></div>

      <div className="field-label">Distribution</div>
      <div className="select-row">
        {['theatrical', 'ott', 'hybrid'].map((d) => (
          <button key={d} className={'pill' + (distribution === d ? ' active' : '')} onClick={() => setDistribution(d)}>{d}</button>
        ))}
      </div>

      <div className="field-label">Marketing Campaign</div>
      <div className="select-row">
        {MARKETING_TIERS.map((t) => (
          <button key={t.id} className={'pill' + (marketingTierId === t.id ? ' active' : '')} onClick={() => setMarketingTierId(t.id)}>
            {t.name} ({fmt(marketingCost(t, state))})
          </button>
        ))}
      </div>

      <div className="field-label">Brand Placement Deals (up to 2)</div>
      <div className="select-row">
        {BRANDS.map((b) => (
          <button key={b.id} className={'pill' + (brandIds.includes(b.id) ? ' active' : '')} disabled={!brandIds.includes(b.id) && brandIds.length >= 2} onClick={() => toggleBrand(b.id)}>
            {b.name} {b.genre === m.genre ? '★ fit' : '(mismatch, hurts rating)'} — +{fmt(b.dealFee)}
          </button>
        ))}
      </div>

      <div className="summary-box">
        <div className="stat-row"><span>Marketing cost</span><span className="neg">-{fmt(cost)}</span></div>
        <div className="stat-row"><span>Brand funding</span><span className="pos">+{fmt(brandIncome)}</span></div>
        <div className="stat-row"><span>Net cash on release</span><span>{fmt(brandIncome - cost)}</span></div>
      </div>

      <button className="btn-primary" style={{ marginTop: 10 }} disabled={state.cash < cost} onClick={() => releaseMovie(m.instanceId, { distribution, marketingTierId, brandIds })}>
        Release "{m.title}"
      </button>
    </div>
  )
}

function SlateTab({ state, releaseMovie }) {
  const inProduction = state.movies.filter((m) => m.stage === 'production' || m.stage === 'post')
  const ready = state.movies.filter((m) => m.stage === 'ready')
  const released = state.movies.filter((m) => m.stage === 'released')

  return (
    <>
      <section className="panel wide-panel">
        <h2>In Production</h2>
        {inProduction.length === 0 && <p className="empty-note">Nothing shooting right now.</p>}
        <div className="card-grid cols-3">
          {inProduction.map((m) => (
            <div className="item-card" key={m.instanceId}>
              <div className="item-head"><span className="item-name">{m.title}</span><span className="type-badge teal">{m.genre}</span></div>
              <div className="stat-row"><span>Stage</span><span>{stageLabel(m)}</span></div>
              <div className="stat-row"><span>Budget tier</span><span>{byId(BUDGET_TIERS, m.budgetTierId)?.name}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel wide-panel" style={{ marginTop: 18 }}>
        <h2>Ready for Release</h2>
        {ready.length === 0 && <p className="empty-note">No finished pictures waiting on a release plan.</p>}
        <div className="card-grid">
          {ready.map((m) => <ReleaseCard key={m.instanceId} state={state} m={m} releaseMovie={releaseMovie} />)}
        </div>
      </section>

      <section className="panel wide-panel" style={{ marginTop: 18 }}>
        <h2>Currently In Release</h2>
        {released.length === 0 && <p className="empty-note">No movies in theaters or streaming right now.</p>}
        <table className="data-table">
          <thead><tr><th>Title</th><th>Distribution</th><th>Week</th><th>Critic</th><th>Audience</th><th>Box Office</th></tr></thead>
          <tbody>
            {released.map((m) => (
              <tr key={m.instanceId}>
                <td>{m.title}</td>
                <td>{m.distribution}</td>
                <td>{m.weekIndex + 1}/{m.releaseTicksTotal}</td>
                <td>{m.criticRating}/100</td>
                <td>{m.audienceRating}/100</td>
                <td className="pos">{fmt(m.boxOfficeTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}

// ===========================================================================
// TAB: Theatres
// ===========================================================================

function TheatresTab({ state, city, buyTheatre }) {
  const tpl = THEATRE_TEMPLATES.find((t) => t.cityId === city.id)
  const owned = state.theatresOwned.filter((t) => byId(THEATRE_TEMPLATES, t.templateId)?.cityId === city.id)
  return (
    <section className="panel wide-panel">
      <h2>Theatres — {city.name}</h2>
      <p className="tab-intro">Owning the local theatre gives your releases a bigger cut of theatrical revenue here, plus passive rental income from screening other studios' films.</p>
      {tpl && (
        <div className="item-card" style={{ maxWidth: 420 }}>
          <div className="item-head"><span className="item-name">{tpl.name}</span><span className="type-badge gold">theatre</span></div>
          <div className="stat-row"><span>Capacity</span><span>{fmtNum(tpl.capacity)} seats</span></div>
          <div className="stat-row"><span>Ticket price</span><span>${tpl.ticketPrice}</span></div>
          <div className="stat-row"><span>You own here</span><span>{owned.length}</span></div>
          <button className="btn-primary" disabled={state.cash < tpl.cost} onClick={() => buyTheatre(tpl)}>Acquire — {fmt(tpl.cost)}</button>
        </div>
      )}
    </section>
  )
}

// ===========================================================================
// TAB: Media Co (OTT / Channels / Marketing)
// ===========================================================================

function MediaTab({ state, foundOtt, foundChannel, foundMarketingCo }) {
  return (
    <>
      <section className="panel">
        <h2>OTT Streaming Platform</h2>
        <p className="tab-intro">Launch your own service to keep a much bigger cut of streaming revenue and grow a subscriber base with every release you send there.</p>
        {state.ott ? (
          <div className="stat-row"><span>Subscribers</span><span className="pos">{fmtNum(state.ott.subscribers)}</span></div>
        ) : (
          <button className="btn-primary" disabled={state.cash < OTT_FOUND_COST} onClick={foundOtt}>Launch OTT Platform — {fmt(OTT_FOUND_COST)}</button>
        )}
      </section>
      <section className="panel">
        <h2>TV Syndication Channels</h2>
        <p className="tab-intro">Own channels boost residual income from every movie sitting in your library (re-telecast rights), up to 3 channels.</p>
        <div className="stat-row"><span>Channels owned</span><span>{state.channelsOwned} / 3</span></div>
        <button className="btn-primary" disabled={state.channelsOwned >= 3 || state.cash < CHANNEL_FOUND_COST} onClick={foundChannel}>Launch a Channel — {fmt(CHANNEL_FOUND_COST)}</button>
      </section>
      <section className="panel wide-panel">
        <h2>In-House Marketing Company</h2>
        <p className="tab-intro">Cuts your own marketing spend and picks up outside contract work for passive income every week.</p>
        {state.hasMarketingCo ? (
          <p className="item-desc pos">Founded — earning passive contract income and discounting your own campaigns.</p>
        ) : (
          <button className="btn-primary" disabled={state.cash < MARKETING_CO_COST} onClick={foundMarketingCo}>Found Marketing Company — {fmt(MARKETING_CO_COST)}</button>
        )}
      </section>
    </>
  )
}

// ===========================================================================
// TAB: Real Estate
// ===========================================================================

function RealEstateTab({ state, city, buyProperty, toggleCollateral, sellProperty }) {
  const templatesHere = REAL_ESTATE_TEMPLATES.filter((t) => t.cityId === city.id)
  const ownedHere = state.properties.filter((p) => byId(REAL_ESTATE_TEMPLATES, p.templateId)?.cityId === city.id)
  return (
    <>
      <section className="panel">
        <h2>Your Properties — {city.name}</h2>
        {ownedHere.length === 0 && <p className="empty-note">No property owned here yet.</p>}
        <div className="card-grid">
          {ownedHere.map((p) => {
            const tpl = byId(REAL_ESTATE_TEMPLATES, p.templateId)
            return (
              <div className="item-card" key={p.instanceId}>
                <div className="item-head"><span className="item-name">{tpl.name}</span><span className="type-badge gold">{tpl.kind}</span></div>
                <div className="stat-row"><span>Rent / week</span><span className="pos">+{fmt(tpl.rentPerTick)}</span></div>
                <div className="stat-row"><span>Collateral value</span><span>{fmt(tpl.collateralValue)}</span></div>
                <div className="stat-row"><span>Pledged as collateral</span><span>{p.collateral ? 'Yes' : 'No'}</span></div>
                <div className="btn-row">
                  <button className="btn-secondary" onClick={() => toggleCollateral(p.instanceId)}>{p.collateral ? 'Unpledge' : 'Pledge for loan'}</button>
                  <button className="btn-ghost" onClick={() => sellProperty(p.instanceId, tpl)}>Sell — {fmt(tpl.cost * 0.85)}</button>
                </div>
              </div>
            )
          })}
        </div>
      </section>
      <section className="panel">
        <h2>Available in {city.name}</h2>
        <div className="card-grid">
          {templatesHere.map((tpl) => (
            <div className="item-card" key={tpl.id}>
              <div className="item-head"><span className="item-name">{tpl.name}</span><span className="type-badge gold">{tpl.kind}</span></div>
              <div className="stat-row"><span>Rent / week</span><span>{tpl.rentPerTick ? '+' + fmt(tpl.rentPerTick) : 'None (land)'}</span></div>
              <div className="stat-row"><span>Collateral value</span><span>{fmt(tpl.collateralValue)}</span></div>
              <button className="btn-primary" disabled={state.cash < tpl.cost} onClick={() => buyProperty(tpl)}>Buy — {fmt(tpl.cost)}</button>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

// ===========================================================================
// TAB: Bank
// ===========================================================================

function BankTab({ state, takeLoan, repayLoan }) {
  const limit = loanLimit(state)
  const rate = loanRate(state)
  return (
    <section className="panel wide-panel">
      <h2>Bank</h2>
      <p className="tab-intro">Borrow against your reputation and collateralized real estate to fund the next production. Interest accrues every week.</p>
      <div className="stat-row"><span>Outstanding loan</span><span className="neg">{fmt(state.loan)}</span></div>
      <div className="stat-row"><span>Loan limit</span><span>{fmt(limit)}</span></div>
      <div className="stat-row"><span>Interest rate</span><span>{(rate * 100).toFixed(2)}% / week</span></div>
      <div className="btn-row" style={{ marginTop: 12 }}>
        <button className="btn-secondary" onClick={() => takeLoan(250000)}>Borrow {fmt(250000)}</button>
        <button className="btn-secondary" onClick={() => takeLoan(1000000)}>Borrow {fmt(1000000)}</button>
      </div>
      <div className="btn-row">
        <button className="btn-primary" onClick={() => repayLoan(250000)}>Repay {fmt(250000)}</button>
        <button className="btn-primary" onClick={() => repayLoan(state.loan)}>Repay in Full</button>
      </div>
    </section>
  )
}

// ===========================================================================
// TAB: Exchange (stocks, IPO, acquisitions)
// ===========================================================================

const STOCK_TYPE_LABEL = { studio: 'rival studio', channel: 'channel', ott: 'ott', marketing: 'marketing corp' }

function ExchangeTab({ state, buyStock, sellStock, acquireStock, goPublic, splitShares }) {
  return (
    <>
      <section className="panel wide-panel">
        <h2>Your Stock</h2>
        {state.playerStock ? (
          <>
            <div className="stat-row"><span>Share price</span><span className="pos">${state.playerStock.price.toFixed(2)}</span></div>
            <div className="stat-row"><span>Total shares</span><span>{fmtNum(state.playerStock.totalShares)}</span></div>
            <div className="stat-row"><span>Founder shares held</span><span>{fmtNum(state.playerStock.founderShares)}</span></div>
            <div className="stat-row"><span>Market cap</span><span>{fmt(state.playerStock.price * state.playerStock.totalShares)}</span></div>
            <div className="stat-row"><span>Splits so far</span><span>{state.playerStock.splitCount}</span></div>
            <button className="btn-secondary" style={{ maxWidth: 260 }} onClick={splitShares}>Split Shares 2-for-1</button>
          </>
        ) : (
          <>
            <p className="tab-intro">Take the studio public once you have 500+ reputation and 3+ releases, cashing out a slice of founder equity for growth capital.</p>
            <button className="btn-primary" style={{ maxWidth: 260 }} disabled={state.reputation < 500 || state.moviesReleasedCount < 3} onClick={goPublic}>Go Public (IPO)</button>
          </>
        )}
      </section>
      <section className="panel wide-panel" style={{ marginTop: 18 }}>
        <h2>Rival Stocks</h2>
        <p className="tab-intro">Buy shares in rival studios, channels, the OTT platform, and the marketing corp. Cross the majority threshold to acquire them outright.</p>
        <table className="data-table">
          <thead><tr><th>Symbol</th><th>Name</th><th>Type</th><th>Price</th><th>You Hold</th><th>Actions</th></tr></thead>
          <tbody>
            {STOCKS.map((s) => {
              const price = state.stockPrices[s.symbol]
              const held = state.stockHoldings[s.symbol] || 0
              const acquired = state.acquired.includes(s.symbol)
              return (
                <tr key={s.symbol}>
                  <td>{s.symbol}</td>
                  <td>{s.name}{acquired && ' (acquired)'}</td>
                  <td>{STOCK_TYPE_LABEL[s.type]}</td>
                  <td>${price.toFixed(2)}</td>
                  <td>{fmtNum(held)} / {fmtNum(s.totalShares)}</td>
                  <td>
                    {!acquired && (
                      <div className="btn-row" style={{ margin: 0 }}>
                        <button className="btn-secondary" disabled={state.cash < price * 100} onClick={() => buyStock(s.symbol, 100)}>Buy 100</button>
                        <button className="btn-secondary" disabled={held < 100} onClick={() => sellStock(s.symbol, 100)}>Sell 100</button>
                        {held >= s.mergeThreshold && <button className="btn-primary" onClick={() => acquireStock(s.symbol)}>Acquire</button>}
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </>
  )
}

// ===========================================================================
// TAB: Underworld
// ===========================================================================

function UnderworldTab({ state, buyIllegal, launder, moveOffshore, withdrawOffshore }) {
  return (
    <>
      <section className="panel">
        <h2>Illegal Operations</h2>
        <p className="tab-intro">Fast dirty cash, but every op raises your heat — and a raid can cost you half your dirty cash on hand.</p>
        <div className="card-grid">
          {UNDERWORLD_TEMPLATES.map((tpl) => {
            const owned = state.illegalOwned.filter((o) => o.templateId === tpl.id).length
            return (
              <div className="item-card" key={tpl.id}>
                <div className="item-head"><span className="item-name">{tpl.name}</span><span className="type-badge wine">illegal</span></div>
                <div className="stat-row"><span>Dirty income / week</span><span>+{fmt(tpl.dirtyPerTick)}</span></div>
                <div className="stat-row"><span>Heat / week</span><span className="neg">+{tpl.heatPerTick}</span></div>
                <div className="stat-row"><span>You own</span><span>{owned}</span></div>
                <button className="btn-primary" disabled={state.cash < tpl.cost} onClick={() => buyIllegal(tpl)}>Set up — {fmt(tpl.cost)}</button>
              </div>
            )
          })}
        </div>
      </section>
      <section className="panel">
        <h2>Laundering</h2>
        <div className="stat-row"><span>Dirty cash on hand</span><span>{fmt(state.dirtyCash)}</span></div>
        <p className="item-desc">Laundering through fronts loses {(LAUNDER_FEE * 100).toFixed(0)}% to fees and adds a little heat.</p>
        <div className="btn-row">
          <button className="btn-secondary" disabled={state.dirtyCash < 50000} onClick={() => launder(50000)}>Launder {fmt(50000)}</button>
          <button className="btn-secondary" disabled={state.dirtyCash <= 0} onClick={() => launder(state.dirtyCash)}>Launder All</button>
        </div>
      </section>
      <section className="panel">
        <h2>Offshore Accounts</h2>
        <div className="stat-row"><span>Offshore balance</span><span>{fmt(state.offshore)}</span></div>
        <p className="item-desc">Moving cash offshore costs {(OFFSHORE_DEPOSIT_FEE * 100).toFixed(0)}% and cools your heat. Withdrawing costs {(OFFSHORE_WITHDRAW_FEE * 100).toFixed(0)}%.</p>
        <div className="btn-row">
          <button className="btn-secondary" disabled={state.cash < 200000} onClick={() => moveOffshore(200000)}>Deposit {fmt(200000)}</button>
          <button className="btn-secondary" disabled={state.offshore < 200000} onClick={() => withdrawOffshore(200000)}>Withdraw {fmt(200000)}</button>
        </div>
      </section>
    </>
  )
}

// ===========================================================================
// TAB: Executives
// ===========================================================================

const DEPTS = ['production', 'marketing', 'distribution', 'finance', 'casting']

function ExecutivesTab({ state, hireExecutive, fireExecutive }) {
  return (
    <section className="panel wide-panel">
      <h2>Executive Team</h2>
      <p className="tab-intro">Hire one head per department. Each draws a weekly salary but pays for itself through cheaper production, marketing, casting, and better financing.</p>
      {DEPTS.map((dept) => {
        const currentId = state.executives[dept]
        const candidates = EXECUTIVES.filter((e) => e.dept === dept)
        return (
          <div key={dept} style={{ marginBottom: 20 }}>
            <h3 style={{ textTransform: 'capitalize' }}>{dept}</h3>
            <div className="card-grid">
              {candidates.map((ex) => (
                <div className={'item-card' + (currentId === ex.id ? ' selected' : '')} key={ex.id}>
                  <div className="item-head"><span className="item-name">{ex.name}</span><span className="type-badge teal">{fmt(ex.salary)}/wk</span></div>
                  <p className="item-desc">{ex.desc}</p>
                  {currentId === ex.id ? (
                    <button className="btn-ghost" onClick={() => fireExecutive(dept)}>Let Go</button>
                  ) : (
                    <button className="btn-primary" onClick={() => hireExecutive(dept, ex.id)}>Hire</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}
