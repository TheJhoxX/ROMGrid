import { discMaskImage, IconMask, maskStyle } from './mask'
import type { FrameComponent } from './types'

const DISC = { cx: 50, cy: 50, radius: 35.4 }
const WINDOW = 34
const HUB = 14.2

const artMask = discMaskImage(49, 0)
const artBox = {
    left: `${DISC.cx - DISC.radius}%`,
    top: `${DISC.cy - DISC.radius}%`,
    width: `${DISC.radius * 2}%`,
    height: `${DISC.radius * 2}%`,
}

const circle = (cx: number, cy: number, radius: number) =>
    `M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy + radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy - radius}`

// Most of a circle. Near the base the outline opens a little, then flattens.
// The second subpath is the window; even-odd leaves it open.
const SHELL = `M 12 48 A 38 38 0 0 1 88 48 L 89 76 C 90 82 91 86 86 91 L 14 91 C 9 86 10 82 11 76 Z ${circle(DISC.cx, DISC.cy, WINDOW)}`

export const UMDFrame: FrameComponent = ({ icon }) => (
    <div className='@container flex h-full w-full items-center justify-center'>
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
                    y={DISC.cy - 1.55}
                    textAnchor='middle'
                    dominantBaseline='central'
                    fill='#3A7EC8'
                    fontSize='7.2'
                    fontWeight='400'
                    letterSpacing='0.22'
                    style={{ fontFamily: 'var(--font-sans)' }}
                >
                    UMD
                </text>
                <text
                    x={DISC.cx}
                    y={DISC.cy + 3.9}
                    textAnchor='middle'
                    dominantBaseline='central'
                    fill='#8A8A8A'
                    fontSize='1.28'
                    fontWeight='500'
                    letterSpacing='0.18'
                    style={{ fontFamily: 'var(--font-sans)' }}
                >
                    UNIVERSAL MEDIA DISC
                </text>
                <circle
                    cx={DISC.cx}
                    cy={DISC.cy}
                    r='26'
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
