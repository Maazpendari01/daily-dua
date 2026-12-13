// Ordered guides: Fajr to the shop, Quran to play in the shop, and how to make dua in the masjid (in Urdu).
// Phrase lines: Arabic | reading | English | Urdu meaning in English letters.

// From waking up to sitting in the shop, in order. r/slot: the routine whose progress shows the tick.
export const SUBAH = [
  { id: "wake", t: "Wake up", ur: "Uthte hi uthne ki dua padhein, phir wuzu karein.", mins: 5, href: "#day" },
  { id: "fajr", t: "Fajr: 2 sunnat, then 2 farz", ur: "Ghar se nikalne aur masjid mein daakhil hone ki dua. 2 sunnat, phir jamaat ke saath 2 farz.", mins: 15, href: "#namaz" },
  { id: "afterfajr", t: "Dhikr after Fajr", ur: "Salaam ke baad wahin baithe rahein: Astaghfirullah 3 baar, Allahumma antas salam, 33 + 33 + 34.", mins: 5, href: "#pray/Fajr", r: "pray", slot: "Fajr" },
  { id: "morning", t: "Morning adhkar", ur: "Subah ke azkaar masjid mein hi padh lein. Jaldi ho to Settings mein 'Core only' chalu karein.", mins: 15, href: "#morning", r: "morning" },
  { id: "hifz", t: "Practise your surah", ur: "Aaj ki surat 5 minute dohrayen, taake namaz mein padh sakein.", mins: 5, href: "#quran/hifz" },
  { id: "leave", t: "Leave for the shop", ur: "Ghar se nikalte hue: Bismillahi tawakkaltu 'alallah, la hawla wa la quwwata illa billah.", mins: 1, href: "#shop" },
  { id: "shop", t: "At the shop: duas one by one", ur: "Dukaan khol kar Bismillah, phir duaen tarteeb se ek ek karke. Focus mode mein ek waqt mein ek dua aati hai.", mins: 10, href: "#shop", r: "shop" },
  { id: "quran", t: "Play the Quran", ur: "Halki awaaz mein Surah Baqarah ya doosri surat chalayen.", mins: 0, href: "#shop" },
  { id: "day", t: "Through the day", ur: "Grahakon ke beech tasbeeh par istighfar aur durood.", mins: 0, href: "#tasbih" },
];

// Quran to play in the shop. mb: size of the audio file (Mishary Alafasy, 128 kbps).
export const SHOP_QURAN = [
  { n: 1, t: "Al-Fatiha", mb: 1.4, g: "Sahih", why: "The greatest surah in the Quran (Bukhari 4474). Start with it." },
  { n: 2, t: "Al-Baqarah", mb: 116.2, g: "Sahih", why: "Shaytan flees a house where Al-Baqarah is recited (Muslim 780). Playing it is a good reminder; reciting it yourself at home is what the hadith says. About 2 hours." },
  { n: 36, t: "Ya-Sin", mb: 16.7, g: "Weak", why: "Loved and read by many. The narrations about its special rewards are weak, so listen for its meaning." },
  { n: 55, t: "Ar-Rahman", mb: 10.9, g: "Quran", why: "Which of the favours of your Lord will you deny? A reminder that every plate you sell is His favour." },
  { n: 56, t: "Al-Waqiah", mb: 11.5, g: "Weak", why: "The hadith promising provision for it is weak. Listen for its meaning, not as a promise." },
  { n: 106, t: "Quraysh", mb: 1.2, g: "Quran", why: "The One who feeds people against hunger. Quraysh were traders." },
  { n: 67, t: "Al-Mulk", mb: 7.5, g: "Hasan", why: "It intercedes for its reader until he is forgiven (Tirmidhi 2891). Best read yourself at night too." },
  { n: 112, t: "Al-Ikhlas", mb: 0.9, g: "Sahih", why: "Equal to a third of the Quran (Bukhari 5013)." },
  { n: 113, t: "Al-Falaq", mb: 1.1, g: "Sahih", why: "No verses are like it for seeking Allah's protection (Muslim 814)." },
  { n: 114, t: "An-Nas", mb: 1.3, g: "Sahih", why: "No verses are like it for seeking Allah's protection (Muslim 814)." },
];
export const KAHF = { n: 18, t: "Al-Kahf", mb: 31.2, g: "Hasan", why: "Friday: light between the two Fridays (Hakim, Bayhaqi; many scholars grade it sahih, some say it is a Companion's words)." };
export function audioUrl(n) {
  if (!Number.isInteger(n) || n < 1 || n > 114) throw new Error("no surah " + n);
  return `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${n}.mp3`;
}

