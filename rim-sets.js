// Column C is not exported. Use its code only on an exact row, side and
// description match. Repeat listings use the same code across category tabs.
// Permissions, stock status and prices always come from the current export.
const rimCodes = new Map();
for(const [code, side, description, ...skus] of [
  ["18R5871-1.1", "FRONT", "5871 18X8 5X120 ET32 CB72.6 GLOSS BLACK MACHINE FACE + BLACK COAT", "18X-ROW-38"],
  ["18R5871-1.2", "REAR", "5871 18X9 5X120 ET35 CB72.6 GLOSS BLACK MACHINE FACE + BLACK COAT", "18X-ROW-39"],
  ["18RMDM029-3.1", "FRONT", "MDM029 18X8.5 5X120 ET32 CB72.6 GLOSS BLACK LP", "18X-ROW-123"],
  ["18RMDM029-3.2", "REAR", "MDM029 18X9.5 5X120 ET38 CB72.6 GLOSS BLACK LP", "18X-ROW-124"],
  ["18RRFF021-1.3", "FRONT", "RFF021 18X8 5X113.1 ET38 CB73.1 ULTRA BRONZE MILLING", "18X-ROW-175"],
  ["18RRFF021-1.4", "REAR", "RFF021 18X9 5X113.1 ET40 CB73.1 ULTRA BRONZE MILLING", "18X-ROW-176"],
  ["18RRFF101-3.1", "FRONT", "RFF101 18X8.5 5X120 ET35 CB73.1 GLOSS BLACK MILLING", "18X-ROW-215"],
  ["18RRFF101-3.2", "REAR", "RFF101 18X9.5 5X120 ET40 CB73.1 GLOSS BLACK MILLING", "18X-ROW-216"],
  ["18RRFF101-3.3", "FRONT", "RFF101 18X8.5 5X120 ET35 CB73.1 HYPER BLACK MILLING LIP POLISH", "18X-ROW-217"],
  ["18RRFF101-3.4", "REAR", "RFF101 18X9.5 5X120 ET40 CB73.1 HYPER BLACK MILLING LIP POLISH", "18X-ROW-218"],
  ["18RRFFV5-1.1", "FRONT", "RFF-V5 18X8 5X113.1 ET40 CB73.1 GLOSS BLACK LP", "18X-ROW-270", "NEW ARRIVAL-ROW-864"],
  ["18RRFFV5-1.2", "REAR", "RFF-V5 18X9 5X113.1 ET40 CB73.1 GLOSS BLACK LP", "18X-ROW-271", "NEW ARRIVAL-ROW-865"],
  ["18RRFFV5-1.3", "FRONT", "RFF-V5 18X8 5X113.1 ET40 CB73.1 HYPER SILVER LP", "18X-ROW-272", "NEW ARRIVAL-ROW-866"],
  ["18RRFFV5-1.4", "REAR", "RFF-V5 18X9 5X113.1 ET40 CB73.1 HYPER SILVER LP", "18X-ROW-273", "NEW ARRIVAL-ROW-867"],
  ["18RRFFV5-1.5", "FRONT", "RFF-V5 18X8 5X113.1 ET40 CB73.1 HYPER BLACK LP", "18X-ROW-274", "NEW ARRIVAL-ROW-868"],
  ["18RRFFV5-1.6", "REAR", "RFF-V5 18X9 5X113.1 ET40 CB73.1 HYPER BLACK LP", "18X-ROW-275", "NEW ARRIVAL-ROW-869"],
  ["18RRFFV5-1.7", "FRONT", "RFF-V5 18X8 5X113.1 ET40 CB73.1 GLOSS BLACK MF LP BLACK COAT", "18X-ROW-276", "NEW ARRIVAL-ROW-870"],
  ["18RRFFV5-1.8", "REAR", "RFF-V5 18X9 5X113.1 ET40 CB73.1 GLOSS BLACK MF LP BLACK COAT", "18X-ROW-277", "NEW ARRIVAL-ROW-871"],
  ["18RRFT03-1.1", "FRONT", "RFT03 18X8 5X113.1 ET38 CB73.1 GLOSS BLACK LP", "18X-ROW-284", "NEW ARRIVAL-ROW-878"],
  ["18RRFT03-1.2", "REAR", "RFT03 18X9 5X113.1 ET42 CB73.1 GLOSS BLACK LP", "18X-ROW-285", "NEW ARRIVAL-ROW-879"],
  ["18RRFT03-1.3", "FRONT", "RFT03 18X8 5X113.1 ET38 CB73.1 HYPER BLACK LP", "18X-ROW-286", "NEW ARRIVAL-ROW-880"],
  ["18RRFT03-1.4", "REAR", "RFT03 18X9 5X113.1 ET42 CB73.1 HYPER BLACK LP", "18X-ROW-287", "NEW ARRIVAL-ROW-881"],
  ["18RRFT03-1.5", "FRONT", "RFT03 18X8 5X113.1 ET38 CB73.1 BRUSH SILVER LP", "18X-ROW-288", "NEW ARRIVAL-ROW-882"],
  ["18RRFT03-1.6", "REAR", "RFT03 18X9 5X113.1 ET42 CB73.1 BRUSH SILVER LP", "18X-ROW-289", "NEW ARRIVAL-ROW-883"],
  ["18RRFT03-1.7", "FRONT", "RFT03 18X8 5X113.1 ET38 CB73.1 BLACK CHROME", "18X-ROW-290", "NEW ARRIVAL-ROW-884"],
  ["18RRFT03-1.8", "REAR", "RFT03 18X9 5X113.1 ET42 CB73.1 BLACK CHROME", "18X-ROW-291", "NEW ARRIVAL-ROW-885"],
  ["18RRFT6082-1.1", "FRONT", "RFT6082-A 18X8 5X120 ET32 CB72.6 GLOSS BLACK MILLING", "18X-ROW-297"],
  ["18RRFT6082-1.2", "REAR", "RFT6082-B 18X9 5X120 ET35 CB72.6 GLOSS BLACK MILLING", "18X-ROW-298"],
  ["18RZR167-1.1", "FRONT", "ZR167 18X8 5X120 ET35 CB72.6 FLAT BLACK", "18X-ROW-337"],
  ["18RZR167-1.2", "REAR", "ZR167 18X9 5X120 ET37 CB72.6 FLAT BLACK", "18X-ROW-338"],
  ["19R5581-1.1", "FRONT", "5581 19X8.5 5X113.1 ET42 CB73.1 GLOSS BLACK MACHINE FACE + B5", "19X-ROW-13"],
  ["19R5581-1.2", "REAR", "5581 19X9.5 5X113.1 ET40 CB73.1 GLOSS BLACK MACHINE FACE + B5", "19X-ROW-14"],
  ["19R5581-2.3", "FRONT", "5581 19X8.5 5X120 ET32 CB72.6 GLOSS BLACK MACHINE FACE + BLACK COAT", "19X-ROW-17"],
  ["19R8114-2.2", "REAR", "8114 19X9.5 5X113.1 ET40 CB73.1 FLAT BLACK LIP POLISH", "19X-ROW-28"],
  ["19RD5861-1.2", "REAR", "D5861 19X9.5 5X120 ET35 CB72.6 GLOSS BLACK MILLING/LIP POLISH", "19X-ROW-38"],
  ["19RD5861-1.4", "REAR", "D5861 19X9.5 5X120 ET35 CB72.6 HYPER BLACK MILLING/LIP POLISH", "19X-ROW-40"],
  ["19RFBX124-1.1", "FRONT", "FBX124-9 19X8.5 5X120 ET35 CB72.6 BLACK", "19X-ROW-45"],
  ["19RFBX124-1.2", "REAR", "FBX124-9 19X9.5 5X120 ET38 CB72.6 BLACK", "19X-ROW-46"],
  ["19RFBX124-1.3", "FRONT", "FBX124 19X8.5 5X120 ET35 CB72.6 FLAT BLACK", "19X-ROW-47"],
  ["19RFBX124-1.4", "REAR", "FBX124 19X9.5 5X120 ET38 CB72.6 FLAT BLACK", "19X-ROW-48"],
  ["19RMDM050-2.1", "FRONT", "MDM050 19X8.5 5X120 ET35 CB73.1 HYPER BLACK MILLING", "19X-ROW-68"],
  ["19RMDM050-2.2", "REAR", "MDM050 19X9.5 5X120 ET40 CB73.1 HYPER BLACK MILLING", "19X-ROW-69"],
  ["19RMDM050-2.3", "FRONT", "MDM050 19X8.5 5X120 ET35 CB73.1 GLOSS BLACK MILLING", "19X-ROW-70"],
  ["19RMDM050-2.4", "REAR", "MDM050 19X9.5 5X120 ET40 CB73.1 GLOSS BLACK MILLING", "19X-ROW-71"],
  ["19RMDM114-2.1", "FRONT", "MDM114 19X8.5 5X120 ET32 CB73.1 GLOSS BLACK", "19X-ROW-83"],
  ["19RMDM114-2.2", "REAR", "MDM114 19X9.5 5X120 ET38 CB73.1 GLOSS BLACK", "19X-ROW-84"],
  ["19RMDM114-3.1", "FRONT", "MDM114 19X8.5 5X113.1 ET32 CB73.1 GLOSS BLACK", "19X-ROW-85"],
  ["19RMDM114-3.2", "REAR", "MDM114 19X9.5 5X113.1 ET38 CB73.1 GLOSS BLACK", "19X-ROW-86"],
  ["19RMDM114-3.3", "FRONT", "MDM114 19X8.5 5X113.1 ET32 CB73.1 HYPER BLACK", "19X-ROW-87"],
  ["19RMDM114-3.4", "REAR", "MDM114 19X9.5 5X113.1 ET38 CB73.1 HYPER BLACK", "19X-ROW-88"],
  ["19RMDM193-5.1", "FRONT", "MDM193 19X8.5 5X120 ET32 CB72.6 GLOSS BLACK", "19X-ROW-101", "NEW ARRIVAL-ROW-1005"],
  ["19RMDM193-5.2", "REAR", "MDM193 19X9.5 5X120 ET35 CB72.6 GLOSS BLACK", "19X-ROW-102", "NEW ARRIVAL-ROW-1006"],
  ["19RMDM193-5.3", "FRONT", "MDM193 19X8.5 5X120 ET32 CB72.6 HYPER BLACK", "19X-ROW-103", "NEW ARRIVAL-ROW-1007"],
  ["19RMDM193-5.4", "REAR", "MDM193 19X9.5 5X120 ET35 CB72.6 HYPER BLACK", "19X-ROW-104"],
  ["19RRFF101-1.1", "FRONT", "RFF101 19X8.5 5X113.1 ET40 CB73.1 GLOSS BLACK MILLING", "19X-ROW-112"],
  ["19RRFF101-1.2", "REAR", "RFF101 19X9.5 5X113.1 ET40 CB73.1 GLOSS BLACK MILLING", "19X-ROW-113"],
  ["19RRFF101-1.3", "FRONT", "RFF101 19X8.5 5X113.1 ET40 CB73.1 HYPER BLACK /BLACK LIP POLISH", "19X-ROW-114"],
  ["19RRFF101-1.4", "REAR", "RFF101 19X9.5 5X113.1 ET40 CB73.1 HYPER BLACK /BLACK LIP POLISH", "19X-ROW-115"],
  ["19RRFF101-2.1", "FRONT", "RFF101 19X8.5 5X113.1 ET30 CB73.1 GLOSS BLACK MILLING", "19X-ROW-116"],
  ["19RRFF101-2.2", "REAR", "RFF101 19X9.5 5X113.1 ET35 CB73.1 GLOSS BLACK MILLING", "19X-ROW-117"],
  ["19RRFF101-2.3", "FRONT", "RFF101 19X8.5 5X113.1 ET30 CB73.1 HYPER BLACK / BLACK LIP POLISH", "19X-ROW-118"],
  ["19RRFF101-2.4", "REAR", "RFF101 19X9.5 5X113.1 ET35 CB73.1 HYPER BLACK / BLACK LIP POLISH", "19X-ROW-119"],
  ["19RRFF101-3.1", "FRONT", "RFF101 19X8.5 5X120 ET35 CB73.1 HYPER BLACK /BLACK LIP POLISH", "19X-ROW-120"],
  ["19RRFF101-3.2", "REAR", "RFF101 19X9.5 5X120 ET38 CB73.1 HYPER BLACK /BLACK LIP POLISH", "19X-ROW-121"],
  ["19RRFF101-3.3", "FRONT", "RFF101 19X8.5 5X120 ET35 CB73.1 GLOSS BLACK MILLING", "19X-ROW-122"],
  ["19RRFF101-3.4", "REAR", "RFF101 19X9.5 5X120 ET38 CB73.1 GLOSS BLACK MILLING", "19X-ROW-123"],
  ["19RRFT6082-2.1", "FRONT", "RFT6082-F 19X8.5 5X120 ET32 CB72.6 GLOSS BLACK MILLING", "19X-ROW-126"],
  ["19RRFT6082-2.2", "REAR", "RFT6082-G 19X9.5 5X120 ET35 CB72.6 GLOSS BLACK MILLING", "19X-ROW-127"],
  ["20RFG495-1.01", "FRONT", "FG495 20X10.5 5X114.3 ET25 CB66.1 GLOSS BLACK MATT BRONZE", "20X-ROW-18", "NEW ARRIVAL-ROW-1056", "FORGED-ROW-51"],
  ["20RFG495-1.02", "REAR", "FG495 20X11.5 5X114.3 ET5 CB66.1 GLOSS BLACK MATT BRONZE", "20X-ROW-19", "NEW ARRIVAL-ROW-1057", "FORGED-ROW-52"],
  ["19RMDM193-5.4", "REAR", "MDM193 19X8.5 5X120 ET35 CB72.6 HYPER BLACK", "NEW ARRIVAL-ROW-1008"],
  ["19RHCJ48-1.1", "FRONT", "HCJ48 19X8.5 5X112 ET25 CB66.6 FLAT BLACK", "FORGED-ROW-9"],
  ["19RHCJ48-1.2", "REAR", "HCJ48 19X9.5 5X112 ET37 CB66.6 FLAT BLACK", "FORGED-ROW-10"],
  ["19RHCJ48-1.3", "FRONT", "HCJ48 19X8.5 5X112 ET25 CB66.6 HYPER SILVER", "FORGED-ROW-11"],
  ["19RHCJ48-1.4", "REAR", "HCJ48 19X9.5 5X112 ET37 CB66.6 HYPER SILVER", "FORGED-ROW-12"],
  ["19RHCJ48-1.5", "FRONT", "HCJ48 19X8.5 5X112 ET25 CB66.6 HYPER BLACK", "FORGED-ROW-13"],
  ["19RHCJ48-1.6", "REAR", "HCJ48 19X9.5 5X112 ET37 CB66.6 HYPER BLACK - 1 PCS MINOR SCRATCH", "FORGED-ROW-14"],
  ["21RFG179-1.03", "FRONT", "FG179 21X9 5X112 ET21 CB66.5 FLAT BLACK", "FORGED-ROW-53"],
  ["21RFG179-1.04", "REAR", "FG179 21X10.5 5X112 ET15 CB66.5 FLAT BLACK", "FORGED-ROW-54"],
]){
  for(const sku of skus) rimCodes.set(sku, {code, side, description});
}

