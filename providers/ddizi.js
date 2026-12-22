// FirefoxForge Nuvio provider · Ddizi
// Nuvio plugins sadece STREAM sağlar (katalog/Stremio addon değil).
// API: getStreams({ type, id, title, year, ... })

var BASE = "https://www.ddizi.tel";

function absUrl(u){
  if(!u) return null;
  if(/^https?:\/\//i.test(u)) return u;
  if(u.charAt(0)==="/")) return BASE + u;
  return BASE + "/" + u;
}

async function getStreams(ctx) {
  // ctx: { type: "movie"|"tv", id, title, year, season, episode }
  var title = (ctx && (ctx.title || ctx.name)) || "";
  var results = [];
  try {
    // İSKELET: siteye özel scraping buraya yazılır.
    // Tarif arama: {mainUrl}/?s={query}
    // Örnek dönüş formatı:
    // results.push({
    //   name: "720p · "+title,
    //   url: "https://example.com/video.m3u8",
    //   quality: "720p",
    //   type: "hls",
    //   headers: { Referer: BASE }
    // });
  } catch (e) {}
  return results;
}

module.exports = { getStreams };