// How to make dua in the masjid, from praise to asking to the close. ref: a dua in data.js, dua: one in library.js.
export const MASJID = [
  { id: "hamd", t: "1. Allah ki tareef (hamd)", qv: ["37:182"],
    how: "Qible ki taraf baith kar haath uthayen. Pehle Allah ki tareef karein aur us ke naamon se pukaarein: Ya Rahman, Ya Raheem, Ya Ghafoor, Ya Razzaq.",
    ph: `الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ | Alhamdu lillahi Rabbil 'alamin | All praise is for Allah, Lord of all worlds | Sab tareef Allah ke liye hai jo saare jahaanon ka Rab hai`,
    say: "Ya Allah, sab tareef Tere liye hai. Tu ne mujhe paida kiya, imaan diya, aaj yeh namaz padhne ki taufeeq di, sehat di aur halaal rozi di. Tu Rahman hai, Raheem hai, Tere siwa koi dene wala nahin.",
    s: "Begin with praise, then durood, then ask (Tirmidhi 3477, sahih)" },
  { id: "durood", t: "2. Durood",
    how: "Nabi ﷺ par durood bhejein. Durood-e-Ibrahim poora padhein, ya yeh chhota durood.",
    ph: `اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ | Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad | O Allah, send blessings on Muhammad and the family of Muhammad | Aye Allah, Muhammad ﷺ aur aal-e-Muhammad par rehmat bhej`,
    say: "Ya Allah, apne pyaare Nabi ﷺ par, un ki aal aur sahaba par beshumaar durood aur salaam bhej.",
    s: "Bukhari 3370 · one durood brings ten blessings from Allah (Muslim 408)" },
  { id: "tawbah", t: "3. Gunaahon ki maafi", ref: "adam", link: "#tawbah",
    how: "Ab apne gunaah dil mein yaad karein, sharminda hon aur Allah ke saamne saaf saaf maanein. Jo banda gunaah maan kar tauba kare, Allah us ki tauba qubool karta hai.",
    say: "Ya Allah, main Tera gunaahgaar banda hoon. Mujh se jaan boojh kar aur bhool kar bahut gunaah hue (yahan apne gunaah dil mein Allah ke saamne rakhein). Main sharminda hoon. Ya Ghafoor, mujhe maaf kar de, mere gunaahon ko nekiyon se badal de, aur aage se bachne ki taufeeq de.",
    s: "Quran 7:23 · Bukhari 4141, Muslim 2770" },
  { id: "self", t: "4. Apne liye", dua: "l_atina",
    how: "Apni har zaroorat Allah se maangein: imaan, namaz, sehat, ilm, rozi, achha akhlaq. Chhoti se chhoti cheez bhi usi se maangein.",
    say: "Ya Allah, mujhe imaan par saabit qadam rakh, paanchon namazon ka paaband bana. Mujhe sehat, sukoon aur halaal rozi de. Mera ghussa aur bura akhlaq door kar de. Mujhe duniya mein bhi bhalaai de aur aakhirat mein bhi, aur jahannam ke azaab se bachaa.",
    s: "Quran 2:201 · the dua the Prophet ﷺ made most often (Bukhari 6389)" },
  { id: "parents", t: "5. Maa baap ke liye", ref: "p1724",
    how: "Maa baap ka naam le kar dua karein. Zinda hon to sehat aur nek lambi umar, inteqaal ho gaya ho to maghfirat aur qabr ki roshni maangein.",
    say: "Ya Allah, mere waalid aur waalida par reham farma jaise unhon ne bachpan mein mujhe paala. Unhein sehat, sukoon aur imaan wali zindagi de. Mujhe un ki khidmat karne wala aur un ka dil khush rakhne wala bana. Hum sab ko jannat mein ikattha farma. Agar woh is duniya se ja chuke hain: Ya Allah, unhein bakhsh de, un ki qabr ko roshan aur kushaada kar de.",
    s: "Quran 17:24 · Quran 14:41 is on the 'Love for my father' list" },
  { id: "sister", t: "6. Behen ke liye",
    how: "Behen ka naam le kar, us ki ghair maujoodgi mein dua karein. Farishta kehta hai: aur tumhein bhi aisa hi mile.",
    say: "Ya Allah, meri behen (naam lein) ko sehat, imaan aur khushiyon bhari zindagi de. Us ke ghar mein sukoon aur barkat de, us ki har pareshaani door kar de, use nek naseeb de, aur hum bhai behen ke dilon mein mohabbat qaaim rakh.",
    s: "A dua for a brother or sister in their absence is answered, and an angel says: for you the same (Muslim 2732)" },
  { id: "family", t: "7. Ghar walon ke liye", dua: "k_qurrah",
    how: "Ghar ke har fard ke liye maangein: biwi, bachche, bhai, behen.",
    say: "Ya Allah, mere ghar walon ko meri aankhon ki thandak bana. Hamare ghar mein namaz, Quran aur mohabbat rakh, jhagdon aur buri nazar se bachaa. Hamari aulaad ko nek aur deendaar bana.",
    s: "Quran 25:74" },
  { id: "shop", t: "8. Dukaan aur rozi", ref: "kifaya",
    how: "Halaal aur barkat wali rozi maangein, aur apne grahakon ke liye bhi bhalaai.",
    say: "Ya Allah, meri dukaan mein barkat de. Mujhe itni halaal rozi de jo kaafi ho, aur haraam se bachaa. Jo log hamara khaana khaayen unhein sehat aur khushi de. Mujhe imaandaari se kaam karne ki taufeeq de aur qarz se bachaa.",
    s: "Tirmidhi 3563 (hasan)" },
  { id: "ummah", t: "9. Ummat aur marhoomeen ke liye", qv: ["59:10"],
    how: "Saare musalmanon ke liye, aur jo duniya se ja chuke hain un ke liye maafi maangein.",
    ph: `رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ | Rabbanaghfir lana wa li-ikhwaninal ladhina sabaquna bil iman | Our Lord, forgive us and our brothers who came before us in faith | Aye hamare Rab, hamein aur hamare un bhaiyon ko bakhsh de jo hum se pehle imaan laaye`,
    say: "Ya Allah, saari ummat-e-Muhammad ﷺ ki maghfirat farma, beemaaron ko shifa de, pareshaan logon ki madad farma, aur hamare marhoomeen ki qabron ko roshan kar de.",
    s: "Quran 59:10" },
  { id: "close", t: "10. Khatm: durood aur Aameen", qv: ["37:180", "37:181", "37:182"],
    how: "Aakhir mein phir durood padhein, phir yeh aayaten, aur Aameen kahein. Yaqeen rakhein ke Allah ne suna, aur jawaab apne waqt par aayega.",
    ph: `سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ | Subhana Rabbika Rabbil 'izzati 'amma yasifun | Glory be to your Lord, the Lord of honour, above what they describe | Paak hai tumhara Rab, izzat ka maalik, un baaton se jo yeh bayaan karte hain
وَسَلَامٌ عَلَى الْمُرْسَلِينَ | wa salamun 'alal mursalin | and peace be on the messengers | aur paighambaron par salaam
وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ | walhamdu lillahi Rabbil 'alamin | and all praise is for Allah, Lord of all worlds | aur sab tareef Allah ke liye hai jo saare jahaanon ka Rab hai`,
    say: "Ya Allah, meri yeh tooti phooti dua apni rehmat se qubool farma. Aameen.",
    s: "Quran 37:180-182 · end with durood (Tirmidhi 486, words of Umar)" },
];

