import { NoneFrame } from './NoneFrame'
import { ThreeDSFrame } from './ThreeDSFrame'
import { DSIFrame } from './DSIFrame'
import { UMDFrame } from './UMDFrame'
import { UMDBackDiscFrame } from './UMDBackDiscFrame'
import type { ConsoleFrameStyle, FrameDefinition, FrameIcon } from './types'

export { CONSOLE_FRAME_STYLES } from './types'
export type {
    ConsoleFrameStyle,
    FrameComponent,
    FrameDefinition,
    FrameIcon,
} from './types'

export const FRAMES: Record<ConsoleFrameStyle, FrameDefinition> = {
    none: { Component: NoneFrame },
    '3ds': { Component: ThreeDSFrame },
    dsi: { Component: DSIFrame },
    umd: { Component: UMDFrame },
    'umd-back-disc': { Component: UMDBackDiscFrame },
}

export type FrameProps = {
    style: ConsoleFrameStyle
    icon: FrameIcon
}

export const Frame = ({ style, icon }: FrameProps) => {
    const { Component } = FRAMES[style]
    return <Component icon={icon} />
}
