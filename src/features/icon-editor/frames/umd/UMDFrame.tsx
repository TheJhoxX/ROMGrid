import { Jura } from 'next/font/google'
import { fitFrameToSquare } from '../fit-frame'
import { IconLayer } from '../IconLayer'
import type { FrameComponent } from '../types'
import {
    artBox,
    CONTROLLER_ICON,
    DISC,
    HUB,
    PSP_LOGO,
    SHELL,
    SHELL_BOUNDS,
    SHELL_STROKE,
    WINDOW,
} from './artwork'

const jura = Jura({
    subsets: ['latin'],
    variable: '--font-jura',
    display: 'swap',
})

const frameFit = fitFrameToSquare({ width: 100, height: 100 }, SHELL_BOUNDS)

export const UMDFrame: FrameComponent = ({ icon }) => (
    <div
        className={`[container-type:size] relative size-full ${jura.variable}`}
    >
        <div
            className='absolute'
            style={frameFit}
        >
            <div
                className='absolute overflow-hidden rounded-full'
                style={artBox}
            >
                <div className='absolute inset-0 bg-[#2C2C2C]' />
                <IconLayer icon={icon} />
                <div
                    className='pointer-events-none absolute inset-0'
                    style={{
                        background:
                            'radial-gradient(circle closest-side, transparent 62%, rgba(0,0,0,0.32) 100%)',
                    }}
                />
            </div>
            <svg
                className='pointer-events-none absolute inset-0 h-full w-full'
                viewBox='0 0 100 100'
                aria-hidden='true'
            >
                <path
                    d={SHELL}
                    fill='#F3F3F3'
                    fillRule='evenodd'
                    stroke='#D0D0D0'
                    strokeWidth={SHELL_STROKE}
                    strokeLinejoin='round'
                />
                <circle
                    cx={DISC.cx}
                    cy={DISC.cy}
                    r={WINDOW - 0.7}
                    fill='none'
                    stroke='#000000'
                    strokeWidth='1.15'
                    opacity='0.18'
                />
                <circle
                    cx={DISC.cx}
                    cy={DISC.cy}
                    r={WINDOW - 0.35}
                    fill='none'
                    stroke='#FFFFFF'
                    strokeWidth='0.7'
                    opacity='0.9'
                />
                <circle
                    cx={DISC.cx}
                    cy={DISC.cy}
                    r={HUB}
                    fill='#F7F7F7'
                    stroke='#E0E0E0'
                    strokeWidth='0.65'
                />
                <text
                    x={DISC.cx}
                    y={DISC.cy - 2}
                    textAnchor='middle'
                    dominantBaseline='central'
                    fill='#3A7EC8'
                    fontSize='9.4'
                    fontWeight='500'
                    letterSpacing='0.22'
                    style={{ fontFamily: 'var(--font-jura), sans-serif' }}
                >
                    UMD
                </text>
                <text
                    x={DISC.cx}
                    y={DISC.cy + 5.1}
                    textAnchor='middle'
                    dominantBaseline='central'
                    fill='#8A8A8A'
                    fontSize='1.67'
                    fontWeight='600'
                    letterSpacing='0.18'
                    style={{ fontFamily: 'var(--font-jura), sans-serif' }}
                >
                    UNIVERSAL MEDIA DISC
                </text>
                <circle
                    cx={DISC.cx}
                    cy={DISC.cy}
                    r='34'
                    fill='none'
                    stroke='#FFFFFF'
                    strokeWidth='3'
                    strokeLinecap='round'
                    strokeDasharray='16 130'
                    transform={`rotate(-116 ${DISC.cx} ${DISC.cy})`}
                    opacity='0.4'
                />
                <g
                    fill='#B5B5B5'
                    transform='translate(6.5 85.4) scale(0.136)'
                >
                    {PSP_LOGO.map((d) => (
                        <path
                            key={d}
                            d={d}
                        />
                    ))}
                </g>
                <g
                    fill='#B5B5B5'
                    transform='translate(92.54 81.84) scale(0.02767)'
                >
                    <path d={CONTROLLER_ICON} />
                </g>
            </svg>
        </div>
    </div>
)