// Quran verses for a trader, to read for their meaning (meanings in short). No surah has an authentic promise of rizq.
export const TRADE_VERSES = [
  { ref: "83:1-6", t: "Do not give short measure", en: "Woe to those who give short measure: who take full measure from people, but give less when they measure or weigh for them. Do they not think they will be raised on a mighty Day?", ur: "Tabaahi hai naap tol mein kami karne walon ki: jo logon se lete waqt poora naapte hain, aur jab unhein naap ya tol kar dete hain to kam dete hain. Kya woh nahin samajhte ke ek bade din uthaye jayenge?", why: "Your portions: every plate full and fair." },
  { ref: "62:9-11", t: "Leave trade for Jumu'ah", en: "When the call is made for prayer on Friday, hurry to the remembrance of Allah and leave trade. When the prayer is over, spread out and seek Allah's bounty, and remember Allah much. What is with Allah is better than trade, and Allah is the best of providers.", ur: "Jab Jumme ki azaan ho to Allah ke zikr ki taraf jaldi karo aur khareed farokht chhod do. Namaz ho jaye to zameen mein phail jao aur Allah ka fazl talaash karo, aur Allah ko bahut yaad karo. Jo Allah ke paas hai woh tijaarat se behtar hai, aur Allah sab se behtar rozi dene wala hai.", why: "On Friday close for Jumu'ah; the rizq after it is from Allah." },
  { ref: "24:37", t: "Trade does not distract them", en: "Men whom neither trade nor selling distracts from the remembrance of Allah, from establishing prayer and giving zakah.", ur: "Aise log jinhein tijaarat aur khareed farokht Allah ki yaad, namaz qaaim karne aur zakaat dene se ghaafil nahin karti.", why: "Busy hours never take you away from salah." },
  { ref: "4:29", t: "Trade by mutual consent", en: "O believers, do not consume one another's wealth unjustly, but let there be trade by mutual consent.", ur: "Aye imaan walo, aapas mein ek doosre ka maal naahaq na khao, magar yeh ke aapas ki raza mandi se tijaarat ho.", why: "Fair prices, no pressure, no cheating." },
  { ref: "2:275", t: "Trade is halal, interest is haram", en: "Allah has made trade lawful and forbidden riba (interest).", ur: "Allah ne tijaarat ko halaal kiya hai aur sood ko haraam.", why: "For loans and credit: no interest, given or taken." },
  { ref: "11:6", t: "Every provision is on Allah", en: "There is no creature on earth but its provision is upon Allah.", ur: "Zameen par chalne wala koi jaandaar aisa nahin jis ki rozi Allah ke zimme na ho.", why: "Do your best work, then trust Allah with the result." },
];
