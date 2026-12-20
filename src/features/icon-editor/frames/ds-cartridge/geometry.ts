export const BOX = { w: 329, h: 351 }
const SHELL = { x: 2, y: 2, w: 325, h: 347, r: 18 }
export const SHELL_STROKE = 1.8
export const SHELL_BOUNDS = {
    x: SHELL.x - SHELL_STROKE / 2,
    y: SHELL.y - SHELL_STROKE / 2,
    width: SHELL.w + SHELL_STROKE,
    height: SHELL.h + SHELL_STROKE,
}
const BEZEL = 27
export const LABEL = {
    x: SHELL.x + BEZEL,
    y: SHELL.y + BEZEL,
    w: SHELL.w - BEZEL * 2,
    h: SHELL.h - BEZEL * 2,
    r: 9,
    cut: 19,
    cutFillet: 13,
}
export const HEADER = 48
export const FOOTER = 22
export const HEADER_DIP = 5
const HEADER_NOTCH = {
    left: 0.31,
    innerLeft: 0.37,
    innerRight: 0.63,
    right: 0.7,
} as const

const roundedRect = (x: number, y: number, w: number, h: number, r: number) => {
    const right = x + w
    const bottom = y + h
    return [
        `M ${x + r} ${y}`,
        `H ${right - r}`,
        `Q ${right} ${y} ${right} ${y + r}`,
        `V ${bottom - r}`,
        `Q ${right} ${bottom} ${right - r} ${bottom}`,
        `H ${x + r}`,
        `Q ${x} ${bottom} ${x} ${bottom - r}`,
        `V ${y + r}`,
        `Q ${x} ${y} ${x + r} ${y}`,
        'Z',
    ].join(' ')
}

const chamferedLabel = (
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    cut: number,
    fillet: number,
) => {
    const right = x + w
    const bottom = y + h
    const t = fillet * Math.tan(Math.PI / 8)
    const tDiag = t / Math.SQRT2
    const t1x = x + cut + t
    const t2x = x + cut - tDiag
    const t2y = bottom - tDiag
    const t3x = x + tDiag
    const t3y = bottom - cut + tDiag
    const t4y = bottom - cut - t
    return [
        `M ${x + r} ${y}`,
        `H ${right - r}`,
        `Q ${right} ${y} ${right} ${y + r}`,
        `V ${bottom - r}`,
        `Q ${right} ${bottom} ${right - r} ${bottom}`,
        `H ${t1x}`,
        `A ${fillet} ${fillet} 0 0 1 ${t2x} ${t2y}`,
        `L ${t3x} ${t3y}`,
        `A ${fillet} ${fillet} 0 0 1 ${x} ${t4y}`,
        `V ${y + r}`,
        `Q ${x} ${y} ${x + r} ${y}`,
        'Z',
    ].join(' ')
}

const headerBandPath = (w: number, h: number, dip: number) => {
    const notch = h - dip
    const left = w * HEADER_NOTCH.left
    const right = w * HEADER_NOTCH.right
    const innerLeft = w * HEADER_NOTCH.innerLeft
    const innerRight = w * HEADER_NOTCH.innerRight
    return [
        `M 0 0`,
        `H ${w}`,
        `V ${h}`,
        `H ${right}`,
        `L ${innerRight} ${notch}`,
        `H ${innerLeft}`,
        `L ${left} ${h}`,
        `H 0`,
        'Z',
    ].join(' ')
}

const headerEdgePath = (w: number, h: number, dip: number) => {
    const notch = h - dip
    const left = w * HEADER_NOTCH.left
    const right = w * HEADER_NOTCH.right
    const innerLeft = w * HEADER_NOTCH.innerLeft
    const innerRight = w * HEADER_NOTCH.innerRight
    return [
        `M 0 ${h}`,
        `H ${left}`,
        `L ${innerLeft} ${notch}`,
        `H ${innerRight}`,
        `L ${right} ${h}`,
        `H ${w}`,
    ].join(' ')
}

const headerShadowPath = (w: number, h: number, dip: number, depth: number) => {
    const notch = h - dip
    const left = w * HEADER_NOTCH.left
    const right = w * HEADER_NOTCH.right
    const innerLeft = w * HEADER_NOTCH.innerLeft
    const innerRight = w * HEADER_NOTCH.innerRight
    return [
        `M 0 ${h}`,
        `H ${left}`,
        `L ${innerLeft} ${notch}`,
        `H ${innerRight}`,
        `L ${right} ${h}`,
        `H ${w}`,
        `V ${h + depth}`,
        `H ${right + 1.5}`,
        `L ${innerRight + 1} ${notch + depth}`,
        `H ${innerLeft - 1}`,
        `L ${left - 1.5} ${h + depth}`,
        `H 0`,
        'Z',
    ].join(' ')
}

export const shellPath = roundedRect(
    SHELL.x,
    SHELL.y,
    SHELL.w,
    SHELL.h,
    SHELL.r,
)
export const labelPath = chamferedLabel(
    LABEL.x,
    LABEL.y,
    LABEL.w,
    LABEL.h,
    LABEL.r,
    LABEL.cut,
    LABEL.cutFillet,
)
export const shellWithLabel = `${shellPath} ${labelPath}`

const nx = (value: number) => value / LABEL.w
const ny = (value: number) => value / LABEL.h
const cutT = LABEL.cutFillet * Math.tan(Math.PI / 8)
const cutTDiag = cutT / Math.SQRT2
export const labelClipPath = [
    `M ${nx(LABEL.r)} 0`,
    `H ${nx(LABEL.w - LABEL.r)}`,
    `Q 1 0 1 ${ny(LABEL.r)}`,
    `V ${ny(LABEL.h - LABEL.r)}`,
    `Q 1 1 ${nx(LABEL.w - LABEL.r)} 1`,
    `H ${nx(LABEL.cut + cutT)}`,
    `A ${nx(LABEL.cutFillet)} ${ny(LABEL.cutFillet)} 0 0 1 ${nx(LABEL.cut - cutTDiag)} ${ny(LABEL.h - cutTDiag)}`,
    `L ${nx(cutTDiag)} ${ny(LABEL.h - LABEL.cut + cutTDiag)}`,
    `A ${nx(LABEL.cutFillet)} ${ny(LABEL.cutFillet)} 0 0 1 0 ${ny(LABEL.h - LABEL.cut - cutT)}`,
    `V ${ny(LABEL.r)}`,
    `Q 0 0 ${nx(LABEL.r)} 0`,
    'Z',
].join(' ')

export const labelBox = {
    left: `${(LABEL.x / BOX.w) * 100}%`,
    top: `${(LABEL.y / BOX.h) * 100}%`,
    width: `${(LABEL.w / BOX.w) * 100}%`,
    height: `${(LABEL.h / BOX.h) * 100}%`,
}

export const tri = {
    cx: BOX.w / 2,
    top: LABEL.y + LABEL.h + 8,
    height: 8,
    half: 22,
}

export const headerPath = headerBandPath(LABEL.w, HEADER, HEADER_DIP)
export const edgePath = headerEdgePath(LABEL.w, HEADER, HEADER_DIP)
export const contactShadowPath = headerShadowPath(
    LABEL.w,
    HEADER,
    HEADER_DIP,
    2.2,
)
export const softShadowPath = headerShadowPath(LABEL.w, HEADER, HEADER_DIP, 10)
