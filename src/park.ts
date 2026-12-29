import { paths, positions } from './paths.ts'
import walks from './walks.json' with { type: 'json' }
import garden from './newgarden.json' with { type: 'json' }
import landscape from './landscape.json' with { type: 'json' }
import water from './water.json' with { type: 'json' }

export type Place = (typeof garden)[number] & { position: [number, number] }
export type Gate = (typeof walks)[number] & {
  position: [number, number]
  path: [number, number][]
}

export const places: Place[] = [...garden, ...landscape, ...water].map(place => ({
  ...place, position: positions[place.id],
}))

export const gates: Gate[] = walks.map(walk => ({
  ...walk, path: paths[walk.id], position: paths[walk.id][0],
}))

const byId = new Map(places.map(place => [place.id, place]))
export function getRoute(gate: Gate): Place[] {
  return gate.stopIds.map(id => {
    const place = byId.get(id)
    if (!place) throw new Error(`Unknown stop ${id} in route ${gate.id}`)
    return place
  })
}
