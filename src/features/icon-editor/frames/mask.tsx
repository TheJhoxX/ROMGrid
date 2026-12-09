import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { IconLayer } from './IconLayer'
import type { FrameIcon } from './types'

type IconMaskProps = {
    icon: FrameIcon
    maskImage: string
    className?: string
    underlayClassName?: string
}

const circlePath = (radius: number) => {
    const center = 50
    return `M ${center} ${center - radius} A ${radius} ${radius} 0 1 0 ${center} ${center + radius} A ${radius} ${radius} 0 1 0 ${center} ${center - radius}`
}

// CSS mask-image reads alpha, not luminance, so a black-filled hole would stay
// opaque. The ring is a single even-odd path: painted label, unpainted center.
export const discMaskImage = (outerRadius: number, innerRadius: number) => {
    const ring =
        innerRadius > 0
            ? `${circlePath(outerRadius)} ${circlePath(innerRadius)}`
            : circlePath(outerRadius)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><path fill="white" fill-rule="evenodd" d="${ring}"/></svg>`
    return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`
}

export const maskStyle = (maskImage: string): CSSProperties => ({
    maskImage,
    WebkitMaskImage: maskImage,
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
    maskSize: '100% 100%',
    WebkitMaskSize: '100% 100%',
    maskMode: 'alpha',
})

export const IconMask = ({
    icon,
    maskImage,
    className,
    underlayClassName,
}: IconMaskProps) => {
    return (
        <div
            className={cn('relative', className)}
            style={maskStyle(maskImage)}
        >
            {underlayClassName ? <div className={underlayClassName} /> : null}
            <IconLayer icon={icon} />
        </div>
    )
}