const rimPermissions = new Map([
  ["FLEXIBLE", ["mixed", "front", "rear"]],
  ["STAGGERED ONLY", ["mixed"]],
  ["STAGGERED + FRONT", ["mixed", "front"]],
  ["STAGGERED + REAR", ["mixed", "rear"]],
  ["FULL SET ONLY", ["front", "rear"]],
  ["FRONT ONLY", ["front"]],
  ["REAR ONLY", ["rear"]]
]);
const rimLabels = {
  mixed: ["Staggered Set", "2 Front + 2 Rear"],
  front: ["Full Front Set", "4 Front"],
  rear: ["Full Rear Set", "4 Rear"]
};
const rimBySku = new Map();
const rimGroups = new Map();

function rimText(value){
  return String(value ?? "").trim().replace(/\s+/g, " ").toUpperCase();
}

function readRimRemark(product){
  const sides = new Set();
  const permissions = new Set();
  let invalid = false;
  const remark = (product.remark || "").replace(/\[([^\[\]]*)\]/g, (original, text) => {
    const tag = rimText(text).replace(/\s*\+\s*/g, " + ");
    if(rimPermissions.has(tag)){
      permissions.add(tag);
      return "";
    }
    if(tag === "FRONT" || tag === "REAR") sides.add(tag);
    else if(!["OFFER", "FLOW FORMING", "FORGED"].includes(tag)) invalid = true;
    return original;
  });
  // Position alone keeps the product on the original whole-set ordering path.
  if(!permissions.size) return null;
  product.remark = remark.trim();
  if(!sides.size || isTyreProduct(product)) return null;
  const malformed = /[\[\]]/.test(remark.replace(/\[[^\[\]]*\]/g, ""));
  return {
    side: [...sides][0],
    permission: [...permissions][0],
    issue: invalid || malformed || sides.size !== 1 || permissions.size > 1
      ? "Check rim permissions" : ""
  };
}

