// How to pray (namaz), step by step, the Hanafi way as taught in Indian maktab courses such as Deeniyat.
// Phrase lines are:  Arabic | reading in English letters | English meaning | Urdu meaning in English letters
// Guidance (how / ur) is for men; women's differences are in WOMEN.

const fig = (body, head) => `<svg class="pose" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="61.5" x2="61" y2="61.5" stroke-width="1.5" opacity=".45"/><circle cx="${head[0]}" cy="${head[1]}" r="5.5" fill="currentColor" stroke="none"/>${body}</svg>`;
// Side view, facing the qibla on the right.
const UP = "M32 16V37M32 37V59H38";
const SIT = "M23 30L22 52L42 58M42 58L20 59";
export const POSES = {
  stand: fig(`<path d="${UP}M32 20L35 36"/>`, [32, 9]),
  takbir: fig(`<path d="${UP}M32 20L38 24L36 11"/>`, [32, 9]),
  qiyam: fig(`<path d="${UP}M32 20L34 29L39 33"/>`, [32, 9]),
  qawmah: fig(`<path d="${UP}M32 20L35 36"/>`, [32, 9]),
  ruku: fig(`<path d="M24 35H42M24 35V59H30M40 36L27 47"/>`, [48, 34]),
  sajdah: fig(`<path d="M24 41L42 52M24 41L27 59M27 59H12V54M41 53L38 58L45 60"/>`, [48, 55]),
  sit: fig(`<path d="${SIT}M23 34L27 45L37 55"/>`, [23, 23]),
  finger: fig(`<path d="${SIT}M23 34L27 45L36 52M36 52L42 48"/>`, [23, 23]),
  salam: fig(`<path d="${SIT}M23 34L27 45L37 55"/><path d="M14 12Q23 4 32 12M32 12L32 7M32 12L27 12" stroke-width="2.5"/>`, [23, 23]),
};

export const BEFORE = [
  { en: "Make wudu. Body, clothes and the place of prayer must be clean.", ur: "Wuzu karein. Jism, kapde aur namaz ki jagah paak ho." },
  { en: "Men: cover from just below the navel to below the knees (the knees are covered too). Trousers above the ankles.", ur: "Mard: naaf ke neeche se ghutnon samet satar dhaka ho. Pajama takhnon se upar." },
  { en: "Face the qibla. Feet about four fingers apart, toes towards the qibla.", ur: "Qible ki taraf munh karein. Dono pairon ke beech chaar ungli ka faasla, ungliyan qible ki taraf." },
  { en: "Pray inside its time. Switch off or silence your phone.", ur: "Waqt ke andar padhein. Phone band ya khamosh kar dein." },
];

