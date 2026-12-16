// Learning content. Each phrase line is:  Arabic | reading in English letters | English meaning
// Rules: only well-known sahih / hasan narrations or the Quran, with the reference. Weak ones are labelled "Weak".
import { D } from "./data.js";
// `ref` points at a dua already in data.js (shown from there, so the text lives in one place).

export const DUA_CATS = [
  { id: "daily", ic: "🌤️", t: "Daily moments", sub: "Waking, toilet, wudu, adhan, masjid, sleep" },
  { id: "work", ic: "🍲", t: "Business & rizq", sub: "Halal income, barakah, debt, your shop and customers" },
  { id: "food", ic: "🍽️", t: "Food and drink", sub: "Before and after eating, for the host" },
  { id: "home", ic: "🏠", t: "Home and travel", sub: "Leaving, entering, riding, returning" },
  { id: "weather", ic: "🌧️", t: "Rain and weather", sub: "Rain, after rain, strong wind" },
  { id: "hard", ic: "🤲", t: "Worry and hardship", sub: "Distress, loss, debt, fear" },
  { id: "forgive", ic: "💧", t: "Forgiveness", sub: "Istighfar and tawbah, Laylat al-Qadr" },
  { id: "family", ic: "👨‍👩‍👧", t: "Parents and children", sub: "For parents, for good children, protecting kids" },
  { id: "learn", ic: "📖", t: "Knowledge and guidance", sub: "Learning, decisions (istikhara), firm faith" },
  { id: "janazah", ic: "🕊️", t: "Death and janazah", sub: "For the one who passed away, janazah prayer, burial, graves, condolence" },
  { id: "manners", ic: "🤝", t: "Manners and moments", sub: "Salam, sneezing, anger, thanks, iftar, new moon" },
];