function rimPriceCents(price){
  const value = String(price ?? "").trim().replace(/^RM\s*/i, "");
  if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ""] = value.replace(/,/g, "").split(".");
  const cents = Number(whole + fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}

function rimMoney(cents){
  return "RM" + (cents / 100).toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2});
}

function readRimSpecs(product, description, code){
  // Parse the entire specification including the finish. Never remove an
  // arbitrary model suffix or treat nearby PCDs as equivalent.
  const fields = description.match(/^(.+?) (\d{2})\s*X\s*(\d+(?:\.\d+)?)J? (\d+\s*X\s*\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?) ET\s*([+-]?\d+(?:\.\d+)?) CB\s*(\d+(?:\.\d+)?) (.+)$/);
  if(!fields) return null;
  const [, model, diameter, width, drill, offset, bore, finish] = fields;
  const pcd = normalizeText(drill);
  const sheetSize = rimText(product.category).match(/^(\d{2})X$/);
  if((sheetSize && sheetSize[1] !== diameter) || !Number(width) || !Number(bore)) return null;
  if(product.excelRow && product.sku !== `${product.category}-ROW-${product.excelRow}`) return null;
  const checks = {model, diameter, width, pcd, cb:bore, centerBore:bore, centreBore:bore, et:offset, offset};
  for(const [key, expected] of Object.entries(checks)){
    const actual = product[key];
    if(actual == null || actual === "") continue;
    if(key === "model" || key === "pcd"){
      if(normalizeText(actual) !== normalizeText(expected)) return null;
    }else if(Number(actual) !== Number(expected)) return null;
  }

  // The duplicate New Arrival listing for this rear contradicts both
  // the 19X sheet and the code-linked stock record (9.5 inches).
  if(code === "19RMDM193-5.4" && Number(width) !== 9.5) return null;
  // Keep the verified RFF101 offset variants separate even in a partial export.
  const variant = /^19RRFF101-[12]\.[1-4]$/.test(code) ? code.split(".")[0] : "";
  const common = [diameter, pcd, Number(bore), finish, variant,
    rimText(product.colour || product.color), rimText(product.finish)];
  const key = JSON.stringify([model, ...common]);
  const fitKey = JSON.stringify(common);
  const letterVariant = model.match(/^(.+?)\s*-\s*([A-Z])$/);
  return {model, key, fitKey, letterVariant};
}

