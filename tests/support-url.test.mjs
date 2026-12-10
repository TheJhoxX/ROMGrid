import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getSupportUrl } from '../src/features/home/support-url.ts'

test('accepts a Buy Me a Coffee HTTPS profile URL', () => {
    assert.equal(
        getSupportUrl('https://buymeacoffee.com/example'),
        'https://buymeacoffee.com/example',
    )
    assert.equal(
        getSupportUrl(' https://buymeacoffee.com/example/ '),
        'https://buymeacoffee.com/example/',
    )
})
test('hides the button for absent, unsafe or non-profile URLs', () => {
    for (const value of [
        undefined,
        '',
        'not a URL',
        'javascript:alert(1)',
        'http://buymeacoffee.com/example',
        'https://buymeacoffee.com',
        'https://buymeacoffee.com.evil.example/example',
        'https://evil.example/buymeacoffee.com',
        'https://u:p@buymeacoffee.com/example',
        'https://buymeacoffee.com:444/example',
        'https://buymeacoffee.com/example/extra',
        'https://buymeacoffee.com/example?x=y',
    ]) {
        assert.equal(getSupportUrl(value), null, String(value))
    }
})
