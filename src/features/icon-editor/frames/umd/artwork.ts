export const DISC = { cx: 50, cy: 51.5, radius: 45.21 }
export const WINDOW = 44.31
export const HUB = 18.5

export const artBox = {
    left: `${DISC.cx - DISC.radius}%`,
    top: `${DISC.cy - DISC.radius}%`,
    width: `${DISC.radius * 2}%`,
    height: `${DISC.radius * 2}%`,
}

const circle = (cx: number, cy: number, radius: number) =>
    `M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy + radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy - radius}`

const SHELL_EDGE = {
    left: 2.74,
    right: 97.26,
    shoulderY: 49.26,
    crownRadius: 47.26,
    lowerSideY: 81.94,
    lowerLeft: 7.05,
    lowerRight: 92.95,
    lowerY: 88.65,
    cornerRadius: 7.38,
    bellyRadius: 103.38,
}
export const SHELL_STROKE = 0.8

const edge = SHELL_EDGE
export const SHELL =
    `M ${edge.left} ${edge.shoulderY} A ${edge.crownRadius} ${edge.crownRadius} 0 0 1 ${edge.right} ${edge.shoulderY} ` +
    `L ${edge.right} ${edge.lowerSideY} A ${edge.cornerRadius} ${edge.cornerRadius} 0 0 1 ${edge.lowerRight} ${edge.lowerY} ` +
    `A ${edge.bellyRadius} ${edge.bellyRadius} 0 0 1 ${edge.lowerLeft} ${edge.lowerY} ` +
    `A ${edge.cornerRadius} ${edge.cornerRadius} 0 0 1 ${edge.left} ${edge.lowerSideY} Z ` +
    circle(DISC.cx, DISC.cy, WINDOW)

// The crown is a semicircle; the bottom edge is the sagitta of a circular arc.
const crownY = edge.shoulderY - edge.crownRadius
const halfBellyChord = (edge.lowerRight - edge.lowerLeft) / 2
const bottomY =
    edge.lowerY +
    edge.bellyRadius -
    Math.sqrt(edge.bellyRadius ** 2 - halfBellyChord ** 2)

export const SHELL_BOUNDS = {
    x: edge.left - SHELL_STROKE / 2,
    y: crownY - SHELL_STROKE / 2,
    width: edge.right - edge.left + SHELL_STROKE,
    height: bottomY - crownY + SHELL_STROKE,
}

export const PSP_LOGO = [
    'M0 0 H31.156 V9.239 H1.231 V17.247 H0 V8.008 H29.925 V1.231 H0 Z',
    'M47.042 0 V16.016 H31.156 V17.247 H48.341 V1.231 H64.227 V0 Z',
    'M70.075 9.239 V17.247 H68.844 V8.008 H98.769 V1.231 H68.844 V0 H100 V9.239 Z',
]

export const CONTROLLER_ICON =
    'M -170.91799,43.735463 C -183.2171,43.735462 -188.19398,49.486901 -188.19924,61.079213 C -188.19969,62.068862 -188.30965,62.860317 -188.48049,63.516713 C -201.69591,70.576953 -210.69199,84.495676 -210.69924,100.51671 C -210.69992,102.02926 -210.60491,103.54533 -210.44924,105.01671 C -210.62574,109.65394 -212.23536,115.82508 -212.94924,122.98546 C -217.9806,156.74551 -227.95475,213.04796 -194.66799,213.04796 C -174.05251,213.04796 -166.11308,190.82092 -149.91799,155.04796 C -145.27818,160.85857 -138.14754,164.60683 -130.13674,164.61046 C -118.43334,164.61576 -108.57823,156.66729 -105.63674,145.89171 L -91.94924,145.89171 L -76.23049,145.89171 C -73.30589,156.6807 -63.44154,164.63642 -51.73049,164.64171 C -44.45078,164.64499 -37.88828,161.56133 -33.26174,156.64171 C -17.55211,191.46956 -9.53512,213.04796 10.76951,213.04796 C 44.05627,213.04796 34.08213,156.74551 29.05076,122.98546 C 28.29436,115.39859 27.64237,108.7014 27.64451,103.98546 C 27.63698,103.97268 27.6208,103.9669 27.61326,103.95421 C 27.69969,102.85852 27.769,101.75939 27.76951,100.64171 C 27.77697,84.171489 18.27579,69.918858 4.45701,63.047963 C 4.34894,62.488167 4.26986,61.845268 4.26951,61.079213 C 4.26425,49.4869 -0.41827,43.701022 -12.98049,43.735463 C -14.32397,43.73907 -15.7098,43.797436 -17.07424,43.797963 C -33.23593,43.804098 -37.01773,48.518353 -37.01174,61.766713 C -37.0105,64.504599 -37.19591,65.072134 -37.41799,65.704213 C -39.66115,67.201082 -41.75732,68.908688 -43.66799,70.797963 L -91.94924,70.797963 L -139.16799,70.797963 C -141.44684,68.531483 -143.98249,66.527597 -146.73049,64.829213 C -146.82767,64.265301 -146.88749,63.42652 -146.88674,61.766713 C -146.88075,48.518351 -151.45204,43.797963 -166.82424,43.797963 C -168.1887,43.797346 -169.5745,43.74036 -170.91799,43.735463 z'