export const STEPS = [
  { id: "niyyah", pos: "stand", t: "1. Intention (niyyah)",
    how: ["Stand still facing the qibla, eyes on the place of sajdah.", "Intend in your heart which prayer you are praying, for example: two rakat fard of Fajr, for Allah. Saying it out loud is not required."],
    ur: ["Qible ki taraf seedhe khade hon, nazar sajde ki jagah par.", "Dil mein niyyat karein, jaise: do rakat farz Fajr, Allah ke liye. Zubaan se kehna zaroori nahin."],
    s: "Actions are by intentions (Bukhari 1)" },
  { id: "takbir", pos: "takbir", t: "2. Takbir: Allahu Akbar",
    how: ["Raise both hands to the ears: thumbs touch the earlobes, palms face the qibla, fingers open naturally.", "Say Allahu Akbar. Now you are in the prayer: do not talk, look around or move without need."],
    ur: ["Dono haath kaanon tak uthayen: angoothe kaan ki lau ko chhuen, hatheliyan qible ki taraf.", "Allahu Akbar kahein. Ab aap namaz mein hain: baat na karein, idhar udhar na dekhein."],
    ph: `اللّٰهُ أَكْبَرُ | Allahu Akbar | Allah is the Greatest | Allah sab se bada hai`,
    s: "Raising the hands to the ears (Muslim 391) · the prayer begins with takbir (Tirmidhi 3, Abu Dawud 61)" },
  { id: "thana", pos: "qiyam", t: "3. Standing (qiyam): Thana",
    how: ["Fold the hands below the navel: right palm on the back of the left hand, right thumb and little finger hold the left wrist.", "Eyes stay on the place of sajdah through the whole standing.", "Read the Thana quietly. Only in the first rakat."],
    ur: ["Haath naaf ke neeche baandhein: daayan haath baayen haath ki pusht par, angootha aur chhoti ungli se kalai pakdein.", "Poore qiyam mein nazar sajde ki jagah par rahe.", "Sana aahista padhein. Sirf pehli rakat mein."],
    ph: `سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ | Subhanaka Allahumma wa bihamdika | Glory be to You, O Allah, and all praise | Aye Allah, Tu paak hai aur sab tareef Teri hai
وَتَبَارَكَ اسْمُكَ | wa tabarakasmuka | blessed is Your name | Tera naam barkat wala hai
وَتَعَالَىٰ جَدُّكَ | wa ta'ala jadduka | high is Your majesty | Teri shaan buland hai
وَلَا إِلٰهَ غَيْرُكَ | wa la ilaha ghayruk | and there is no god but You | aur Tere siwa koi ma'bood nahin`,
    s: "Thana: Abu Dawud 775, Tirmidhi 243, Muslim 399 · hands below the navel: Hanafi practice (Abu Dawud 756, from Ali, the chain is weak)" },
  { id: "taawwudh", pos: "qiyam", t: "4. Ta'awwudh and Bismillah",
    how: ["Quietly seek refuge from Shaytan (first rakat only), then say Bismillah before Al-Fatiha in every rakat."],
    ur: ["Aahista A'udhu billah padhein (sirf pehli rakat), phir har rakat mein Fatiha se pehle Bismillah."],
    ph: `أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ | A'udhu billahi minash shaytanir rajim | I seek refuge in Allah from Shaytan the outcast | Main mardood Shaitan se Allah ki panaah maangta hoon
بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ | Bismillahir Rahmanir Rahim | In the name of Allah, the Most Merciful, the Most Compassionate | Allah ke naam se jo bada meharbaan, nihayat reham wala hai`,
    s: "Quran 16:98 · Hanafi practice: both said quietly" },
  { id: "fatiha", pos: "qiyam", t: "5. Surah Al-Fatiha, then Ameen", ref: "fat",
    how: ["Recite Al-Fatiha in every rakat. Read slowly, stop at the end of each verse.", "Then say Ameen quietly.", "If you pray behind an imam, stay silent and listen: the imam's recitation is enough for you (Hanafi)."],
    ur: ["Har rakat mein Surah Fatiha padhein, aahista, har aayat par ruk kar.", "Phir aahista Aameen kahein.", "Imam ke peeche hon to khamosh rahein aur suniye: Imam ki qirat kaafi hai (Hanafi)."],
    s: "Al-Fatiha in every rakat: no prayer without it (Bukhari 756) · behind the imam, listen when the Quran is recited (Quran 7:204)" },
  { id: "surah", pos: "qiyam", t: "6. A surah after Al-Fatiha", ref: "ikh",
    how: ["In the first two rakat of every prayer, add a surah or at least three short verses. Al-Ikhlas is shown here.", "In sunnah, nafl and witr, add a surah in every rakat.", "Learn more short surahs on the Quran tab, one at a time."],
    ur: ["Har namaz ki pehli do rakat mein Fatiha ke baad koi surat ya kam se kam teen chhoti aayaten milayen. Yahan Surah Ikhlas hai.", "Sunnat, nafl aur witr ki har rakat mein surat milayen.", "Quran tab par ek ek karke chhoti suraten yaad karein."],
    s: "Hanafi rule (wajib) · Abu Qatadah: the Prophet ﷺ read Al-Fatiha and a surah in the first two rakat (Bukhari 776)" },
  { id: "ruku", pos: "ruku", t: "7. Ruku (bowing)",
    how: ["Say Allahu Akbar and bow.", "Back straight and level, head in line with the back (not up, not down).", "Hands hold the knees with fingers spread, arms away from the sides, legs straight.", "Eyes on your feet. Stay still and say the tasbih at least 3 times."],
    ur: ["Allahu Akbar keh kar ruku mein jayen.", "Kamar seedhi, sar kamar ke baraabar (na ooncha na neecha).", "Ungliyan khol kar ghutne pakdein, baazu pehlu se alag, taangen seedhi.", "Nazar pairon par. Itminaan se kam se kam 3 baar tasbeeh padhein."],
    ph: `سُبْحَانَ رَبِّيَ الْعَظِيمِ | Subhana Rabbiyal 'Azim | Glory be to my Lord, the Most Great | Paak hai mera Rab jo azmat wala hai`,
    n: 3, s: "Muslim 772 · three times: Abu Dawud 886 (weak chain, widely acted on) · ruku with the back level (Bukhari 828)" },
  { id: "qawmah", pos: "qawmah", t: "8. Standing up from ruku (qawmah)",
    how: ["Rise saying Sami'Allahu liman hamidah. Hands hang at your sides.", "Stand fully straight and still, then say Rabbana lakal hamd.", "Praying alone you say both. The imam says only Sami'Allahu liman hamidah, and those behind him say only Rabbana lakal hamd.", "Do not go down to sajdah before you stand fully straight."],
    ur: ["Sami Allahu liman hamidah kehte hue seedhe khade ho jayen, haath seedhe neeche.", "Poori tarah seedhe ho kar Rabbana lakal hamd kahein.", "Akele hon to dono kahein. Imam sirf Sami Allahu liman hamidah kehta hai, muqtadi sirf Rabbana lakal hamd.", "Poora seedha khade hue baghair sajde mein na jayen."],
    ph: `سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ | Sami'Allahu liman hamidah | Allah hears whoever praises Him | Allah ne us ki sun li jis ne us ki tareef ki
رَبَّنَا لَكَ الْحَمْدُ | Rabbana lakal hamd | Our Lord, to You belongs all praise | Aye hamare Rab, sab tareef Tere liye hai`,
    s: "Bukhari 795, 796 · stand still until every bone settles (Bukhari 757)" },
  { id: "sajdah", pos: "sajdah", t: "9. Sajdah (prostration)",
    how: ["Say Allahu Akbar and go down: knees first, then hands, then nose, then forehead.", "Face between the hands. Hands flat beside the ears, fingers together, pointing to the qibla.", "Forehead and nose both on the ground. Elbows off the ground and away from the sides, stomach away from the thighs.", "Both feet upright on the ground, toes bent towards the qibla. Say the tasbih at least 3 times."],
    ur: ["Allahu Akbar keh kar sajde mein jayen: pehle ghutne, phir haath, phir naak, phir peshani.", "Chehra dono haathon ke beech. Hatheliyan kaanon ke baraabar, ungliyan mili hui qible ki taraf.", "Peshani aur naak dono zameen par. Kohniyan zameen aur pehlu se alag, pet raanon se alag.", "Dono pair khade, ungliyan qible ki taraf mudi hui. Kam se kam 3 baar tasbeeh."],
    ph: `سُبْحَانَ رَبِّيَ الْأَعْلَىٰ | Subhana Rabbiyal A'la | Glory be to my Lord, the Most High | Paak hai mera Rab jo sab se buland hai`,
    n: 3, s: "Muslim 772 · seven bones (Bukhari 812) · knees before hands (Abu Dawud 838, Tirmidhi 268) · elbows raised (Muslim 494)" },
  { id: "jalsa", pos: "sit", t: "10. Sitting between the two sajdahs (jalsa)",
    how: ["Say Allahu Akbar and sit up straight.", "Left foot laid flat, sit on it. Right foot upright, toes towards the qibla.", "Hands on the thighs. Sit still for at least one Subhanallah before the second sajdah.", "In nafl prayers you may add the short dua shown."],
    ur: ["Allahu Akbar keh kar seedhe baith jayen.", "Baayan pair bichha kar us par baithen, daayan pair khada, ungliyan qible ki taraf.", "Haath raanon par. Doosre sajde se pehle kam se kam ek Subhanallah ke baraabar itminaan se baithen.", "Nafl namaz mein yeh chhoti dua padh sakte hain."],
    ph: `رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي | Rabbighfir li, Rabbighfir li | My Lord, forgive me, my Lord, forgive me | Aye mere Rab mujhe bakhsh de, aye mere Rab mujhe bakhsh de`,
    s: "Sitting still (Bukhari 757) · Rabbighfir li: Abu Dawud 874, Ibn Majah 897" },
  { id: "sajdah2", pos: "sajdah", t: "11. Second sajdah",
    how: ["Say Allahu Akbar and go into the second sajdah, exactly like the first, with the same tasbih 3 times.", "This is the end of one rakat."],
    ur: ["Allahu Akbar keh kar doosra sajda bilkul pehle ki tarah karein, 3 baar wahi tasbeeh.", "Yahan ek rakat poori hui."],
    ph: `سُبْحَانَ رَبِّيَ الْأَعْلَىٰ | Subhana Rabbiyal A'la | Glory be to my Lord, the Most High | Paak hai mera Rab jo sab se buland hai`,
    n: 3, s: "Muslim 772" },
  { id: "rakat2", pos: "qiyam", t: "12. Standing for the next rakat",
    how: ["Say Allahu Akbar and stand straight up: forehead, then nose, then hands lift, hands pushing on the knees. Do not sit first.", "Fold the hands. Say Bismillah, Al-Fatiha and a surah. No Thana and no A'udhu billah now.", "Do ruku, qawmah and two sajdahs as before."],
    ur: ["Allahu Akbar keh kar seedhe khade ho jayen: pehle peshani, phir naak, phir haath, ghutnon par zor de kar. Beech mein baithen nahin.", "Haath baandhein. Bismillah, Fatiha aur surat. Ab Sana aur A'udhu billah nahin.", "Ruku, qauma aur do sajde pehle ki tarah."],
    s: "Rising on the front of the feet: Tirmidhi 288 (weak chain; Tirmidhi says the scholars act on it)" },
  { id: "tashahhud", pos: "finger", t: "13. Sitting after two rakat: Tashahhud (Attahiyyat)",
    how: ["After the second sajdah of the second rakat, sit as in the jalsa. Hands on the thighs, fingers towards the knees, eyes on your lap.", "Read the Tashahhud.", "At 'ash-hadu an la ilaha' close the little and ring fingers, make a ring with the middle finger and thumb, and raise the index finger. Lower it at 'illallah' and keep the ring to the end.", "In a 3 or 4 rakat prayer: after the Tashahhud, say Allahu Akbar and stand for the next rakat."],
    ur: ["Doosri rakat ke doosre sajde ke baad jalse ki tarah baithen. Haath raanon par, nazar god mein.", "Attahiyyat padhein.", "'Ash-hadu an la ilaha' par chhoti aur us ke saath wali ungli band karein, beech ki ungli aur angoothe ka halqa bana kar shahadat ki ungli uthayen, 'illallah' par gira dein aur halqa aakhir tak rakhein.", "3 ya 4 rakat wali namaz mein Attahiyyat ke baad Allahu Akbar keh kar khade ho jayen."],
    ph: `التَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ | At-tahiyyatu lillahi was-salawatu wat-tayyibat | All greetings, prayers and good words are for Allah | Tamaam qauli, badani aur maali ibadaten Allah ke liye hain
السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ | As-salamu 'alayka ayyuhan Nabiyyu wa rahmatullahi wa barakatuh | Peace be on you, O Prophet, and the mercy of Allah and His blessings | Aye Nabi, aap par salaam aur Allah ki rehmat aur barkaten
السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللّٰهِ الصَّالِحِينَ | As-salamu 'alayna wa 'ala 'ibadillahis salihin | Peace be on us and on the righteous servants of Allah | Salaam ho hum par aur Allah ke nek bandon par
أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ | Ash-hadu an la ilaha illallah | I bear witness that there is no god but Allah | Main gawahi deta hoon ke Allah ke siwa koi ma'bood nahin
وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ | wa ash-hadu anna Muhammadan 'abduhu wa rasuluh | and I bear witness that Muhammad is His servant and messenger | aur main gawahi deta hoon ke Muhammad ﷺ Allah ke bande aur Rasool hain`,
    s: "Tashahhud of Ibn Mas'ud (Bukhari 831, Muslim 402) · pointing the finger (Muslim 580)" },
  { id: "durood", pos: "sit", t: "14. Last sitting: Durood Ibrahim",
    how: ["In the last rakat, after the Tashahhud, stay seated and read Durood Ibrahim."],
    ur: ["Aakhri rakat mein Attahiyyat ke baad baithe rahein aur Durood-e-Ibrahim padhein."],
    ph: `اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ | Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad | O Allah, send blessings on Muhammad and the family of Muhammad | Aye Allah, Muhammad ﷺ aur aal-e-Muhammad par rehmat bhej
كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ | kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim | as You sent blessings on Ibrahim and the family of Ibrahim | jaise Tu ne Ibrahim aur aal-e-Ibrahim par rehmat bheji
إِنَّكَ حَمِيدٌ مَجِيدٌ | innaka Hamidun Majid | You are Praiseworthy, Glorious | beshak Tu tareef wala, buzurgi wala hai
اللّٰهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ | Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad | O Allah, bless Muhammad and the family of Muhammad | Aye Allah, Muhammad ﷺ aur aal-e-Muhammad par barkat naazil farma
كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ | kama barakta 'ala Ibrahima wa 'ala ali Ibrahim | as You blessed Ibrahim and the family of Ibrahim | jaise Tu ne Ibrahim aur aal-e-Ibrahim par barkat naazil farmayi
إِنَّكَ حَمِيدٌ مَجِيدٌ | innaka Hamidun Majid | You are Praiseworthy, Glorious | beshak Tu tareef wala, buzurgi wala hai`,
    s: "Bukhari 3370, Muslim 406" },
  { id: "duaend", pos: "sit", t: "15. Dua before the salam", ref: "abubakr",
    how: ["Then read a dua from the Quran or hadith. This one the Prophet ﷺ taught Abu Bakr for his prayer.", "Inside the fard prayer, make dua only with Arabic words like these. Talk to Allah in Urdu after the salam."],
    ur: ["Phir Quran ya hadees ki koi dua padhein. Yeh dua Nabi ﷺ ne Abu Bakr ko namaz ke liye sikhayi.", "Farz namaz ke andar sirf aise Arabi alfaaz se dua karein. Salaam ke baad Urdu mein Allah se baat karein."],
    s: "Bukhari 834, Muslim 2705 · choose a dua after the tashahhud (Bukhari 835)" },
  { id: "salam", pos: "salam", t: "16. Salam: ending the prayer",
    how: ["Turn your face to the right, eyes on the right shoulder, and say the salam.", "Then turn to the left and say it again. The prayer is complete.", "Now stay seated for the after-prayer dhikr."],
    ur: ["Daayen taraf munh pherein, nazar daayen kandhe par, aur salaam kahein.", "Phir baayen taraf pher kar dobara kahein. Namaz mukammal.", "Ab baith kar namaz ke baad ke azkaar padhein."],
    ph: `السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ | As-salamu 'alaykum wa rahmatullah | Peace be on you and the mercy of Allah | Tum par salaamati aur Allah ki rehmat ho`,
    s: "Abu Dawud 996, Tirmidhi 295" },
];