function rimCodeSequence(code){
  // The last segment is an integer. Excel row numbers are never evidence.
  const match = rimText(code).match(/^(.+-\d+)\.(\d+)$/);
  if(!match || !Number.isSafeInteger(Number(match[2]))) return null;
  return {prefix:match[1], suffix:Number(match[2])};
}

function rimMatchCandidates(part, parts){
  if(!part.spec) return [];
  const compatible = parts.filter(other => {
    if(other.side === part.side || !other.spec) return false;
    if(other.spec.key === part.spec.key) return true;
    // Some genuine front/rear variants use consecutive model letters,
    // such as RFT6082-A/B and RFT6082-F/G. Keep the exact model names.
    // Every remaining specification (including finish) must agree.
    const a = part.spec.letterVariant, b = other.spec.letterVariant;
    if(!a || !b || a[1] !== b[1] || part.spec.fitKey !== other.spec.fitKey) return false;
    const direction = part.side === "FRONT" ? 1 : -1;
    if(b[2].charCodeAt(0) !== a[2].charCodeAt(0) + direction) return false;
    // Verified product codes, when both are known, must corroborate
    // the variant relationship. The mutual unique-match check still applies.
    if(part.sequence && other.sequence &&
        (part.sequence.prefix !== other.sequence.prefix ||
         other.sequence.suffix !== part.sequence.suffix + direction)) return false;
    return true;
  });
  // A unique specification match needs no code convention. Only break
  // ties when all codes are known, before looking at permissions or stock.
  if(compatible.length < 2 || !part.sequence || compatible.some(other => !other.sequence)) return compatible;
  const next = part.sequence.suffix + (part.side === "FRONT" ? 1 : -1);
  const consecutive = compatible.filter(other =>
    other.sequence.prefix === part.sequence.prefix && other.sequence.suffix === next
  );
  return consecutive.length ? consecutive : compatible;
}

