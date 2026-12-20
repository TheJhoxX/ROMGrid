import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fitFrameToSquare } from '../src/features/icon-editor/frames/fit-frame.ts'
import { SHELL_BOUNDS as ds } from '../src/features/icon-editor/frames/ds-cartridge/geometry.ts'
import { SHELL_BOUNDS as umd } from '../src/features/icon-editor/frames/umd/artwork.ts'

test('DS and UMD fill one axis and center the painted outline without distortion', () => {
    for (const [viewport, drawing] of [
        [{ width: 329, height: 351 }, ds],
        [{ width: 100, height: 100 }, umd],
    ]) {
        const style = fitFrameToSquare(viewport, drawing)
        const scaleX = parseFloat(style.width) / viewport.width
        const scaleY = parseFloat(style.height) / viewport.height
        const offset = (value) => Number(value.match(/ - (.+)cqmin/)[1])
        const left = 50 - offset(style.left) + drawing.x * scaleX
        const top = 50 - offset(style.top) + drawing.y * scaleY
        const right = left + drawing.width * scaleX
        const bottom = top + drawing.height * scaleY

        assert.ok(Math.abs(scaleX - scaleY) < 1e-10)
        assert.ok(Math.abs((left + right) / 2 - 50) < 1e-10)
        assert.ok(Math.abs((top + bottom) / 2 - 50) < 1e-10)
        assert.ok(left >= 0 && right <= 100 && right > left)
        assert.ok(Math.abs(top) < 1e-10 && Math.abs(bottom - 100) < 1e-10)
    }
})