// The rakat of each prayer (Hanafi). k: fard, sunnah (mu'akkadah, the Prophet ﷺ never left it), sunnah-g (ghair mu'akkadah), witr (wajib), nafl.
export const RAKAT = [
  { p: "Fajr", parts: [{ k: "sunnah", n: 2 }, { k: "fard", n: 2 }] },
  { p: "Dhuhr", parts: [{ k: "sunnah", n: 4 }, { k: "fard", n: 4 }, { k: "sunnah", n: 2 }, { k: "nafl", n: 2 }] },
  { p: "Asr", parts: [{ k: "sunnah-g", n: 4 }, { k: "fard", n: 4 }] },
  { p: "Maghrib", parts: [{ k: "fard", n: 3 }, { k: "sunnah", n: 2 }, { k: "nafl", n: 2 }] },
  { p: "Isha", parts: [{ k: "sunnah-g", n: 4 }, { k: "fard", n: 4 }, { k: "sunnah", n: 2 }, { k: "nafl", n: 2 }, { k: "witr", n: 3 }, { k: "nafl", n: 2 }] },
  { p: "Jumu'ah", parts: [{ k: "sunnah", n: 4 }, { k: "fard", n: 2 }, { k: "sunnah", n: 4 }, { k: "sunnah", n: 2 }, { k: "nafl", n: 2 }] },
];
export const KINDS = {
  fard: ["Fard", "Farz: must be prayed"],
  sunnah: ["Sunnah", "Sunnat-e-mu'akkadah: the Prophet ﷺ always prayed it"],
  "sunnah-g": ["Sunnah", "Ghair mu'akkadah: rewarded, sometimes left"],
  witr: ["Witr", "Wajib: do not leave it"],
  nafl: ["Nafl", "Optional, extra reward"],
};

