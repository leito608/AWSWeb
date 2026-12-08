const headers = ["งวดวันที่", "วันในสัปดาห์", "เลข 2 ตัวที่ออกรางวัล", "รางวัลที่ 1", "เลขท้าย 3 ตัว"];

function padNumber(value, length, row) {
  if (!/^\d+$/.test(value) || value.length > length) {
    throw new Error(`Invalid lottery number on CSV row ${row}: ${value}`);
  }
  return value.padStart(length, "0");
}

export function parseLotteryCsv(csv) {
  const lines = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (lines[0] !== headers.join(",")) {
    throw new Error("Unexpected lottery CSV header");
  }

  const dates = new Set();
  const draws = lines.slice(1).map((line, index) => {
    const row = index + 2;
    const fields = line.split(",");
    if (fields.length !== headers.length) throw new Error(`Invalid CSV row ${row}`);
    const [date, weekday, twoDigit, firstPrize, threeDigit] = fields.map((field) => field.trim());
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date);
    if (!match || !weekday || dates.has(date)) throw new Error(`Invalid or duplicate date on CSV row ${row}`);
    const [, day, month, buddhistYear] = match;
    const timestamp = Date.UTC(Number(buddhistYear) - 543, Number(month) - 1, Number(day));
    const parsedDate = new Date(timestamp);
    if (parsedDate.getUTCFullYear() !== Number(buddhistYear) - 543 ||
        parsedDate.getUTCMonth() !== Number(month) - 1 ||
        parsedDate.getUTCDate() !== Number(day)) {
      throw new Error(`Invalid date on CSV row ${row}`);
    }
    dates.add(date);
    const draw = {
      date,
      weekday,
      timestamp,
      twoDigit: padNumber(twoDigit, 2, row),
      firstPrize: padNumber(firstPrize, 6, row),
      threeDigit: padNumber(threeDigit, 3, row),
    };
    if (draw.firstPrize.slice(-3) !== draw.threeDigit) {
      throw new Error(`First prize suffix does not match on CSV row ${row}`);
    }
    return draw;
  });
  if (!draws.length) throw new Error("Lottery CSV contains no draws");
  return draws.sort((a, b) => b.timestamp - a.timestamp);
}

export function twoDigitFrequencies(draws) {
  const counts = Array.from({ length: 100 }, (_, number) => ({
    number: String(number).padStart(2, "0"),
    count: 0,
  }));
  for (const draw of draws) counts[Number(draw.twoDigit)].count++;
  return counts.sort((a, b) => b.count - a.count || a.number.localeCompare(b.number));
}
