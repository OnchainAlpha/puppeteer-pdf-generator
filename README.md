# Puppeteer PDF generator layout preview

**[Try the live demo →](https://onchainalpha.github.io/puppeteer-pdf-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Estimate how much space a printed report needs. **Seventy rows take three A4 sheets in portrait or four in landscape** with the sample margins.

![A4 portrait preview with 20 mm margins, a table header and 30 rows on the first sheet.](preview.png)

## Try it in your browser

1. Press **Next** twice. The last sheet contains rows 61–70.
2. Select **Landscape**. Capacity falls to 19 rows per sheet.
3. Reduce the margin and compare the number of sheets required.

The model subtracts two equal margins and a 17 mm header from the paper height. It divides the remaining space into 8 mm rows and rounds down. Rows never wrap or split. The final browser print layout may differ.

This independent Wirebrain page estimates print layout. It creates no PDF file and connects to no browser or server.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { printPlan } = require("./model.js");
const report = printPlan({ landscape: true });
console.log(report.capacity, report.pages.length); // 19 4
```

[Download the demo](https://github.com/OnchainAlpha/puppeteer-pdf-generator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## Puppeteer reference

The [PDF options](https://pptr.dev/api/puppeteer.pdfoptions) configure [Page.pdf](https://pptr.dev/api/puppeteer.page.pdf). This example illustrates the margin setting on a short local document. This separate snippet assumes a fresh blank Puppeteer `page` in an async function. The interactive demo does not run it.

```javascript
await page.evaluate(() => {
  document.body.style.margin = "0";
  document.body.textContent = "Inventory report · Sample";
});
const pdf = await page.pdf({
  format: "A4",
  margin: { top: "20mm", bottom: "20mm", left: "20mm", right: "20mm" },
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20puppeteer-pdf-generator) to request access. Mention `puppeteer-pdf-generator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