export const LATER = [
  { en: "3rd and 4th rakat of a fard prayer: only Bismillah and Al-Fatiha, no extra surah.", ur: "Farz ki teesri aur chauthi rakat mein sirf Bismillah aur Fatiha, surat nahin milate." },
  { en: "Sunnah, nafl and witr: Al-Fatiha and a surah in every rakat.", ur: "Sunnat, nafl aur witr ki har rakat mein Fatiha aur surat." },
  { en: "Maghrib (3 rakat): sit after the 2nd rakat for Attahiyyat only, stand for the 3rd, then the last sitting with Attahiyyat, Durood and dua.", ur: "Maghrib: doosri rakat ke baad sirf Attahiyyat, phir teesri rakat, phir aakhri qa'da mein Attahiyyat, Durood aur dua." },
  { en: "4 rakat fard and sunnah mu'akkadah: first sitting after the 2nd rakat (Attahiyyat only), last sitting after the 4th.", ur: "4 rakat farz aur sunnat-e-mu'akkadah: doosri rakat ke baad pehla qa'da (sirf Attahiyyat), chauthi ke baad aakhri qa'da." },
  { en: "4 rakat ghair mu'akkadah and nafl (like the 4 sunnah before Asr and Isha): Hanafi books say to read Durood and dua in the first sitting too, and Thana and A'udhu billah again in the 3rd rakat.", ur: "4 rakat ghair mu'akkadah aur nafl (jaise Asr aur Isha se pehle ki 4 sunnat): pehle qa'de mein bhi Durood aur dua, aur teesri rakat mein phir se Sana aur A'udhu billah." },
  { en: "Fajr, Maghrib and Isha: the imam recites aloud in the first two rakat. Praying alone, you may read aloud or quietly. Dhuhr and Asr are always quiet.", ur: "Fajr, Maghrib, Isha ki pehli do rakat mein Imam buland awaaz se padhta hai. Akele padhne wala chahe to buland ya aahista. Zuhr aur Asr hamesha aahista." },
];