function rimCodesForCatalogue(list){
  // These RFF-V5 listings move between rows on export. Only alias a
  // unique 18X listing and its New Arrival copy for each confirmed size.
  const codes = new Map(rimCodes);
  for(const [code, side, description] of [
    ["18RRFFV5-1.9", "FRONT", "RFF-V5 18X8 5X113.1 ET40 CB73.1 CHROME"],
    ["18RRFFV5-1.91", "REAR", "RFF-V5 18X9 5X113.1 ET40 CB73.1 CHROME"],
    ["18RRFFV5-2.1", "FRONT", "RFF-V5 18X8 5X120 ET32 CB72.6 GLOSS BLACK LP"],
    ["18RRFFV5-2.2", "REAR", "RFF-V5 18X9 5X120 ET40 CB72.6 GLOSS BLACK LP"]
  ]){
    const rows = list.filter(p => (p.category === "18X" || p.category === "NEW ARRIVAL") &&
      rimText(p.description) === description);
    if(new Set(rows.map(p => p.category)).size !== rows.length) continue;
    for(const row of rows) codes.set(row.sku, {code, side, description});
  }
  return codes;
}

function indexRimSets(list){
  // A refreshed catalogue invalidates the choices in an open dialog.
  const dialog = document.querySelector(".rimDialog[open]");
  if(dialog){
    dialog.close();
    showOrderLimitNotification("Selection changed. Please review your rim set.");
  }
  rimBySku.clear();
  rimGroups.clear();
  const codes = rimCodesForCatalogue(list);
  const components = new Map();
  const seen = new Set();
  const duplicates = new Set();
  for(const product of list){
    if(seen.has(product.sku)) duplicates.add(product.sku);
    seen.add(product.sku);
    const tags = readRimRemark(product);
    if(!tags) continue;
    const description = rimText(product.description);
    const ref = codes.get(product.sku);
    const verified = ref && ref.side === tags.side && ref.description === description;
    const code = verified ? ref.code : product.sku;
    const spec = readRimSpecs(product, description, verified ? code : "");
    const price = rimPriceCents(product.price);
    const part = {product, ...tags, code, sequence:rimCodeSequence(code), spec, price, description, choices:[]};
    if(!spec || !code || price == null) part.issue = "Check rim specifications or price";
    if(ref && ref.description === description && ref.side !== part.side) part.issue = "Check rim position";
    if(!components.has(code)) components.set(code, part);
    const first = components.get(code);
    if(first !== part && (first.side !== part.side || first.description !== description || first.spec?.key !== spec?.key ||
        first.permission !== part.permission || first.price !== price ||
        rimText(first.product.status) !== rimText(product.status) || part.issue)){
      first.issue = "Inconsistent duplicate listings";
    }
    rimBySku.set(product.sku, first);
  }

  const parts = [...components.values()];
  for(const sku of duplicates){
    if(rimBySku.has(sku)) rimBySku.get(sku).issue = "Duplicate rim SKU";
  }
  for(const part of parts){
    part.matches = rimMatchCandidates(part, parts);
  }
  for(const part of parts){
    const [other] = part.matches;
    const paired = part.matches.length === 1 && other.matches.length === 1 && other.matches[0] === part;
    if(part.matches.some(candidate => candidate.issue || candidate.permission !== part.permission)){
      part.issue ||= "Conflicting rim permissions or data";
    }
    if(!paired) part.pairIssue = other ? "Ambiguous match" : "No compatible match";
  }
  for(const part of parts){
    if(part.issue || part.pairIssue) console.warn("Rim ordering:", part.product.sku, part.issue || part.pairIssue);
    if(part.issue) continue;
    const peer = part.pairIssue ? null : part.matches[0];
    const [front, rear] = part.side === "FRONT" ? [part, peer] : [peer, part];
    for(const type of rimPermissions.get(part.permission)){
      const members = type === "mixed" ? [front, rear] : [type === "front" ? front : rear];
      if(members.some(member => !member || member.issue)) continue;
      const sku = "rim:" + type + ":" + members.map(m => encodeURIComponent(m.code).replace(/'/g, "%27")).join(":");
      if(!rimGroups.has(sku)){
        const model = members[0].spec.model;
        const signature = JSON.stringify(members.map(m => [m.product.sku, m.description, m.side, m.price]));
        rimGroups.set(sku, {sku, type, model, members, signature, description:model + " — " + rimLabels[type][0]});
      }
      part.choices.push(rimGroups.get(sku));
    }
  }
}

// Half-set units allocate the existing status-based order caps. These
// are ordering limits only. No inventory quantity is inferred from status.
function rimMax(group){
  const units = group.type === "mixed" ? 1 : 2;
  let max = Infinity;
  for(const part of group.members){
    if(isSoldOut(part.product)) return 0;
    const limit = getOrderMaxQty(part.product);
    let used = 0;
    for(const [key, item] of Object.entries(cart)){
      if(key === group.sku) continue;
      const other = rimGroups.get(key);
      if(other && other.members.includes(part)) used += item.qty * (other.type === "mixed" ? 1 : 2);
    }
    max = Math.min(max, limit, Math.floor((limit * 2 - used) / units));
  }
  return Math.max(0, max);
}

function rimSubtotal(group, qty){
  return Math.round(group.members.reduce((sum, part) => sum + part.price, 0) * qty / group.members.length);
}

function rimQuantity(group, qty){
  const pcs = qty * 4 / group.members.length;
  return `${pcs / 4} ${pcs <= 4 ? "set" : "sets"} (${pcs} pcs)`;
}

function isRimCartEntry(key){
  return key.startsWith("rim:") || rimBySku.has(key) || Boolean(cart[key]?.reviewRim) ||
    (rimCodes.has(key) && !getProductBySku(key));
}

function rimReviewReason(key){
  const item = cart[key];
  if(!item || !isRimCartEntry(key)) return "";
  if(!key.startsWith("rim:")) return "Please review and reselect this rim.";
  const group = rimGroups.get(key);
  if(!group || group.signature !== item.rim?.signature || !Number.isSafeInteger(item.qty) || item.qty < 1){
    return "Selection changed. Please review and reselect this rim.";
  }
  if(item.qty > rimMax(group)) return "Insufficient Stock";
  return "";
}

function availableRimChoices(part){
  if(!part || isSoldOut(part.product)) return [];
  return part.choices.filter(group =>
    !rimReviewReason(group.sku) && getCartQty(group.sku) < rimMax(group)
  );
}

function showRimChoices(sku){
  const part = rimBySku.get(sku);
  const choices = availableRimChoices(part);
  if(!choices.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "rimDialog";
  dialog.setAttribute("aria-labelledby", "rimDialogTitle");
  const branches = getActiveBranchNames();
  // Preselection only changes the dialog. Even a single choice needs confirmation.
  const rows = choices.map((group, index) => {
    const [label, detail] = rimLabels[group.type];
    return `<label class="rimChoice">
      <input type="radio" name="rimChoice" value="${group.type}" ${index === 0 ? "checked" : ""}>
      <span><b>${label}</b><small>${detail}</small></span>
      <strong>${rimMoney(rimSubtotal(group, 1))}</strong>
    </label>`;
  });

  dialog.innerHTML = `
    <h3 id="rimDialogTitle">${escapeHtml(part.spec.model)} — Set configuration</h3>
    ${rows.join("")}
    <div class="rimDetails"></div>
    ${branches.length ? `<label>Branch<select name="rimBranch" required>
      <option value="" selected disabled>SELECT BRANCH</option>
      ${branches.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("")}
    </select></label>` : ""}
    <div class="branchEditorActions">
      <button type="button" class="rimCancel">Cancel</button>
      <button type="button" class="rimAdd">Add to Cart</button>
    </div>`;
  const branchSelect = dialog.querySelector('[name="rimBranch"]');
  const addButton = dialog.querySelector(".rimAdd");
  function validBranch(){
    return !branchSelect || getActiveBranchNames().includes(branchSelect.value);
  }
  if(branchSelect){
    addButton.disabled = true;
    branchSelect.onchange = () => { addButton.disabled = !validBranch(); };
  }
  function selection(){
    const type = dialog.querySelector('[name="rimChoice"]:checked')?.value;
    return choices.find(group => group.type === type);
  }
  function showDetails(){
    const selected = selection();
    if(!selected) return;
    dialog.querySelector(".rimDetails").innerHTML = selected.members.map(m =>
      `<small><b>${m.side === "FRONT" ? "Front" : "Rear"}</b> · ${escapeHtml(m.product.description)}</small>`
    ).join("");
  }
  showDetails();
  dialog.onchange = event => {
    if(event.target.name === "rimChoice") showDetails();
  };
  dialog.querySelector(".rimCancel").onclick = () => dialog.close();
  addButton.onclick = () => {
    if(!dialog.open || !validBranch()) return;
    const selected = selection();
    if(!availableRimChoices(rimBySku.get(sku)).includes(selected)){
      dialog.close();
      showOrderLimitNotification("Selection changed. Please review your rim set.");
      return;
    }
    const key = selected.sku;
    const item = cart[key] || {qty:0, branches:{}, rim:{
      signature:selected.signature,
      products:selected.members.map(member => member.product)
    }};
    if(branchSelect){
      const name = branchSelect.value;
      item.branches[name] = (item.branches[name] || 0) + 1;
    }
    item.qty++;
    cart[key] = item;
    dialog.close();
    renderCart();
    showOrderLimitNotification(`${selected.description} added to cart`);
  };
  dialog.onclose = () => dialog.remove();
  document.body.appendChild(dialog);
  dialog.showModal();
}

// Keep whole configurations in the cart, but show each product's share
// in the original quantity and branch controls.
function cartRowQty(sku, sets){
  return rimGroups.get(sku)?.type === "mixed" ? sets / 2 : sets;
}

function cartInputSets(sku, value){
  if(rimGroups.get(sku)?.type !== "mixed") return parseInt(value, 10);
  const sets = Number(value) * 2;
  return Number.isSafeInteger(sets) && sets >= 0 ? sets : NaN;
}

// Both cards offer the same choices, but only show orders containing
// their own component. Never create a second cart entry under a row SKU.
function orderedRimGroups(part){
  return part.choices.filter(group =>
    group.members.includes(part) && cart[group.sku] && !rimReviewReason(group.sku)
  );
}

function renderRimCardControls(part, groups){
  return groups.map(group => `
    <div data-rim-key="${group.sku}" data-row-index="${group.members.indexOf(part)}">
      <span class="rimSetChoice">${rimLabels[group.type][0]}</span>
      ${renderProductStepper(group, group.members.indexOf(part))}
    </div>`).join("");
}

function syncRimControl(row, group, active){
  const qty = getCartQty(group.sku);
  const input = row.querySelector(".qtyInput");
  if(input !== active) input.value = cartRowQty(group.sku, qty);
  const max = rimMax(group);
  row.querySelector(".qtyControls button:last-child").disabled = qty >= max;
  if(Number.isFinite(max)) input.max = cartRowQty(group.sku, max);
}

function syncRimCartInputs(active){
  for(const button of document.querySelectorAll("[data-fitment-start-order][data-rim-add]")){
    button.disabled = !availableRimChoices(rimBySku.get(button.dataset.fitmentStartOrder)).length;
  }
  for(const row of document.querySelectorAll("#cartItems .cartRow")){
    const group = rimGroups.get(row.dataset.sku);
    if(group && !rimReviewReason(group.sku)) syncRimControl(row, group, active);
  }

  // Cached category cards can be detached. Update those too, replacing
  // controls only when a configuration was added or removed.
  for(const [sku, part] of rimBySku){
    const cards = cardBySku[sku];
    if(!cards) continue;
    const groups = orderedRimGroups(part);
    const canAdd = availableRimChoices(part).length > 0;
    for(const card of cards){
      const rows = card.querySelectorAll("[data-rim-key]");
      if(rows.length !== groups.length || groups.some((group, i) => rows[i].dataset.rimKey !== group.sku)){
        updateProductOrderArea(sku);
        break;
      }
      for(const button of card.querySelectorAll(".orderArea > button")){
        button.disabled = !canAdd;
      }
      groups.forEach((group, i) => syncRimControl(rows[i], group, active));
    }
  }
}

function rimOrderLines(group, qty){
  return group.members.map(part => {
    const side = part.side === "FRONT" ? "Front" : "Rear";
    return `   ${side}: ${part.code} — ${rimQuantity(group, qty)}\n   ${part.product.description}`;
  });
}
