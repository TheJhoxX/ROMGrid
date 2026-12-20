type FrameBounds = {
    x: number
    y: number
    width: number
    height: number
}

export function fitFrameToSquare(
    viewport: { width: number; height: number },
    drawing: FrameBounds,
) {
    // Scale both axes equally and center the drawing, not the SVG viewport.
    // The drawing bounds include the outer stroke, so there is no extra inset.
    const scale = 100 / Math.max(drawing.width, drawing.height)
    return {
        width: `${viewport.width * scale}cqmin`,
        height: `${viewport.height * scale}cqmin`,
        left: `calc(50% - ${(drawing.x + drawing.width / 2) * scale}cqmin)`,
        top: `calc(50% - ${(drawing.y + drawing.height / 2) * scale}cqmin)`,
    }
}