export const DUAS = [
  // ---------- daily ----------
  { id: "d_wake", cat: "daily", t: "When you wake up", ref: "wake", s: "Bukhari 6312", g: "Sahih" },
  { id: "d_toilet_in", cat: "daily", t: "Before entering the toilet", s: "Bukhari 142, Muslim 375 · Bismillah: Tirmidhi 606", g: "Sahih", ph: `
بِسْمِ اللّٰهِ | Bismillah | In the name of Allah | Allah ke naam se
اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ | Allahumma inni a'udhu bika minal khubuthi wal khaba'ith | O Allah, I seek refuge in You from the male and female devils | Aye Allah, main Teri panaah maangta hoon sab gande jinn mardon aur aurton (shaitanon) se`, note: "Say it before you go in, not inside." },
  { id: "d_toilet_out", cat: "daily", t: "After leaving the toilet", s: "Abu Dawud 30, Tirmidhi 7", g: "Sahih", ph: `
غُفْرَانَكَ | Ghufranak | I ask for Your forgiveness | Main Tujh se maafi maangta hoon` },
  { id: "d_clothes", cat: "daily", t: "When putting on clothes", s: "Abu Dawud 4023", g: "Hasan", ph: `
الْحَمْدُ لِلّٰهِ الَّذِي كَسَانِي هٰذَا | Alhamdu lillahil ladhi kasani hadha | All praise is for Allah who clothed me with this | Sab tareef Allah ke liye hai jisne mujhe yeh pehnaya
وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ | wa razaqanihi min ghayri hawlin minni wa la quwwah | and provided it for me without any power or strength from me | aur mujhe yeh de diya, meri kisi taaqat aur zor ke baghair` },
  { id: "d_wudu", cat: "daily", t: "After wudu", s: "Muslim 234", g: "Sahih", ph: `
أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ | Ash-hadu an la ilaha illallahu wahdahu la sharika lah | I testify that none has the right to be worshipped but Allah alone, without partner | Main gawahi deta hoon ke Allah ke siwa koi ma'bood nahin, woh akela hai, uska koi shareek nahin
وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ | wa ash-hadu anna Muhammadan 'abduhu wa rasuluh | and I testify that Muhammad is His servant and messenger | aur main gawahi deta hoon ke Muhammad ﷺ uske bande aur rasool hain`, note: "The eight gates of Paradise are opened for whoever says this after a complete wudu." },
  { id: "d_adhan", cat: "daily", t: "After the adhan", s: "Bukhari 614 · repeat after the muadhin: Bukhari 611", g: "Sahih", ph: `
اللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّامَّةِ | Allahumma Rabba hadhihid da'watit tammah | O Allah, Lord of this perfect call | Aye Allah, is mukammal pukaar ke Rab
وَالصَّلَاةِ الْقَائِمَةِ | was salatil qa'imah | and of the prayer about to be established | aur is khadi hone wali namaz ke (Rab)
آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ | ati Muhammadanil wasilata wal fadilah | give Muhammad the Wasilah and the excellence | Muhammad ﷺ ko wasila aur fazilat ata farma
وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ | wab'athhu maqamam mahmudanil ladhi wa'adtah | and raise him to the praised station You promised him | aur unhein us maqaam-e-mahmood par pahuncha jiska Tune unse wada kiya hai`, note: "First repeat each phrase after the muadhin. Whoever says this dua after the adhan gets the Prophet's ﷺ intercession." },
  { id: "d_min", cat: "daily", t: "Entering the masjid", ref: "min", s: "Muslim 713", g: "Sahih" },
  { id: "d_mout", cat: "daily", t: "Leaving the masjid", ref: "mout", s: "Muslim 713", g: "Sahih" },
  { id: "d_sleep", cat: "daily", t: "Going to sleep", ref: "bsk", s: "Bukhari 6324", g: "Sahih" },

  // ---------- food ----------
  { id: "f_before", cat: "food", t: "Before eating", s: "Abu Dawud 3767, Tirmidhi 1858", g: "Sahih", ph: `
بِسْمِ اللّٰهِ | Bismillah | In the name of Allah | Allah ke naam se
بِسْمِ اللّٰهِ أَوَّلَهُ وَآخِرَهُ | Bismillahi awwalahu wa akhirah | In the name of Allah at its beginning and its end | Allah ke naam se, shuru mein bhi aur aakhir mein bhi`, note: "Say Bismillah before eating. If you forgot at the start, say the second line when you remember." },
  { id: "f_after", cat: "food", t: "After eating", s: "Abu Dawud 4023, Tirmidhi 3458", g: "Hasan", ph: `
الْحَمْدُ لِلّٰهِ الَّذِي أَطْعَمَنِي هٰذَا | Alhamdu lillahil ladhi at'amani hadha | All praise is for Allah who fed me this | Sab tareef Allah ke liye hai jisne mujhe yeh khilaya
وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ | wa razaqanihi min ghayri hawlin minni wa la quwwah | and provided it for me without any power or strength from me | aur mujhe yeh de diya, meri kisi taaqat aur zor ke baghair`, note: "The hadith says past (minor) sins are forgiven for whoever says it." },
  { id: "f_host", cat: "food", t: "For the one who fed you", s: "Muslim 2055", g: "Sahih", ph: `
اللّٰهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي | Allahumma at'im man at'amani | O Allah, feed the one who fed me | Aye Allah, jisne mujhe khilaya use khila
وَاسْقِ مَنْ سَقَانِي | wasqi man saqani | and give drink to the one who gave me drink | aur jisne mujhe pilaya use pila` },

  // ---------- business and provision ----------
  { id: "w_kifaya", cat: "work", t: "Halal provision that is enough", ref: "kifaya", s: "Tirmidhi 3563", g: "Hasan" },
  { id: "w_musa", cat: "work", t: "Dua of Prophet Musa for provision", ref: "musa", s: "Quran 28:24", g: "Quran" },
  { id: "w_taqwa", cat: "work", t: "Provision from where you do not expect", ref: "taqwa", s: "Quran 65:2-3", g: "Quran" },
  { id: "w_nuh", cat: "work", t: "Istighfar brings provision", ref: "nuh", s: "Quran 71:10-12", g: "Quran" },
  { id: "w_shukr", cat: "work", t: "Be grateful and Allah gives more", ref: "shukr", s: "Quran 14:7", g: "Quran" },
  { id: "w_debt", cat: "work", t: "Worry and debt", ref: "ham", s: "Bukhari 6369", g: "Sahih" },
  { id: "w_guest", cat: "work", t: "The guest's dua for the host (for your customers)", s: "Muslim 2042", g: "Sahih", ph: `
اللّٰهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ | Allahumma barik lahum fima razaqtahum | O Allah, bless them in what You have provided for them | Aye Allah, jo rizq Tune unhein diya usmein barkat de
وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ | waghfir lahum warhamhum | and forgive them and have mercy on them | aur unhein bakhsh de aur un par reham farma`, note: "The Prophet ﷺ said this after eating at a family's home. Say it for anyone who feeds you. You may display it so people who eat at your shop can make this dua for you." },

  // ---------- home and travel ----------
  { id: "h_leave", cat: "home", t: "Leaving the house", ref: "leave", s: "Abu Dawud 5095, Tirmidhi 3426", g: "Sahih" },
  { id: "h_enter", cat: "home", t: "Entering the house", s: "Muslim 2018 · salam: Quran 24:61", g: "Sahih", ph: `
بِسْمِ اللّٰهِ | Bismillah | In the name of Allah | Allah ke naam se`, note: "When a person mentions Allah on entering and at the meal, Satan says to his companions: no place to stay and no dinner for you. Then greet your family with salam." },
  { id: "h_ride", cat: "home", t: "Riding a vehicle or starting a journey", s: "Quran 43:13-14 · Abu Dawud 2602, Muslim 1342", g: "Quran", ph: `
سُبْحَانَ الَّذِي سَخَّرَ لَنَا هٰذَا | Subhanal ladhi sakhkhara lana hadha | Glory be to the One who made this serve us | Paak hai woh jisne ise hamare kaam mein laga diya
وَمَا كُنَّا لَهُ مُقْرِنِينَ | wa ma kunna lahu muqrinin | we could never have done it ourselves | aur hum ise qaabu mein karne wale nahin the
وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ | wa inna ila Rabbina lamunqalibun | and to our Lord we will surely return | aur beshak hum apne Rab ki taraf lautne wale hain`, note: "Say Bismillah as you get on and Alhamdulillah once seated, then these words. Ali then said Alhamdulillah 3 times and Allahu Akbar 3 times (Abu Dawud 2602). At the start of a journey, say Allahu Akbar 3 times before it (Muslim 1342)." },
  { id: "h_stop", cat: "home", t: "Stopping at a new place", ref: "kal", s: "Muslim 2708", g: "Sahih" },
  { id: "h_return", cat: "home", t: "Coming back from a journey", s: "Muslim 1342 · Bukhari 1797 (adds sajidun: prostrating)", g: "Sahih", ph: `
آيِبُونَ تَائِبُونَ عَابِدُونَ | Ayibuna, ta'ibuna, 'abiduna | (We are) returning, repenting, worshipping | Hum (ghar) lautne wale, tauba karne wale, ibaadat karne wale
لِرَبِّنَا حَامِدُونَ | li Rabbina hamidun | and praising our Lord | apne Rab ki tareef karne wale hain` },

  // ---------- weather ----------
  { id: "w_rain", cat: "weather", t: "When it rains", s: "Bukhari 1032", g: "Sahih", ph: `
اللّٰهُمَّ صَيِّبًا نَافِعًا | Allahumma sayyiban nafi'a | O Allah, (make it) a beneficial rain | Aye Allah, faida dene wali barish ho` },
  { id: "w_after", cat: "weather", t: "After the rain", s: "Bukhari 846, Muslim 71", g: "Sahih", ph: `
مُطِرْنَا بِفَضْلِ اللّٰهِ وَرَحْمَتِهِ | Mutirna bi fadlillahi wa rahmatih | We were given rain by the grace and mercy of Allah | Hum par Allah ke fazl aur rehmat se barish hui` },
  { id: "w_wind", cat: "weather", t: "When a strong wind blows", s: "Muslim 899", g: "Sahih", ph: `
اللّٰهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا | Allahumma inni as'aluka khayraha | O Allah, I ask You for its good | Aye Allah, main Tujh se is (hawa) ki bhalai maangta hoon
وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ | wa khayra ma fiha wa khayra ma ursilat bih | the good in it and the good it was sent with | aur jo kuch isme hai uski bhalai, aur jis cheez ke saath yeh bheji gayi uski bhalai
وَأَعُوذُ بِكَ مِنْ شَرِّهَا | wa a'udhu bika min sharriha | and I seek refuge in You from its evil | aur main Teri panaah maangta hoon uski buraai se
وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ | wa sharri ma fiha wa sharri ma ursilat bih | the evil in it and the evil it was sent with | aur jo kuch isme hai uski buraai se, aur jis cheez ke saath yeh bheji gayi uski buraai se` },

  // ---------- hardship ----------
  { id: "x_yunus", cat: "hard", t: "Dua of Prophet Yunus (in distress)", ref: "yunus", s: "Quran 21:87 · Tirmidhi 3505", g: "Quran" },
  { id: "x_karb", cat: "hard", t: "Dua in great distress", s: "Bukhari 6346, Muslim 2730", g: "Sahih", ph: `
لَا إِلٰهَ إِلَّا اللّٰهُ الْعَظِيمُ الْحَلِيمُ | La ilaha illallahul 'Azimul Halim | There is no god but Allah, the Mighty, the Forbearing | Allah ke siwa koi ma'bood nahin, woh badi azmat wala, bardbaar hai
لَا إِلٰهَ إِلَّا اللّٰهُ رَبُّ الْعَرْشِ الْعَظِيمِ | La ilaha illallahu Rabbul 'Arshil 'Azim | There is no god but Allah, Lord of the Mighty Throne | Allah ke siwa koi ma'bood nahin, azeem arsh ka Rab
لَا إِلٰهَ إِلَّا اللّٰهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ | La ilaha illallahu Rabbus samawati wa Rabbul ardi wa Rabbul 'Arshil Karim | There is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the Noble Throne | Allah ke siwa koi ma'bood nahin, aasmanon ka Rab, zameen ka Rab aur izzat wale arsh ka Rab` },
  { id: "x_hasbuna", cat: "hard", t: "When people frighten you", s: "Quran 3:173 · Bukhari 4563", g: "Quran", ph: `
حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ | Hasbunallahu wa ni'mal wakil | Allah is enough for us, and He is the best One to rely on | Hamein Allah kaafi hai, aur woh behtareen kaam banane wala hai`, note: "Ibrahim said it when he was thrown into the fire, and the Prophet ﷺ and the Companions said it when told an army had gathered against them." },
  { id: "x_loss", cat: "hard", t: "When something bad happens or you lose something", s: "Quran 2:156 · Muslim 918", g: "Sahih", ph: `
إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ | Inna lillahi wa inna ilayhi raji'un | We belong to Allah and to Him we return | Hum Allah hi ke hain aur hum usi ki taraf lautne wale hain
اللّٰهُمَّ أْجُرْنِي فِي مُصِيبَتِي | Allahumma'jurni fi musibati | O Allah, reward me in my loss | Aye Allah, meri musibat par mujhe ajr de
وَأَخْلِفْ لِي خَيْرًا مِنْهَا | wa akhlif li khayran minha | and give me something better in its place | aur mujhe uske badle usse behtar ata farma`, note: "Umm Salamah said it when her husband died, and Allah gave her the Prophet ﷺ as a husband." },
  { id: "x_ham", cat: "hard", t: "Worry, grief and debt", ref: "ham", s: "Bukhari 6369", g: "Sahih" },
  { id: "x_yah", cat: "hard", t: "Asking for help in everything", ref: "yah", s: "Hakim, Nasai", g: "Hasan" },
  { id: "x_shf", cat: "hard", t: "Healing dua (for someone sick)", ref: "shf", s: "Bukhari 5675, Muslim 2191", g: "Sahih" },

  // ---------- forgiveness ----------
  { id: "g_tawbah", cat: "forgive", t: "Forgive me and accept my repentance", ref: "tawb", s: "Abu Dawud 1516, Tirmidhi 3434", g: "Sahih" },
  { id: "g_atub", cat: "forgive", t: "Astaghfirullah wa atubu ilayh", s: "Bukhari 6307", g: "Sahih", ph: `
أَسْتَغْفِرُ اللّٰهَ وَأَتُوبُ إِلَيْهِ | Astaghfirullaha wa atubu ilayh | I ask Allah to forgive me and I turn to Him in repentance | Main Allah se maafi maangta hoon aur usi ki taraf tauba karta hoon`, note: "The Prophet ﷺ said he asked Allah's forgiveness and repented to Him more than seventy times a day." },
  { id: "g_say", cat: "forgive", t: "Sayyid al-Istighfar (master of forgiveness)", ref: "say", s: "Bukhari 6306", g: "Sahih" },
  { id: "g_abubakr", cat: "forgive", t: "I have wronged myself (taught to Abu Bakr)", ref: "abubakr", s: "Bukhari 834, Muslim 2705", g: "Sahih" },
  { id: "g_qadr", cat: "forgive", t: "Dua for Laylat al-Qadr", ref: "afuw", s: "Tirmidhi 3513, Ibn Majah 3850", g: "Sahih" },

  { id: "w_maghram", cat: "work", t: "Refuge from sin and debt", s: "Bukhari 832, Muslim 589", g: "Sahih", ph: `
اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ | Allahumma inni a'udhu bika minal ma'thami wal maghram | O Allah, I seek refuge in You from sin and from debt | Aye Allah, main gunaah aur qarz se Teri panaah maangta hoon`, note: "The Prophet ﷺ said this in his prayer. Asked why he so often sought refuge from debt, he said: a man in debt speaks and lies, promises and breaks his promise (Bukhari 832)." },
  { id: "w_majlis", cat: "work", t: "When you close: the dua at the end of a sitting", ref: "majlis", s: "Tirmidhi 3433, Abu Dawud 4859", g: "Sahih" },
  { id: "w_new", cat: "work", t: "For something new: staff, a vehicle, equipment", s: "Abu Dawud 2160", g: "Hasan", ph: `
اللّٰهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ | Allahumma inni as'aluka khayraha wa khayra ma jabaltaha 'alayh | O Allah, I ask You for its good and the good of the nature You gave it | Aye Allah, main Tujh se is ki bhalaai aur us fitrat ki bhalaai maangta hoon jis par Tu ne ise banaya
وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَمِنْ شَرِّ مَا جَبَلْتَهَا عَلَيْهِ | wa a'udhu bika min sharriha wa min sharri ma jabaltaha 'alayh | and I seek refuge in You from its evil and the evil of the nature You gave it | aur is ki buraai aur us fitrat ki buraai se Teri panaah maangta hoon`, note: "The hadith gives this for a new wife, servant or animal (Abu Dawud 2160). Saying it for new staff, a vehicle or equipment is by analogy, not stated in the hadith. For a man say khayrahu ... jabaltahu, for a thing as written." },

  // ---------- more everyday duas ----------
  { id: "d_dream_good", cat: "daily", t: "After a good dream", s: "Bukhari 6985", g: "Sahih", ph: `
الْحَمْدُ لِلّٰهِ | Alhamdulillah | All praise is for Allah | Sab tareef Allah ke liye hai`, note: "A good dream is from Allah: praise Him, and tell it only to someone you love (Bukhari 6985, Muslim 2261)." },
  { id: "d_dream_bad", cat: "daily", t: "After a bad dream", s: "Muslim 2261, 2262", g: "Sahih", ph: `
أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ | A'udhu billahi minash shaytanir rajim | I seek refuge in Allah from Shaytan the outcast | Main mardood Shaitan se Allah ki panaah maangta hoon`, note: "Blow lightly to your left three times, seek refuge in Allah from Shaytan three times, turn onto your other side, and seek refuge in Allah from its evil, and tell no one: it will not harm you. You may also get up and pray (Muslim 2263)." },
  { id: "w_market", cat: "work", t: "Entering the market", ref: "suq", s: "Tirmidhi 3428, Ibn Majah 2235", g: "Debated" },
  { id: "w_thunder", cat: "weather", t: "When you hear thunder", s: "Muwatta Malik, from Abdullah ibn az-Zubayr", g: "Companions' practice", ph: `
سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ | Subhanal ladhi yusabbihur ra'du bihamdih | Glory be to the One whom the thunder glorifies with His praise | Paak hai woh zaat jis ki tasbeeh garaj us ki tareef ke saath karti hai
وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ | wal mala'ikatu min khifatih | and the angels too, in awe of Him | aur farishte bhi us ke khauf se`, note: "Abdullah ibn az-Zubayr, a Companion, would stop talking and say this when he heard thunder." },
  { id: "h_visit", cat: "hard", t: "Visiting a sick person", ref: "visit", s: "Abu Dawud, Tirmidhi", g: "Sahih" },
  { id: "h_pain", cat: "hard", t: "When you feel pain", ref: "bsm", note: "Put your hand on the pain and say Bismillah 3 times, then 7 times: A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir (Muslim 2202). Both are on the 'When sick' list with counters.", s: "Muslim 2202", g: "Sahih" },
  { id: "h_afflicted", cat: "hard", t: "When you see someone in trouble", s: "Tirmidhi 3432", g: "Hasan", ph: `
الْحَمْدُ لِلّٰهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ | Alhamdu lillahil ladhi 'afani mimmabtalaka bih | All praise is for Allah who kept me safe from what He tested you with | Sab tareef Allah ke liye hai jisne mujhe us se bachaya jis mein tumhein aazmaya
وَفَضَّلَنِي عَلَىٰ كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا | wa faddalani 'ala kathirin mimman khalaqa tafdila | and favoured me over many of those He created | aur mujhe apni bahut si makhlooq par fazeelat di`, note: "Say it quietly, so the person does not hear it and feel hurt. Then help him if you can." },
  { id: "m_wedding", cat: "manners", t: "Congratulating a newly married person", s: "Abu Dawud 2130, Tirmidhi 1091", g: "Sahih", ph: `
بَارَكَ اللّٰهُ لَكَ وَبَارَكَ عَلَيْكَ | Barakallahu laka wa baraka 'alayk | May Allah bless you and send blessings on you | Allah tumhare liye barkat de aur tum par barkat naazil kare
وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ | wa jama'a baynakuma fi khayr | and join you both in goodness | aur tum dono ko bhalaai mein ikattha rakhe` },
  { id: "f_intimacy", cat: "family", t: "Before being intimate with your spouse", s: "Bukhari 141, Muslim 1434", g: "Sahih", ph: `
بِسْمِ اللّٰهِ اللّٰهُمَّ جَنِّبْنَا الشَّيْطَانَ | Bismillah, Allahumma jannibnash shaytan | In the name of Allah. O Allah, keep Shaytan away from us | Allah ke naam se. Aye Allah, hamein Shaitan se door rakh
وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا | wa jannibish shaytana ma razaqtana | and keep Shaytan away from what You give us | aur jo aulaad Tu hamein de use bhi Shaitan se door rakh`, note: "If a child is decreed from that union, Shaytan will never harm him (Bukhari 141)." },
  { id: "l_shirk", cat: "learn", t: "Protection from hidden shirk (showing off)", s: "Al-Adab al-Mufrad 716", g: "Sahih", ph: `
اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ | Allahumma inni a'udhu bika an ushrika bika wa ana a'lam | O Allah, I seek refuge in You from associating anything with You knowingly | Aye Allah, main Teri panaah maangta hoon ke jaante boojhte Tere saath kisi ko shareek karoon
وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ | wa astaghfiruka lima la a'lam | and I ask Your forgiveness for what I do not know | aur jo anjaane mein ho jaye us ki Tujh se maafi maangta hoon`, note: "The Prophet ﷺ said shirk is more hidden than the creeping of an ant, and taught this dua against it: doing good to be seen by people is a hidden shirk." },

  // ---------- death and janazah ----------
  { id: "j_dead", cat: "janazah", t: "For the one who passed away", s: "Muslim 963", g: "Sahih", ph: `
اللّٰهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ | Allahummaghfir lahu warhamhu | O Allah, forgive him and have mercy on him | Aye Allah, use bakhsh de aur us par reham farma
وَعَافِهِ وَاعْفُ عَنْهُ | wa 'afihi wa'fu 'anhu | keep him safe and pardon him | use aafiyat de aur use maaf farma
وَأَكْرِمْ نُزُلَهُ وَوَسِّعْ مُدْخَلَهُ | wa akrim nuzulahu wa wassi' mudkhalahu | honour his arrival and make his entry wide | us ki achhi mehmaani farma aur us ki qabr kushaada kar
وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ | waghsilhu bil ma'i wath-thalji wal-barad | wash him with water, snow and hail | use paani, barf aur olon se dho de
وَنَقِّهِ مِنَ الْخَطَايَا | wa naqqihi minal khataya | and cleanse him of sins | aur use gunaahon se aisa paak kar de
كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ | kama naqqaytath thawbal abyada minad danas | as a white garment is cleansed of dirt | jaise safed kapda mail se saaf kiya jaata hai`, note: "The Prophet ﷺ said this in a janazah prayer, and it continues with more lines. For a woman say laha and -ha in place of lahu and -hu. You can also say it any time for your family who have passed away." },
  { id: "j_adult", cat: "janazah", t: "Janazah prayer: dua after the 3rd takbir (adult)", s: "Tirmidhi 1024, Abu Dawud 3201", g: "Sahih", ph: `
اللّٰهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا | Allahummaghfir li hayyina wa mayyitina | O Allah, forgive our living and our dead | Aye Allah, hamare zindon aur murdon ko bakhsh de
وَشَاهِدِنَا وَغَائِبِنَا | wa shahidina wa gha'ibina | those present and those absent | haazir aur ghaa'ib ko
وَصَغِيرِنَا وَكَبِيرِنَا | wa saghirina wa kabirina | our young and our old | chhoton aur badon ko
وَذَكَرِنَا وَأُنْثَانَا | wa dhakarina wa unthana | our men and our women | mardon aur auraton ko
اللّٰهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ | Allahumma man ahyaytahu minna fa-ahyihi 'alal islam | O Allah, whoever of us You keep alive, keep him alive on Islam | Aye Allah, hum mein se jise zinda rakhe use Islam par zinda rakh
وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ | wa man tawaffaytahu minna fatawaffahu 'alal iman | and whoever of us You take, take him with faith | aur jise maut de use imaan par maut de`, note: "This is the dua most Hanafi masjids teach for the janazah of an adult man or woman. The full method is on How to pray → Witr and more." },
  { id: "j_child", cat: "janazah", t: "Janazah prayer: dua for a child", s: "Hanafi practice (Hidayah, Maraqi al-Falah) · similar words from Al-Hasan al-Basri in Bukhari (Book of Funerals)", g: "Recommended", ph: `
اللّٰهُمَّ اجْعَلْهُ لَنَا فَرَطًا | Allahummaj'alhu lana faratan | O Allah, make him one who goes ahead of us | Aye Allah, ise hamare liye aage ja kar intezaam karne wala bana
وَاجْعَلْهُ لَنَا أَجْرًا وَذُخْرًا | waj'alhu lana ajran wa dhukhra | make him a reward and a treasure for us | aur ise hamare liye ajr aur zakheera bana
وَاجْعَلْهُ لَنَا شَافِعًا وَمُشَفَّعًا | waj'alhu lana shafi'an wa mushaffa'an | and make him an intercessor whose intercession is accepted | aur ise hamara aisa sifaarishi bana jis ki sifaarish qubool ho`, note: "Said in place of the adult dua when the child had not reached puberty. For a girl: Allahummaj'alha lana faratan, waj'alha... shafi'atan wa mushaffa'ah." },
  { id: "j_bury", cat: "janazah", t: "When placing the body in the grave", s: "Abu Dawud 3213, Tirmidhi 1046", g: "Sahih", ph: `
بِسْمِ اللّٰهِ وَعَلَىٰ سُنَّةِ رَسُولِ اللّٰهِ | Bismillahi wa 'ala sunnati Rasulillah | In the name of Allah, and on the way of the Messenger of Allah | Allah ke naam se aur Rasoolullah ﷺ ke tareeqe par` },
  { id: "j_grave", cat: "janazah", t: "When visiting graves", s: "Muslim 975", g: "Sahih", ph: `
السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ | As-salamu 'alaykum ahlad diyari minal mu'minina wal muslimin | Peace be on you, people of these homes, believers and Muslims | Aye is basti ke momino aur musalmano, tum par salaam ho
وَإِنَّا إِنْ شَاءَ اللّٰهُ لَلَاحِقُونَ | wa inna in sha Allahu lalahiqun | and we, if Allah wills, will join you | aur hum bhi in sha Allah tum se aa milne wale hain
أَسْأَلُ اللّٰهَ لَنَا وَلَكُمُ الْعَافِيَةَ | as'alullaha lana wa lakumul 'afiyah | I ask Allah for well-being for us and for you | main Allah se apne aur tumhare liye aafiyat maangta hoon`, note: "Visiting graves reminds you of the hereafter (Muslim 976). Make dua for them by name." },
  { id: "j_condole", cat: "janazah", t: "Condolence to the family", s: "Bukhari 1284, Muslim 923", g: "Sahih", ph: `
إِنَّ لِلّٰهِ مَا أَخَذَ وَلَهُ مَا أَعْطَىٰ | Inna lillahi ma akhadha wa lahu ma a'ta | To Allah belongs what He took, and His is what He gave | jo Allah ne le liya woh usi ka tha, aur jo diya tha woh bhi usi ka hai
وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى | wa kullu shay'in 'indahu bi-ajalin musamma | and everything with Him has its set time | aur us ke yahan har cheez ka waqt muqarrar hai
فَلْتَصْبِرْ وَلْتَحْتَسِبْ | faltasbir waltahtasib | so be patient and hope for the reward | to sabr karo aur sawaab ki ummeed rakho`, note: "The Prophet ﷺ sent this to his daughter when her child was dying. Sending food to the family of the deceased is sunnah (Abu Dawud 3132)." },

  // ---------- family ----------
  { id: "p_mercy", cat: "family", t: "Mercy for your parents", ref: "p1724", s: "Quran 17:24", g: "Quran" },
  { id: "p_forgive", cat: "family", t: "Forgive me and my parents", ref: "p1441", s: "Quran 14:41", g: "Quran" },
  { id: "k_salih", cat: "family", t: "For righteous children (Ibrahim's dua)", s: "Quran 37:100", g: "Quran", ph: `
رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ | Rabbi hab li minas salihin | My Lord, grant me (a child) from the righteous | Aye mere Rab, mujhe nek logon mein se (aulaad) ata farma` },
  { id: "k_qurrah", cat: "family", t: "Joy in your spouse and children", s: "Quran 25:74", g: "Quran", ph: `
رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ | Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun | Our Lord, give us comfort of the eyes in our spouses and children | Aye hamare Rab, hamein hamari biwiyon aur aulaad se aankhon ki thandak ata farma
وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا | waj'alna lil muttaqina imama | and make us an example for the God-conscious | aur hamein parhezgaaron ka imam bana` },
  { id: "k_salah", cat: "family", t: "That you and your children keep praying", s: "Quran 14:40", g: "Quran", ph: `
رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي | Rabbij'alni muqimas salati wa min dhurriyyati | My Lord, make me and my children keep up the prayer | Aye mere Rab, mujhe namaz qaayam karne wala bana, aur meri aulaad ko bhi
رَبَّنَا وَتَقَبَّلْ دُعَاءِ | Rabbana wa taqabbal du'a' | Our Lord, and accept my prayer | aye hamare Rab, aur meri dua qubool farma` },
  { id: "k_protect", cat: "family", t: "Protection for a child", s: "Bukhari 3371", g: "Sahih", ph: `
أُعِيذُكَ بِكَلِمَاتِ اللّٰهِ التَّامَّةِ | U'idhuka bikalimatillahit tammah | I place you under the protection of Allah's perfect words | Main tujhe Allah ke mukammal kalmaat ki panaah mein deta hoon
مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ | min kulli shaytanin wa hammah | from every devil and every harmful creature | har shaitan aur zehreeli cheez se
وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ | wa min kulli 'aynin lammah | and from every evil eye | aur har nuksaan pahunchane wali buri nazar se`, note: "The Prophet ﷺ said this over Hasan and Husayn as 'u'idhukuma' (for two). For one boy say u'idhuka, for a girl u'idhuki." },

  // ---------- knowledge and guidance ----------
  { id: "l_zidni", cat: "learn", t: "Increase me in knowledge", s: "Quran 20:114", g: "Quran", ph: `
رَبِّ زِدْنِي عِلْمًا | Rabbi zidni 'ilma | My Lord, increase me in knowledge | Aye mere Rab, mere ilm mein izafa farma` },
  { id: "l_ilm", cat: "learn", t: "Beneficial knowledge (after Fajr)", ref: "ilm", s: "Ibn Majah 925", g: "Hasan" },
  { id: "l_musa", cat: "learn", t: "Before speaking, studying or an exam (Musa's dua)", s: "Quran 20:25-28", g: "Quran", ph: `
رَبِّ اشْرَحْ لِي صَدْرِي | Rabbishrah li sadri | My Lord, open my chest for me | Aye mere Rab, mera seena khol de
وَيَسِّرْ لِي أَمْرِي | wa yassir li amri | make my task easy for me | aur mera kaam aasaan kar de
وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي | wahlul 'uqdatam min lisani | and untie the knot from my tongue | aur meri zubaan ki girah khol de
يَفْقَهُوا قَوْلِي | yafqahu qawli | so that they understand what I say | taake woh meri baat samajh sakein` },
  { id: "l_atina", cat: "learn", t: "Good in this world and the next", s: "Quran 2:201 · Bukhari 6389", g: "Quran", ph: `
رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً | Rabbana atina fid dunya hasanah | Our Lord, give us good in this world | Aye hamare Rab, hamein duniya mein bhalai de
وَفِي الْآخِرَةِ حَسَنَةً | wa fil akhirati hasanah | and good in the Hereafter | aur aakhirat mein bhi bhalai
وَقِنَا عَذَابَ النَّارِ | wa qina 'adhaban nar | and protect us from the punishment of the Fire | aur hamein dozakh ke azaab se bacha`, note: "Anas said this was the dua the Prophet ﷺ made most often." },
  { id: "l_heart", cat: "learn", t: "Keep my heart firm", s: "Tirmidhi 2140", g: "Sahih", ph: `
يَا مُقَلِّبَ الْقُلُوبِ | Ya Muqallibal qulub | O Turner of hearts | Aye dilon ko palatne wale
ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ | thabbit qalbi 'ala dinik | keep my heart firm on Your religion | mere dil ko apne deen par jama de`, note: "Anas said the Prophet ﷺ often made this dua." },
  { id: "l_afw", cat: "learn", t: "Pardon and well-being", ref: "afw", s: "Abu Dawud 5074, Ibn Majah 3871", g: "Sahih" },
  { id: "l_istikhara", cat: "learn", t: "Istikhara: asking Allah to choose for you", s: "Bukhari 6382", g: "Sahih", ph: `
اللّٰهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ | Allahumma inni astakhiruka bi 'ilmik | O Allah, I ask You to guide me to the good by Your knowledge | Aye Allah, main Tere ilm ke zariye Tujh se bhalai maangta hoon
وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ | wa astaqdiruka bi qudratik | and I ask You for ability by Your power | aur Teri qudrat ke zariye Tujh se taaqat maangta hoon
وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ | wa as'aluka min fadlikal 'azim | and I ask You from Your great bounty | aur Tujh se Tera bada fazl maangta hoon
فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ | fa innaka taqdiru wa la aqdir | for You are able and I am not | kyunki Tu qudrat rakhta hai aur mujhe qudrat nahin
وَتَعْلَمُ وَلَا أَعْلَمُ وَأَنْتَ عَلَّامُ الْغُيُوبِ | wa ta'lamu wa la a'lamu wa anta 'allamul ghuyub | You know and I do not, and You know all that is hidden | Tu jaanta hai aur main nahin jaanta, aur Tu chhupi baaton ko khoob jaanne wala hai
اللّٰهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هٰذَا الْأَمْرَ | Allahumma in kunta ta'lamu anna hadhal amra | O Allah, if You know that this matter (name it) | Aye Allah, agar Tu jaanta hai ke yeh kaam (iska naam lein)
خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي | khayrun li fi dini wa ma'ashi wa 'aqibati amri | is good for me in my religion, my life and my end | mere deen, meri zindagi aur anjaam-e-kaar ke liye behtar hai
فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ | faqdurhu li wa yassirhu li thumma barik li fih | then decree it for me, make it easy for me, and bless it for me | to ise mere naseeb mein likh de, mere liye aasaan kar de, phir usmein barkat de
وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هٰذَا الْأَمْرَ | wa in kunta ta'lamu anna hadhal amra | and if You know that this matter | aur agar Tu jaanta hai ke yeh kaam
شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي | sharrun li fi dini wa ma'ashi wa 'aqibati amri | is bad for me in my religion, my life and my end | mere deen, meri zindagi aur anjaam-e-kaar ke liye bura hai
فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ | fasrifhu 'anni wasrifni 'anh | then turn it away from me and turn me away from it | to ise mujhse hata de aur mujhe isse hata de
وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ | waqdur liyal khayra haythu kana thumma ardini bih | and decree for me the good wherever it is, and make me content with it | aur jahan bhi bhalai ho woh mere naseeb mein likh de, phir mujhe usse raazi kar de`, note: "Pray two rakat that are not fard, then say this. Where it says 'this matter', think of or name your matter. Then go ahead with what you feel is best, trusting Allah." },

  // ---------- manners ----------
  { id: "m_salam", cat: "manners", t: "Greeting with salam", s: "Abu Dawud 5195, Tirmidhi 2689 · Quran 4:86", g: "Sahih", ph: `
السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ | As-salamu 'alaykum wa rahmatullahi wa barakatuh | Peace be upon you, and the mercy of Allah and His blessings | Aap par salaamti ho, aur Allah ki rehmat aur barkatein
وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ | Wa 'alaykumus salam wa rahmatullahi wa barakatuh | And upon you be peace, and the mercy of Allah and His blessings (the reply) | Aur aap par bhi salaamti ho, aur Allah ki rehmat aur barkatein (jawab)`, note: "Each part earns ten rewards: 10, 20 or 30 for the full greeting. Reply with the same or better (Quran 4:86)." },
  { id: "m_sneeze", cat: "manners", t: "Sneezing", s: "Bukhari 6224", g: "Sahih", ph: `
الْحَمْدُ لِلّٰهِ | Alhamdulillah | All praise is for Allah (the one who sneezes) | Sab tareef Allah ke liye hai (chheenkne wala)
يَرْحَمُكَ اللّٰهُ | Yarhamukallah | May Allah have mercy on you (the one who hears) | Allah tum par reham kare (sunne wala)
يَهْدِيكُمُ اللّٰهُ وَيُصْلِحُ بَالَكُمْ | Yahdikumullahu wa yuslihu balakum | May Allah guide you and set your affairs right (the reply) | Allah tumhein hidayat de aur tumhara haal durust kare (jawab)` },
  { id: "m_anger", cat: "manners", t: "When you get angry", s: "Bukhari 3282, Muslim 2610 · sitting down: Abu Dawud 4782", g: "Sahih", ph: `
أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ | A'udhu billahi minash shaytanir rajim | I seek refuge in Allah from Satan, the outcast | Main mardood Shaitan se Allah ki panaah maangta hoon`, note: "If you are standing, sit down; if that does not help, lie down." },
  { id: "m_thanks", cat: "manners", t: "Thanking someone", s: "Tirmidhi 2035", g: "Sahih", ph: `
جَزَاكَ اللّٰهُ خَيْرًا | Jazakallahu khayran | May Allah reward you with good | Allah tumhein behtareen badla de`, note: "Whoever says this to someone who did him a favour has praised him fully." },
  { id: "m_inshallah", cat: "manners", t: "Talking about future plans", s: "Quran 18:23-24", g: "Quran", ph: `
إِنْ شَاءَ اللّٰهُ | In sha Allah | If Allah wills | Agar Allah ne chaha`, note: "Never say 'I will do it tomorrow' without adding: if Allah wills." },
  { id: "m_mashallah", cat: "manners", t: "Seeing something you like", s: "Quran 18:39", g: "Quran", ph: `
مَا شَاءَ اللّٰهُ لَا قُوَّةَ إِلَّا بِاللّٰهِ | Ma sha Allah, la quwwata illa billah | What Allah wills (happens); there is no power except with Allah | Jo Allah ne chaha (wahi hota hai); Allah ke siwa kisi mein taaqat nahin`, note: "Said about your own blessings or someone else's, so you remember they are from Allah." },
  { id: "m_good", cat: "manners", t: "When good news comes, and when it does not", s: "Ibn Majah 3803", g: "Hasan", ph: `
الْحَمْدُ لِلّٰهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ | Alhamdu lillahil ladhi bi ni'matihi tatimmus salihat | All praise is for Allah, by whose favour good things are completed | Sab tareef Allah ke liye hai jiske fazl se nek kaam poore hote hain
الْحَمْدُ لِلّٰهِ عَلَىٰ كُلِّ حَالٍ | Alhamdu lillahi 'ala kulli hal | All praise is for Allah in every situation | Sab tareef Allah ke liye hai har haal mein`, note: "The first for something pleasing, the second for something you dislike." },
  { id: "m_iftar", cat: "manners", t: "Breaking the fast", s: "Abu Dawud 2357", g: "Hasan", ph: `
ذَهَبَ الظَّمَأُ | Dhahabaz zama' | The thirst is gone | Pyaas bujh gayi
وَابْتَلَّتِ الْعُرُوقُ | wabtallatil 'uruq | the veins are moist | rag-rag tar ho gayi
وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ | wa thabatal ajru in sha Allah | and the reward is certain, if Allah wills | aur ajr pakka ho gaya, agar Allah ne chaha`, note: "Say Bismillah and eat first, then this. 'Allahumma laka sumtu...' is widely said, but its chain is weak (Abu Dawud 2358, mursal)." },
  { id: "m_moon", cat: "manners", t: "Seeing the new moon", s: "Tirmidhi 3451", g: "Hasan", ph: `
اللّٰهُمَّ أَهِلَّهُ عَلَيْنَا | Allahumma ahillahu 'alayna | O Allah, bring it upon us | Aye Allah, is chaand ko hum par le aa
بِالْيُمْنِ وَالْإِيمَانِ | bil yumni wal iman | with blessing and faith | barkat aur imaan ke saath
وَالسَّلَامَةِ وَالْإِسْلَامِ | was salamati wal Islam | with safety and Islam | salaamti aur Islam ke saath
رَبِّي وَرَبُّكَ اللّٰهُ | Rabbi wa Rabbukallah | (O moon) my Lord and your Lord is Allah | (aye chaand) mera Rab aur tera Rab Allah hai`, note: "A lovely one to teach children at the start of every Hijri month (see the Calendar tab)." },
];

