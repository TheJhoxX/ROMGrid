import { discMaskImage, IconMask } from './mask'
import { UMD_GEOMETRY } from './umdGeometry'
import type { FrameComponent } from './types'

const hubCenter = (UMD_GEOMETRY.hubInner + UMD_GEOMETRY.hubOuter) / 2
const hubWidth = UMD_GEOMETRY.hubOuter - UMD_GEOMETRY.hubInner
const rimCenter = (UMD_GEOMETRY.rimInner + UMD_GEOMETRY.rimOuter) / 2
const rimWidth = UMD_GEOMETRY.rimOuter - UMD_GEOMETRY.rimInner

export const UMDBackDiscFrame: FrameComponent = ({ icon }) => (
    <div className='@container flex h-full w-full items-center justify-center'>
        <div className='relative aspect-square h-[100cqmin] w-[100cqmin]'>
            <IconMask
                className='absolute inset-0'
                icon={icon}
                maskImage={discMaskImage(
                    UMD_GEOMETRY.maskOuter,
                    UMD_GEOMETRY.maskHole,
                )}
                underlayClassName='absolute inset-0 bg-[#E7E7E7]'
            />
            <svg
                className='pointer-events-none absolute inset-0 h-full w-full'
                viewBox='0 0 100 100'
                aria-hidden='true'
            >
                <circle
                    cx='50'
                    cy='50'
                    r='44.4'
                    fill='none'
                    stroke='#000000'
                    strokeWidth='2.4'
                    opacity='0.08'
                />
                <circle
                    cx='50'
                    cy='50'
                    r='40.2'
                    fill='none'
                    stroke='#FFFFFF'
                    strokeWidth='4.2'
                    strokeLinecap='round'
                    strokeDasharray='32 240'
                    transform='rotate(-124 50 50)'
                    opacity='0.38'
                />
                <circle
                    cx='50'
                    cy='50'
                    r={rimCenter}
                    fill='none'
                    stroke='#C2C2C2'
                    strokeWidth={rimWidth}
                />
                <circle
                    cx='50'
                    cy='50'
                    r={UMD_GEOMETRY.rimInner + 0.35}
                    fill='none'
                    stroke='#FFFFFF'
                    strokeWidth='0.55'
                    opacity='0.85'
                />
                <circle
                    cx='50'
                    cy='50'
                    r={hubCenter}
                    fill='none'
                    stroke='#C2C2C2'
                    strokeWidth={hubWidth}
                />
                <circle
                    cx='50'
                    cy='50'
                    r={UMD_GEOMETRY.hubInner + 1.15}
                    fill='none'
                    stroke='#FFFFFF'
                    strokeWidth='0.7'
                    opacity='0.7'
                />
                <circle
                    cx='50'
                    cy='50'
                    r={UMD_GEOMETRY.hubOuter - 0.2}
                    fill='none'
                    stroke='#9A9A9A'
                    strokeWidth='0.45'
                />
                <circle
                    cx='50'
                    cy='50'
                    r={UMD_GEOMETRY.hubInner + 0.15}
                    fill='none'
                    stroke='#6E6E6E'
                    strokeWidth='0.6'
                />
            </svg>
        </div>
    </div>
)
