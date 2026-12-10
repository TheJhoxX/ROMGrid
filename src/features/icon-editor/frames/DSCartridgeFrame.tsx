import { useId } from 'react'
import { IconLayer } from './IconLayer'
import type { FrameComponent } from './types'

const BOX = { w: 329, h: 351 }
const SHELL = { x: 2, y: 2, w: 325, h: 347, r: 18 }
const BEZEL = 27
const LABEL = {
    x: SHELL.x + BEZEL,
    y: SHELL.y + BEZEL,
    w: SHELL.w - BEZEL * 2,
    h: SHELL.h - BEZEL * 2,
    r: 9,
    cut: 19,
    cutFillet: 13,
}
const HEADER = 48
const FOOTER = 22
const HEADER_DIP = 5
const HEADER_NOTCH = {
    left: 0.31,
    innerLeft: 0.37,
    innerRight: 0.63,
    right: 0.7,
} as const

const DS_LOGO_VB = { w: 737.3659, h: 102.6689 }
const DS_LOGO_PATHS = [
    'M 452.3548 91.9157 C 452.3548 92.9950 451.4697 93.9663 450.3797 93.9663 L 412.5830 93.9663 C 411.4821 93.9663 410.5971 92.9950 410.5971 91.9157 L 410.5971 64.6097 C 410.5971 63.5304 411.4821 62.6670 412.5830 62.6670 L 450.3797 62.6670 C 451.4697 62.6670 452.3548 63.5304 452.3548 64.6097 L 452.3548 91.9157 z M 450.7142 54.4644 L 412.2376 54.4644 C 406.6685 54.4644 402.1247 58.9974 402.1247 64.6097 L 402.1247 92.0236 C 402.1247 97.5280 406.6685 102.1689 412.2376 102.1689 L 450.7142 102.1689 C 456.2942 102.1689 460.8272 97.5280 460.8272 92.0236 L 460.8272 64.6097 C 460.8272 58.9974 456.2942 54.4644 450.7142 54.4644',
    'M 9.3286 13.4514 C 9.3286 13.4514 9.3286 48.2045 9.3286 48.7441 C 8.8645 48.7441 0.9749 48.7441 0.5000 48.7441 C 0.5000 48.2045 0.5000 1.5793 0.5000 1.0396 C 0.9965 1.0396 7.8176 1.0396 8.0442 1.0396 L 43.8010 35.7927 C 43.8010 35.7927 43.8010 1.5793 43.8010 1.0396 C 44.2867 1.0396 50.8704 1.0396 50.8704 1.0396 C 50.8704 1.0396 52.1223 1.0396 52.5109 1.0396 C 52.5109 1.5793 52.5109 48.2045 52.5109 48.7441 C 52.0360 48.7441 45.8517 48.7441 45.6142 48.7441 L 9.3286 13.4514',
    'M 97.8410 13.4514 C 97.8410 13.4514 97.8410 48.2045 97.8410 48.7441 C 97.3661 48.7441 89.4981 48.7441 89.0124 48.7441 C 89.0124 48.2045 89.0124 1.5793 89.0124 1.0396 C 89.5089 1.0396 96.3192 1.0396 96.5458 1.0396 L 132.3027 35.7927 C 132.3027 35.7927 132.3027 1.5793 132.3027 1.0396 C 132.7883 1.0396 139.3828 1.0396 139.3828 1.0396 C 139.3828 1.0396 140.6456 1.0396 141.0233 1.0396 C 141.0233 1.5793 141.0233 48.2045 141.0233 48.7441 C 140.5376 48.7441 134.3641 48.7441 134.1267 48.7441 L 97.8410 13.4514',
    'M 281.2876 13.4514 C 281.2876 13.4514 281.2876 48.2045 281.2876 48.7441 C 280.8019 48.7441 272.9447 48.7441 272.4590 48.7441 C 272.4590 48.2045 272.4590 1.5793 272.4590 1.0396 C 272.9555 1.0396 279.7766 1.0396 279.9924 1.0396 L 315.7493 35.7927 C 315.7493 35.7927 315.7493 1.5793 315.7493 1.0396 C 316.2349 1.0396 322.8294 1.0396 322.8294 1.0396 C 322.8294 1.0396 324.0922 1.0396 324.4699 1.0396 C 324.4699 1.5793 324.4699 48.2045 324.4699 48.7441 C 323.9842 48.7441 317.8107 48.7441 317.5841 48.7441 L 281.2876 13.4514',
    'M 73.5354 1.0396 C 73.5354 1.0396 74.7874 1.0396 75.1651 1.0396 C 75.1651 1.5793 75.1651 48.2045 75.1651 48.7441 C 74.7010 48.7441 66.8115 48.7441 66.3366 48.7441 C 66.3366 48.2045 66.3366 1.5793 66.3366 1.0396 C 66.8222 1.0396 73.5354 1.0396 73.5354 1.0396',
    'M 201.1504 1.0396 C 201.1504 1.0396 202.3808 1.0396 202.7694 1.0396 C 202.7694 1.4713 202.7694 8.8105 202.7694 9.2422 C 202.2513 9.2422 181.4858 9.2422 181.4858 9.2422 C 181.4858 9.2422 181.4858 48.2045 181.4858 48.7441 C 181.0109 48.7441 172.7868 48.7441 172.3119 48.7441 C 172.3119 48.2045 172.3119 9.2422 172.3119 9.2422 C 172.3119 9.2422 151.5464 9.2422 151.0283 9.2422 C 151.0283 8.8105 151.0283 1.4713 151.0283 1.0396 C 151.5572 1.0396 201.1504 1.0396 201.1504 1.0396',
    'M 257.7052 1.0396 C 257.7052 1.0396 258.9787 1.0396 259.3565 1.0396 C 259.3565 1.4713 259.3565 8.8105 259.3565 9.2422 C 258.8492 9.2422 221.5166 9.2422 221.5166 9.2422 L 221.5166 19.9271 C 221.5166 19.9271 250.2904 19.9271 250.7869 19.9271 C 250.7869 20.4668 250.7869 27.5901 250.7869 28.1298 C 250.2904 28.1298 221.5166 28.1298 221.5166 28.1298 L 221.5166 40.5416 C 221.5166 40.5416 258.8492 40.5416 259.3565 40.5416 C 259.3565 40.9733 259.3565 48.2045 259.3565 48.7441 C 258.8492 48.7441 213.2817 48.7441 212.7744 48.7441 C 212.7744 48.2045 212.7744 1.5793 212.7744 1.0396 C 213.2817 1.0396 257.7052 1.0396 257.7052 1.0396',
    'M 373.5559 40.5416 L 346.4442 40.5416 L 346.4442 9.2422 L 373.5559 9.2422 C 382.0391 9.2422 385.0504 17.6606 385.0504 24.8918 C 385.0504 32.0152 382.0391 40.5416 373.5559 40.5416 z M 388.0400 8.0550 C 384.5863 3.4140 379.4812 1.0396 373.3077 1.0396 C 373.3077 1.0396 338.4467 1.0396 337.9286 1.0396 C 337.9286 1.5793 337.9286 48.2045 337.9286 48.7441 C 338.4467 48.7441 373.3077 48.7441 373.3077 48.7441 C 379.4812 48.7441 384.5863 46.2618 388.0400 41.7288 C 391.2778 37.5195 392.9939 31.6914 392.9939 24.8918 C 392.9939 18.0924 391.2778 12.2642 388.0400 8.0550',
    'M 452.3548 38.5989 C 452.3548 39.5702 451.4697 40.5416 450.3797 40.5416 L 412.5830 40.5416 C 411.4821 40.5416 410.5971 39.5702 410.5971 38.5989 L 410.5971 11.1849 C 410.5971 10.1056 411.4821 9.2422 412.5830 9.2422 L 450.3797 9.2422 C 451.4697 9.2422 452.3548 10.1056 452.3548 11.1849 L 452.3548 38.5989 z M 450.7142 1.0396 L 412.2376 1.0396 C 406.6685 1.0396 402.1247 5.5726 402.1247 11.1849 L 402.1247 38.5989 C 402.1247 44.2111 406.6685 48.7441 412.2376 48.7441 L 450.7142 48.7441 C 456.2942 48.7441 460.8272 44.2111 460.8272 38.5989 L 460.8272 11.1849 C 460.8272 5.5726 456.2942 1.0396 450.7142 1.0396',
    'M 610.9885 81.9862 C 620.1409 85.6558 639.4709 88.5699 654.5594 88.5699 C 671.0725 88.5699 677.9044 82.9576 677.9044 75.8343 C 677.9044 69.3586 671.5581 65.6889 653.3290 58.9974 C 628.9479 50.0393 611.0641 42.9160 611.0641 26.8345 C 611.0641 10.3215 632.5851 0.5000 665.3847 0.5000 C 682.9986 0.5000 689.0427 1.5793 700.2241 3.6299 L 700.3104 19.3875 C 689.3232 17.3369 679.5881 13.7752 664.4672 13.7752 C 648.2564 13.7752 641.3489 18.9557 641.3489 24.2443 C 641.3489 31.9073 651.9907 35.5768 670.6516 42.2684 C 696.6300 51.5503 711.0817 58.6736 711.0817 74.3232 C 711.0817 90.5126 692.9821 102.1689 652.1634 102.1689 C 635.4020 102.1689 623.8429 101.0896 610.9885 98.9310 L 610.9885 81.9862',
    'M 524.1058 14.4227 L 504.6787 14.4227 L 504.6787 88.0303 L 524.1058 88.0303 C 553.9266 88.0303 572.7386 75.1867 572.7386 51.3344 C 572.7386 27.4822 553.9266 14.4227 524.1058 14.4227 z M 576.2462 94.8297 C 566.6406 99.1469 548.4654 101.9530 532.5783 101.9530 L 471.8575 101.9530 L 471.8575 0.7158 L 532.5783 0.7158 C 548.4654 0.7158 566.6406 3.5220 576.2678 7.8391 C 599.6560 18.4161 607.2758 35.3610 607.2758 51.3344 C 607.2758 67.3079 599.7208 84.2527 576.2462 94.8297',
    'M 717.1797 86.8430 L 713.2835 86.8430 L 713.2835 85.4399 L 722.7704 85.4399 L 722.7704 86.8430 L 718.8526 86.8430 L 718.8526 98.1755 L 717.1797 98.1755 L 717.1797 86.8430',
    'M 734.9340 92.5633 C 734.8368 90.8364 734.7290 88.6778 734.7290 87.0589 L 734.6858 87.0589 C 734.2324 88.5699 733.7144 90.1888 733.0668 91.9157 L 730.8111 98.1755 L 729.5591 98.1755 L 727.4654 92.0236 C 726.8609 90.1888 726.3644 88.5699 726.0083 87.0589 L 725.9651 87.0589 C 725.9327 88.6778 725.8356 90.8364 725.7276 92.6711 L 725.3823 98.1755 L 723.8065 98.1755 L 724.7024 85.4399 L 726.8070 85.4399 L 728.9871 91.5919 C 729.5159 93.2108 729.9369 94.6138 730.2822 95.9091 L 730.3146 95.9091 C 730.6600 94.6138 731.1133 93.2108 731.6853 91.5919 L 733.9627 85.4399 L 736.0672 85.4399 L 736.8659 98.1755 L 735.2362 98.1755 L 734.9340 92.5633',
] as const

