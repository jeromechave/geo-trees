// Non-overlapping placement of map markers, as close to their sites as possible.
//
// Each item is a box (in screen pixels) centred on its anchor, i.e. where the site
// really is. Overlapping boxes push each other apart in the direction from one to
// the other, measured relative to their size (two names side by side move sideways,
// stacked ones up and down, others diagonally), so crowded spots spread out around
// their sites instead of piling up in a column. A box that covers another site's dot
// moves off it too. A spring pulls every box back towards its site, so each ends up
// as close to it as the others allow. Leader lines may pass under other boxes. The
// last passes have no spring, so the result has no overlap.
//
// items:   [{ x, y, width, height, dotOffsetY }]  x, y = centre of the box at its
//          anchor; dotOffsetY = how far below the box's centre the site's dot is
//          (the bar is at the bottom of the box when the name is shown)
// returns: [{ dx, dy }]  how far each box must move from its anchor

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const DOT_MARGIN = 3 // px kept between a box and another site's dot

export function repel(items, { gap = 3, iterations = 200, pull = 0.06, maxCleanupPasses = 3000 } = {}) {
  const count = items.length
  // sites at the same place start a hair apart, in different directions
  const positions = items.map((item, i) => {
    const twin = items.findIndex((other, j) => j < i && Math.abs(other.x - item.x) < 0.5 && Math.abs(other.y - item.y) < 0.5)
    if (twin === -1) return { x: item.x, y: item.y }
    return { x: item.x + Math.cos(i * GOLDEN_ANGLE) * 0.5, y: item.y + Math.sin(i * GOLDEN_ANGLE) * 0.5 }
  })
  const dots = items.map((item) => ({ x: item.x, y: item.y + (item.dotOffsetY || 0) }))

  // Direction (unit vector) from point a to point b, relative to the size w × h of
  // the area they share, and the distance along it that clears an overlap of
  // overlapX × overlapY
  const escape = (a, b, w, h, overlapX, overlapY, fallback) => {
    let ux = (b.x - a.x) / w
    let uy = (b.y - a.y) / h
    let length = Math.hypot(ux, uy)
    if (length < 1e-6) {
      ux = Math.cos(fallback * GOLDEN_ANGLE)
      uy = Math.sin(fallback * GOLDEN_ANGLE)
      length = 1
    }
    ux /= length
    uy /= length
    const along = Math.min(
      Math.abs(ux) > 1e-6 ? overlapX / Math.abs(ux) : Infinity,
      Math.abs(uy) > 1e-6 ? overlapY / Math.abs(uy) : Infinity
    )
    return { ux, uy, along }
  }

  // pushes overlapping boxes apart; returns how many pairs overlapped
  const separateBoxes = () => {
    let overlaps = 0
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const a = positions[i]
        const b = positions[j]
        const w = (items[i].width + items[j].width) / 2 + gap
        const h = (items[i].height + items[j].height) / 2 + gap
        const overlapX = w - Math.abs(b.x - a.x)
        const overlapY = h - Math.abs(b.y - a.y)
        if (overlapX <= 0 || overlapY <= 0) continue
        overlaps++
        const { ux, uy, along } = escape(a, b, w, h, overlapX, overlapY, j)
        const shift = along / 2 + 0.01
        a.x -= ux * shift
        a.y -= uy * shift
        b.x += ux * shift
        b.y += uy * shift
      }
    }
    return overlaps
  }

  // moves boxes off the dots of other sites
  const clearDots = () => {
    for (let i = 0; i < count; i++) {
      const box = positions[i]
      const w = items[i].width / 2 + DOT_MARGIN
      const h = items[i].height / 2 + DOT_MARGIN
      for (let k = 0; k < count; k++) {
        if (k === i) continue
        const dot = dots[k]
        const overlapX = w - Math.abs(box.x - dot.x)
        const overlapY = h - Math.abs(box.y - dot.y)
        if (overlapX <= 0 || overlapY <= 0) continue
        const { ux, uy, along } = escape(dot, box, w, h, overlapX, overlapY, i)
        box.x += ux * (along + 0.01)
        box.y += uy * (along + 0.01)
      }
    }
  }

  for (let step = 0; step < iterations; step++) {
    separateBoxes()
    clearDots()
    positions.forEach((position, i) => {
      position.x += (items[i].x - position.x) * pull
      position.y += (items[i].y - position.y) * pull
    })
  }
  for (let pass = 0; pass < maxCleanupPasses; pass++) {
    if (separateBoxes() === 0) break
  }

  return positions.map((position, i) => ({ dx: position.x - items[i].x, dy: position.y - items[i].y }))
}