export const WITR = {
  how: [
    "Witr is 3 rakat, prayed after Isha. Pray 2 rakat and sit for Attahiyyat, then stand for the 3rd.",
    "In the 3rd rakat read Al-Fatiha and a surah, then before ruku raise your hands to the ears saying Allahu Akbar, fold them again and read Dua al-Qunut.",
    "Then ruku, sajdahs and the last sitting as usual.",
    "If you do not know Dua al-Qunut yet, say Rabbana atina fid dunya hasanah... or Allahummaghfir li three times until you learn it.",
  ],
  ur: [
    "Witr 3 rakat hain, Isha ke baad. Do rakat padh kar Attahiyyat ke liye baithen, phir teesri ke liye khade hon.",
    "Teesri rakat mein Fatiha aur surat ke baad, ruku se pehle Allahu Akbar keh kar haath kaanon tak uthayen, phir baandh kar Dua-e-Qunoot padhein.",
    "Phir ruku, sajde aur aakhri qa'da hamesha ki tarah.",
    "Dua-e-Qunoot yaad na ho to yaad hone tak Rabbana atina... ya teen baar Allahummaghfir li padhein.",
  ],
  ph: `اللّٰهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ | Allahumma inna nasta'inuka wa nastaghfiruka | O Allah, we ask You for help and ask Your forgiveness | Aye Allah, hum Tujh se madad aur maafi maangte hain
وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ | wa nu'minu bika wa natawakkalu 'alayka | we believe in You and rely on You | Tujh par imaan laate aur Tujh par bharosa karte hain
وَنُثْنِي عَلَيْكَ الْخَيْرَ وَنَشْكُرُكَ | wa nuthni 'alaykal khayra wa nashkuruka | we praise You in the best way and thank You | Teri achhi tareef karte aur Tera shukr karte hain
وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ | wa la nakfuruka wa nakhla'u wa natruku man yafjuruk | we are not ungrateful, and we cast off and leave whoever disobeys You | Teri nashukri nahin karte, aur Tere nafarmaan ko chhodte aur alag karte hain
اللّٰهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ | Allahumma iyyaka na'budu wa laka nusalli wa nasjud | O Allah, You alone we worship, to You we pray and prostrate | Aye Allah, hum Teri hi ibadat karte, Tere liye namaz padhte aur sajda karte hain
وَإِلَيْكَ نَسْعَىٰ وَنَحْفِدُ | wa ilayka nas'a wa nahfid | to You we hurry and hasten | Teri hi taraf daudte aur lapakte hain
وَنَرْجُو رَحْمَتَكَ وَنَخْشَىٰ عَذَابَكَ | wa narju rahmataka wa nakhsha 'adhabak | we hope for Your mercy and fear Your punishment | Teri rehmat ke ummeedwar hain aur Tere azaab se darte hain
إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ | inna 'adhabaka bil kuffari mulhiq | Your punishment will surely reach the disbelievers | beshak Tera azaab kaafiron ko pahunchne wala hai`,
  s: "Dua al-Qunut as read by Umar (Bayhaqi, Ibn Abi Shaybah; Abu Dawud's Marasil) · Hanafi: qunut in witr all year, before ruku",
};