const dsLogoW = LABEL.w * 0.7
const dsLogoH = (dsLogoW * DS_LOGO_VB.h) / DS_LOGO_VB.w
const dsLogoX = LABEL.w * 0.165
const dsLogoY = (HEADER - HEADER_DIP - dsLogoH) / 2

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

const shellPath = roundedRect(SHELL.x, SHELL.y, SHELL.w, SHELL.h, SHELL.r)
const labelPath = chamferedLabel(
    LABEL.x,
    LABEL.y,
    LABEL.w,
    LABEL.h,
    LABEL.r,
    LABEL.cut,
    LABEL.cutFillet,
)
const shellWithLabel = `${shellPath} ${labelPath}`

const nx = (value: number) => value / LABEL.w
const ny = (value: number) => value / LABEL.h
const cutT = LABEL.cutFillet * Math.tan(Math.PI / 8)
const cutTDiag = cutT / Math.SQRT2
const labelClipPath = [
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

const labelBox = {
    left: `${(LABEL.x / BOX.w) * 100}%`,
    top: `${(LABEL.y / BOX.h) * 100}%`,
    width: `${(LABEL.w / BOX.w) * 100}%`,
    height: `${(LABEL.h / BOX.h) * 100}%`,
}

const tri = {
    cx: BOX.w / 2,
    top: LABEL.y + LABEL.h + 8,
    height: 8,
    half: 22,
}

const headerPath = headerBandPath(LABEL.w, HEADER, HEADER_DIP)
const edgePath = headerEdgePath(LABEL.w, HEADER, HEADER_DIP)
const contactShadowPath = headerShadowPath(LABEL.w, HEADER, HEADER_DIP, 2.2)
const softShadowPath = headerShadowPath(LABEL.w, HEADER, HEADER_DIP, 10)

export const DSCartridgeFrame: FrameComponent = ({ icon }) => {
    const uid = `ds${useId().replace(/[^a-zA-Z0-9]/g, '')}`
    const shellFill = `${uid}-shell`
    const sheen = `${uid}-sheen`
    const arrow = `${uid}-arrow`
    const labelMask = `${uid}-label`
    const headerShade = `${uid}-header-shade`

    return (
        <div className='@container flex h-full w-full items-center justify-center'>
            <div className='relative aspect-[329/351] w-[90cqmin]'>
                <svg
                    className='pointer-events-none absolute h-0 w-0 overflow-hidden'
                    aria-hidden='true'
                >
                    <defs>
                        <clipPath
                            id={labelMask}
                            clipPathUnits='objectBoundingBox'
                        >
                            <path d={labelClipPath} />
                        </clipPath>
                    </defs>
                </svg>
                <div
                    className='absolute overflow-hidden bg-[#f7f7f5]'
                    style={{
                        ...labelBox,
                        clipPath: `url(#${labelMask})`,
                    }}
                >
                    <div className='absolute inset-0'>
                        <IconLayer icon={icon} />
                    </div>
                    <svg
                        className='pointer-events-none absolute inset-x-0 top-0 w-full'
                        viewBox={`0 0 ${LABEL.w} ${HEADER + 12}`}
                        style={{
                            height: `${((HEADER + 12) / LABEL.h) * 100}%`,
                        }}
                        aria-hidden='true'
                    >
                        <defs>
                            <linearGradient
                                id={headerShade}
                                x1='0'
                                y1='0'
                                x2='0'
                                y2='1'
                            >
                                <stop
                                    offset='0'
                                    stopColor='#000000'
                                    stopOpacity='0.78'
                                />
                                <stop
                                    offset='0.35'
                                    stopColor='#000000'
                                    stopOpacity='0.4'
                                />
                                <stop
                                    offset='0.7'
                                    stopColor='#000000'
                                    stopOpacity='0.12'
                                />
                                <stop
                                    offset='1'
                                    stopColor='#000000'
                                    stopOpacity='0'
                                />
                            </linearGradient>
                        </defs>
                        <path
                            d={softShadowPath}
                            fill={`url(#${headerShade})`}
                        />
                        <path
                            d={contactShadowPath}
                            fill='#000000'
                            fillOpacity='0.42'
                        />
                        <path
                            d={headerPath}
                            fill='#ffffff'
                        />
                        <path
                            d={edgePath}
                            fill='none'
                            stroke='#7a7a7a'
                            strokeWidth='1.5'
                            strokeLinejoin='round'
                            strokeLinecap='square'
                        />
                        <svg
                            x={dsLogoX}
                            y={dsLogoY}
                            width={dsLogoW}
                            height={dsLogoH}
                            viewBox={`0 0 ${DS_LOGO_VB.w} ${DS_LOGO_VB.h}`}
                            aria-hidden='true'
                        >
                            {DS_LOGO_PATHS.map((d, index) => (
                                <path
                                    key={index}
                                    d={d}
                                    fill={index === 0 ? '#929497' : '#111111'}
                                />
                            ))}
                        </svg>
                    </svg>
                    <div
                        className='absolute inset-x-0 bottom-0 flex items-center justify-end bg-[#f7f7f5] pr-[3.2cqmin]'
                        style={{ height: `${(FOOTER / LABEL.h) * 100}%` }}
                    >
                        <span className='text-[2.15cqmin] font-semibold tracking-[0.18em] text-[#2a2a2a]'>
                            NTR-XXXX-XXX
                        </span>
                    </div>
                    <div
                        className='pointer-events-none absolute inset-0'
                        style={{
                            boxShadow:
                                'inset 0 0.35cqmin 0.7cqmin rgba(0,0,0,0.22)',
                        }}
                    />
                </div>
                <svg
                    className='pointer-events-none absolute inset-0 h-full w-full'
                    viewBox={`0 0 ${BOX.w} ${BOX.h}`}
                    aria-hidden='true'
                >
                    <defs>
                        <linearGradient
                            id={shellFill}
                            x1='0'
                            y1='0'
                            x2='0'
                            y2='1'
                        >
                            <stop
                                offset='0'
                                stopColor='#8b8e94'
                            />
                            <stop
                                offset='0.08'
                                stopColor='#5e6166'
                            />
                            <stop
                                offset='0.46'
                                stopColor='#4c4e53'
                            />
                            <stop
                                offset='1'
                                stopColor='#3a3c41'
                            />
                        </linearGradient>
                        <linearGradient
                            id={sheen}
                            x1='0'
                            y1='0'
                            x2='1'
                            y2='1'
                        >
                            <stop
                                offset='0'
                                stopColor='#ffffff'
                                stopOpacity='0.22'
                            />
                            <stop
                                offset='0.38'
                                stopColor='#ffffff'
                                stopOpacity='0'
                            />
                            <stop
                                offset='1'
                                stopColor='#000000'
                                stopOpacity='0.18'
                            />
                        </linearGradient>
                        <linearGradient
                            id={arrow}
                            x1='0'
                            y1='0'
                            x2='0'
                            y2='1'
                        >
                            <stop
                                offset='0'
                                stopColor='#6e7176'
                            />
                            <stop
                                offset='1'
                                stopColor='#3f4246'
                            />
                        </linearGradient>
                    </defs>
                    <path
                        d={shellWithLabel}
                        fill={`url(#${shellFill})`}
                        fillRule='evenodd'
                    />
                    <path
                        d={shellWithLabel}
                        fill={`url(#${sheen})`}
                        fillRule='evenodd'
                    />
                    <path
                        d={shellPath}
                        fill='none'
                        stroke='#2a2c30'
                        strokeWidth='1.8'
                        strokeLinejoin='round'
                    />
                    <path
                        d={labelPath}
                        fill='none'
                        stroke='#16181b'
                        strokeWidth='2.6'
                        strokeOpacity='0.4'
                        strokeLinejoin='round'
                    />
                    <path
                        d={labelPath}
                        fill='none'
                        stroke='#ffffff'
                        strokeWidth='1.15'
                        strokeOpacity='0.32'
                        strokeLinejoin='round'
                    />
                    <path
                        d={`M ${tri.cx - tri.half} ${tri.top} H ${tri.cx + tri.half} L ${tri.cx} ${tri.top + tri.height} Z`}
                        fill={`url(#${arrow})`}
                    />
                    <path
                        d={`M ${tri.cx - tri.half} ${tri.top} H ${tri.cx + tri.half}`}
                        fill='none'
                        stroke='#e4e6ea'
                        strokeWidth='0.8'
                        strokeOpacity='0.55'
                    />
                </svg>
            </div>
        </div>
    )
}
