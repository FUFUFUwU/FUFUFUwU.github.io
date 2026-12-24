import { chromium } from 'playwright-core'
import { preview } from 'vite'
export async function run(test, channel='chrome') {
  const server = await preview({preview:{host:'127.0.0.1', port:0, open:false}})
  const url = server.resolvedUrls.local[0]
  try {
    const browser = await chromium.launch({channel})
    try {await test(browser,url)} finally {await browser.close()}
  } finally {await server.close()}
}
