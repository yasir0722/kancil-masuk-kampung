// Keeps the game on the device, so that it opens fast and without internet. The browser runs this
// beside the page, and looks for a newer copy of it each time the game is opened, and every hour. A new version is
// fetched while the old one is played. The page then asks whether to open it (see Main.kt), and it is
// there the next time in any case.

// Every file of this version and its SHA-256, written here by tools/web.sh.
const FILES = {
 "icon/192.png": "5642fecb0a4d9e5aab45d3d203322eed706401598ab12bf739cb1d598db87819",
 "icon/512.png": "35e74dbc5952ed806339383af615b7994e7dbc301e08d0e2f2d75a6a9378829b",
 "icon/apple-touch.png": "a2c0fe2b1b39f92a1fc2e07f96ccb603cff3e536854b0843b586ea1c96440c69",
 "icon/maskable-512.png": "073fc81760b37f6890ff806d2643bd3a2deb4beeba525abe418cca7c034087ea",
 "img/ic_book_unknown.svg": "c2ff9cd25cc8730e4b67944f396aeeabd4708d40cb926c1da0dca97ebe68cfc3",
 "img/ic_found_anak_penyu.svg": "c7e09b51f98f85a12a056cea3facdef71588b85ac18df61b7f5369f691f9e3d6",
 "img/ic_found_bajak_kerbau.svg": "573afa2d5dd2f36ddbaf2245acf927aa4cd6fabfd5da94ba9a37017072b1d4ae",
 "img/ic_found_beca_berhias.svg": "6952209d658faff6adb3ecc0c4625f3ca6bd31aed040cbc1c00fcc95897189a2",
 "img/ic_found_bunga_pakma.svg": "13c3cb4cde594f9e78369190100c81a04444439c18fe859d0b4f6431b32aef49",
 "img/ic_found_burung_hantu.svg": "a329dcf1dc50aaffacf7ae5f14a96ce284b03a29150c523291c594c451afbce1",
 "img/ic_found_enggang.svg": "d64c7a443e9d416c9f2301be939ddd18555307c3f3196746493d1d0ed5e02d04",
 "img/ic_found_juara_gasing.svg": "8c307a099b1689d06f39fa6688a2de60014bee150e46b627be7607b4da38a22a",
 "img/ic_found_kelip_kelip.svg": "790a34bd4e80a2e57eb257e371505e4e2874e94703b5dd28736d992ebecb8dc0",
 "img/ic_found_kenduri.svg": "850f02beb96aaf50c4b055d0e6f53b195406e0694fb8a56f5c589412dd26bfe5",
 "img/ic_found_kereta_api.svg": "64060d50de996ae14376b4fc31e6c4981c4222323d95ef09ad5c21ae7282dedc",
 "img/ic_found_landak.svg": "744540e08d104b561f95dfafd2bedc5c3486c769e4d7f8f756a047b7c2a884eb",
 "img/ic_found_lumba_lumba.svg": "a8b6310242f3626ef362d4b0e91ff75d17313a3be4765d2a690191bd597da1ec",
 "img/ic_found_memerang.svg": "a0ede6860d4f0cd04f826d9bde96c63b17bcfff8e7bddaab916983dcd12be6b3",
 "img/ic_found_musang.svg": "a339e24c55233d2db58577c7a96c0932f8dd98653e11619d21ee5180a4f3f8c4",
 "img/ic_found_padi_masak.svg": "c8d12c24d6fbcb3c0092f1dcced70965ff749f8f5eab2b391a7d74a2b36d1807",
 "img/ic_found_penyu_bertelur.svg": "eb0aa99ce7f02e3ccc0e1896ba1af0cc4a0b9e4dbf0ddbf435dfb7f6c3020028",
 "img/ic_found_tenuk.svg": "5491c521cf5d05904fa03babe98ec40d73ad3542e2e3c3340eae4e5a166b01ea",
 "img/ic_found_titi_balak.svg": "236b7afc4ce467bb027ebade727177f208f2acef85ae4cde60cea2b82527a5b9",
 "img/ic_found_ular_sawa.svg": "15309003fd36eedfb09200978366cea65feef7b54da8076004a2b43087056598",
 "img/ic_fruit_apple.svg": "fb284ba8fe3946eec04456b148147550d4ecde3d98832fde03506e55a6b108e0",
 "img/ic_fruit_banana.svg": "77f69178f3f25b1e5c7164f31515f6ff2d144f4903a9773f4bff16e208cf2b64",
 "img/ic_fruit_durian.svg": "dc509ee74ea366b47e78cdf2e4e982c057d07ffd08f5102916de70d0cf2b6ada",
 "img/ic_fruit_manggis.svg": "54b53b50b7082faa3d81fd3766e5936d3212216ebad36cdfbfee0def2341c9df",
 "img/ic_fruit_naga.svg": "2d9a15818bdaadab897cb4338775174c75ec1d47cb4f0063ca9907dbd3172acb",
 "img/ic_landmark_balai_raya.svg": "ddbcdbd5fa38496af20ee837bd0fac0f9c0006c1410cc7fd56be8e550e6aae34",
 "img/ic_landmark_gerbang.svg": "3bb01f59145b2259e423b894d6822eaa70b6991b3a6dc807730dcdbe431dc1df",
 "img/ic_landmark_jeti_nelayan.svg": "3be0c49c9e86d4958c4b74c5699bfde1f381e57e8e8ae67c2a4b0256952e34e6",
 "img/ic_landmark_pasar_malam.svg": "8cd7c61cba1afe6f95b4afd71c2d85ea02525427139ad33129975ecb4a3cb47a",
 "img/ic_landmark_rumah_api.svg": "7129a2627bec6cd2cf99cccd31036ca7bade7b32ff1b9e4548a2c1c6fb8bd2bc",
 "img/ic_landmark_rumah_asap.svg": "237bdd7a7e2e2abb30469854d13bef971e1ed9219afdfe90ac24119f3716e10a",
 "img/ic_landmark_sekolah.svg": "94652c279160dd5db1f07544716f2d4a6d0dd51d43b7c36ee420d08e4314b405",
 "img/ic_latex_pail.svg": "68c067ae432fd5fd65b7868b9fead5c70e34e0589412d6ca9c20e47edc7d0e2b",
 "img/ic_stamp_moon.svg": "6064f1155d4aea8ab2610bcfb5bc95172a39f04fb06efc7422e50d6d7acbc19a",
 "img/ic_stamp_sun.svg": "c83e004dfc76d5b63714dbe168df56adc5a64d9c9a90a0cb8c04263130eefcc6",
 "img/ic_tale_buaya.svg": "42aa45b65d763cbfc18d220291af99b1e071c6c9441870ade25971acbcd98815",
 "img/ic_tale_gajah.svg": "87ab884bf1ccf8739d9f84641b9fa57fc5be3046f754abff7167e7d70bea0f96",
 "img/ic_tale_harimau.svg": "6da99a934f02051701cbae95503055979a4a4ece2407eae91587d3c6bf019948",
 "img/ic_tale_kerbau.svg": "3c3c116b35bde2a52d54650ae8e926ca3e439ac30089f735d8bdc4dfeb1ee011",
 "img/ic_tale_siput.svg": "b6a928d0aab3f710c57749d235dc5ef74d1620c6b28396077528659ea5ee5b04",
 "img/ic_tale_timun.svg": "3221519ba1c51b99420dd8f3fa3f2174556ac41d38914a0ff7905ea3cdc59a49",
 "index.html": "71d2207948202910961dc937a73fabe29608d33a57598de3bb360d30e920d9ad",
 "kancil.mjs": "315820776c39e99f9b115ce057ecd73d6a3eab508ffc21acfb1926c245e4a135",
 "kancil.webmanifest": "03245c16fa0cfdaba106de609f23b422fae98f43e5a16284d96ea8dca0259960",
 "sound/amb_crickets.wav": "093d2cf713618150143ada2ae62fa99fbd9a25a8fb2a052ef7d2f3c0b0dae08a",
 "sound/amb_forest.wav": "0c378e10430319b30b1f07bec8269ab11e7c9ed7f8f4b639d83f8336a1163bf4",
 "sound/amb_frogs.wav": "690e8e3df0f46f6fd1b759638f8d0f40a62fbf648994114d1ead615c6d681bf5",
 "sound/amb_rooster.wav": "3ae878564e0cedb1715fa34b6a8bc6490c484e8fcf8598e1e8dc0cecb11a923d",
 "sound/amb_town.wav": "33308059089f1f3c1d2437a31ffa3d8717e6bc0a8cb1f30ff8af1a5448444e9a",
 "sound/amb_village.wav": "3098beff3860cd6d4aa1652d64ec7133aef3ba2708117093fd5275339edcf7a7",
 "sound/amb_water.wav": "1c49f83db973562f2f92a2f15aa845406ffc41f09c68d66f1e7ca2ddb7212f4d",
 "sound/music_damai.m4a": "ff17043283cf64bdf60a303552af58688a3292c464ca123fcc33497158695ae4",
 "sound/music_hutan.m4a": "3cd58a746a4fc811998a069976d5db1b7474a6e05e2e4265b5aa53d2007f8530",
 "sound/music_kompang.m4a": "924713f0391178360d4bab2f17332f332180d39bfb2258b65f83067be12145b5",
 "sound/sfx_beca.wav": "bac37b189c2821d2b923baa0d3366e858740c7d9fa7dc341b268a75a42c22b4e",
 "sound/sfx_bell.wav": "47fc1b0aec8900413cd4658be0bb8fb42d3cb4eaab524f9097726522fe596128",
 "sound/sfx_bump.wav": "d7daea52e3b90df0f9508c14a556756155937693dae979d1f4c48486c7a9469e",
 "sound/sfx_croc_growl.wav": "177f136049edf20a70c41105ea656d3ffd003314bbe8fde77ab5aaa4206203e9",
 "sound/sfx_croc_snap.wav": "90e7a1c8e94020ee8b2245ae5ccc3769094068f17683c66755de3239b80b0424",
 "sound/sfx_crossing.wav": "d1ef75d92156e8f6c1cf370402fc34093351e75a26dc7f4da29bf89fe4ab986e",
 "sound/sfx_crumble.wav": "afebf19198a324989fbd179097fed8dd862b9c9a13c66537df41865ef6669763",
 "sound/sfx_discovery.wav": "2ee097559dc1ea69b625343d2fcf5d8ba63b9f0a86dc7943849862814c57401e",
 "sound/sfx_drum_low.wav": "b0759c68997f0cde5dcffc96535dfefb274f07de9932ed376530341b4fde1071",
 "sound/sfx_drum_sharp.wav": "7ee540996fef82a44af2de79eb55a187fc72c100f8c3805cfe22ae5619f35443",
 "sound/sfx_fruit.wav": "28f8920e7088b40226e2a7f2461de1eb8444e1d08a688617ca440586b635abda",
 "sound/sfx_game_over.wav": "bcf64fec3cb311e4ed276a5cdeadaacb6f6a2ec59a194de77f612ae1199d3ed6",
 "sound/sfx_gasing.wav": "139b6676dbbea8ccc7d2c14607214faf8d34390f5c9fdaa0ded7c4d00b9f8881",
 "sound/sfx_gong.wav": "67793f5c31ff0075e2eadc7e7292f6e6e706dbcfb04a137238c3f5e946f79efc",
 "sound/sfx_hen.wav": "0e79848ae9e7894686556f70638e2e8b3159ae6c1a9e4dabb35c9665b23ffeaf",
 "sound/sfx_honk.wav": "969c74b5e3e0cfa611c0ea1acf423e470393c6bf14e3e025597be16ae95fa31a",
 "sound/sfx_hop.wav": "3f69d998d4661892cc48a0a5714ed7a914711e705c87d40991b11dbe9246c3e5",
 "sound/sfx_hornets.wav": "de1ad0847ed2ff1116315ef44914e2a761733711e493a60ef820869544750184",
 "sound/sfx_ice_cream.wav": "7febb22a247892bce07a96b15b61fa159a7ce8a193d2e26155317c82415e2942",
 "sound/sfx_kera.wav": "233195090af5866c06c4ea4e273e0d706fefa202389e2ea4337e709445c9771b",
 "sound/sfx_kompang.wav": "a202dcf3c7c3a975555f407619cedc2113509a4c5414ef43da14843e70345ec3",
 "sound/sfx_landak.wav": "4bf014e215cb192bb0d0ba1545ae39bfd6a065149b443000adb5621ce824bf80",
 "sound/sfx_landmark.wav": "4ac5a5729ea2a1b56fe811b8be0c0e19bcf5c841cba26f6b064f51c4c7b543cb",
 "sound/sfx_latex.wav": "b2642bb32a5f54a91f8782c4a423b7f299c5a6fa9214aeded0316c1b417b0838",
 "sound/sfx_memerang.wav": "900ad9a6e098cbbdee5cd02969ff8cf20910acf18b490b89781855358cb9da65",
 "sound/sfx_new_best.wav": "371bb4ef22163acdae97660cc337287e8a3806421c06969c39e4ee36e7738e81",
 "sound/sfx_paper.wav": "b194bfd6075b50a2f740a8107cf5292988de3f927bd8f37aa1fb9cd827061534",
 "sound/sfx_plop.wav": "3dede61405e79ec8dd88872724bbf4f41968f0e776c55da62096861ba429a910",
 "sound/sfx_rain.wav": "34a316bb5d7c0fb6ecc9f8f5f11ca13a2b60c50e45fb2cb21ac85cf4d6addb1a",
 "sound/sfx_roar.wav": "e7b8df308daa8a96c100ef4f8d3f7fea60f9a0e40cbb5c0a77bde732e57d6fdd",
 "sound/sfx_sand.wav": "f1cc95971a00a0b15efafcf8666dbafdcfa332e4ede2f156c46a5381995954d8",
 "sound/sfx_splash.wav": "6e238ba105d16cd0a2310a4cc33b422b5d81c87b05d7791537b4330373d6a458",
 "sound/sfx_stomp.wav": "fbe9637e895320dc557cc5632c0bd4f43887f942160d5b701bb99af4bc7c2f54",
 "sound/sfx_timer_warning.wav": "0fbe9cc10ff3ad172febe375341705e43c49bfb70ad9fc423b2acb5b5a30e9a9",
 "sound/sfx_train_bell.wav": "db17c7e6a2abafb1e0932dc1520e5b17dad75f259414a4adc56817f22a984f7c",
 "sound/sfx_trumpet.wav": "8be15c5b875124e57df08ddfdb90465411727f9a785cfd587de437388224f845",
 "sound/sfx_ui_move.wav": "893c87fcf82265394b7841f0c0bfb017a1823e2e505011632716d03f85a27d52",
 "sound/sfx_ui_select.wav": "8bec276eb62eb4c15d98069ec53f051287ccb93dbbeb0930189a8c7b58e2f517",
 "sound/sfx_whistle.wav": "7585504724abfe74ac225a5d3d079b1dc5d3078c780f9d01794bbad1569aacf3",
 "sound/sfx_wings.wav": "bd4bb848a5a78b572302211b3b407da5ef87359da03ccf47cec61130701b2d8b",
 "style.css": "71e9e7352c7b1bf3f5b70b7a315491b94eb4b131fe522399929b7efbc83a8301"
};

