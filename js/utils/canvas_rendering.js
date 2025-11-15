import Colors from "./colors.js";

export default class CanvasRendering {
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

        static renderHeart(ctx, center, size, color) {
        const topCurveHeight = size * 0.3;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(center.x, center.y + size / 4);
        ctx.bezierCurveTo(center.x - size / 2, center.y - topCurveHeight, center.x - size, center.y + size / 3, center.x, center.y + size);
        ctx.bezierCurveTo(center.x + size, center.y + size / 3, center.x + size / 2, center.y - topCurveHeight, center.x, center.y + size / 4);
        ctx.closePath();
        ctx.fill();
    }

    static renderOrb(ctx, center, size, color) {
        const hsl = Colors.hexToHsl(color);
        const brighter = Colors.hslToHex(hsl.h, hsl.s, Math.min(hsl.l + 15, 100));

        const outerRadius = size / 2;
        const innerRadius = size / 3;

        // outer glow (brighter)
        CanvasRendering.renderCircle(ctx, center, outerRadius, brighter);

        // inner core
        CanvasRendering.renderCircle(ctx, center, innerRadius, color);
    }

    static renderChest(ctx, center, size, color = "#8B4513") {
        const lidHeight = size * 0.4;
        const bodyHeight = size * 0.6;
        const width = size;

        ctx.fillStyle = color;
        ctx.fillRect(center.x - width / 2, center.y - bodyHeight / 2 + lidHeight / 2, width, bodyHeight);

        const lidColor = "#5C3317";
        ctx.fillStyle = lidColor;
        ctx.fillRect(center.x - width / 2, center.y - size / 2, width, lidHeight);

        const lockWidth = size * 0.15;
        const lockHeight = size * 0.25;
        ctx.fillStyle = "#FFD700";
        ctx.fillRect(center.x - lockWidth / 2, center.y + lidHeight / 2 - lockHeight / 2, lockWidth, lockHeight / 1.5);

        ctx.beginPath();
        ctx.arc(center.x, center.y + lidHeight / 2, lockWidth / 4, 0, Math.PI * 2);
        ctx.fill();
    }

    static renderStar(ctx, center, size, color) {
        const points = 5;
        const innerRadius = size / 2;
        const outerRadius = size;
        const angle = (Math.PI * 2) / points;
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < points * 2; i++) {
            const radius = i % 2 === 0 ? innerRadius : outerRadius;
            const x = center.x + Math.cos(angle * i) * radius;
            const y = center.y + Math.sin(angle * i) * radius;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
    }
}