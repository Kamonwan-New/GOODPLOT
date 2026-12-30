const THAI_NUMBER_FORMAT = new Intl.NumberFormat("th-TH");
const PER_RAI_PRICE_SUFFIX = "/ ไร่";
const TOTAL_PRICE_SUFFIX = "ราคารวมทั้งแปลง";

// Joins the non-zero rai / ngan / square-wa parts, e.g. "2 ไร่ 1 งาน"; empty string when no area is set.
function areaText(property) {
  const parts = [];
  if (property.areaRai) parts.push(`${THAI_NUMBER_FORMAT.format(property.areaRai)} ไร่`);
  if (property.areaNgan) parts.push(`${property.areaNgan} งาน`);
  if (property.areaSquareWa) parts.push(`${property.areaSquareWa} ตร.ว.`);
  return parts.join(" ");
}

// Embeds a public Facebook reel/video through the official plugin iframe.
function facebookEmbedMarkup(facebookUrl) {
  const pluginSrc = `https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(facebookUrl)}&show_text=false&width=267&t=0`;
  return `<iframe src="${pluginSrc}" loading="lazy" scrolling="no" frameborder="0" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"></iframe>`;
}

// Listings with priceIsTotal are priced for the whole plot, not per rai.
function priceSuffix(property) {
  return property.priceIsTotal ? TOTAL_PRICE_SUFFIX : PER_RAI_PRICE_SUFFIX;
}