// Short hadith for daily life. ar = the Prophet's ﷺ words (the key sentence), do = how to live it today.
export const HADITH = [
  { id: "feed", topic: "Business", g: "Sahih", s: "Bukhari 12, Muslim 39",
    ar: "أَيُّ الْإِسْلَامِ خَيْرٌ؟ قَالَ: تُطْعِمُ الطَّعَامَ، وَتَقْرَأُ السَّلَامَ عَلَىٰ مَنْ عَرَفْتَ وَمَنْ لَمْ تَعْرِفْ", ro: "Ayyul Islami khayr? Qal: tut'imut ta'am, wa taqra'us salama 'ala man 'arafta wa man lam ta'rif",
    en: "Which deed in Islam is best? He said: Feeding people, and greeting with salam those you know and those you do not know.",
    do: "Your work is feeding people. Intend it for Allah, and greet every customer with salam." },
  { id: "honest", topic: "Business", g: "Sahih", s: "Bukhari 2079, Muslim 1532",
    ar: "فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا", ro: "Fa in sadaqa wa bayyana burika lahuma fi bay'ihima, wa in katama wa kadhaba muhiqat barakatu bay'ihima",
    en: "If the buyer and seller are truthful and make things clear, their deal is blessed. If they hide things and lie, the barakah of their deal is wiped out.",
    do: "Never hide a fault: yesterday's food is not sold as fresh, the price on the board is the real price, the portion is full." },
  { id: "samh", topic: "Business", g: "Sahih", s: "Bukhari 2076",
    ar: "رَحِمَ اللّٰهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَىٰ، وَإِذَا اقْتَضَىٰ", ro: "Rahimallahu rajulan samhan idha ba', wa idhashtara, wa idhaqtada",
    en: "May Allah have mercy on a man who is easy-going when he sells, when he buys and when he asks for what he is owed.",
    do: "Be gentle with customers, suppliers and anyone who owes you money." },
  { id: "sadaqa", topic: "Business", g: "Sahih", s: "Muslim 2588",
    ar: "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ", ro: "Ma naqasat sadaqatun min mal",
    en: "Charity never decreases wealth.",
    do: "Give one plate today to someone who cannot pay." },
  { id: "share", topic: "Business", g: "Sahih", s: "Bukhari 5392",
    ar: "طَعَامُ الِاثْنَيْنِ كَافِي الثَّلَاثَةِ، وَطَعَامُ الثَّلَاثَةِ كَافِي الْأَرْبَعَةِ", ro: "Ta'amul ithnayni kafith thalathah, wa ta'amuth thalathati kafil arba'ah",
    en: "Food for two is enough for three, and food for three is enough for four.",
    do: "Share food generously. Barakah is in sharing, not in holding back." },
  { id: "birds", topic: "Business", g: "Sahih", s: "Tirmidhi 2344 (hasan sahih) · similar in Ibn Majah 4164",
    ar: "لَوْ أَنَّكُمْ تَوَكَّلْتُمْ عَلَى اللّٰهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا", ro: "Law annakum tawakkaltum 'alallahi haqqa tawakkulihi larazaqakum kama yarzuqut tayr, taghdu khimasan wa taruhu bitana",
    en: "If you relied on Allah as He truly deserves, He would provide for you as He provides for the birds: they go out hungry in the morning and come back full in the evening.",
    do: "The birds still leave the nest every morning. Open on time, work well, then leave the result to Allah." },
  { id: "middle", topic: "Business", g: "Sahih", s: "Tirmidhi 1805 (hasan sahih), Ibn Majah 3277",
    ar: "الْبَرَكَةُ تَنْزِلُ وَسَطَ الطَّعَامِ، فَكُلُوا مِنْ حَافَتَيْهِ وَلَا تَأْكُلُوا مِنْ وَسَطِهِ", ro: "Al-barakatu tanzilu wasatat ta'am, fakulu min hafatayhi wa la ta'kulu min wasatih",
    en: "Barakah comes down in the middle of the food, so eat from its sides and not from its middle.",
    do: "When a dish of biryani or gheema is shared, start from the edge, not the middle. Teach it to your staff and family." },
  { id: "niyyah", topic: "Intention", g: "Sahih", s: "Bukhari 1, Muslim 1907",
    ar: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَىٰ", ro: "Innamal a'malu bin niyyat, wa innama li kullimri'in ma nawa",
    en: "Actions are judged only by intentions, and every person gets only what they intended.",
    do: "Before work, eating or sleeping, intend it for Allah (to stay strong for worship, to feed your family). Ordinary things then become worship." },
  { id: "regular", topic: "Habits", g: "Sahih", s: "Bukhari 6464, Muslim 783",
    ar: "أَحَبُّ الْأَعْمَالِ إِلَى اللّٰهِ أَدْوَمُهَا وَإِنْ قَلَّ", ro: "Ahabbul a'mali ilallahi adwamuha wa in qall",
    en: "The deeds most loved by Allah are the most regular ones, even if they are small.",
    do: "Choose one small thing (morning adhkar, 2 pages of Quran) and do it every day. Small and daily beats big and rare." },
  { id: "speech", topic: "Speech", g: "Sahih", s: "Bukhari 6018, Muslim 47",
    ar: "مَنْ كَانَ يُؤْمِنُ بِاللّٰهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ", ro: "Man kana yu'minu billahi wal yawmil akhiri falyaqul khayran aw liyasmut",
    en: "Whoever believes in Allah and the Last Day, let him say something good or stay silent.",
    do: "Before you speak today, ask: is it good? If not, stay quiet." },
  { id: "love", topic: "Brotherhood", g: "Sahih", s: "Bukhari 13, Muslim 45",
    ar: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّىٰ يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", ro: "La yu'minu ahadukum hatta yuhibba li akhihi ma yuhibbu linafsih",
    en: "None of you truly believes until he loves for his brother what he loves for himself.",
    do: "When a friend or relative gets something good, be happy for them and make dua for more." },
  { id: "safe", topic: "Character", g: "Sahih", s: "Bukhari 10, Muslim 41",
    ar: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ", ro: "Al-muslimu man salimal muslimuna min lisanihi wa yadih",
    en: "A Muslim is the one from whose tongue and hand other Muslims are safe.",
    do: "No hurtful words, no gossip, no harming anyone today, at home or online." },
  { id: "smile", topic: "Charity", g: "Hasan", s: "Tirmidhi 1956",
    ar: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ", ro: "Tabassumuka fi wajhi akhika laka sadaqah",
    en: "Your smile in your brother's face is charity for you.",
    do: "Smile at your family and the people you meet. It costs nothing and is written as charity." },
  { id: "goodword", topic: "Charity", g: "Sahih", s: "Bukhari 2989, Muslim 1009",
    ar: "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ", ro: "Al-kalimatut tayyibatu sadaqah",
    en: "A good word is charity.",
    do: "Say one kind or encouraging thing to each person at home today." },
  { id: "strong", topic: "Anger", g: "Sahih", s: "Bukhari 6114, Muslim 2609",
    ar: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ", ro: "Laysash shadidu bis sura'ah, innamash shadidul ladhi yamliku nafsahu 'indal ghadab",
    en: "The strong one is not the one who wrestles people down. The strong one is the one who controls himself when angry.",
    do: "When anger comes: say A'udhu billahi minash shaytanir rajim, stay quiet, and sit down." },
  { id: "notangry", topic: "Anger", g: "Sahih", s: "Bukhari 6116",
    ar: "لَا تَغْضَبْ", ro: "La taghdab",
    en: "A man asked for advice. He ﷺ said: Do not get angry. The man asked again several times, and each time he said: Do not get angry.",
    do: "Notice what makes you angry and plan how you will react next time." },
  { id: "quran", topic: "Quran", g: "Sahih", s: "Bukhari 5027",
    ar: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", ro: "Khayrukum man ta'allamal Qur'ana wa 'allamah",
    en: "The best of you are those who learn the Quran and teach it.",
    do: "Learn one short surah or one ayah's meaning this week, and teach it to your child." },
  { id: "path", topic: "Knowledge", g: "Sahih", s: "Muslim 2699",
    ar: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللّٰهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ", ro: "Man salaka tariqan yaltamisu fihi 'ilman sahhalallahu lahu bihi tariqan ilal jannah",
    en: "Whoever takes a path to seek knowledge, Allah makes easy for him a path to Paradise.",
    do: "Spend 10 minutes today learning: one hadith from this list, or a dua's meaning." },
  { id: "guide", topic: "Sharing good", g: "Sahih", s: "Muslim 1893",
    ar: "مَنْ دَلَّ عَلَىٰ خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ", ro: "Man dalla 'ala khayrin falahu mithlu ajri fa'ilih",
    en: "Whoever points someone to something good gets a reward like the one who does it.",
    do: "Teach one dua from this app to someone. Every time they say it, you share the reward." },
  { id: "convey", topic: "Sharing good", g: "Sahih", s: "Bukhari 3461",
    ar: "بَلِّغُوا عَنِّي وَلَوْ آيَةً", ro: "Ballighu 'anni walaw ayah",
    en: "Pass on from me, even if it is one verse.",
    do: "You do not need to be a scholar to share what you know for sure. Share it with its source." },
  { id: "three", topic: "Legacy", g: "Sahih", s: "Muslim 1631",
    ar: "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ", ro: "Idha matal insanu inqata'a 'anhu 'amaluhu illa min thalathah: sadaqatin jariyah, aw 'ilmin yuntafa'u bih, aw waladin salihin yad'u lah",
    en: "When a person dies, his deeds stop except for three: ongoing charity, knowledge that benefits people, or a righteous child who prays for him.",
    do: "Teaching your children is one of the three. Teach them one dua for their parents (Rabbir hamhuma)." },
  { id: "thank", topic: "Gratitude", g: "Sahih", s: "Abu Dawud 4811, Tirmidhi 1954",
    ar: "لَا يَشْكُرُ اللّٰهَ مَنْ لَا يَشْكُرُ النَّاسَ", ro: "La yashkurullaha man la yashkurun nas",
    en: "Whoever does not thank people has not thanked Allah.",
    do: "Thank the people who help you today: family, shopkeeper, driver. Say Jazakallahu khayran." },
  { id: "concern", topic: "Focus", g: "Hasan", s: "Tirmidhi 2317",
    ar: "مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ", ro: "Min husni islamil mar'i tarkuhu ma la ya'nih",
    en: "Part of a person's good Islam is leaving what does not concern him.",
    do: "Skip gossip and pointless scrolling. Use the time for something that helps your life or akhirah." },
  { id: "easy", topic: "Ease", g: "Sahih", s: "Bukhari 69, Muslim 1734",
    ar: "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا", ro: "Yassiru wa la tu'assiru, wa bashshiru wa la tunaffiru",
    en: "Make things easy and do not make them hard. Give good news and do not drive people away.",
    do: "When teaching children about Islam, start with love, stories and rewards, not fear and pressure." },
  { id: "eat", topic: "Eating", g: "Sahih", s: "Bukhari 5376, Muslim 2022",
    ar: "يَا غُلَامُ، سَمِّ اللّٰهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ", ro: "Ya ghulam, sammillah, wa kul biyaminik, wa kul mimma yalik",
    en: "Young boy, say Bismillah, eat with your right hand, and eat from what is in front of you.",
    do: "The Prophet ﷺ taught a child gently at the table. Do the same at your next meal." },
  { id: "salam", topic: "Salam", g: "Sahih", s: "Muslim 54",
    ar: "أَفْشُوا السَّلَامَ بَيْنَكُمْ", ro: "Afshus salama baynakum",
    en: "Shall I tell you something that will make you love one another? Spread salam among yourselves.",
    do: "Say salam first when you enter home, meet someone or start a call." },
  { id: "taqwa", topic: "Taqwa", g: "Hasan", s: "Tirmidhi 1987",
    ar: "اتَّقِ اللّٰهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ", ro: "Ittaqillaha haythuma kunt, wa atbi'is sayyi'atal hasanata tamhuha, wa khaliqin nasa bi khuluqin hasan",
    en: "Fear Allah wherever you are, follow a bad deed with a good one and it will wipe it out, and treat people with good character.",
    do: "Made a mistake today? Follow it with a good deed straight away: istighfar, charity or kindness." },
  { id: "mother", topic: "Parents", g: "Sahih", s: "Bukhari 5971, Muslim 2548",
    ar: "أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أَبُوكَ", ro: "Ummuk, thumma ummuk, thumma ummuk, thumma abuk",
    en: "A man asked who most deserves his good company. He ﷺ said: your mother. Then who? Your mother. Then who? Your mother. Then who? Your father.",
    do: "Call or serve your mother today, and your father. Make dua for them by name." },
  { id: "family", topic: "Family", g: "Sahih", s: "Tirmidhi 3895",
    ar: "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي", ro: "Khayrukum khayrukum li ahlihi, wa ana khayrukum li ahli",
    en: "The best of you are the best to their families, and I am the best of you to my family.",
    do: "Help with one task at home today. The Prophet ﷺ helped his family at home (Bukhari 676)." },
  { id: "mercy", topic: "Mercy", g: "Sahih", s: "Bukhari 5997, Muslim 2318",
    ar: "مَنْ لَا يَرْحَمُ لَا يُرْحَمُ", ro: "Man la yarhamu la yurham",
    en: "Whoever does not show mercy will not be shown mercy. (He ﷺ said it after kissing his grandson Hasan.)",
    do: "Hug and kiss your children. Mercy to them is part of the Sunnah." },
  { id: "purity", topic: "Purity", g: "Sahih", s: "Muslim 223",
    ar: "الطُّهُورُ شَطْرُ الْإِيمَانِ", ro: "At-tuhuru shatrul iman",
    en: "Purity is half of faith.",
    do: "Keep your body, clothes and prayer place clean, and try to stay in wudu." },
  { id: "siwak", topic: "Purity", g: "Sahih", s: "Bukhari 887, Muslim 252",
    ar: "لَوْلَا أَنْ أَشُقَّ عَلَىٰ أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ مَعَ كُلِّ صَلَاةٍ", ro: "Lawla an ashuqqa 'ala ummati la-amartuhum bis siwaki ma'a kulli salah",
    en: "If it were not hard on my people, I would have ordered them to use the siwak (tooth-stick) with every prayer.",
    do: "Keep a miswak or brush your teeth before prayers when you can." },
  { id: "twelve", topic: "Prayer", g: "Sahih", s: "Muslim 728 · the 12: Tirmidhi 415",
    ar: "مَنْ صَلَّى اثْنَتَيْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ", ro: "Man salla ithnatay 'ashrata rak'atan fi yawmin wa laylatin buniya lahu bihinna baytun fil jannah",
    en: "Whoever prays twelve (voluntary) rakat in a day and night, a house is built for him in Paradise.",
    do: "The 12: 2 before Fajr, 4 before Dhuhr, 2 after Dhuhr, 2 after Maghrib, 2 after Isha." },
  { id: "fajr2", topic: "Prayer", g: "Sahih", s: "Muslim 725",
    ar: "رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا", ro: "Rak'atal fajri khayrun minad dunya wa ma fiha",
    en: "The two rakat before Fajr are better than the world and everything in it.",
    do: "Never miss the 2 sunnah before Fajr, even when you are late." },
  { id: "pray", topic: "Prayer", g: "Sahih", s: "Bukhari 631",
    ar: "صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي", ro: "Sallu kama ra'aytumuni usalli",
    en: "Pray as you have seen me pray.",
    do: "Learn one part of the prayer properly this week (what to say in ruku and sujud), and its meaning." },
  { id: "believer", topic: "Strength", g: "Sahih", s: "Muslim 2664",
    ar: "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللّٰهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ، احْرِصْ عَلَىٰ مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللّٰهِ وَلَا تَعْجَزْ", ro: "Al-mu'minul qawiyyu khayrun wa ahabbu ilallahi minal mu'minid da'if, wa fi kullin khayr. Ihris 'ala ma yanfa'uk, wasta'in billahi wa la ta'jaz",
    en: "The strong believer is better and more loved by Allah than the weak believer, and there is good in both. Be eager for what benefits you, ask Allah for help, and do not give up.",
    do: "Look after your health and work hard at what benefits you, while relying on Allah." },
  { id: "haya", topic: "Modesty", g: "Sahih", s: "Bukhari 24, Muslim 36",
    ar: "الْحَيَاءُ مِنَ الْإِيمَانِ", ro: "Al-haya'u minal iman",
    en: "Modesty (haya) is part of faith.",
    do: "Be modest in what you watch, wear and say, even when no one sees." },
  { id: "road", topic: "Kindness", g: "Sahih", s: "Muslim 35",
    ar: "الْإِيمَانُ بِضْعٌ وَسَبْعُونَ شُعْبَةً ... وَأَدْنَاهَا إِمَاطَةُ الْأَذَىٰ عَنِ الطَّرِيقِ", ro: "Al-imanu bid'un wa sab'una shu'bah ... wa adnaha imatatul adha 'anit tariq",
    en: "Faith has over seventy branches ... and the lowest of them is removing something harmful from the road.",
    do: "Move a stone, glass or banana peel off the path today, and show your child why." },
  { id: "animals", topic: "Kindness", g: "Sahih", s: "Bukhari 2363, Muslim 2244",
    ar: "فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ", ro: "Fi kulli kabidin ratbatin ajr",
    en: "There is a reward for (kindness to) every living creature. (Said after telling of a man forgiven for giving water to a thirsty dog.)",
    do: "Put out water for birds or animals, especially in the hot season." },
  // more for Business & rizq
  { id: "cheat", topic: "Business", g: "Sahih", s: "Muslim 102",
    ar: "مَنْ غَشَّ فَلَيْسَ مِنِّي", ro: "Man ghashsha falaysa minni",
    en: "Whoever cheats is not of me. (He said it at a heap of food that was wet underneath.)",
    do: "Show the food as it is. If something is not fresh, say so or do not sell it." },
  { id: "oath", topic: "Business", g: "Sahih", s: "Bukhari 2087, Muslim 1606",
    ar: "الْحَلِفُ مُنَفِّقَةٌ لِلسِّلْعَةِ مُمْحِقَةٌ لِلْبَرَكَةِ", ro: "Al-halifu munaffiqatun lis-sil'ati mumhiqatun lil-barakah",
    en: "Swearing oaths helps the goods sell, but it wipes out the barakah.",
    do: "Do not swear by Allah to make a sale. Let the food speak." },
  { id: "pure", topic: "Business", g: "Sahih", s: "Muslim 1015",
    ar: "إِنَّ اللّٰهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا", ro: "Innallaha tayyibun la yaqbalu illa tayyiba",
    en: "Allah is pure and accepts only what is pure. He then spoke of a man raising his hands in dua while his food and clothes were from haram: how can he be answered?",
    do: "Keep every rupee halal: honest price, honest weight, no interest." },
  { id: "ties", topic: "Business", g: "Sahih", s: "Bukhari 5986, Muslim 2557",
    ar: "مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ وَيُنْسَأَ لَهُ فِي أَثَرِهِ فَلْيَصِلْ رَحِمَهُ", ro: "Man ahabba an yubsata lahu fi rizqihi wa yunsa'a lahu fi atharihi falyasil rahimah",
    en: "Whoever wants his provision widened and his life lengthened, let him keep good ties with his relatives.",
    do: "Call or visit a relative today, starting with your father and close relatives." },
  { id: "hands", topic: "Business", g: "Sahih", s: "Bukhari 2072",
    ar: "مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ", ro: "Ma akala ahadun ta'aman qattu khayran min an ya'kula min 'amali yadih",
    en: "No one has ever eaten better food than what he earned with his own hands.",
    do: "Be proud of your work: feeding people with your own hands is honourable." },
  { id: "debtor", topic: "Business", g: "Sahih", s: "Bukhari 2078",
    ar: "كَانَ تَاجِرٌ يُدَايِنُ النَّاسَ فَإِذَا رَأَى مُعْسِرًا قَالَ لِفِتْيَانِهِ: تَجَاوَزُوا عَنْهُ، لَعَلَّ اللّٰهَ أَنْ يَتَجَاوَزَ عَنَّا، فَتَجَاوَزَ اللّٰهُ عَنْهُ", ro: "Kana tajirun yudayinu n-nas, fa'idha ra'a mu'siran qala lifityanih: tajawazu 'anh, la'allallaha an yatajawaza 'anna, fatajawazallahu 'anh",
    en: "A merchant used to give people credit. When he saw someone in hardship he told his boys: let him off, perhaps Allah will let us off. So Allah forgave him.",
    do: "If a regular customer cannot pay today, give him time or let it go." },
  { id: "wage", topic: "Business", g: "Hasan", s: "Ibn Majah 2443 (hasan through supporting chains)",
    ar: "أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ", ro: "A'tul ajira ajrahu qabla an yajiffa 'araquh",
    en: "Give the worker his wage before his sweat dries.",
    do: "Pay your staff on time, in full, without being asked." },
];