const PREFIX = "kancil-";
// Named by the contents, set when it is first needed.
const cacheName = fingerprint(new TextEncoder().encode(JSON.stringify(FILES))).then((mark) => PREFIX + mark.slice(0, 16));

async function fingerprint(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function isRight(response, mark) {
  return response !== undefined && response.ok && (await fingerprint(await response.clone().arrayBuffer())) === mark;
}

/** Puts one file in the cache: the copy already here if it has not changed, or else a fresh one. */
async function keep(cache, file, mark) {
  const url = new URL(file, self.registration.scope).href;
  const kept = await caches.match(url);
  if (await isRight(kept, mark)) return cache.put(url, kept);
  // First as usual, which costs nothing if the page has just loaded it.
  const usual = await fetch(url);
  if (await isRight(usual, mark)) return cache.put(url, usual);
  // Just after a new version goes online, the browser and some servers still have the old file for a
  // few minutes. This address is one the servers cannot have an old copy of, and the browser may not
  // use its own.
  const fresh = await fetch(`${url}?v=${mark.slice(0, 10)}`, { cache: "reload" });
  if (await isRight(fresh, mark)) return cache.put(url, fresh);
  throw new Error(`${file} is not the one of this version`);
}

// All files or none: if one is missing or wrong this fails, the version before stays as it is, and
// the browser tries again the next time the game is opened.
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(await cacheName);
    await Promise.all(Object.entries(FILES).map(([file, mark]) => keep(cache, file, mark)));
    // The page now open has all its code already, so there is no need to wait for it to close.
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Other pages of this website may have caches too: remove only the game's own old ones.
    const current = await cacheName;
    const old = (await caches.keys()).filter((name) => name.startsWith(PREFIX) && name !== current);
    await Promise.all(old.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const scope = self.registration.scope;
  const address = request.url.split(/[?#]/)[0];
  if (request.method !== "GET" || !address.startsWith(scope)) return;
  const file = address.slice(scope.length) || "index.html";
  if (!Object.hasOwn(FILES, file)) return;
  event.respondWith((async () => {
    const cache = await caches.open(await cacheName);
    return (await cache.match(new URL(file, scope).href)) ?? fetch(request);
  })());
});