export const SAHW = {
  how: [
    "If you forget a wajib (for example the first sitting, or the surah after Al-Fatiha), you do not repeat the prayer: do sajdah sahw.",
    "In the last sitting read only Attahiyyat, give one salam to the right, do two sajdahs, then sit and read Attahiyyat, Durood and dua again and finish with both salams.",
    "If you miss a fard part (the opening takbir, standing, ruku, a sajdah or the last sitting) and remember before the prayer ends, go back and do it, then do sajdah sahw. If it cannot be made up before the prayer ends, the prayer is not valid: pray it again.",
  ],
  ur: [
    "Koi wajib bhool jayen (jaise pehla qa'da ya Fatiha ke baad surat) to namaz dobara nahin, sajda-e-sahw karein.",
    "Aakhri qa'de mein sirf Attahiyyat padh kar daayen taraf ek salaam pherein, do sajde karein, phir baith kar Attahiyyat, Durood aur dua padh kar dono taraf salaam pherein.",
    "Koi farz chhoot jaye (ruku, sajda ya aakhri qa'da) aur namaz khatm hone se pehle yaad aa jaye to wapas ja kar ada karein, phir sajda-e-sahw. Agar namaz ke andar ada na ho sake to namaz dobara padhein.",
  ],
  s: "Sajdah sahw after the salam: Ibn Mas'ud (Bukhari 1226, Muslim 572) · the method is the Hanafi one",
};

