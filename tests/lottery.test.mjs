import test from "node:test";
import assert from "node:assert/strict";
import { parseLotteryCsv, twoDigitFrequencies } from "../lib/lottery.mjs";

const header = "งวดวันที่,วันในสัปดาห์,เลข 2 ตัวที่ออกรางวัล,รางวัลที่ 1,เลขท้าย 3 ตัว";

test("parses, pads, and sorts lottery draws by Buddhist calendar date", () => {
  const draws = parseLotteryCsv(`${header}\n01/01/2568,พุธ,6,123,123\n16/01/2568,พฤหัสบดี,06,123004,4`);
  assert.deepEqual(draws.map(({ date, twoDigit, firstPrize, threeDigit }) => ({ date, twoDigit, firstPrize, threeDigit })), [
    { date: "16/01/2568", twoDigit: "06", firstPrize: "123004", threeDigit: "004" },
    { date: "01/01/2568", twoDigit: "06", firstPrize: "000123", threeDigit: "123" },
  ]);
  assert.deepEqual(twoDigitFrequencies(draws)[0], { number: "06", count: 2 });
  assert.equal(twoDigitFrequencies(draws).length, 100);
});

test("rejects malformed, duplicate, or inconsistent data", () => {
  for (const data of [
    "wrong header\n",
    `${header}\n31/02/2568,จันทร์,1,123,123`,
    `${header}\n01/01/2568,พุธ,100,123,123`,
    `${header}\n01/01/2568,พุธ,1,123,124`,
    `${header}\n01/01/2568,พุธ,1,123,123\n01/01/2568,พุธ,2,123,123`,
    header,
  ]) assert.throws(() => parseLotteryCsv(data));
});
