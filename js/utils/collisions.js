export default class Collisions {
    static doesCollide(a, b) {
        if (a.shape === 'circle' && b.shape === 'circle') {
            const dx = a.x - b.x
            const dy = a.y - b.y
            const r = a.size / 2 + b.size / 2
            return dx * dx + dy * dy <= r * r
        }

        if (a.shape === 'rect' && b.shape === 'rect') {
            const halfA = a.size / 2
            const halfB = b.size / 2
            return Math.abs(a.x - b.x) < halfA + halfB && Math.abs(a.y - b.y) < halfA + halfB
        }

        let circle, rect
        if (a.shape === 'circle' && b.shape === 'rect') {
            circle = a
            rect = b
        } else if (a.shape === 'rect' && b.shape === 'circle') {
            circle = b
            rect = a
        } else return false

        const half = rect.size / 2
        const closestX = Math.max(rect.x - half, Math.min(circle.x, rect.x + half))
        const closestY = Math.max(rect.y - half, Math.min(circle.y, rect.y + half))
        const dx = circle.x - closestX
        const dy = circle.y - closestY
        const r = circle.size / 2
        return dx * dx + dy * dy <= r * r
    }

    static getDistance(a, b) {
        const dx = a.x - b.x
        const dy = a.y - b.y
        return Math.sqrt(dx * dx + dy * dy)
    }

    static isInRange(a, b) {
        return Collisions.getDistance(a, b) <= a.range
    }
}