// Janazah prayer, the Hanafi way: standing only, four takbirs, no ruku or sajdah.
export const JANAZAH = {
  how: [
    "Janazah prayer is fard kifayah: if some people pray it, the rest are free of the duty. Make wudu and stand in rows behind the imam.",
    "Intention: I pray the janazah for Allah, and dua for this person. Raise the hands to the ears for the 1st takbir and fold them. The hands are not raised for the other takbirs.",
    "After the 1st takbir read the Thana, adding 'wa jalla thana'uk' before 'wa la ilaha ghayruk'.",
    "Imam says the 2nd takbir: read Durood-e-Ibrahim, as in the last sitting of salah.",
    "3rd takbir: the dua for the deceased (Duas → Death and janazah: the adult dua, or the child dua).",
    "4th takbir, then salam to the right and to the left. Everything is said quietly; only the imam says the takbirs aloud.",
  ],
  ur: [
    "Namaz-e-janazah farz-e-kifaya hai: kuch log padh lein to sab ki taraf se ada ho jaati hai. Wuzu karke Imam ke peeche safon mein khade hon.",
    "Niyyat: Allah ke liye janaze ki namaz aur is mayyit ke liye dua. Pehli takbeer par haath kaanon tak utha kar baandhein. Baaqi takbeeron par haath nahin uthate.",
    "Pehli takbeer ke baad Sana, 'wa la ilaha ghayruk' se pehle 'wa jalla thana'uk' badha kar.",
    "Doosri takbeer ke baad Durood-e-Ibrahim, jaise namaz ke aakhri qa'de mein.",
    "Teesri takbeer ke baad mayyit ki dua (Duas → Death and janazah: baalig ki dua, ya bachche ki dua).",
    "Chauthi takbeer ke baad daayen aur baayen salaam. Sab aahista padha jaata hai; sirf Imam takbeeren buland awaaz se kehta hai.",
  ],
  s: "Four takbirs (Bukhari 1333, Muslim 951) · janazah duas (Muslim 963, Tirmidhi 1024) · method as in Hanafi fiqh",
};

export const WOMEN = [
  { en: "Raise the hands to the shoulders for takbir, and fold them on the chest.", ur: "Takbeer mein haath kandhon tak, aur seene par baandhein." },
  { en: "In ruku bend a little, just enough for the hands to reach the knees, fingers together, arms close to the body.", ur: "Ruku mein thoda jhuken, haath ghutnon tak, ungliyan mili hui, baazu jism se lage hue." },
  { en: "In sajdah keep the body together: stomach on the thighs, arms on the ground, feet out to the right.", ur: "Sajde mein simat kar: pet raanon se laga, baazu zameen par, pair daayen taraf nikale hue." },
  { en: "In the sitting, sit on the ground with both feet out to the right.", ur: "Qa'de mein dono pair daayen taraf nikaal kar zameen par baithen." },
];

export const REFS = [
  "Deeniyat (Idara-e-Deeniyat, Mumbai) maktab books teach this same Hanafi method. Check each step with your Deeniyat book or your masjid's Maulana.",
  "Hadith references are from Bukhari, Muslim, Abu Dawud, Tirmidhi and Ibn Majah.",
  "Hanafi details (hands below the navel, quiet Ameen, qunut before ruku, the order of going down to sajdah) follow the Hanafi books of fiqh.",
];
