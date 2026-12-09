import { Jura } from 'next/font/google'
import { discMaskImage, IconMask, maskStyle } from './mask'
import type { FrameComponent } from './types'

const jura = Jura({
    subsets: ['latin'],
    variable: '--font-jura',
    display: 'swap',
})

// ECMA-365 (June 2005): case 64.00 × 65.00 mm, top arc R1 = 32 mm,
// bottom arc R2 = 70 mm, corners R3 = 5 mm. The 60 mm disc is 60/64 of
// the width. It sits ~1.5 mm below the top-arc centre so the gap under
// the window is tighter than the centered 3 mm. Hub is ~0.42 of the window.
const DISC = { cx: 50, cy: 51.5, radius: 45.21 }
const WINDOW = 44.31
const HUB = 18.5

const artMask = discMaskImage(49, 0)
const artBox = {
    left: `${DISC.cx - DISC.radius}%`,
    top: `${DISC.cy - DISC.radius}%`,
    width: `${DISC.radius * 2}%`,
    height: `${DISC.radius * 2}%`,
}

const circle = (cx: number, cy: number, radius: number) =>
    `M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy + radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy - radius}`

const SHELL = `M 2.74 49.26 A 47.26 47.26 0 0 1 97.26 49.26 L 97.26 81.94 A 7.38 7.38 0 0 1 92.95 88.65 A 103.38 103.38 0 0 1 7.05 88.65 A 7.38 7.38 0 0 1 2.74 81.94 Z ${circle(DISC.cx, DISC.cy, WINDOW)}`

export const UMDFrame: FrameComponent = ({ icon }) => (
    <div
        className={`@container flex h-full w-full items-center justify-center ${jura.variable}`}
    >
        <div className='relative aspect-square h-[100cqmin] w-[100cqmin]'>
            <div
                className='absolute'
                style={artBox}
            >
                <IconMask
                    className='absolute inset-0'
                    icon={icon}
                    maskImage={artMask}
                    underlayClassName='absolute inset-0 bg-[#2C2C2C]'
                />
                <div
                    className='pointer-events-none absolute inset-0'
                    style={{
                        ...maskStyle(artMask),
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
                    strokeWidth='0.8'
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
            </svg>
        </div>
    </div>
)
