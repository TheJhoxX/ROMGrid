import { discMaskImage, IconMask, maskStyle } from './mask'
import type { FrameComponent } from './types'

const DISC = { cx: 50, cy: 46, radius: 33 }
const WINDOW = 31
const HUB = 13

const artMask = discMaskImage(49, 0)
const artBox = {
    left: `${DISC.cx - DISC.radius}%`,
    top: `${DISC.cy - DISC.radius}%`,
    width: `${DISC.radius * 2}%`,
    height: `${DISC.radius * 2}%`,
}

const circle = (cx: number, cy: number, radius: number) =>
    `M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy + radius} A ${radius} ${radius} 0 1 0 ${cx} ${cy - radius}`

// Round top. The sides drift out, kick into a small foot, then meet a flat base.
// The second subpath is the window; even-odd leaves it open.
const SHELL = `M 50 10 C 74 10 88 22 88 44 L 88 62 C 88 72 94 78 86 86 C 78 92 64 93 50 93 C 36 93 22 92 14 86 C 6 78 12 72 12 62 L 12 44 C 12 22 26 10 50 10 Z ${circle(DISC.cx, DISC.cy, WINDOW)}`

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
                    y={DISC.cy - 1.35}
                    textAnchor='middle'
                    dominantBaseline='central'
                    fill='#3A7EC8'
                    fontSize='6.6'
                    fontWeight='400'
                    letterSpacing='0.22'
                    style={{ fontFamily: 'var(--font-sans)' }}
                >
                    UMD
                </text>
                <text
                    x={DISC.cx}
                    y={DISC.cy + 3.55}
                    textAnchor='middle'
                    dominantBaseline='central'
                    fill='#8A8A8A'
                    fontSize='1.22'
                    fontWeight='500'
                    letterSpacing='0.18'
                    style={{ fontFamily: 'var(--font-sans)' }}
                >
                    UNIVERSAL MEDIA DISC
                </text>
                <circle
                    cx={DISC.cx}
                    cy={DISC.cy}
                    r='24'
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
