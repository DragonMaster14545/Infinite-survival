export default class Rendering {
    static renderCircle(ctx, center, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(center.x, center.y, size/2, 0, Math.PI * 2);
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
}