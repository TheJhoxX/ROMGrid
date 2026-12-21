import { useId } from 'react'
import { fitFrameToSquare } from '../fit-frame'
import { IconLayer } from '../IconLayer'
import type { FrameComponent } from '../types'
import {
    BOX,
    FOOTER,
    HEADER,
    LABEL,
    SHELL_BOUNDS,
    SHELL_STROKE,
    contactShadowPath,
    edgePath,
    headerPath,
    labelBox,
    labelClipPath,
    labelPath,
    shellPath,
    shellWithLabel,
    softShadowPath,
    tri,
    HEADER_DIP,
} from './geometry'
import { DS_LOGO_PATHS, DS_LOGO_VB } from './logo'

const frameFit = fitFrameToSquare({ width: BOX.w, height: BOX.h }, SHELL_BOUNDS)

// These details used the outer square's units when the drawing was 90% wide.
// Express them in drawing-width units so they scale with the cartridge.
const drawingUnit = (value: number) => `${value / 0.9}cqw`

const dsLogoW = LABEL.w * 0.7
const dsLogoH = (dsLogoW * DS_LOGO_VB.h) / DS_LOGO_VB.w
const dsLogoX = LABEL.w * 0.165
const dsLogoY = (HEADER - HEADER_DIP - dsLogoH) / 2

export const DSCartridgeFrame: FrameComponent = ({ icon }) => {
    const uid = `ds${useId().replace(/[^a-zA-Z0-9]/g, '')}`
    const shellFill = `${uid}-shell`
    const sheen = `${uid}-sheen`
    const arrow = `${uid}-arrow`
    const labelMask = `${uid}-label`
    const headerShade = `${uid}-header-shade`

    return (
        <div className='[container-type:size] relative size-full'>
            <div
                className='@container absolute'
                style={frameFit}
            >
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
                        className='absolute inset-x-0 bottom-0 flex items-center justify-end bg-[#f7f7f5]'
                        style={{
                            height: `${(FOOTER / LABEL.h) * 100}%`,
                            paddingRight: drawingUnit(3.2),
                        }}
                    >
                        <span
                            className='font-semibold tracking-[0.18em] text-[#2a2a2a]'
                            style={{ fontSize: drawingUnit(2.15) }}
                        >
                            NTR-XXXX-XXX
                        </span>
                    </div>
                    <div
                        className='pointer-events-none absolute inset-0'
                        style={{
                            boxShadow: `inset 0 ${drawingUnit(0.35)} ${drawingUnit(0.7)} rgba(0,0,0,0.22)`,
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
                        strokeWidth={SHELL_STROKE}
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
