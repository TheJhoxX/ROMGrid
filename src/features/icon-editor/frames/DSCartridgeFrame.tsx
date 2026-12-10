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
    cut: 44,
}
const HEADER = 40
const FOOTER = 22
const HEADER_DIP = 7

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
) => {
    const right = x + w
    const bottom = y + h
    return [
        `M ${x + r} ${y}`,
        `H ${right - r}`,
        `Q ${right} ${y} ${right} ${y + r}`,
        `V ${bottom - r}`,
        `Q ${right} ${bottom} ${right - r} ${bottom}`,
        `H ${x + cut}`,
        `L ${x} ${bottom - cut}`,
        `V ${y + r}`,
        `Q ${x} ${y} ${x + r} ${y}`,
        'Z',
    ].join(' ')
}

const headerBandPath = (w: number, h: number, dip: number) => {
    const notch = h - dip
    const left = w * 0.18
    const right = w * 0.82
    const innerLeft = w * 0.28
    const innerRight = w * 0.72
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

const headerShadowPath = (w: number, h: number, dip: number) => {
    const notch = h - dip
    const left = w * 0.18
    const right = w * 0.82
    const innerLeft = w * 0.28
    const innerRight = w * 0.72
    const depth = 5.5
    return [
        `M 0 ${h}`,
        `H ${left}`,
        `L ${innerLeft} ${notch}`,
        `H ${innerRight}`,
        `L ${right} ${h}`,
        `H ${w}`,
        `V ${h + depth}`,
        `H ${right + 2}`,
        `L ${innerRight + 1.5} ${notch + depth}`,
        `H ${innerLeft - 1.5}`,
        `L ${left - 2} ${h + depth}`,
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
)
const shellWithLabel = `${shellPath} ${labelPath}`

const nx = (value: number) => value / LABEL.w
const ny = (value: number) => value / LABEL.h
const labelClipPath = [
    `M ${nx(LABEL.r)} 0`,
    `H ${nx(LABEL.w - LABEL.r)}`,
    `Q 1 0 1 ${ny(LABEL.r)}`,
    `V ${ny(LABEL.h - LABEL.r)}`,
    `Q 1 1 ${nx(LABEL.w - LABEL.r)} 1`,
    `H ${nx(LABEL.cut)}`,
    `L 0 ${ny(LABEL.h - LABEL.cut)}`,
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
const shadowPath = headerShadowPath(LABEL.w, HEADER, HEADER_DIP)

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
                        viewBox={`0 0 ${LABEL.w} ${HEADER + 8}`}
                        style={{
                            height: `${((HEADER + 8) / LABEL.h) * 100}%`,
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
                                    stopOpacity='0.36'
                                />
                                <stop
                                    offset='0.45'
                                    stopColor='#000000'
                                    stopOpacity='0.14'
                                />
                                <stop
                                    offset='1'
                                    stopColor='#000000'
                                    stopOpacity='0'
                                />
                            </linearGradient>
                        </defs>
                        <path
                            d={shadowPath}
                            fill={`url(#${headerShade})`}
                        />
                        <path
                            d={headerPath}
                            fill='#ffffff'
                        />
                    </svg>
                    <div
                        className='pointer-events-none absolute inset-x-0 top-0 flex items-center justify-center gap-[0.7cqmin] text-[#111111]'
                        style={{
                            height: `${((HEADER - HEADER_DIP) / LABEL.h) * 100}%`,
                        }}
                    >
                        <span className='text-[3.1cqmin] font-semibold tracking-[0.2em]'>
                            NINTENDO
                        </span>
                        <span
                            aria-hidden
                            className='relative ml-[0.15cqmin] inline-grid h-[4.6cqmin] w-[4.6cqmin] grid-cols-2 grid-rows-2 gap-[0.28cqmin]'
                        >
                            <span className='bg-[#111111]' />
                            <span />
                            <span />
                            <span className='bg-[#111111]' />
                        </span>
                        <span className='text-[6.4cqmin] leading-none font-black tracking-[-0.02em]'>
                            DS
                        </span>
                    </div>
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
                        d='M 40 12 H 289'
                        fill='none'
                        stroke='#ffffff'
                        strokeWidth='1.35'
                        strokeLinecap='round'
                        strokeOpacity='0.28'
                    />
                    <path
                        d='M 42 15.5 H 287'
                        fill='none'
                        stroke='#000000'
                        strokeWidth='1'
                        strokeLinecap='round'
                        strokeOpacity='0.16'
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
