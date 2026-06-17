import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()

function read(path) {
  return readFileSync(resolve(root, path), 'utf8')
}

const homeSections = read('apps/web/src/features/home/sections/HomeSections.tsx')
const requestForm = read('apps/web/src/features/shared/RequestForm.tsx')
const footer = read('apps/web/src/features/home/sections/Block13.tsx')
const content = read('apps/web/src/features/home/content.ts')

assert.match(homeSections, /block7__card_winbi/, 'home works block must render the legacy WinBI project card')
assert.match(homeSections, /block10__card--reversed/, 'reviews block must support reversed review card order')

assert.match(requestForm, /import \{ SmartCaptcha \} from '@yandex\/smart-captcha'/, 'request form must use the real Yandex SmartCaptcha component')
assert.match(requestForm, /captchaToken/, 'request form must track SmartCaptcha token')
assert.match(requestForm, /NEXT_PUBLIC_SMART_CAPTCHA_SITEKEY/, 'request form must read public SmartCaptcha sitekey')
assert.match(requestForm, /personalDataConsent/, 'request form must track personal data consent')
assert.match(requestForm, /Политик\S* в отношении обработки персональных данных/, 'request form must mention personal data policy')

assert.match(footer, /block13__watermark/, 'home footer must render the legacy footer watermark')
assert.match(footer, /block13__email-form/, 'home footer must render the legacy email subscription form')
assert.match(content, /HOME_FOOTER/, 'home content must include legacy footer content')

console.log('Home landing legacy parity assertions passed')
