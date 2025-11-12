export default class Rendering {
    static renderCircle(ctx, center, diameter, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(center.x, center.y, diameter/2, 0, Math.PI * 2);
        ctx.fill();
    }

    static renderSquare(ctx, center, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.rect(center.x - size/2, center.y - size/2, size, size);
        ctx.fill();
    }

    static renderRectangle(ctx, center, width, height, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.rect(center.x - width/2, center.y - height/2, width, height);
        ctx.fill();
    }

    static renderLine(ctx, points, color) {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.stroke();
    }

    static renderTriangle(ctx, center, size, color) {
        const h = size * Math.sqrt(3) / 2;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(center.x, center.y - h / 2);
        ctx.lineTo(center.x - size / 2, center.y + h / 2);
        ctx.lineTo(center.x + size / 2, center.y + h / 2);
        ctx.closePath();
        ctx.fill();
    }

    static renderPentagon(ctx, center, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
            const x = center.x + Math.cos(angle) * size / 2;
            const y = center.y + Math.sin(angle) * size / 2;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
    }

    static renderHexagon(ctx, center, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            const x = center.x + Math.cos(angle) * size / 2;
            const y = center.y + Math.sin(angle) * size / 2;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
    }
}