// Teach your kids: question, simple answer, one Arabic phrase to learn, and a question to ask them.
export const KIDS = [
  { q: "Who created us?", a: "Allah created us and everything: the sun, the moon, animals and people. He is One. He has no partner and no child, and nothing is like Him.",
    ar: "قُلْ هُوَ اللّٰهُ أَحَدٌ", ro: "Qul huwallahu ahad", s: "Quran 112", ask: "Who made the sun and the moon?" },
  { q: "What words make a person Muslim?", a: "The Shahadah: There is no god but Allah, and Muhammad is the Messenger of Allah.",
    ar: "لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ", ro: "La ilaha illallah, Muhammadur Rasulullah", s: "Bukhari 8, Muslim 16", ask: "Can you say the Shahadah?" },
  { q: "What are the 5 pillars of Islam?", a: "1. Shahadah (believing and saying it) 2. Salah, the five prayers 3. Zakah, charity from savings 4. Sawm, fasting in Ramadan 5. Hajj, once in life if able.",
    ar: "بُنِيَ الْإِسْلَامُ عَلَىٰ خَمْسٍ", ro: "Buniyal Islamu 'ala khams", s: "Bukhari 8, Muslim 16", ask: "Count the five pillars on your fingers." },
  { q: "What are the 6 things we believe in (iman)?", a: "Allah, His angels, His books, His messengers, the Last Day, and qadar (that everything good and bad happens by Allah's decree).",
    ar: "أَنْ تُؤْمِنَ بِاللّٰهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
    ro: "An tu'mina billahi wa mala'ikatihi wa kutubihi wa rusulihi wal yawmil akhiri wa tu'mina bil qadari khayrihi wa sharrih", s: "Muslim 8 (hadith of Jibril)", ask: "Name three of the six." },
  { q: "What is ihsan (doing our best)?", a: "To worship Allah as if you see Him. Even though you cannot see Him, He sees you.",
    ar: "أَنْ تَعْبُدَ اللّٰهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ", ro: "An ta'budallaha ka'annaka tarah, fa in lam takun tarahu fa innahu yarak", s: "Muslim 8", ask: "Does Allah see us when nobody else does?" },
  { q: "Which are the five daily prayers?", a: "Fajr 2 rakat, Dhuhr 4, Asr 4, Maghrib 3, Isha 4. That is 17 fard rakat every day.",
    ar: "الصَّلَوَاتُ الْخَمْسُ", ro: "As-salawatul khams", s: "Bukhari 349, 350 and the Prophet's ﷺ practice", ask: "How many rakat is Maghrib?" },
  { q: "When should children start praying?", a: "The Prophet ﷺ said to tell children to pray when they are seven. Start gently earlier: let them pray next to you.",
    ar: "مُرُوا أَوْلَادَكُمْ بِالصَّلَاةِ وَهُمْ أَبْنَاءُ سَبْعِ سِنِينَ", ro: "Muru awladakum bis salati wa hum abna'u sab'i sinin", s: "Abu Dawud 495 (hasan)", ask: "Will you pray next to me today?" },
  { q: "How do we make wudu?", a: "Intend and say Bismillah. Wash hands 3 times, rinse mouth 3, water in the nose 3, wash face 3, right arm then left arm up to the elbow 3, wipe the head (and ears) once, wash right foot then left foot up to the ankle 3.",
    ar: "الْوُضُوءُ", ro: "Al-wudu'", s: "Quran 5:6 · Bukhari 159, Muslim 226", ask: "Show me how you wash your arms in wudu." },
  { q: "How do we greet people?", a: "Say As-salamu 'alaykum. The reply is Wa 'alaykumus salam. Adding 'wa rahmatullahi wa barakatuh' earns more reward.",
    ar: "السَّلَامُ عَلَيْكُمْ", ro: "As-salamu 'alaykum", s: "Quran 4:86 · Abu Dawud 5195", ask: "Greet everyone at home with salam today." },
  { q: "What do we do before and after eating?", a: "Say Bismillah, eat with the right hand from what is in front of you, and say Alhamdulillah when finished.",
    ar: "بِسْمِ اللّٰهِ", ro: "Bismillah", s: "Bukhari 5376, Muslim 2022", ask: "Which hand do we eat with?" },
  { q: "What do we say about plans for tomorrow?", a: "In sha Allah: if Allah wills. Nothing happens unless Allah wills it.",
    ar: "إِنْ شَاءَ اللّٰهُ", ro: "In sha Allah", s: "Quran 18:23-24", ask: "What will you say when you plan to go to the park tomorrow?" },
  { q: "Who are the angels?", a: "Angels are made from light. They always obey Allah. Jibril brought the Quran to the Prophet ﷺ, and two angels write our good and bad deeds.",
    ar: "مَلَائِكَة", ro: "Mala'ikah", s: "Muslim 2996 · Quran 66:6 · Quran 50:17-18", ask: "Which angel brought the Quran?" },
  { q: "Which books did Allah send?", a: "The Tawrah to Musa, the Zabur to Dawud, the Injil to Isa, and the Quran to Muhammad ﷺ. The Quran is the last book, and Allah protects it.",
    ar: "الْقُرْآنُ", ro: "Al-Qur'an", s: "Quran 3:3, 4:163, 15:9", ask: "Which book came to our Prophet ﷺ?" },
  { q: "Who are some of the prophets?", a: "25 are named in the Quran, among them Adam, Nuh, Ibrahim, Ismail, Ishaq, Yaqub, Yusuf, Musa, Harun, Dawud, Sulayman, Yunus, Isa, and the last of them, Muhammad ﷺ.",
    ar: "خَاتَمَ النَّبِيِّينَ", ro: "Khataman nabiyyin", s: "Quran 33:40", ask: "Who was the first prophet, and who was the last?" },
  { q: "What are the Islamic months?", a: "Muharram, Safar, Rabi al-Awwal, Rabi al-Thani, Jumada al-Ula, Jumada al-Akhirah, Rajab, Shaban, Ramadan, Shawwal, Dhul Qadah, Dhul Hijjah. Four are sacred: Muharram, Rajab, Dhul Qadah and Dhul Hijjah. A month starts when the new moon is seen.",
    ar: "إِنَّ عِدَّةَ الشُّهُورِ عِنْدَ اللّٰهِ اثْنَا عَشَرَ شَهْرًا", ro: "Inna 'iddatash shuhuri 'indallahithna 'ashara shahra", s: "Quran 9:36 · Bukhari 3197", ask: "Which month do we fast in?" },
  { q: "Do you know some names of Allah?", a: "Ar-Rahman (the Most Merciful), Ar-Rahim (the Most Kind), Al-Malik (the King), As-Salam (Peace), Al-Ghafur (the Forgiving), Ar-Razzaq (the Provider), As-Sami' (the All-Hearing), Al-Basir (the All-Seeing). Allah has many beautiful names, and the Prophet ﷺ said whoever learns ninety-nine of them will enter Paradise.",
    ar: "وَلِلّٰهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا", ro: "Wa lillahil asma'ul husna fad'uhu biha", s: "Quran 7:180 · Bukhari 7392", ask: "Which name of Allah means the Provider?" },
  { q: "How should we treat our parents?", a: "With kindness. Do not even say 'uff' to them, speak gently, help them and make dua for them.",
    ar: "وَبِالْوَالِدَيْنِ إِحْسَانًا", ro: "Wa bil walidayni ihsana", s: "Quran 17:23-24", ask: "What can you do today to make Mama or Baba happy?" },
  { q: "Why should we always tell the truth?", a: "Truthfulness leads to goodness, and goodness leads to Paradise. Lying leads to bad deeds, and bad deeds lead to the Fire.",
    ar: "عَلَيْكُمْ بِالصِّدْقِ", ro: "'Alaykum bis sidq", s: "Bukhari 6094, Muslim 2607", ask: "Where does telling the truth lead?" },
  { q: "Is being kind to animals a good deed?", a: "Yes. A man gave water to a very thirsty dog using his shoe, and Allah thanked him and forgave him.",
    ar: "فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ", ro: "Fi kulli kabidin ratbatin ajr", s: "Bukhari 2363, Muslim 2244", ask: "How can we be kind to the birds outside?" },
  { q: "What is Jannah like?", a: "Allah has prepared for His good servants what no eye has seen, no ear has heard, and no heart has ever imagined.",
    ar: "الْجَنَّةُ", ro: "Al-Jannah", s: "Bukhari 3244, Muslim 2824", ask: "What good deed will you do today for Jannah?" },
  { q: "What was the first word of the Quran revealed?", a: "Iqra: Read! The angel Jibril came to the Prophet ﷺ in the cave of Hira with the first verses of Surah Al-Alaq.",
    ar: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", ro: "Iqra' bismi Rabbikal ladhi khalaq", s: "Quran 96:1-5 · Bukhari 3", ask: "In which cave did the Quran begin?" },
  { q: "What do we say when we are scared?", a: "Remember Allah is with us. Say A'udhu billah, read Ayat al-Kursi and the three Quls, and ask Allah for help.",
    ar: "أَعُوذُ بِاللّٰهِ", ro: "A'udhu billah", s: "Bukhari 5017 · Bukhari 2311", ask: "Which three short surahs protect us?" },
];

// Quran guide: what to read and when, with honest notes on the strength of each narration.
export const SURAHS = [
  { id: "fatiha", t: "Al-Fatiha", ar: "الفَاتِحَة", n: "1", ref: "fat", when: "Every rakah of every prayer", g: "Sahih", s: "Bukhari 756 · Bukhari 4474",
    why: "There is no prayer without Al-Fatiha (Bukhari 756). It is the greatest surah in the Quran (Bukhari 4474)." },
  { id: "kursi", t: "Ayat al-Kursi", ar: "آيَةُ الكُرْسِيّ", n: "2:255", ref: "kursi", when: "After every fard prayer, and before sleep", g: "Sahih", s: "Muslim 810 · Bukhari 2311 · Nasai al-Kubra 9848",
    why: "The greatest verse in the Quran (Muslim 810). Before sleep, a guardian from Allah stays with you until morning (Bukhari 2311). After each prayer, only death stands between you and Paradise (Nasai al-Kubra, graded sahih)." },
  { id: "baqend", t: "Last two verses of Al-Baqarah", ar: "خَوَاتِيمُ البَقَرَة", n: "2:285-286", ref: "baq", when: "Every night", g: "Sahih", s: "Bukhari 5009, Muslim 807",
    why: "Whoever recites them at night, they will be enough for him." },
  { id: "mulk", t: "Surah Al-Mulk", ar: "المُلْك", n: "67", when: "Every night before sleep", g: "Hasan", s: "Tirmidhi 2891, 2892",
    why: "A surah of thirty verses interceded for a man until he was forgiven: Tabarakalladhi bi yadihil mulk (Tirmidhi 2891, hasan). The Prophet ﷺ would not sleep until he had recited As-Sajdah and Al-Mulk (Tirmidhi 2892)." },
  { id: "sajdah", t: "Surah As-Sajdah", ar: "السَّجْدَة", n: "32", when: "At night with Al-Mulk, and in Fajr on Friday", g: "Sahih", s: "Tirmidhi 2892 · Bukhari 891, Muslim 880",
    why: "Read with Al-Mulk before sleep (Tirmidhi 2892). The Prophet ﷺ recited As-Sajdah and Al-Insan in Fajr prayer on Friday (Bukhari 891)." },
  { id: "kahf", t: "Surah Al-Kahf", ar: "الكَهْف", n: "18", when: "Every Friday (many scholars include Thursday night after Maghrib)", g: "Sahih", s: "al-Hakim, al-Bayhaqi (graded sahih by al-Albani) · Muslim 809",
    why: "Whoever reads Al-Kahf on Friday, a light will shine for him between the two Fridays. Whoever memorizes its first ten verses is protected from the Dajjal (Muslim 809)." },
  { id: "ikhlas", t: "Surah Al-Ikhlas", ar: "الإِخْلَاص", n: "112", ref: "ikh", when: "Morning, evening, after prayers, before sleep", g: "Sahih", s: "Bukhari 5013",
    why: "It is equal to one third of the Quran." },
  { id: "muawwidhat", t: "Al-Falaq and An-Nas", ar: "المُعَوِّذَتَان", n: "113-114", refs: ["fal", "nas"], when: "Morning, evening, after prayers, before sleep", g: "Sahih", s: "Muslim 814 · Bukhari 5017",
    why: "Nothing like them has been revealed for seeking protection (Muslim 814). Before sleep the Prophet ﷺ read them with Al-Ikhlas into his hands and wiped his body (Bukhari 5017)." },
  { id: "baqarah", t: "Surah Al-Baqarah", ar: "البَقَرَة", n: "2", when: "At home, over some days", g: "Sahih", s: "Muslim 780",
    why: "Do not make your houses like graves. Satan runs away from a house in which Surah Al-Baqarah is recited." },
  { id: "imran", t: "Last ten verses of Al-Imran", ar: "خَوَاتِيمُ آلِ عِمْرَان", n: "3:190-200", when: "When you wake at night for prayer", g: "Sahih", s: "Bukhari 183, Muslim 763",
    why: "The Prophet ﷺ woke at night, recited the last ten verses of Al-Imran, then made wudu and prayed." },
  { id: "kafirun", t: "Surah Al-Kafirun", ar: "الكَافِرُون", n: "109", when: "In the 2 sunnah before Fajr (with Al-Ikhlas)", g: "Sahih", s: "Muslim 726", ph: `
قُلْ يَا أَيُّهَا الْكَافِرُونَ | Qul ya ayyuhal kafirun | Say: O disbelievers | (Aye Nabi ﷺ) kah do, aye kaafiro!
لَا أَعْبُدُ مَا تَعْبُدُونَ | la a'budu ma ta'budun | I do not worship what you worship | main unki ibaadat nahin karta jinki tum karte ho
وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ | wa la antum 'abiduna ma a'bud | nor do you worship what I worship | aur tum uski ibaadat karne wale nahin jiski main karta hoon
وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ | wa la ana 'abidum ma 'abadtum | nor will I worship what you have worshipped | aur main unki ibaadat karne wala nahin jinki tum ne ki
وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ | wa la antum 'abiduna ma a'bud | nor will you worship what I worship | aur tum uski ibaadat karne wale nahin jiski main karta hoon
لَكُمْ دِينُكُمْ وَلِيَ دِينِ | lakum dinukum wa liya din | To you your religion, and to me mine | tumhara deen tumhare liye aur mera deen mere liye`,
    why: "The Prophet ﷺ recited Al-Kafirun and Al-Ikhlas in the two rakat before Fajr. When teaching it: it means we never mix our worship of Allah with anything else. It does not mean being unkind to people of other faiths; Allah does not forbid kindness and fairness to them (Quran 60:8)." },
  { id: "asr", t: "Surah Al-Asr", ar: "العَصْر", n: "103", when: "Any time: short and easy to memorize", g: "Quran", s: "Quran 103", ph: `
وَالْعَصْرِ | Wal 'asr | By time | Asr ki qasam
إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ | innal insana lafi khusr | mankind is surely in loss | beshak insaan nuksaan mein hai
إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ | illal ladhina amanu wa 'amilus salihat | except those who believe and do good deeds | magar woh jo imaan laye aur nek amal karte rahe
وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ | wa tawasaw bil haqqi wa tawasaw bis sabr | and urge one another to the truth and urge one another to patience | aur aapas mein haq ki aur sabr ki taakeed karte rahe`,
    why: "A whole plan for life in three verses: believe, do good, and help each other stay on truth and patience." },
  { id: "kawthar", t: "Surah Al-Kawthar", ar: "الكَوْثَر", n: "108", when: "Learn it with the children: the shortest surah", g: "Sahih", s: "Muslim 400", ph: `
إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ | Inna a'taynakal kawthar | We have given you Al-Kawthar | (Aye Nabi ﷺ) hum ne tumhein Kausar ata farmayi
فَصَلِّ لِرَبِّكَ وَانْحَرْ | fasalli li Rabbika wanhar | so pray to your Lord and sacrifice | to apne Rab ke liye namaz padho aur qurbaani karo
إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ | inna shani'aka huwal abtar | the one who hates you is the one cut off | beshak tumhara dushman hi be-aulaad rahega`,
    why: "Al-Kawthar is a river in Paradise that Allah promised the Prophet ﷺ (Muslim 400)." },
  { id: "nasr", t: "Surah An-Nasr", ar: "النَّصْر", n: "110", when: "Any time", g: "Sahih", s: "Bukhari 4968, Muslim 484", ph: `
إِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ | Idha ja'a nasrullahi wal fath | When the help of Allah and the victory come | Jab Allah ki madad aa pahunchi aur fatah (haasil ho gayi)
وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللّٰهِ أَفْوَاجًا | wa ra'aytan nasa yadkhuluna fi dinillahi afwaja | and you see people entering Allah's religion in crowds | aur tumne dekh liya ke log ghol ke ghol Allah ke deen mein daakhil ho rahe hain
فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا | fasabbih bihamdi Rabbika wastaghfirh, innahu kana tawwaba | then glorify your Lord with praise and ask His forgiveness; He always accepts repentance | to apne Rab ki tareef ke saath tasbeeh karo aur usse maafi maango, beshak woh tauba qubool karne wala hai`,
    why: "After it was revealed, the Prophet ﷺ often said in ruku and sujud: Subhanakallahumma Rabbana wa bihamdik, Allahummaghfir li." },
  { id: "yasin", t: "Surah Ya-Sin", ar: "يس", n: "36", when: "Any time, like any surah", g: "Weak", s: "Tirmidhi 2887 (weak) · Abu Dawud 3121 (weak)",
    why: "Reading it is good, like all of the Quran. But the famous narrations about its special reward ('the heart of the Quran', Tirmidhi 2887) and reading it to the dying (Abu Dawud 3121) have weak chains. So read it with no fixed time or promised reward in mind." },
  { id: "waqiah", t: "Surah Al-Waqiah", ar: "الوَاقِعَة", n: "56", when: "Any time, like any surah", g: "Weak", s: "al-Bayhaqi, Shuab al-Iman (weak)",
    why: "The saying 'whoever reads Al-Waqiah every night will never be poor' has a weak chain according to the hadith scholars. Reading it is still good, like all of the Quran, and it is a powerful reminder of the Day of Judgement." },
];

// Learn a surah for your prayers: short surahs, one at a time, easiest first.
// Arabic is the Tanzil text (checked in test/today.test.js against test/fixtures/tanzil.json).
const NEW_SURAHS = [
  { n: "94", t: "Ash-Sharh", ar: "الشَّرْح", ph: `
أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ | Alam nashrah laka sadrak | Did We not open up your heart for you, | (Aye Nabi ﷺ) kya hum ne tumhara seena khol nahin diya?
وَوَضَعْنَا عَنْكَ وِزْرَكَ | wa wada'na 'anka wizrak | and lift your burden from you, | aur tum se tumhara bojh utaar diya
الَّذِي أَنْقَضَ ظَهْرَكَ | alladhi anqada zahrak | which weighed down your back, | jisne tumhari peeth tod rakhi thi
وَرَفَعْنَا لَكَ ذِكْرَكَ | wa rafa'na laka dhikrak | and raise your mention high? | aur tumhara zikr buland kar diya?
فَإِنَّ مَعَ الْعُسْرِ يُسْرًا | fa inna ma'al 'usri yusra | So surely with hardship comes ease. | to beshak mushkil ke saath aasaani hai
إِنَّ مَعَ الْعُسْرِ يُسْرًا | inna ma'al 'usri yusra | Surely with hardship comes ease. | beshak mushkil ke saath aasaani hai
فَإِذَا فَرَغْتَ فَانْصَبْ | fa idha faraghta fansab | So when you are free, keep working hard, | to jab farigh ho to (ibaadat mein) mehnat karo
وَإِلَىٰ رَبِّكَ فَارْغَبْ | wa ila Rabbika farghab | and turn to your Lord with longing. | aur apne Rab ki taraf raghbat rakho` },
  { n: "95", t: "At-Tin", ar: "التِّين", ph: `
وَالتِّينِ وَالزَّيْتُونِ | Wat tini waz zaytun | By the fig and the olive, | Anjeer ki qasam aur zaitoon ki
وَطُورِ سِينِينَ | wa turi sinin | and Mount Sinai, | aur Toor-e-Sinin ki
وَهَٰذَا الْبَلَدِ الْأَمِينِ | wa hadhal baladil amin | and this safe city (Makkah), | aur is aman wale shehar (Makkah) ki
لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ | laqad khalaqnal insana fi ahsani taqwim | We created man in the finest form, | ke hum ne insaan ko behtareen surat mein paida kiya
ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ | thumma radadnahu asfala safilin | then We returned him to the lowest of the low, | phir hum ne use sabse neeche ke darje mein lauta diya
إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ | illal ladhina amanu wa 'amilus salihati falahum ajrun ghayru mamnun | except those who believe and do good deeds: theirs is a reward that never ends. | magar jo imaan laye aur nek amal kiye, unke liye kabhi na khatam hone wala ajr hai
فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ | fama yukadhdhibuka ba'du bid din | So after this, what makes you deny the Judgement? | to iske baad kaun si cheez tumhein jazaa ke din ko jhutlati hai?
أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ | alaysallahu bi ahkamil hakimin | Is Allah not the most just of judges? | kya Allah sab hakimon se bada hakim nahin?` },
  { n: "97", t: "Al-Qadr", ar: "القَدْر", ph: `
إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ | Inna anzalnahu fi laylatil qadr | We sent it (the Quran) down on the Night of Decree. | Hum ne ise (Quran ko) Shab-e-Qadr mein utaara
وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ | wa ma adraka ma laylatul qadr | And what will make you know what the Night of Decree is? | aur tumhein kya maaloom ke Shab-e-Qadr kya hai?
لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ | laylatul qadri khayrum min alfi shahr | The Night of Decree is better than a thousand months. | Shab-e-Qadr hazaar mahine se behtar hai
تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ | tanazzalul mala'ikatu war ruhu fiha bi idhni Rabbihim min kulli amr | In it the angels and the Spirit (Jibril) come down by their Lord's permission, with every matter. | usmein Jibreel aur farishte har kaam ke liye apne Rab ke hukm se utarte hain
سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ | salamun hiya hatta matla'il fajr | It is peace until the rising of dawn. | yeh raat subah hone tak salaamti hai` },
  { n: "99", t: "Az-Zalzalah", ar: "الزَّلْزَلَة", ph: `
إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا | Idha zulzilatil ardu zilzalaha | When the earth is shaken with its great quake, | Jab zameen puri tarah hila di jayegi
وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا | wa akhrajatil ardu athqalaha | and the earth brings out its burdens, | aur zameen apne bojh nikaal degi
وَقَالَ الْإِنْسَانُ مَا لَهَا | wa qalal insanu ma laha | and man says, "What is wrong with it?" | aur insaan kahega ke ise kya hua?
يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا | yawma'idhin tuhaddithu akhbaraha | on that Day it will tell its news, | us din woh apni khabrein bayan karegi
بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا | bi anna Rabbaka awha laha | because your Lord has inspired it. | kyunki tumhare Rab ne use hukm bheja hoga
يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ | yawma'idhiy yasdurun nasu ashtatal liyuraw a'malahum | On that Day people will come out in scattered groups to be shown their deeds. | us din log alag alag giroh ban kar aayenge taake unhein unke amal dikhaye jayein
فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ | famay ya'mal mithqala dharratin khayray yarah | Whoever does an atom's weight of good will see it, | to jisne zarra bhar nekki ki hogi woh use dekh lega
وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ | wa may ya'mal mithqala dharratin sharray yarah | and whoever does an atom's weight of evil will see it. | aur jisne zarra bhar buraai ki hogi woh use dekh lega` },
  { n: "102", t: "At-Takathur", ar: "التَّكَاثُر", ph: `
أَلْهَاكُمُ التَّكَاثُرُ | Alhakumut takathur | Competing for more distracts you, | Zyada maal ki talab ne tumhein ghaafil kar diya
حَتَّىٰ زُرْتُمُ الْمَقَابِرَ | hatta zurtumul maqabir | until you reach the graves. | yahan tak ke tum qabristaan pahunch gaye
كَلَّا سَوْفَ تَعْلَمُونَ | kalla sawfa ta'lamun | No! You will soon know. | dekho, tumhein jald maaloom ho jayega
ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ | thumma kalla sawfa ta'lamun | Again, no! You will soon know. | phir dekho, tumhein jald maaloom ho jayega
كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ | kalla law ta'lamuna 'ilmal yaqin | No! If only you knew with certain knowledge, | dekho, agar tum yaqeeni ilm rakhte (to ghaflat na karte)
لَتَرَوُنَّ الْجَحِيمَ | latarawunnal jahim | you will surely see the Hellfire. | to tum zaroor dozakh ko dekhoge
ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ | thumma latarawunnaha 'aynal yaqin | Then you will surely see it with the eye of certainty. | phir use ainul yaqeen se dekhoge
ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ | thumma latus'alunna yawma'idhin 'anin na'im | Then on that Day you will surely be asked about the blessings you enjoyed. | phir us din tum se nematon ke baare mein poochha jayega` },
  { n: "104", t: "Al-Humazah", ar: "الهُمَزَة", ph: `
وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ | Waylul likulli humazatil lumazah | Woe to every slanderer and mocker, | Har taana dene wale, ayb nikalne wale ki tabaahi hai
الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ | alladhi jama'a malaw wa 'addadah | who gathers wealth and keeps counting it, | jo maal jama karta hai aur ginta rehta hai
يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ | yahsabu anna malahu akhladah | thinking his wealth will make him live forever. | samajhta hai ke uska maal use hamesha zinda rakhega
كَلَّا ۖ لَيُنْبَذَنَّ فِي الْحُطَمَةِ | kalla layumbadhanna fil hutamah | No! He will surely be thrown into the Crusher. | hargiz nahin, woh zaroor Hutamah mein daala jayega
وَمَا أَدْرَاكَ مَا الْحُطَمَةُ | wa ma adraka mal hutamah | And what will make you know what the Crusher is? | aur tumhein kya maaloom Hutamah kya hai?
نَارُ اللَّهِ الْمُوقَدَةُ | narullahil muqadah | The fire of Allah, kept burning, | Allah ki bhadkayi hui aag
الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ | allati tattali'u 'alal af'idah | which rises over the hearts. | jo dilon tak pahunch jayegi
إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ | innaha 'alayhim mu'sadah | It will be closed in on them, | woh un par band kar di jayegi
فِي عَمَدٍ مُمَدَّدَةٍ | fi 'amadim mumaddadah | in long, stretched-out columns. | lambe lambe sutoonon mein` },
  { n: "105", t: "Al-Fil", ar: "الفِيل", ph: `
أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ | Alam tara kayfa fa'ala Rabbuka bi ashabil fil | Have you not seen what your Lord did to the people of the elephant? | Kya tumne nahin dekha ke tumhare Rab ne haathi walon ke saath kya kiya?
أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ | alam yaj'al kaydahum fi tadlil | Did He not make their plan fail? | kya unki chaal ko bekaar nahin kar diya?
وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ | wa arsala 'alayhim tayran ababil | He sent against them birds in flocks, | aur un par parindon ke jhund ke jhund bheje
تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ | tarmihim bihijaratim min sijjil | striking them with stones of baked clay, | jo un par kankar ke patthar phenkte the
فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ | faja'alahum ka'asfim ma'kul | and left them like chewed-up straw. | to unhein khaye hue bhoose jaisa kar diya` },
  { n: "106", t: "Quraysh", ar: "قُرَيْش", ph: `
لِإِيلَافِ قُرَيْشٍ | Li ilafi Quraysh | For the security Quraysh were used to: | Quraysh ke (safar se) maanoos hone ki wajah se
إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ | ilafihim rihlatash shita'i was sayf | their security on the winter and summer trade journeys. | yaani unhein sardi aur garmi ke safar se maanoos karne ki wajah se
فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ | falya'budu Rabba hadhal bayt | So let them worship the Lord of this House (the Kabah), | to unhein chahiye ki is ghar ke maalik ki ibaadat karein
الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ | alladhi at'amahum min ju'in wa amanahum min khawf | who fed them, saving them from hunger, and made them safe from fear. | jisne unhein bhook mein khaana khilaaya aur khauf se amn bakhsha` },
  { n: "107", t: "Al-Ma'un", ar: "المَاعُون", ph: `
أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ | Ara'aytal ladhi yukadhdhibu bid din | Have you seen the one who denies the Judgement? | Bhala tumne us shakhs ko dekha jo roz-e-jazaa ko jhutlata hai?
فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ | fadhalikal ladhi yadu'-'ul yatim | That is the one who pushes away the orphan, | yeh wahi hai jo yateem ko dhakke deta hai
وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ | wa la yahuddu 'ala ta'amil miskin | and does not urge others to feed the poor. | aur miskeen ko khana khilane ki targheeb nahin deta
فَوَيْلٌ لِلْمُصَلِّينَ | fawaylul lil musallin | So woe to those who pray | to aise namaziyon ki tabaahi hai
الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ | alladhina hum 'an salatihim sahun | but are careless about their prayer, | jo apni namaz se ghaafil rehte hain
الَّذِينَ هُمْ يُرَاءُونَ | alladhina hum yura'un | those who only want to be seen, | jo dikhawa karte hain
وَيَمْنَعُونَ الْمَاعُونَ | wa yamna'unal ma'un | and refuse even small help. | aur zaroorat ki chhoti cheezein bhi nahin dete` },
  { n: "111", t: "Al-Masad", ar: "المَسَد", ph: `
تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ | Tabbat yada Abi Lahabiw wa tabb | May the hands of Abu Lahab perish, and he has perished. | Abu Lahab ke haath toot jayein aur woh halaak ho
مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ | ma aghna 'anhu maluhu wa ma kasab | His wealth and what he earned did not help him. | na uska maal uske kaam aaya aur na jo usne kamaya
سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ | sayasla naran dhata lahab | He will burn in a blazing fire, | woh jald bhadakti hui aag mein daakhil hoga
وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ | wamra'atuhu hammalatal hatab | and his wife too, the carrier of firewood, | aur uski biwi bhi, jo eendhan uthaye phirti hai
فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ | fi jidiha hablum mim masad | with a rope of palm fibre around her neck. | uske gale mein munj ki rassi hogi` },
  // longer surahs for salah, short to long
  { n: "93", t: "Ad-Duha", ar: "الضُّحَىٰ", ph: `
وَالضُّحَىٰ | Wad duha | By the morning brightness | Aftaab ki roshni ki qasam
وَاللَّيْلِ إِذَا سَجَىٰ | Wal layli idha saja | And by the night when it covers with darkness | Aur raat ki jab chha jaye
مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ | Ma wadda'aka rabbuka wa ma qala | Your Lord has not taken leave of you, nor has He detested you | Ke tumhare Parwardigar ne na to tumhein chhoda aur na naraz hua
وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَىٰ | Wa lal akhiratu khayrul laka minal ula | And the Hereafter is better for you than the first life | Aur aakhirat tumhare liye pehli haalat se kahin behtar hai
وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ | Wa la sawfa yu'tika rabbuka fa tarda | And your Lord is going to give you, and you will be satisfied | Aur tumhein Parwardigar aanqareeb woh kuch ata farmayega ke tum khush ho jaoge
أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ | Alam yajidka yatiman fa awa | Did He not find you an orphan and give you refuge? | Bhala us ne tumhein yateem paa kar jagah nahin di
وَوَجَدَكَ ضَالًّا فَهَدَىٰ | Wa wajadaka dallan fa hada | And He found you lost and guided you | Aur raste se na-waaqif dekha to rasta dikhaya
وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ | Wa wajadaka 'a'ilan fa aghna | And He found you in need and made you self-sufficient | Aur tang-dast paya to ghani kar diya
فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ | Fa ammal yatima fala taqhar | So as for the orphan, do not oppress him | To tum bhi yateem par sitam na karna
وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ | Wa ammas sa'ila fala tanhar | And as for the petitioner, do not repel him | Aur maangne wale ko jhidki na dena
وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ | Wa amma bini'mati rabbika fa haddith | And as for the favor of your Lord, report it | Aur apne Parwardigar ki nematon ka bayan karte rehna` },
  { n: "101", t: "Al-Qari'ah", ar: "القَارِعَةُ", ph: `
الْقَارِعَةُ | Al qari'ah | The Striking Calamity | Khadkhadane wali
مَا الْقَارِعَةُ | Mal qari'ah | What is the Striking Calamity? | Khadkhadane wali kya hai
وَمَا أَدْرَاكَ مَا الْقَارِعَةُ | Wa ma adraka mal qari'ah | And what can make you know what the Striking Calamity is? | Aur tum kya jaano khadkhadane wali kya hai
يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ | Yawma yakunun nasu kal faraashil mabthuth | It is the Day when people will be like scattered moths | Woh qayamat hai jis din log aise honge jaise bikhre hue patange
وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ | Wa takunul jibalu kal 'ihnil manfush | And the mountains will be like carded wool | Aur pahad aise ho jayenge jaise dhunki hui rang-birangi oon
فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ | Fa amma man thaqulat mawazinuh | Then as for one whose scales are heavy | To jis ke (amaal ke) wazan bhaari niklenge
فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ | Fa huwa fi 'ishatir radiyah | He will be in a pleasant life | Woh dil-pasand aish mein hoga
وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ | Wa amma man khaffat mawazinuh | But as for one whose scales are light | Aur jis ke wazan halke niklenge
فَأُمُّهُ هَاوِيَةٌ | Fa ummuhu hawiyah | His refuge will be the Abyss | Us ka marja Haawiya hai
وَمَا أَدْرَاكَ مَا هِيَهْ | Wa ma adraka ma hiyah | And what can make you know what that is? | Aur tum kya samjhe ke Haawiya kya cheez hai
نَارٌ حَامِيَةٌ | Narun hamiyah | It is a Fire, intensely hot | Dehakti hui aag hai` },
  { n: "100", t: "Al-Adiyat", ar: "العَادِيَاتِ", ph: `
وَالْعَادِيَاتِ ضَبْحًا | Wal 'adiyati dabha | By the racers, panting | In sarpat daudne wale ghodon ki qasam jo hanp uthte hain
فَالْمُورِيَاتِ قَدْحًا | Fal muriyati qadha | And the producers of sparks, striking | Phir (patharon par naal) maar kar aag nikalte hain
فَالْمُغِيرَاتِ صُبْحًا | Fal mughirati subha | And the chargers at dawn | Phir subah ko chhapa maarte hain
فَأَثَرْنَ بِهِ نَقْعًا | Fa atharna bihi naq'a | Stirring up thereby a cloud of dust | Phir us mein gard uthate hain
فَوَسَطْنَ بِهِ جَمْعًا | Fa wasatna bihi jam'a | And penetrating thereby into the midst of a host | Phir us waqt dushman ki fauj mein ja ghuste hain
إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ | Innal insana li rabbihi lakanud | Indeed, mankind is ungrateful to his Lord | Ke insaan apne Parwardigar ka ehsaan na-shanaas (aur nashukra) hai
وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ | Wa innahu 'ala dhalika lashahid | And indeed, he is a witness to that | Aur woh is se aagah bhi hai
وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ | Wa innahu li hubbil khayri lashadid | And indeed, he is intense in the love of wealth | Woh to maal se sakht mohabbat karne wala hai
۞ أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ | Afala ya'lamu idha bu'thira ma fil qubur | But does he not know that when the contents of the graves are scattered | Kya woh us waqt ko nahin jaanta ke jo (murde) qabron mein hain woh bahar nikal liye jayenge
وَحُصِّلَ مَا فِي الصُّدُورِ | Wa hussila ma fis sudur | And that within the breasts is obtained | Aur jo (bhed) dilon mein hain woh zaahir kar diye jayenge
إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ | Inna rabbahum bihim yawma idhin lakhabir | Indeed, their Lord, that Day, is fully Aware of them | Beshak un ka Parwardigar us roz un se khoob waaqif hoga` },
  { n: "96", t: "Al-Alaq", ar: "العَلَقِ", ph: `
اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ | Iqra' bismi rabbikal ladhi khalaq | Recite in the name of your Lord who created | (Aye Muhammad ﷺ) apne Parwardigar ka naam le kar padho jis ne (aalam ko) paida kiya
خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ | Khalaqal insana min 'alaq | Created man from a clinging substance | Jis ne insaan ko khoon ki phitki se banaya
اقْرَأْ وَرَبُّكَ الْأَكْرَمُ | Iqra' wa rabbukal akram | Recite, and your Lord is the most Generous | Padho aur tumhara Parwardigar bada Kareem hai
الَّذِي عَلَّمَ بِالْقَلَمِ | Alladhi 'allama bil qalam | Who taught by the pen | Jis ne qalam ke zariye se ilm sikhaya
عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ | 'Allamal insana ma lam ya'lam | Taught man that which he knew not | Aur insaan ko woh baatein sikhayin jis ka us ko ilm na tha
كَلَّا إِنَّ الْإِنْسَانَ لَيَطْغَىٰ | Kalla innal insana layatgha | No! Indeed, man transgresses | Magar insaan sarkash ho jata hai
أَنْ رَآهُ اسْتَغْنَىٰ | An ra'ahus taghna | Because he sees himself self-sufficient | Jab ke apne aap ko ghani dekhta hai
إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ | Inna ila rabbikar ruj'a | Indeed, to your Lord is the return | Kuch shak nahin ke (us ko) tumhare Parwardigar hi ki taraf laut kar jana hai
أَرَأَيْتَ الَّذِي يَنْهَىٰ | Ara'aytal ladhi yanha | Have you seen the one who forbids | Bhala tum ne us shakhs ko dekha jo mana karta hai
عَبْدًا إِذَا صَلَّىٰ | 'Abdan idha salla | A servant when he prays? | (Yaani) ek bande ko jab woh namaz padhne lagta hai
أَرَأَيْتَ إِنْ كَانَ عَلَى الْهُدَىٰ | Ara'ayta in kana 'alal huda | Have you seen if he is upon guidance | Bhala dekho to agar yeh raah-e-raast par ho
أَوْ أَمَرَ بِالتَّقْوَىٰ | Aw amara bit taqwa | Or enjoins righteousness? | Ya parhezgari ka hukm kare (to mana karna kaisa)
أَرَأَيْتَ إِنْ كَذَّبَ وَتَوَلَّىٰ | Ara'ayta in kadhdhaba wa tawalla | Have you seen if he denies and turns away? | Aur dekho to agar us ne deen-e-haq ko jhutlaya aur us se munh moda (to kya hua)
أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ يَرَىٰ | Alam ya'lam bi anna Allaha yara | Does he not know that Allah sees? | Kya us ko maloom nahin ke Khuda dekh raha hai
كَلَّا لَئِنْ لَمْ يَنْتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ | Kalla la'il lam yantahi lanasfa'an bin nasiyah | No! If he does not desist, We will surely drag him by the forelock | Dekho agar woh baaz na aayega to hum (us ki) peshani ke baal pakad kar ghaseetenge
نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ | Nasiyatin kadhibatin khati'ah | A lying, sinning forelock | Yaani us jhoote khata-kaar ki peshani ke baal
فَلْيَدْعُ نَادِيَهُ | Falyad'u nadiyah | Then let him call his associates | To woh apne yaaron ki majlis ko bula le
سَنَدْعُ الزَّبَانِيَةَ | Sanad'uz zabaniyah | We will call the angels of Hell | Hum bhi apne muwakkilan-e-dozakh ko bula lenge
كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ ۩ | Kalla la tuti'hu wasjud waqtarib | No! Do not obey him, but prostrate and draw near to Allah | Dekho us ka kaha na manna aur qurb-e-Khuda haasil karte rehna` },
  { n: "98", t: "Al-Bayyinah", ar: "البَيِّنَةُ", ph: `
لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنْفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ | Lam yakunil ladhina kafaru min ahlil kitabi wal mushrikina munfakkina hatta ta'tiyahumul bayyinah | Those who disbelieved among the People of the Scripture and the polytheists were not to be parted until there came to them clear evidence | Jo log kafir hain (yaani) ahl-e-kitab aur mushrik woh (kufr se) baaz rehne wale na the jab tak un ke paas khuli daleel (na) aati
رَسُولٌ مِنَ اللَّهِ يَتْلُو صُحُفًا مُطَهَّرَةً | Rasulun minal lahi yatlu suhufan mutahharah | A Messenger from Allah, reciting purified scriptures | (Yaani) Khuda ke Paighambar jo paak auraaq padhte hain
فِيهَا كُتُبٌ قَيِّمَةٌ | Fiha kutubun qayyimah | Within which are correct writings | Jin mein (mustahkam) aayatein likhi hui hain
وَمَا تَفَرَّقَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَةُ | Wa ma tafarraqal ladhina utul kitaba illa min ba'di ma ja'at humul bayyinah | And those who were given the Scripture did not become divided until after there had come to them clear evidence | Aur ahl-e-kitab jo mutafarriq (o mukhtalif) hue hain to daleel-e-waazeh aane ke baad (hue hain)
وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ | Wa ma umiru illa liya'budul laha mukhlisina lahud dina hunafa'a wa yuqimus salata wa yu'tuz zakata wa dhalika dinul qayyimah | And they were not commanded except to worship Allah, being sincere to Him in religion, inclining to truth, and to establish prayer and give zakah. And that is the correct religion | Aur un ko hukm to yahi hua tha ke ikhlas-e-amal ke saath Khuda ki ibadat karein (aur) yaksu ho kar aur namaz padhein aur zakat dein aur yahi sachcha deen hai
إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا ۚ أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ | Innal ladhina kafaru min ahlil kitabi wal mushrikina fi nari jahannama khalidina fiha ula'ika hum sharrul bariyyah | Indeed, those who disbelieved among the People of the Scripture and the polytheists will be in the fire of Hell, abiding eternally therein. Those are the worst of creatures | Jo log kafir hain (yaani) ahl-e-kitab aur mushrik woh dozakh ki aag mein padenge (aur) hamesha us mein rahenge. Yeh log sab makhlooq se badtar hain
إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ | Innal ladhina amanu wa 'amilus salihati ula'ika hum khayrul bariyyah | Indeed, those who believed and did righteous deeds, those are the best of creatures | (Aur) jo log imaan laye aur nek amal karte rahe woh tamam khalqat se behtar hain
جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا ۖ رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ | Jazauhum 'inda rabbihim jannatu 'adnin tajri min tahtihal anharu khalidina fiha abada, radiyal Lahu 'anhum wa radu 'anh, dhalika liman khashiya rabbah | Their reward with their Lord will be gardens of perpetual residence beneath which rivers flow, wherein they will abide forever. Allah is pleased with them and they are pleased with Him. That is for whoever has feared his Lord | Un ka sila un ke Parwardigar ke haan hamesha rehne ke baagh hain jin ke neeche nehrein beh rahi hain, abad-ul-abad un mein rahenge. Khuda un se khush aur woh us se khush. Yeh (sila) us ke liye hai jo apne Parwardigar se darta raha` },
  { n: "92", t: "Al-Layl", ar: "اللَّيْل", ph: `
وَاللَّيْلِ إِذَا يَغْشَىٰ | Wal layli idha yaghsha | By the night when it covers | Raat ki qasam jab (din ko) chhupa le
وَالنَّهَارِ إِذَا تَجَلَّىٰ | Wan nahari idha tajalla | And by the day when it appears | Aur din ki qasam jab chamak uthe
وَمَا خَلَقَ الذَّكَرَ وَالْأُنْثَىٰ | Wa ma khalaqaz zakara wal untha | And by He who created the male and female | Aur us (zaat) ki qasam jis ne nar aur maada paida kiye
إِنَّ سَعْيَكُمْ لَشَتَّىٰ | Inna sa'yakum lashatta | Indeed, your efforts are diverse | Ke tum logon ki koshish tarah tarah ki hai
فَأَمَّا مَنْ أَعْطَىٰ وَاتَّقَىٰ | Fa amma man a'ta wattaqa | As for he who gives and fears Allah | To jis ne (khuda ke raste mein maal) diya aur parhezgari ki
وَصَدَّقَ بِالْحُسْنَىٰ | Wa saddaqa bil husna | And believes in the best reward | Aur nek baat ko sach jaana
فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ | Fa sanuyassiruhu lil yusra | We will ease him toward ease | Us ko hum aasaan tareeqe ki tawfeeq denge
وَأَمَّا مَنْ بَخِلَ وَاسْتَغْنَىٰ | Wa amma man bakhila wastaghna | But as for he who withholds and considers himself free of need | Aur jis ne bukhl kiya aur beparwa bana raha
وَكَذَّبَ بِالْحُسْنَىٰ | Wa kadhdhaba bil husna | And denies the best reward | Aur nek baat ko jhoot samjha
فَسَنُيَسِّرُهُ لِلْعُسْرَىٰ | Fa sanuyassiruhu lil 'usra | We will ease him toward difficulty | Use sakhti mein pahunchayenge
وَمَا يُغْنِي عَنْهُ مَالُهُ إِذَا تَرَدَّىٰ | Wa ma yughni 'anhu maluhu idha taradda | And his wealth will not avail him when he falls | Aur jab woh (dozakh ke gadhe mein) girega to us ka maal us ke kuch kaam na aayega
إِنَّ عَلَيْنَا لَلْهُدَىٰ | Inna 'alayna lalhuda | Indeed, upon Us is guidance | Hamein to raah dikha dena hai
وَإِنَّ لَنَا لَلْآخِرَةَ وَالْأُولَىٰ | Wa inna lanal akhirata wal ula | And indeed, to Us belong the Hereafter and the first life | Aur aakhirat aur duniya hamari hi cheezein hain
فَأَنْذَرْتُكُمْ نَارًا تَلَظَّىٰ | Fa andhartukum naran talazza | So I have warned you of a blazing Fire | Maine tum ko bharakti aag se khabardar kar diya
لَا يَصْلَاهَا إِلَّا الْأَشْقَى | La yaslaha illal ashqa | None will burn therein except the most wretched | Is mein wohi dakhil hoga jo bada bad-bakht hai
الَّذِي كَذَّبَ وَتَوَلَّىٰ | Alladhi kadhdhaba wa tawalla | Who denied and turned away | Jis ne jhutlaya aur munh phera
وَسَيُجَنَّبُهَا الْأَتْقَى | Wa sayujannabuhal atqa | But the righteous one will be kept away from it | Aur jo bada parhezgar hai woh (us se) bacha liya jayega
الَّذِي يُؤْتِي مَالَهُ يَتَزَكَّىٰ | Alladhi yu'ti malahu yatazakka | Who gives his wealth to purify himself | Jo maal deta hai taake paak ho
وَمَا لِأَحَدٍ عِنْدَهُ مِنْ نِعْمَةٍ تُجْزَىٰ | Wa ma li ahadin 'indahu min ni'matin tujza | And not for anyone with him is there any favor to be repaid | Aur (is liye) nahin (deta ke) us par kisi ka ehsaan (hai) jis ka woh badla utarta hai
إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ | Illabtigha'a wajhi rabbihil a'la | But only seeking the face of his Lord, the Most High | Balke apne khudawand-e-a'la ki razamandi hasil karne ke liye deta hai
وَلَسَوْفَ يَرْضَىٰ | Wa lasawfa yarda | And he is going to be satisfied | Aur woh anqareeb khush ho jayega` },
  { n: "91", t: "Ash-Shams", ar: "الشَّمْس", ph: `
وَالشَّمْسِ وَضُحَاهَا | Wash shamsi wa duhaha | By the sun and its brightness | Sooraj ki qasam aur us ki raushni ki
وَالْقَمَرِ إِذَا تَلَاهَا | Wal qamari idha talaha | And by the moon when it follows it | Aur chand ki jab us ke peechhe nikle
وَالنَّهَارِ إِذَا جَلَّاهَا | Wan nahari idha jallaha | And by the day when it displays it | Aur din ki jab use chamka de
وَاللَّيْلِ إِذَا يَغْشَاهَا | Wal layli idha yaghshaha | And by the night when it covers it | Aur raat ki jab use chhupa le
وَالسَّمَاءِ وَمَا بَنَاهَا | Was sama'i wa ma banaha | And by the sky and He who constructed it | Aur aasman ki aur us zaat ki jis ne use banaya
وَالْأَرْضِ وَمَا طَحَاهَا | Wal ardi wa ma tahaha | And by the earth and He who spread it | Aur zameen ki aur us ki jis ne use phailaya
وَنَفْسٍ وَمَا سَوَّاهَا | Wa nafsin wa ma sawwaha | And by the soul and He who proportioned it | Aur insaan ki aur us ki jis ne us (ke aaza) ko barabar kiya
فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا | Fa alhamaha fujuraha wa taqwaha | And inspired it with discernment of its wickedness and its righteousness | Phir us ko badkari (se bachne) aur parhezgari karne ki samajh di
قَدْ أَفْلَحَ مَنْ زَكَّاهَا | Qad aflaha man zakkaha | He has succeeded who purifies it | Ke jis ne (apne) nafs (yaani rooh) ko paak rakha woh murad ko pahuncha
وَقَدْ خَابَ مَنْ دَسَّاهَا | Wa qad khaba man dassaha | And he has failed who corrupts it | Aur jis ne use khaak mein milaya woh khasare mein raha
كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا | Kadhdhabat Thamudu bi taghwaha | Thamud denied their prophet because of their transgression | (Qaum) Thamood ne apni sarkashi ke sabab (paighambar ko) jhutlaya
إِذِ انْبَعَثَ أَشْقَاهَا | Idhin ba'atha ashqaha | When the most wretched of them was sent forth | Jab un mein se ek nihayat bad-bakht utha
فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا | Fa qala lahum rasulullahi naqatallahi wa suqyaha | And the messenger of Allah said to them, "Leave the she-camel of Allah and her drink" | To khuda ke paighambar (Saleh) ne un se kaha ke khuda ki untni aur us ke paani peene ki baari se uzr karo
فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمْدَمَ عَلَيْهِمْ رَبُّهُمْ بِذَنْبِهِمْ فَسَوَّاهَا | Fa kadhdhabuhu fa 'aqaruha fa damdama 'alayhim rabbuhum bi dhanbihim fa sawwaha | But they denied him and hamstrung her, so their Lord brought down upon them destruction for their sin and levelled them all | Magar unhon ne paighambar ko jhutlaya aur untni ki koonchein kaat din to khuda ne un ke gunah ke sabab un par azaab nazil kiya aur sab ko (halak kar ke) barabar kar diya
وَلَا يَخَافُ عُقْبَاهَا | Wa la yakhafu 'uqbaha | And He does not fear its consequence | Aur us ko un ke badla lene ka kuch bhi dar nahin` },
  { n: "90", t: "Al-Balad", ar: "البَلَد", ph: `
لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ | La uqsimu bi hadhal balad | I swear by this city, Makkah | Hamein is shehar (Makkah) ki qasam
وَأَنْتَ حِلٌّ بِهَٰذَا الْبَلَدِ | Wa anta hillun bi hadhal balad | And you, O Muhammad, are free of restriction in this city | Aur tum isi shehar mein to rehte ho
وَوَالِدٍ وَمَا وَلَدَ | Wa walidin wa ma walad | And by the father and that which he fathered | Aur baap (yaani Adam) aur us ki aulad ki qasam
لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي كَبَدٍ | Laqad khalaqnal insana fi kabad | We have certainly created man into hardship | Ke hum ne insaan ko takleef (ki haalat) mein (rehne wala) banaya hai
أَيَحْسَبُ أَنْ لَنْ يَقْدِرَ عَلَيْهِ أَحَدٌ | A yahsabu an lan yaqdira 'alayhi ahad | Does he think that no one will have power over him | Kya woh khayal rakhta hai ke us par koi qaboo na payega
يَقُولُ أَهْلَكْتُ مَالًا لُبَدًا | Yaqulu ahlaktu malan lubada | He says, "I have spent wealth in abundance" | Kehta hai ke main ne bahut sa maal barbaad kiya
أَيَحْسَبُ أَنْ لَمْ يَرَهُ أَحَدٌ | A yahsabu an lam yarahu ahad | Does he think that no one has seen him | Kya use ye gumaan hai ke us ko kisi ne dekha nahin
أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ | A lam naj'al lahu 'aynayn | Have We not made for him two eyes | Bhala hum ne us ko do aankhein nahin dein?
وَلِسَانًا وَشَفَتَيْنِ | Wa lisanan wa shafatayn | And a tongue and two lips | Aur zabaan aur do honth (nahin diye)
وَهَدَيْنَاهُ النَّجْدَيْنِ | Wa hadaynahun najdayn | And shown him the two ways | (Ye cheezein bhi dein) aur us ko (khair o shar ke) donon raste bhi dikha diye
فَلَا اقْتَحَمَ الْعَقَبَةَ | Fa laqtahamal 'aqabah | But he has not broken through the steep path | Magar woh ghaati par se ho kar na guzra
وَمَا أَدْرَاكَ مَا الْعَقَبَةُ | Wa ma adraka mal 'aqabah | And what can make you know what the steep path is | Aur tum kya samjhe ke ghaati kya hai?
فَكُّ رَقَبَةٍ | Fakku raqabah | It is the freeing of a slave | Kisi (ki) gardan ka chhudana
أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ | Aw it'amun fi yawmin dhi masghabah | Or feeding on a day of severe hunger | Ya bhook ke din khana khilana
يَتِيمًا ذَا مَقْرَبَةٍ | Yatiman dha maqrabah | An orphan of near relationship | Yateem rishtedaar ko
أَوْ مِسْكِينًا ذَا مَتْرَبَةٍ | Aw miskinan dha matrabah | Or a needy person in misery | Ya faqeer khaaksaar ko
ثُمَّ كَانَ مِنَ الَّذِينَ آمَنُوا وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ | Thumma kana minal ladhina amanu wa tawasaw bis sabri wa tawasaw bil marhamah | And then being among those who believed and advised one another to patience and advised one another to compassion | Phir un logon mein bhi (dakhil) ho jo imaan laye aur sabr ki naseehat aur (logon par) shafqat karne ki wasiyat karte rahe
أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ | Ula'ika as'habul maymanah | Those are the companions of the right | Yehi log saahib-e-saadat hain
وَالَّذِينَ كَفَرُوا بِآيَاتِنَا هُمْ أَصْحَابُ الْمَشْأَمَةِ | Wal ladhina kafaru bi ayatina hum as'habul mash'amah | But those who disbelieved in Our verses, they are the companions of the left | Aur jinhon ne hamari aayaton ko na mana woh bad-bakht hain
عَلَيْهِمْ نَارٌ مُؤْصَدَةٌ | 'Alayhim narun mu'sadah | Over them will be fire closed in | Ye log aag mein band kar diye jayenge` },
  { n: "86", t: "At-Tariq", ar: "الطَّارِق", ph: `
وَالسَّمَاءِ وَالطَّارِقِ | Was sama'i wat tariq | By the sky and the night comer | Aasman aur raat ke waqt aane wale ki qasam
وَمَا أَدْرَاكَ مَا الطَّارِقُ | Wa ma adraka mat tariq | And what will make you know what the night comer is | Aur tum ko kya maloom ke raat ke waqt aane wala kya hai
النَّجْمُ الثَّاقِبُ | An najmuth thaqib | It is the piercing star | Woh taara hai chamakne wala
إِنْ كُلُّ نَفْسٍ لَمَّا عَلَيْهَا حَافِظٌ | In kullu nafsin lamma 'alayha hafiz | There is no soul but that it has over it a protector | Ke koi mutanaffis nahin jis par nigehbaan muqarrar nahin
فَلْيَنْظُرِ الْإِنْسَانُ مِمَّ خُلِقَ | Falyanzuril insanu mimma khuliq | So let man observe from what he was created | To insaan ko dekhna chahiye ke woh kaahe se paida hua hai
خُلِقَ مِنْ مَاءٍ دَافِقٍ | Khuliqa min ma'in dafiq | He was created from a fluid, ejected | Woh uchhalte hue paani se paida hua hai
يَخْرُجُ مِنْ بَيْنِ الصُّلْبِ وَالتَّرَائِبِ | Yakhruju min baynis sulbi wat tara'ib | Emerging from between the backbone and the ribs | Jo peeth aur seene ke beech mein se nikalta hai
إِنَّهُ عَلَىٰ رَجْعِهِ لَقَادِرٌ | Innahu 'ala raj'ihi laqadir | Indeed, Allah is able to return him to life | Beshak khuda us ke e'aade (yaani phir paida karne) par qaadir hai
يَوْمَ تُبْلَى السَّرَائِرُ | Yawma tublas sara'ir | On the Day when secrets will be put to trial | Jis din dilon ke bhed jaanche jayenge
فَمَا لَهُ مِنْ قُوَّةٍ وَلَا نَاصِرٍ | Fa ma lahu min quwwatin wa la nasir | Then he will have no power or any helper | To insaan ki kuch pesh na chal sakegi aur na koi us ka madadgaar hoga
وَالسَّمَاءِ ذَاتِ الرَّجْعِ | Was sama'i dhatir raj' | By the sky which returns rain | Aasman ki qasam jo meenh barsata hai
وَالْأَرْضِ ذَاتِ الصَّدْعِ | Wal ardi dhatis sad' | And by the earth which splits open | Aur zameen ki qasam jo phat jaati hai
إِنَّهُ لَقَوْلٌ فَصْلٌ | Innahu laqawlun fasl | Indeed, the Qur'an is a decisive statement | Ke ye kalaam (haq ko baatil se) juda karne wala hai
وَمَا هُوَ بِالْهَزْلِ | Wa ma huwa bil hazl | And it is not amusement | Aur behooda baat nahin hai
إِنَّهُمْ يَكِيدُونَ كَيْدًا | Innahum yakiduna kayda | Indeed, they are plotting a plot | Ye log to apni tadbeeron mein lag rahe hain
وَأَكِيدُ كَيْدًا | Wa akidu kayda | But I am planning a plan | Aur hum apni tadbeer kar rahe hain
فَمَهِّلِ الْكَافِرِينَ أَمْهِلْهُمْ رُوَيْدًا | Fa mahhilil kafirina amhilhum ruwayda | So allow time for the disbelievers; leave them awhile | To tum kaafiron ko mohlat do bas chand roz hi mohlat do` },
  { n: "87", t: "Al-A'la", ar: "الأَعْلَى", ph: `
سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى | Sabbihisma rabbikal a'la | Exalt the name of your Lord, the Most High | (Ae Paighambar) apne Parwardigar jaleelush shaan ke naam ki tasbeeh karo
الَّذِي خَلَقَ فَسَوَّىٰ | Alladhi khalaqa fa sawwa | Who created and proportioned | Jis ne (insaan ko) banaya phir (us ke aaza ko) durust kiya
وَالَّذِي قَدَّرَ فَهَدَىٰ | Wal ladhi qaddara fa hada | And who destined and then guided | Aur jis ne (us ka) andaaza thehraya (phir us ko) rasta bataya
وَالَّذِي أَخْرَجَ الْمَرْعَىٰ | Wal ladhi akhrajal mar'a | And who brings out the pasture | Aur jis ne chaara ugaya
فَجَعَلَهُ غُثَاءً أَحْوَىٰ | Fa ja'alahu ghutha'an ahwa | And then makes it black stubble | Phir us ko siyah rang ka koda kar diya
سَنُقْرِئُكَ فَلَا تَنْسَىٰ | Sanuqri'uka fa la tansa | We will make you recite, O Muhammad, and you will not forget | Hum tumhein parha denge ke tum faramosh na karoge
إِلَّا مَا شَاءَ اللَّهُ ۚ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَىٰ | Illa ma sha'Allah, innahu ya'lamul jahra wa ma yakhfa | Except what Allah should will. Indeed, He knows what is declared and what is hidden | Magar jo khuda chahe. Woh khuli baat ko bhi jaanta hai aur chhupi ko bhi
وَنُيَسِّرُكَ لِلْيُسْرَىٰ | Wa nuyassiruka lil yusra | And We will ease you toward ease | Hum tum ko aasaan tareeqe ki tawfeeq denge
فَذَكِّرْ إِنْ نَفَعَتِ الذِّكْرَىٰ | Fa dhakkir in nafa'atidh dhikra | So remind, if the reminder should benefit | To naseehat karte raho, agar naseehat faida de
سَيَذَّكَّرُ مَنْ يَخْشَىٰ | Sayadhdhakkaru man yakhsha | He who fears Allah will be reminded | Jo khauf rakhta hai woh to naseehat pakdega
وَيَتَجَنَّبُهَا الْأَشْقَى | Wa yatajannabuhal ashqa | But the wretched one will avoid it | Aur (be-khauf) bad-bakht pehlu tehi karega
الَّذِي يَصْلَى النَّارَ الْكُبْرَىٰ | Alladhi yaslan naral kubra | He who will burn in the greatest Fire | Jo (qayamat ko) badi (tez) aag mein dakhil hoga
ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَىٰ | Thumma la yamutu fiha wa la yahya | Neither dying therein nor living | Phir wahan na marega aur na jiyega
قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ | Qad aflaha man tazakka | He has certainly succeeded who purifies himself | Beshak woh murad ko pahunch gaya jo paak hua
وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ | Wa dhakarasma rabbihi fa salla | And mentions the name of his Lord and prays | Aur apne Parwardigar ke naam ka zikr karta raha aur namaz padhta raha
بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا | Bal tu'thirunal hayatad dunya | But you prefer the life of the world | Magar tum log to duniya ki zindagi ko ikhtiyaar karte ho
وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ | Wal akhiratu khayrun wa abqa | While the Hereafter is better and more enduring | Halaanke aakhirat bahut behtar aur paaindah tar hai
إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ | Inna hadha lafis suhufil ula | Indeed, this is in the former scriptures | Ye baat pehle sahifon mein (marqoom) hai
صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ | Suhufi Ibrahima wa Musa | The scriptures of Abraham and Moses | (Yaani) Ibrahim aur Musa ke sahifon mein` },
  { n: "88", t: "Al-Ghashiyah", ar: "الغَاشِيَة", ph: `
هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ | Hal ataka hadithul ghashiyah | Has there reached you the report of the Overwhelming Event? | Kya tumhein dhaanp lene wali (qiyamat) ki khabar pahunchi hai
وُجُوهٌ يَوْمَئِذٍ خَاشِعَةٌ | Wujuhuy yawma'izin khashi'ah | Faces, that Day, will be humbled, | Us din bahut se chehre zaleel honge
عَامِلَةٌ نَاصِبَةٌ | 'Amilatun nasibah | Working hard and exhausted. | Sakht mehnat karne wale, thake maande
تَصْلَىٰ نَارًا حَامِيَةً | Tasla naran hamiyah | They will enter a blazing Fire, | Dahakti aag mein daakhil honge
تُسْقَىٰ مِنْ عَيْنٍ آنِيَةٍ | Tusqa min 'aynin aniyah | Made to drink from a boiling spring. | Ek khaulte hue chashme ka paani unhein pilaya jayega
لَيْسَ لَهُمْ طَعَامٌ إِلَّا مِنْ ضَرِيعٍ | Laysa lahum ta'amun illa min dari' | They will have no food except from a bitter thorny plant, | Aur khaardaar jhaad ke siwa unke liye koi khaana nahin hoga
لَا يُسْمِنُ وَلَا يُغْنِي مِنْ جُوعٍ | La yusminu wa la yughni min ju' | Which neither nourishes nor avails against hunger. | Jo na farbehi laaye aur na bhook mein kuchh kaam aaye
وُجُوهٌ يَوْمَئِذٍ نَاعِمَةٌ | Wujuhuy yawma'izin na'imah | Other faces, that Day, will be joyful, | Aur bahut se chehre us din shaadmaan honge
لِسَعْيِهَا رَاضِيَةٌ | Lisa'yiha radiyah | Satisfied with their effort, | Apne aamaal (ki jaza) se khush dil
فِي جَنَّةٍ عَالِيَةٍ | Fi jannatin 'aliyah | In an elevated Garden, | Bahisht-e-barin mein
لَا تَسْمَعُ فِيهَا لَاغِيَةً | La tasma'u fiha laghiyah | Wherein they will hear no idle talk. | Wahan kisi tarah ki bakwaas nahin sunenge
فِيهَا عَيْنٌ جَارِيَةٌ | Fiha 'aynun jariyah | Within it is a flowing spring, | Usmein chashme beh rahe honge
فِيهَا سُرُرٌ مَرْفُوعَةٌ | Fiha sururum marfu'ah | Within it are raised couches | Wahan takht honge unche bichhe hue
وَأَكْوَابٌ مَوْضُوعَةٌ | Wa akwabum mawdu'ah | And cups set in place | Aur aabkhore (qarine se) rakhe hue
وَنَمَارِقُ مَصْفُوفَةٌ | Wa namariqu masfufah | And cushions lined up | Aur gaao takiye qataar ki qataar lage hue
وَزَرَابِيُّ مَبْثُوثَةٌ | Wa zarabiyyu mabthuthah | And carpets spread around. | Aur nafees masnadein bichhi hui
أَفَلَا يَنْظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ | Afala yanzuruna ilal ibili kayfa khuliqat | Then do they not look at the camels, how they are created? | Ye log untoon ki taraf nahin dekhte ke kaise (ajeeb) paida kiye gaye hain
وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ | Wa ilas sama'i kayfa rufi'at | And at the sky, how it is raised? | Aur aasman ki taraf ke kaisa buland kiya gaya hai
وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ | Wa ilal jibali kayfa nusibat | And at the mountains, how they are erected? | Aur pahaadon ki taraf ke kis tarah khade kiye gaye hain
وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ | Wa ilal ardi kayfa sutihat | And at the earth, how it is spread out? | Aur zameen ki taraf ke kis tarah bichhayi gayi
فَذَكِّرْ إِنَّمَا أَنْتَ مُذَكِّرٌ | Fa dhakkir innama anta mudhakkir | So remind, [O Muhammad]; you are only a reminder. | To tum nasihat karte raho ke tum nasihat karne wale hi ho
لَسْتَ عَلَيْهِمْ بِمُصَيْطِرٍ | Lasta 'alayhim bimusaytir | You are not over them a controller. | Tum un par daroga nahin ho
إِلَّا مَنْ تَوَلَّىٰ وَكَفَرَ | Illa man tawalla wa kafar | But whoever turns away and disbelieves, | Haan jisne munh phera aur na maana
فَيُعَذِّبُهُ اللَّهُ الْعَذَابَ الْأَكْبَرَ | Fa yu'adhdhibuhullahul 'adhabal akbar | Then Allah will punish him with the greatest punishment. | To Khuda usko bada azaab dega
إِنَّ إِلَيْنَا إِيَابَهُمْ | Inna ilayna iyabahum | Indeed, to Us is their return. | Beshak unko humare paas laut kar aana hai
ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُمْ | Thumma inna 'alayna hisabahum | Then indeed, upon Us is their account. | Phir hum hi ko unse hisaab lena hai` },
  { n: "67", t: "Al-Mulk", ar: "المُلْك", ph: `
تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ | Tabarakal ladhi biyadihil mulku wa huwa 'ala kulli shay'in qadir | Blessed is He in whose hand is dominion, and He is over all things competent - | Woh (Khuda) jiske haath mein baadshahi hai badi barkat wala hai aur woh har cheez par qaadir hai
الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ | Alladhi khalaqal mawta wal hayata liyabluwakum ayyukum ahsanu 'amala wa huwal 'azizul ghafur | Who created death and life to test you [as to] which of you is best in deed - and He is the Exalted in Might, the Forgiving - | Usi ne maut aur zindagi ko paida kiya taake tumhari aazmaish kare ke tum mein kaun achhe amal karta hai aur woh zabardast (aur) bakhshne wala hai
الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِنْ تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِنْ فُطُورٍ | Alladhi khalaqa sab'a samawatin tibaqam ma tara fi khalqir Rahmani min tafawut farji'il basara hal tara min futur | Who created seven heavens in layers. You do not see in the creation of the Most Merciful any inconsistency. So return [your] vision [to the sky]; do you see any breaks? | Usne saat aasman upar tale banaye kya tu Rahman ki aafreenish mein kuchh nuqs dekhta hai zara aankh utha kar dekh bhala tujhko koi shigaaf nazar aata hai
ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنْقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ | Thummarji'il basara karratayni yanqalib ilaykal basaru khasi'aw wa huwa hasir | Then return [your] vision twice again. [Your] vision will return to you humbled while it is fatigued. | Phir dobara (sebara) nazar kar to nazar (har baar) tere paas naakaam aur thak kar laut aayegi
وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ | Wa laqad zayyannas samad dunya bimasabiha wa ja'alnaha rujumal lish shayatin wa a'tadna lahum 'adhabas sa'ir | And We have certainly beautified the nearest heaven with lamps and have made [from] them what is thrown at the devils and have prepared for them the punishment of the Blaze. | Aur humne qareeb ke aasman ko (taaron ke) chiraghon se zeenat di aur unko shaitan ke maarne ka aala banaya aur unke liye dahakti aag ka azaab tayyar kar rakha hai
وَلِلَّذِينَ كَفَرُوا بِرَبِّهِمْ عَذَابُ جَهَنَّمَ ۖ وَبِئْسَ الْمَصِيرُ | Wa lilladhina kafaru birabbihim 'adhabu jahannam wa bi'sal masir | And for those who disbelieved in their Lord is the punishment of Hell, and wretched is the destination. | Aur jin logon ne apne parwardigar se inkaar kiya unke liye jahannam ka azaab hai aur woh bura thikana hai
إِذَا أُلْقُوا فِيهَا سَمِعُوا لَهَا شَهِيقًا وَهِيَ تَفُورُ | Idha ulqu fiha sami'u laha shahiqaw wa hiya tafur | When they are thrown into it, they hear from it a [dreadful] inhaling while it boils up, | Jab woh usmein daale jayenge to uska chikhna chillana sunenge aur woh josh maar rahi hogi
تَكَادُ تَمَيَّزُ مِنَ الْغَيْظِ ۖ كُلَّمَا أُلْقِيَ فِيهَا فَوْجٌ سَأَلَهُمْ خَزَنَتُهَا أَلَمْ يَأْتِكُمْ نَذِيرٌ | Takadu tamayyazu minal ghayz kullama ulqiya fiha fawjun sa'alahum khazanatuha alam ya'tikum nadhir | Almost bursting with rage. Every time a company is thrown into it, its keepers ask them, "Did there not come to you a warner?" | Goya maare josh ke phat padegi jab usmein unki koi jamaat daali jayegi to dozakh ke daroga unse poochhenge ke tumhare paas koi hidayat karne wala nahin aaya tha
قَالُوا بَلَىٰ قَدْ جَاءَنَا نَذِيرٌ فَكَذَّبْنَا وَقُلْنَا مَا نَزَّلَ اللَّهُ مِنْ شَيْءٍ إِنْ أَنْتُمْ إِلَّا فِي ضَلَالٍ كَبِيرٍ | Qalu bala qad ja'ana nadhirun fakadhdhabna wa qulna ma nazzalallahu min shay' in antum illa fi dalalin kabir | They will say, "Yes, a warner had come to us, but we denied and said, 'Allah has not sent down anything. You are not but in great error.'" | Woh kahenge kyun nahin zaroor hidayat karne wala aaya tha lekin humne usko jhutla diya aur kaha ke Khuda ne to koi cheez nazil hi nahin ki tum to badi ghalti mein (pade hue) ho
وَقَالُوا لَوْ كُنَّا نَسْمَعُ أَوْ نَعْقِلُ مَا كُنَّا فِي أَصْحَابِ السَّعِيرِ | Wa qalu law kunna nasma'u aw na'qilu ma kunna fi ashabis sa'ir | And they will say, "If only we had been listening or reasoning, we would not be among the companions of the Blaze." | Aur kahenge agar hum sunte ya samajhte hote to dozakhiyon mein na hote
فَاعْتَرَفُوا بِذَنْبِهِمْ فَسُحْقًا لِأَصْحَابِ السَّعِيرِ | Fa'tarafu bidhanbihim fasuhqal li ashabis sa'ir | And they will admit their sin, so away with the companions of the Blaze. | Pas woh apne gunah ka iqraar kar lenge so dozakhiyon ke liye (rehmat-e-Khuda se) door hi hai
إِنَّ الَّذِينَ يَخْشَوْنَ رَبَّهُمْ بِالْغَيْبِ لَهُمْ مَغْفِرَةٌ وَأَجْرٌ كَبِيرٌ | Innal ladhina yakhshawna rabbahum bilghaybi lahum maghfiratuw wa ajrun kabir | Indeed, those who fear their Lord unseen will have forgiveness and great reward. | (Aur) jo log bin dekhe apne parwardigar se darte hain unke liye bakhshish aur ajr-e-azeem hai
وَأَسِرُّوا قَوْلَكُمْ أَوِ اجْهَرُوا بِهِ ۖ إِنَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ | Wa asirru qawlakum awijharu bih innahu 'alimum bidhatis sudur | And conceal your speech or publicize it; indeed, He is Knowing of that within the breasts. | Aur tum (log) baat poshida kaho ya zaahir woh dil ke bhedon tak se waaqif hai
أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ | Ala ya'lamu man khalaq wa huwal latiful khabir | Does He who created not know, while He is the Subtle, the Acquainted? | Bhala jisne paida kiya woh be-khabar hai woh to poshida baaton ka jaanne wala aur (har cheez se) aagah hai
هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِنْ رِزْقِهِ ۖ وَإِلَيْهِ النُّشُورُ | Huwal ladhi ja'ala lakumul arda dhalulan famshu fi manakibiha wa kulu min rizqih wa ilayhin nushur | It is He who made the earth tame for you - so walk among its slopes and eat of His provision - and to Him is the resurrection. | Wohi to hai jisne tumhare liye zameen ko narm kiya to uski raahon mein chalo phiro aur Khuda ka (diya hua) rizq khao aur tumko usi ke paas (qabron se) nikal kar jana hai
أَأَمِنْتُمْ مَنْ فِي السَّمَاءِ أَنْ يَخْسِفَ بِكُمُ الْأَرْضَ فَإِذَا هِيَ تَمُورُ | A'amintum man fis sama'i ay yakhsifa bikumul arda fa idha hiya tamur | Do you feel secure that He who [holds authority] in the heaven would not cause the earth to swallow you and suddenly it would sway? | Kya tum us se jo aasman mein hai be-khauf ho ke tumko zameen mein dhansa de aur woh us waqt harkat karne lage
أَمْ أَمِنْتُمْ مَنْ فِي السَّمَاءِ أَنْ يُرْسِلَ عَلَيْكُمْ حَاصِبًا ۖ فَسَتَعْلَمُونَ كَيْفَ نَذِيرِ | Am amintum man fis sama'i ay yursila 'alaykum hasiba fasata'lamuna kayfa nadhir | Or do you feel secure that He who [holds authority] in the heaven would not send against you a storm of stones? Then you would know how [severe] was My warning. | Kya tum us se jo aasman mein hai nidar ho ke tum par kankar bhari hawa chhod de so tum anqareeb jaan loge ke mera darana kaisa hai
وَلَقَدْ كَذَّبَ الَّذِينَ مِنْ قَبْلِهِمْ فَكَيْفَ كَانَ نَكِيرِ | Wa laqad kadhdhabal ladhina min qablihim fakayfa kana nakir | And already had those before them denied, and how [terrible] was My reproach. | Aur jo log unse pehle the unhone bhi jhutlaya tha so (dekh lo ke) mera kaisa azaab hua
أَوَلَمْ يَرَوْا إِلَى الطَّيْرِ فَوْقَهُمْ صَافَّاتٍ وَيَقْبِضْنَ ۚ مَا يُمْسِكُهُنَّ إِلَّا الرَّحْمَٰنُ ۚ إِنَّهُ بِكُلِّ شَيْءٍ بَصِيرٌ | Awalam yaraw ilat tayri fawqahum saffatin wa yaqbidn ma yumsikuhunna illar Rahman innahu bikulli shay'in basir | Do they not see the birds above them with wings outspread and [sometimes] folded in? None holds them up except the Most Merciful. Indeed He is, of all things, Seeing. | Kya unhone apne saron par udte hue janwaron ko nahin dekha jo paron ko phailaye rehte hain aur unko sikod bhi lete hain Khuda ke siwa unhein koi thaam nahin sakta beshak woh har cheez ko dekh raha hai
أَمَّنْ هَٰذَا الَّذِي هُوَ جُنْدٌ لَكُمْ يَنْصُرُكُمْ مِنْ دُونِ الرَّحْمَٰنِ ۚ إِنِ الْكَافِرُونَ إِلَّا فِي غُرُورٍ | Amman hadhal ladhi huwa jundul lakum yansurukum min dunir Rahman inil kafiruna illa fi ghurur | Or who is it that could be an army for you to aid you other than the Most Merciful? The disbelievers are only in delusion. | Bhala aisa kaun hai jo tumhari fauj ho kar Khuda ke siwa tumhari madad kar sake kaafir to dhoke mein hain
أَمَّنْ هَٰذَا الَّذِي يَرْزُقُكُمْ إِنْ أَمْسَكَ رِزْقَهُ ۚ بَلْ لَجُّوا فِي عُتُوٍّ وَنُفُورٍ | Amman hadhal ladhi yarzuqukum in amsaka rizqah bal lajju fi 'utuwwiw wa nufur | Or who is it that could provide for you if He withheld His provision? But they have persisted in insolence and aversion. | Bhala agar woh apna rizq band kar le to kaun hai jo tumko rizq de lekin ye sarkashi aur nafrat mein phanse hue hain
أَفَمَنْ يَمْشِي مُكِبًّا عَلَىٰ وَجْهِهِ أَهْدَىٰ أَمَّنْ يَمْشِي سَوِيًّا عَلَىٰ صِرَاطٍ مُسْتَقِيمٍ | Afaman yamshi mukibban 'ala wajhihi ahda amman yamshi sawiyyan 'ala siratim mustaqim | Then is one who walks fallen on his face better guided or one who walks erect on a straight path? | Bhala jo shakhs chalta hua munh ke bal gir padta hai woh seedhe raste par hai ya woh jo seedhe raste par barabar chal raha ho
قُلْ هُوَ الَّذِي أَنْشَأَكُمْ وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ ۖ قَلِيلًا مَا تَشْكُرُونَ | Qul huwal ladhi ansha'akum wa ja'ala lakumus sam'a wal absara wal af'idah qalilam ma tashkurun | Say, "It is He who has produced you and made for you hearing and vision and hearts; little are you grateful." | Kaho woh Khuda hi to hai jisne tumko paida kiya aur tumhare kaan aur aankhein aur dil banaye (magar) tum kam ehsaan mante ho
قُلْ هُوَ الَّذِي ذَرَأَكُمْ فِي الْأَرْضِ وَإِلَيْهِ تُحْشَرُونَ | Qul huwal ladhi dhara'akum fil ardi wa ilayhi tuhsharun | Say, "It is He who multiplied you throughout the earth, and to Him you will be gathered." | Keh do ke wohi hai jisne tumko zameen mein phailaya aur usi ke roobaru tum jama kiye jaoge
وَيَقُولُونَ مَتَىٰ هَٰذَا الْوَعْدُ إِنْ كُنْتُمْ صَادِقِينَ | Wa yaquluna mata hadhal wa'du in kuntum sadiqin | And they say, "When is this promise, if you should be truthful?" | Aur kaafir kehte hain ke agar tum sachche ho to ye waeed kab (poora) hoga
قُلْ إِنَّمَا الْعِلْمُ عِنْدَ اللَّهِ وَإِنَّمَا أَنَا نَذِيرٌ مُبِينٌ | Qul innamal 'ilmu 'indallahi wa innama ana nadhirum mubin | Say, "The knowledge [of its time] is only with Allah, and I am only a clear warner." | Keh do uska ilm Khuda hi ko hai aur main to khol khol kar dar sunane wala hoon
فَلَمَّا رَأَوْهُ زُلْفَةً سِيئَتْ وُجُوهُ الَّذِينَ كَفَرُوا وَقِيلَ هَٰذَا الَّذِي كُنْتُمْ بِهِ تَدَّعُونَ | Falamma ra'awhu zulfatan si'at wujuhul ladhina kafaru wa qila hadhal ladhi kuntum bihi tadda'un | But when they see it approaching, the faces of those who disbelieved will be distressed, and it will be said, "This is that for which you used to call." | So jab woh dekh lenge ke woh (wada) qareeb aa gaya to kaafiron ke munh bure ho jayenge aur (unse) kaha jayega ke ye wohi hai jiske tum khwastgaar the
قُلْ أَرَأَيْتُمْ إِنْ أَهْلَكَنِيَ اللَّهُ وَمَنْ مَعِيَ أَوْ رَحِمَنَا فَمَنْ يُجِيرُ الْكَافِرِينَ مِنْ عَذَابٍ أَلِيمٍ | Qul ara'aytum in ahlakaniyallahu wa mam ma'iya aw rahimana faman yujirul kafirina min 'adhabin alim | Say, "Have you considered: whether Allah should destroy me and those with me or have mercy upon us, who will protect the disbelievers from a painful punishment?" | Kaho ke bhala dekho to agar Khuda mujhko aur mere saathiyon ko halaak kar de ya hum par meherbani kare to kaun hai kaafiron ko dukh dene wale azaab se panah de
قُلْ هُوَ الرَّحْمَٰنُ آمَنَّا بِهِ وَعَلَيْهِ تَوَكَّلْنَا ۖ فَسَتَعْلَمُونَ مَنْ هُوَ فِي ضَلَالٍ مُبِينٍ | Qul huwar Rahmanu amanna bihi wa 'alayhi tawakkalna fasata'lamuna man huwa fi dalalim mubin | Say, "He is the Most Merciful; we have believed in Him, and upon Him we have relied. So you will [come to] know who it is that is in clear error." | Keh do ke woh jo (Khuda-e-)Rahman (hai) hum usi par imaan laye aur usi par bharosa rakhte hain tumko jald maloom ho jayega ke sareeh gumrahi mein kaun pad raha tha
قُلْ أَرَأَيْتُمْ إِنْ أَصْبَحَ مَاؤُكُمْ غَوْرًا فَمَنْ يَأْتِيكُمْ بِمَاءٍ مَعِينٍ | Qul ara'aytum in asbaha ma'ukum ghawran faman ya'tikum bima'im ma'in | Say, "Have you considered: if your water was to become sunken [into the earth], then who could bring you flowing water?" | Kaho ke bhala dekho to agar tumhara paani (jo tum peete aur bartate ho) khushk ho jaye to (Khuda ke) siwa kaun hai jo tumhare liye sheerin paani ka chashma baha laye` },
];
const sur = (id) => { const s = SURAHS.find((x) => x.id === id); return { n: s.n, t: s.t, ar: s.ar, ph: s.ph }; };
const POOL = Object.fromEntries([
  { n: "1", t: "Al-Fatiha", ar: "الفَاتِحَة", ph: D.fat.ph },
  { n: "112", t: "Al-Ikhlas", ar: "الإِخْلَاص", ph: D.ikh.ph },
  { n: "113", t: "Al-Falaq", ar: "الفَلَق", ph: D.fal.ph },
  { n: "114", t: "An-Nas", ar: "النَّاس", ph: D.nas.ph },
  sur("kawthar"), sur("asr"), sur("nasr"), sur("kafirun"),
  ...NEW_SURAHS,
].map((x) => [x.n, x]));
export const HIFZ = ["1", "112", "113", "114", "108", "103", "110", "109", "106", "111", "105", "107", "97", "102", "104", "95", "94", "99",
  "93", "101", "100", "96", "98", "92", "91", "90", "86", "87", "88", "67"].map((n) => POOL[n]);

// Today's Quran checklist. k = the tick it shares with a routine list, so it is counted once. days: "all" or weekday numbers (0 = Sunday ... 5 = Friday).
export const QURAN_DAILY = [
  { id: "mulk", t: "Surah Al-Mulk before sleep", days: "all", surah: "mulk", k: "sleep||mulk" },
  { id: "baq", t: "Last two verses of Al-Baqarah at night", days: "all", surah: "baqend", k: "sleep||baq" },
  { id: "kahf", t: "Surah Al-Kahf (it is Friday)", days: [5], surah: "kahf", k: "day||kahf" },
  { id: "kahfeve", t: "Friday night starts at Maghrib: extra salawat (some scholars also start Al-Kahf tonight)", days: [4], surah: "kahf" },
];

// The 30 paras by the names used in India and Pakistan.
export const JUZ = [
  ["Alif Lam Mim", "الٓمٓ"], ["Sayaqul", "سَيَقُولُ"], ["Tilkar Rusul", "تِلْكَ الرُّسُلُ"], ["Lan Tanalu", "لَنْ تَنَالُوا"],
  ["Wal Muhsanat", "وَالْمُحْصَنَاتُ"], ["La Yuhibbullah", "لَا يُحِبُّ اللّٰهُ"], ["Wa Idha Sami'u", "وَإِذَا سَمِعُوا"], ["Wa Law Annana", "وَلَوْ أَنَّنَا"],
  ["Qalal Mala'", "قَالَ الْمَلَأُ"], ["Wa'lamu", "وَاعْلَمُوا"], ["Ya'tadhirun", "يَعْتَذِرُونَ"], ["Wa Ma Min Dabbah", "وَمَا مِنْ دَابَّةٍ"],
  ["Wa Ma Ubarri'u", "وَمَا أُبَرِّئُ"], ["Rubama", "رُبَمَا"], ["Subhanalladhi", "سُبْحَانَ الَّذِي"], ["Qal Alam", "قَالَ أَلَمْ"],
  ["Iqtaraba", "اقْتَرَبَ"], ["Qad Aflaha", "قَدْ أَفْلَحَ"], ["Wa Qalalladhina", "وَقَالَ الَّذِينَ"], ["Amman Khalaq", "أَمَّنْ خَلَقَ"],
  ["Utlu Ma Uhiya", "اتْلُ مَا أُوحِيَ"], ["Wa Man Yaqnut", "وَمَنْ يَقْنُتْ"], ["Wa Mali", "وَمَا لِيَ"], ["Faman Azlam", "فَمَنْ أَظْلَمُ"],
  ["Ilayhi Yuraddu", "إِلَيْهِ يُرَدُّ"], ["Ha Mim", "حٰمٓ"], ["Qala Fama Khatbukum", "قَالَ فَمَا خَطْبُكُمْ"], ["Qad Sami'allah", "قَدْ سَمِعَ اللّٰهُ"],
  ["Tabarakalladhi", "تَبَارَكَ الَّذِي"], ["Amma", "عَمَّ"],
].map(([name, ar]) => ({ name, ar }));

// ---------- Talking to Allah: how to make dua, its best times, and hope for the one who repents ----------
// en: English, ur: Urdu in English letters, s: source.
export const DUA_HOW = [
  { t: "Begin with praise and durood", en: "Start by praising Allah, then send durood on the Prophet ﷺ. A man who made dua without them was told: he hurried.", ur: "Pehle Allah ki hamd karein, phir Nabi ﷺ par durood bhejein, phir dua maangein.", s: "Tirmidhi 3477 (sahih)" },
  { t: "Raise your hands", en: "Face the qibla if you can and raise your hands, palms up. Allah is too generous to send back empty the hands raised to Him.", ur: "Ho sake to qible ki taraf munh karein aur haath uthayen. Allah karim hai, utthe haathon ko khaali nahin lautata.", s: "Abu Dawud 1488, Tirmidhi 3556 (sahih)" },
  { t: "Admit your sin, then ask", en: "Tell Allah plainly what you did wrong and that you regret it. When a servant admits his sin and repents, Allah turns to him.", ur: "Allah ke saamne saaf saaf apna gunaah maanein aur sharminda hon. Jo banda gunaah maan kar tauba kare, Allah us ki tauba qubool karta hai.", s: "Bukhari 4141, Muslim 2770" },
  { t: "Talk in your own language", en: "Outside the fard prayer you can talk to Allah in Urdu or any language, in your own words. He knows every language and what is in your heart.", ur: "Namaz ke baad apni zubaan mein, apne alfaaz mein Allah se baat karein. Woh har zubaan aur dil ki baat jaanta hai.", s: "Call on Me, I will answer you (Quran 40:60)" },
  { t: "Ask with certainty", en: "Ask while sure that Allah will answer, with a present heart. Do not say 'if You wish', ask firmly.", ur: "Yaqeen ke saath maangein ke Allah qubool karega, dil haazir rakhein. 'Agar Tu chahe' na kahein, pakke iraade se maangein.", s: "Tirmidhi 3479 (hasan) · Bukhari 6339" },
  { t: "Repeat it, and do not give up", en: "The Prophet ﷺ repeated his dua three times. Do not say 'I prayed and was not answered': the answer comes now, later, or as protection from a harm.", ur: "Dua teen baar dohrayen. Yeh na kahein ke maangi thi, qubool nahin hui: jawaab abhi, baad mein, ya kisi musibat se hifazat ki shakl mein milta hai.", s: "Muslim 1794 · Bukhari 6340 · Ahmad 11133" },
  { t: "Keep your income halal", en: "Halal earning and halal food help your dua. The Prophet ﷺ spoke of a man raising his hands while his food was haram: how could he be answered?", ur: "Halaal kamaai aur halaal khaana dua ki qubooliyat mein madad karte hain.", s: "Muslim 1015" },
  { t: "End with durood and Ameen", en: "Close with durood on the Prophet ﷺ and say Ameen. Umar said a dua stays between the sky and the earth until durood is sent.", ur: "Aakhir mein durood padhein aur Aameen kahein.", s: "Tirmidhi 486 (words of Umar)" },
];

export const DUA_TIMES = [
  { t: "In sajdah", en: "A servant is closest to his Lord in sajdah, so make much dua there. In the Hanafi way, in nafl prayers and with Arabic duas.", ur: "Banda sajde mein Allah ke sab se qareeb hota hai. Nafl namaz ke sajde mein Arabi duaen zyada maangein.", s: "Muslim 482" },
  { t: "Last third of the night", en: "Every night in its last third Allah says: who is calling Me so I may answer, who is asking forgiveness so I may forgive? Wake a little before Fajr, pray tahajjud, then ask.", ur: "Raat ke aakhri tihaai hisse mein Allah farmata hai: kaun hai jo maafi maange ke main maaf karoon? Fajr se pehle uth kar tahajjud padh kar maangein.", s: "Bukhari 1145, Muslim 758" },
  { t: "After the fard prayers", en: "Asked which dua is heard most, the Prophet ﷺ said: in the last part of the night, and after the fard prayers.", ur: "Farz namazon ke baad ki dua zyada suni jaati hai.", s: "Tirmidhi 3499 (Tirmidhi: hasan; some scholars weaken it)" },
  { t: "Between adhan and iqamah", en: "A dua between the adhan and the iqamah is not rejected. Reach the masjid early and use this time.", ur: "Azaan aur iqamat ke darmiyan ki dua radd nahin hoti. Masjid jaldi pahunch kar yeh waqt istemaal karein.", s: "Abu Dawud 521, Tirmidhi 212 (sahih)" },
  { t: "Friday, the last hour before Maghrib", en: "There is an hour on Friday when a Muslim asks Allah for good and is given it. Many scholars hold it is the last hour after Asr.", ur: "Jumme ke din ek ghadi aisi hai jis mein dua qubool hoti hai. Bahut se ulama ke nazdeek woh Asr ke baad aakhri ghadi hai.", s: "Bukhari 935 · Abu Dawud 1048" },
  { t: "While fasting and at iftar", en: "The dua of a fasting person is not rejected.", ur: "Rozedaar ki dua radd nahin hoti, khaas kar iftaar ke waqt.", s: "Tirmidhi 3598 (graded hasan by some, its chain has some weakness)" },
  { t: "As a traveller, a parent, or when wronged", en: "Three duas are answered without doubt: of the one who is wronged, of the traveller, and of a father for his child.", ur: "Teen duaen zaroor qubool hoti hain: mazloom ki, musaafir ki, aur baap ki apni aulaad ke liye.", s: "Tirmidhi 1905, Abu Dawud 1536 (hasan)" },
  { t: "Laylat al-Qadr", en: "In the last ten nights of Ramadan, especially the odd nights, say: Allahumma innaka 'afuwwun tuhibbul 'afwa fa'fu 'anni.", ur: "Ramzan ki aakhri das raaton mein, khaas kar taaq raaton mein, yeh dua padhein.", s: "Tirmidhi 3513" },
  { t: "The day of Arafah", en: "The best dua is the dua on the day of Arafah, even when you are not on Hajj.", ur: "Sab se behtar dua Arafah ke din ki dua hai, chahe aap Hajj par na hon.", s: "Tirmidhi 3585 (hasan)" },
];

export const TAWBAH_HOPE = [
  { t: "Do not lose hope", en: "Say: O My servants who have wronged themselves, do not despair of Allah's mercy. Allah forgives all sins. He is the Forgiving, the Merciful.", ur: "Aye mere bando jinhon ne apni jaanon par zulm kiya, Allah ki rehmat se na-ummeed na ho. tauba karo to Allah saare gunaah maaf kar deta hai.", s: "Quran 39:53" },
  { t: "Allah is happier than you can imagine", en: "Allah is more pleased with His servant's repentance than a man in the desert who lost his camel with all his food, and then found it.", ur: "Allah bande ki tauba se us musaafir se bhi zyada khush hota hai jis ka khoya hua oont registaan mein mil jaye.", s: "Bukhari 6309, Muslim 2747" },
  { t: "His hand is stretched out", en: "Allah stretches out His hand at night so the one who sinned by day can repent, and by day so the one who sinned at night can repent.", ur: "Allah (jaisa us ki shaan ke laayiq hai) raat ko haath phailata hai ke din ka gunaahgaar tauba kare, aur din ko ke raat ka gunaahgaar tauba kare.", s: "Muslim 2759" },
  { t: "Even if sins reach the sky", en: "O son of Adam, as long as you call on Me and hope in Me, I forgive you. Even if your sins reached the clouds and you asked My forgiveness, I would forgive you.", ur: "Aye ibn-e-Adam, jab tak tu Mujhe pukaarta aur Mujh se ummeed rakhta hai, main maaf karta rahoonga, chahe tere gunaah aasmaan tak pahunch jayen.", s: "Tirmidhi 3540 (hasan)" },
  { t: "The best sinners", en: "Every child of Adam sins, and the best of those who sin are those who repent.", ur: "Har insaan khata karta hai, aur behtareen khatakaar woh hain jo tauba karte hain.", s: "Tirmidhi 2499 (hasan)" },
  { t: "Like someone with no sin", en: "The one who repents from a sin is like one who has no sin.", ur: "Gunaah se tauba karne wala aisa hai jaise us ka koi gunaah hi nahin.", s: "Ibn Majah 4250 (hasan)" },
  { t: "Do not wait", en: "Allah accepts a servant's repentance until the death rattle. Repent today, not tomorrow.", ur: "Allah maut ki ghargharahat se pehle tak tauba qubool karta hai. Aaj tauba karein, kal par na chhodein.", s: "Tirmidhi 3537 (hasan)" },
];

// Learn tab topic chips: Business first, then the rest in the order they first appear.
export const hadithTopics = (H) => { const t = [...new Set(H.map((h) => h.topic))]; return ["Business", ...t.filter((x) => x !== "Business")].filter((x) => t.includes(x)); };

// The Prophet's ﷺ sunnah in daily life: small practices with their source. when: the part of the day.
export const SUNNAH = [
  { when: "Eating", t: "Bismillah and the right hand", en: "Say Bismillah, eat with your right hand, and eat from what is in front of you.", ur: "Bismillah kahein, daayen haath se khaayen, aur apne saamne se khaayen.", s: "Bukhari 5376, Muslim 2022" },
  { when: "Eating", t: "If you forget Bismillah", en: "Say: Bismillahi awwalahu wa akhirah (in the name of Allah, at its start and its end).", ur: "Bhool jayen to kahein: Bismillahi awwalahu wa akhirah.", s: "Abu Dawud 3767, Tirmidhi 1858" },
  { when: "Eating", t: "Never criticise food", en: "The Prophet ﷺ never found fault with food: if he liked it he ate it, if not he left it.", ur: "Nabi ﷺ ne kabhi khaane mein aib nahin nikaala: pasand aaya to khaaya, warna chhod diya.", s: "Bukhari 3563, Muslim 2064" },
  { when: "Eating", t: "Sit and drink in three breaths", en: "Drink sitting, with the right hand, in three breaths, breathing outside the cup.", ur: "Baith kar, daayen haath se, teen saans mein piyen, aur bartan ke bahar saans lein.", s: "Right hand: Muslim 2020 · sitting: Muslim 2024 · three breaths: Muslim 2028" },
  { when: "Eating", t: "Do not waste food", en: "Pick up a fallen morsel, clean it and eat it, and wipe the plate clean: you do not know where the barakah is.", ur: "Gira hua luqma saaf karke kha lein aur plate saaf karein: pata nahin barkat kis hisse mein hai.", s: "Muslim 2033" },
  { when: "Eating", t: "Eat together", en: "Eat together and mention Allah's name over your food: it will be blessed for you.", ur: "Mil kar khaayen aur Allah ka naam lein, khaane mein barkat hogi.", s: "Abu Dawud 3764 (hasan)" },
  { when: "Sleeping", t: "Wudu and the right side", en: "Make wudu before sleep and lie on your right side.", ur: "Sone se pehle wuzu karein aur daayen karwat lein.", s: "Bukhari 247" },
  { when: "Sleeping", t: "Never leave witr", en: "Witr is wajib in the Hanafi school: pray it after Isha. If you are sure to wake for tahajjud, you may pray it at the end of the night.", ur: "Hanafi mazhab mein witr wajib hai: Isha ke baad padhein. Tahajjud ke liye uthne ka yaqeen ho to raat ke aakhir mein bhi padh sakte hain.", s: "Muslim 755" },
  { when: "Sleeping", t: "Sleep early after Isha", en: "The Prophet ﷺ disliked sleeping before Isha and talking after it.", ur: "Nabi ﷺ Isha se pehle sona aur Isha ke baad baatein karna napasand karte the.", s: "Bukhari 568" },
  { when: "Masjid and prayer", t: "Miswak", en: "Use the miswak, especially before prayer and on waking.", ur: "Miswak karein, khaas kar namaz se pehle aur neend se uth kar.", s: "Bukhari 887, Muslim 255" },
  { when: "Masjid and prayer", t: "Start with the right", en: "The Prophet ﷺ loved to start with the right in wudu, combing his hair and putting on shoes, and in all his affairs.", ur: "Nabi ﷺ wuzu, kanghi karne, joota pehnne aur har kaam mein daayen se shuru karna pasand karte the.", s: "Bukhari 168" },
  { when: "Masjid and prayer", t: "Right foot into the masjid", en: "Anas said: it is from the sunnah to enter the masjid with the right foot and leave with the left.", ur: "Anas farmate hain: masjid mein daayan pair pehle rakhna aur nikalte waqt baayan pair pehle nikaalna sunnat hai.", s: "Hakim, al-Mustadrak (hasan) · Bukhari reports Ibn Umar did this" },
  { when: "Masjid and prayer", t: "Two rakat on entering the masjid", en: "When you enter the masjid, pray two rakat before you sit.", ur: "Masjid mein daakhil hon to baithne se pehle do rakat padhein.", s: "Bukhari 444" },
  { when: "Masjid and prayer", t: "12 sunnah rakat a day", en: "Whoever prays twelve sunnah rakat a day, Allah builds for him a house in Jannah.", ur: "Jo roz baarah rakat sunnat padhe, Allah us ke liye jannat mein ghar banata hai.", s: "Muslim 728, Tirmidhi 415" },
  { when: "Masjid and prayer", t: "Duha prayer", en: "Two rakat of Duha in the morning count as charity for every joint of your body.", ur: "Chaasht ki do rakat jism ke har jod ki taraf se sadqa hain.", s: "Muslim 720" },
  { when: "Masjid and prayer", t: "Walk to the masjid", en: "Every step to the masjid raises you a degree and wipes away a sin.", ur: "Masjid ki taraf har qadam par ek darja buland aur ek gunaah maaf hota hai.", s: "Muslim 666" },
  { when: "Friday", t: "Ghusl, perfume, best clothes", en: "On Friday take a bath, use perfume, wear your best clothes and go early.", ur: "Jumme ko ghusl karein, khushbu lagayen, achhe kapde pehnein aur jaldi jayen.", s: "Bukhari 880, 883" },
  { when: "Friday", t: "Much durood on Friday", en: "Send much durood on Friday: it is shown to the Prophet ﷺ.", ur: "Jumme ko zyada durood bhejein, woh Nabi ﷺ par pesh kiya jaata hai.", s: "Abu Dawud 1047 (sahih)" },
  { when: "People", t: "Salam first", en: "Give salam to those you know and those you do not. The one who starts the salam is closest to Allah.", ur: "Har kisi ko salaam karein, jaane anjaane. Pehle salaam karne wala Allah ke zyada qareeb hai.", s: "Bukhari 12 · Abu Dawud 5197" },
  { when: "People", t: "Smile", en: "Your smile in your brother's face is charity.", ur: "Apne bhai ke saamne muskurana bhi sadqa hai.", s: "Tirmidhi 1956" },
  { when: "People", t: "Shake hands", en: "Two Muslims who meet and shake hands are forgiven before they part.", ur: "Do musalmaan mil kar haath milayen to judaa hone se pehle maaf kar diye jaate hain.", s: "Abu Dawud 5212, Tirmidhi 2727" },
  { when: "People", t: "Good word or silence", en: "Whoever believes in Allah and the Last Day, let him speak good or stay silent.", ur: "Jo Allah aur aakhirat par imaan rakhta hai woh achhi baat kahe ya chup rahe.", s: "Bukhari 6018, Muslim 47" },
  { when: "People", t: "Do not get angry", en: "A man asked for advice and the Prophet ﷺ said again and again: do not get angry. When angry and standing, sit down; if it does not go, lie down.", ur: "Ghussa na karo. Ghussa aaye to baith jao, phir bhi na jaye to let jao.", s: "Bukhari 6116 · Abu Dawud 4782" },
  { when: "People", t: "Visit the sick", en: "Whoever visits a sick Muslim is in the gardens of Jannah until he returns.", ur: "Jo beemaar musalmaan ki iyaadat kare woh lautne tak jannat ke baagh mein rehta hai.", s: "Muslim 2568" },
  { when: "People", t: "Give gifts", en: "Give gifts to one another and you will love one another.", ur: "Ek doosre ko tohfe do, aapas mein mohabbat badhegi.", s: "Al-Adab al-Mufrad 594 (hasan)" },
  { when: "People", t: "Help at home", en: "At home the Prophet ﷺ served his family, and when the prayer came he went out to pray.", ur: "Nabi ﷺ ghar mein ghar walon ke kaam mein haath bataate, aur namaz ka waqt hota to namaz ke liye chale jaate.", s: "Bukhari 676" },
  { when: "People", t: "Kind to the young, respect to the old", en: "He is not of us who does not show mercy to our young and respect to our elders.", ur: "Jo chhoton par reham aur badon ki izzat na kare woh hum mein se nahin.", s: "Tirmidhi 1919 (sahih)" },
  { when: "Daily", t: "Remove harm from the road", en: "Removing something harmful from the road is a branch of faith.", ur: "Raaste se takleef deh cheez hatana imaan ka hissa hai.", s: "Muslim 35" },
  { when: "Daily", t: "Shoes: right on first, left off first", en: "Put on the right shoe first, and take off the left first.", ur: "Joota pehle daayan pehnein aur utaarte waqt pehle baayan.", s: "Bukhari 5855" },
  { when: "Daily", t: "Cover the mouth when yawning", en: "When you yawn, hold it back as much as you can and cover your mouth.", ur: "Jamaai aaye to jitna ho sake roken aur munh dhak lein.", s: "Muslim 2995" },
  { when: "Daily", t: "Keep clean: the fitrah", en: "Trim the moustache, cut the nails, and remove armpit and pubic hair: do not leave it more than forty days.", ur: "Moonchh chhoti, naakhun kaatna, bagal aur zer-e-naaf ke baal saaf karna: chaalees din se zyada na chhodein.", s: "Bukhari 5889 · Muslim 258" },
  { when: "Daily", t: "Fast Monday and Thursday", en: "Deeds are shown to Allah on Monday and Thursday, and the Prophet ﷺ liked to be fasting then.", ur: "Peer aur Jumeraat ko aamaal pesh hote hain, Nabi ﷺ in dinon roza rakhna pasand karte the.", s: "Tirmidhi 747 (hasan)" },
];
