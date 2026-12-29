import { species, sheets } from '../src/species.ts'
import { riddles } from '../src/riddles.ts'
import assert from 'node:assert/strict'
import { gates, places, getRoute } from '../src/park.ts'

function metres(a, b) {
  const rad = Math.PI / 180
  const [lat1, lon1] = a.map(x => x * rad)
  const [lat2, lon2] = b.map(x => x * rad)
  const h = Math.sin((lat2 - lat1) / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2
  return 12_742_000 * Math.asin(Math.sqrt(h))
}

assert.equal(gates.length, 7)
assert.equal(places.length, 36)
const ids = places.map(place => place.id)
assert.equal(new Set(ids).size, ids.length)
assert.deepEqual(new Set(gates.flatMap(gate => gate.stopIds)), new Set(ids))
assert.deepEqual(Object.keys(riddles).sort(), gates.map(gate => gate.id).sort())
assert.equal(species.length, 16)
assert.equal(new Set(species.map(item => item.id)).size, species.length)
for (const item of species) {
  const [x,y,w,h] = item.bounds
  const [width,height] = sheets[item.sheet]
  assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x+w <= width && y+h <= height)
}

for (const place of places) {
  assert.ok(place.title && place.mission && place.hint && place.story.length >= 2, place.id)
  assert.ok(place.sources.length && place.sources.every(url => new URL(url).protocol === 'https:'), place.id)
}

for (const gate of gates) {
  const puzzle = riddles[gate.id]
  assert.ok(puzzle.choices[puzzle.correct] && puzzle.clues.every(id => gate.stopIds.includes(id)), gate.id)
  const route = getRoute(gate)
  assert.ok(route.length >= 10 && route.length <= 15, gate.name)
  assert.equal(new Set(route.map(p => p.id)).size, route.length, gate.name)
  const radius = Math.max(...route.map(p => metres(gate.position, p.position)))
  assert.ok(radius <= 3000, gate.name)
  const { path } = gate
  assert.ok(Array.isArray(path) && path.length > 1, `${gate.name}: нет дорожек`)
  assert.deepEqual(path[0], gate.position, `${gate.name}: неверный старт`)
  assert.deepEqual(path.at(-1), gate.position, `${gate.name}: неверный финиш`)

  // Keep the first visit even if the walk returns along part of the same path.
  const firstVisit = new Map()
  let length = 0
  for (const [i, point] of path.entries()) {
    assert.ok(Array.isArray(point) && point.length === 2 && point.every(Number.isFinite),
      `${gate.name}: неверные координаты узла ${i}`)
    if (i > 0) {
      const step = metres(path[i - 1], point)
      assert.ok(step < 250, `${gate.name}: разрыв перед узлом ${i} (${Math.round(step)} м)`)
      length += step
    }
    const key = point.join(',')
    if (!firstVisit.has(key)) firstVisit.set(key, length)
  }
  assert.ok(length >= 1000, gate.name)
  let previous = 0
  for (const stop of route) {
    const distance = firstVisit.get(stop.position.join(','))
    assert.notEqual(distance, undefined, `${gate.name}: пропущено место «${stop.title}»`)
    assert.ok(distance >= previous, `${gate.name}: нарушен порядок у «${stop.title}»`)
    previous = distance
  }
  // The chosen direction must start no farther away than the reverse direction.
  const outward = firstVisit.get(route[0].position.join(','))
  assert.ok(outward <= length - previous + 1, `${gate.name}: проверьте направление обхода`)
  console.log(gate.name, { stops: route.length, radiusM: Math.ceil(radius), loopM: Math.floor(length) })
}
