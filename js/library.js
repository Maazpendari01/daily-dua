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
export const HIFZ = ["1", "112", "113", "114", "108", "103", "110", "109", "106", "111", "105", "107", "97", "102", "104", "95", "94", "99"].map((n) => POOL[n]);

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
