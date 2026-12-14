const STORAGE_KEY = "lifesync.data.v1";
const MOODS = [
  { id: "happy", label: "Happy", emoji: "😊" },
  { id: "normal", label: "Normal", emoji: "😐" },
  { id: "energetic", label: "Energetic", emoji: "⚡" },
  { id: "tired", label: "Tired", emoji: "😴" },
  { id: "lost", label: "Lost", emoji: "😕" },
  { id: "sad", label: "Sad", emoji: "😢" }
];
const PALETTES = [
  { id: "purple", label: "LifeSync", accent: "#2e004f", secondary: "#2c5e63" },
  { id: "ocean", label: "Ocean", accent: "#075985", secondary: "#0f766e" },
  { id: "forest", label: "Forest", accent: "#245b3d", secondary: "#53744a" },
  { id: "rose", label: "Rose", accent: "#8f3155", secondary: "#8a5948" },
  { id: "midnight", label: "Midnight", accent: "#303568", secondary: "#35666e" }
];
const UI_TEXT = {
  "Your daily companion": ["رفيقك اليومي", "Saaxiibkaaga maalinlaha ah"],
  "Small steps, every day": ["خطوات صغيرة، كل يوم", "Tallaabooyin yaryar, maalin kasta"],
  "Open navigation": ["فتح قائمة التنقل", "Fur liiska hagidda"],
  "Close navigation": ["إغلاق قائمة التنقل", "Xir liiska hagidda"],
  "Install LifeSync": ["تثبيت LifeSync", "Ku rakib LifeSync"],
  "Choose a date": ["اختر تاريخًا", "Dooro taariikh"],
  "Calendar": ["التقويم", "Jadwalka taariikhda"],
  "Days of the week": ["أيام الأسبوع", "Maalmaha toddobaadka"],
  "First day of week": ["أول يوم في الأسبوع", "Maalinta koowaad ee toddobaadka"],
  "Show Hijri": ["عرض التاريخ الهجري", "Muuji taariikhda Hijriga"],
  "View another day": ["عرض يوم آخر", "Eeg maalin kale"],
  "Back to today": ["العودة إلى اليوم", "Ku noqo maanta"],
  "This week": ["هذا الأسبوع", "Toddobaadkan"],
  "Starts": ["يبدأ", "Wuxuu bilaabmaa"],
  "Sunday": ["الأحد", "Axad"],
  "Monday": ["الاثنين", "Isniin"],
  "Saturday": ["السبت", "Sabti"],
  "YOUR SPACE": ["مساحتك", "GOOBTAADA"],
  "Dashboard": ["لوحة المعلومات", "Bogga guud"],
  "Daily Routine": ["الروتين اليومي", "Jadwalka maalinlaha ah"],
  "Tasks": ["المهام", "Hawlaha"],
  "Short-Term Goals": ["أهداف قصيرة المدى", "Yoolal muddo-gaaban"],
  "Long-Term Goals": ["أهداف طويلة المدى", "Yoolal muddo-dheer"],
  "Budgeting": ["الميزانية", "Miisaaniyadda"],
  "How You Feel Today": ["كيف تشعر اليوم", "Sida aad maanta dareemayso"],
  "Theme Color": ["لون السمة", "Midabka muuqaalka"],
  "Dark theme": ["السمة الداكنة", "Muuqaalka mugdiga ah"],
  "Use a darker appearance for low-light settings.": ["استخدم مظهرًا داكنًا للإضاءة المنخفضة.", "Isticmaal muuqaal mugdi ah marka iftiinku yar yahay."],
  "Settings": ["الإعدادات", "Dejimaha"],
  "Your data stays on this device.": ["تبقى بياناتك على هذا الجهاز.", "Xogtaadu waxay ku kaydsan tahay qalabkan."],
  "Set up your calendar and manage your local data.": ["اضبط التقويم وأدر بياناتك المحلية.", "Deji jadwalkaaga oo maamul xogtaada maxalliga ah."],
  "Choose an accent to make LifeSync feel like yours.": ["اختر لونًا مميزًا ليصبح LifeSync أقرب إلى ذوقك.", "Dooro midab kuu gaar ah si LifeSync kuugu ekaado."],
  "Preset palettes": ["لوحات الألوان الجاهزة", "Midabada diyaarsan"],
  "Custom accent": ["لون مخصص", "Midab gaar ah"],
  "LifeSync": ["LifeSync", "LifeSync"],
  "Ocean": ["المحيط", "Badweyn"],
  "Forest": ["الغابة", "Kaynta"],
  "Rose": ["وردي", "Casaan khafiif ah"],
  "Midnight": ["منتصف الليل", "Saqda dhexe"],
  "A snapshot of your routines, scheduled tasks, and milestones.": ["ملخص لروتينك ومهامك ومراحل أهدافك.", "Dulmar jadwalkaaga, hawlahaaga iyo marxaladaha yoolalkaaga."],
  "Completed": ["مكتمل", "La dhammeeyay"],
  "Not completed": ["غير مكتمل", "Aan la dhammeeyn"],
  "No completed items recorded.": ["لم يتم تسجيل عناصر مكتملة.", "Waxyaabo la dhammeeyay lama diiwaangelin."],
  "Everything tracked is complete.": ["اكتملت جميع العناصر المتابعة.", "Dhammaan waxyaabaha lala socday waa la dhammeeyay."],
  "No items were scheduled for this day.": ["لا توجد عناصر مجدولة لهذا اليوم.", "Maalintan wax hawlo ah looma qorshayn."],
  "Your progress": ["تقدمك", "Horumarkaaga"],
  "Progress period": ["فترة التقدم", "Muddada horumarka"],
  "Choose a month and year to review your progress.": ["اختر شهرًا وسنة لمراجعة تقدمك.", "Dooro bil iyo sannad si aad u eegto horumarkaaga."],
  "Monthly progress": ["التقدم الشهري", "Horumarka bisha"],
  "Yearly progress": ["التقدم السنوي", "Horumarka sannadka"],
  "Last 7 days": ["آخر ٧ أيام", "7-dii maalmood ee la soo dhaafay"],
  "Average completion": ["متوسط الإنجاز", "Celceliska dhammaystirka"],
  "Days with activity": ["أيام النشاط", "Maalmaha hawsha leh"],
  "Fully completed days": ["أيام مكتملة بالكامل", "Maalmaha si buuxda loo dhammaystiray"],
  "No tracked activity in the last 7 days.": ["لا توجد أنشطة مسجلة خلال الأيام السبعة الماضية.", "Ma jiraan hawlo lala socday 7-dii maalmood ee la soo dhaafay."],
  "No activity": ["لا يوجد نشاط", "Hawl ma jirto"],
  "Daily completion": ["الإنجاز اليومي", "Dhammaystirka maalinlaha ah"],
  "Average includes days with tracked activity only.": ["يشمل المتوسط الأيام التي تتضمن أنشطة مسجلة فقط.", "Celcelisku wuxuu ku koobanyahay maalmaha leh hawlo lala socdo."],
  "Install on mobile or desktop": ["التثبيت على الهاتف أو الكمبيوتر", "Ku rakib taleefanka ama kombiyuutarka"],
  "On iPhone or iPad, open LifeSync in Safari, tap Share, then Add to Home Screen.": ["على iPhone أو iPad، افتح LifeSync في Safari، واضغط على مشاركة، ثم إضافة إلى الشاشة الرئيسية.", "iPhone ama iPad, LifeSync ku fur Safari, taabo Share, ka dibna Add to Home Screen."],
  "On Android, use your browser menu and choose Install app or Add to Home screen.": ["على Android، افتح قائمة المتصفح واختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية.", "Android, ka fur liiska browser-ka oo dooro Install app ama Add to Home screen."],
  "On desktop, use the install icon in the address bar or your browser menu.": ["على الكمبيوتر، استخدم رمز التثبيت في شريط العنوان أو قائمة المتصفح.", "Kombiyuutarka, isticmaal astaanta rakibidda ee barta cinwaanka ama liiska browser-ka."],
  "Installation and offline use require HTTPS, except on localhost for testing. Opening index.html directly will not enable them.": ["يتطلب التثبيت والاستخدام دون اتصال HTTPS، باستثناء localhost للاختبار. فتح index.html مباشرة لا يفعّلهما.", "Rakibidda iyo isticmaalka offline waxay u baahan yihiin HTTPS, marka laga reebo localhost ee tijaabada. Furitaanka index.html toos uma suurtagelinayo."],
  "Full year": ["السنة كاملة", "Sannadka oo dhan"],
  "Period progress": ["التقدم خلال الفترة", "Horumarka muddada"],
  "Month": ["الشهر", "Bisha"],
  "Year": ["السنة", "Sannadka"],
  "Previous year": ["السنة السابقة", "Sannadkii hore"],
  "Next year": ["السنة التالية", "Sannadka xiga"],
  "January": ["يناير", "Jannaayo"],
  "February": ["فبراير", "Febraayo"],
  "March": ["مارس", "Maarso"],
  "April": ["أبريل", "Abriil"],
  "May": ["مايو", "Maajo"],
  "June": ["يونيو", "Juun"],
  "July": ["يوليو", "Luuliyo"],
  "August": ["أغسطس", "Agoosto"],
  "September": ["سبتمبر", "Sebteembar"],
  "October": ["أكتوبر", "Oktoobar"],
  "November": ["نوفمبر", "Nofeembar"],
  "December": ["ديسمبر", "Diseembar"],
  "Consistency tracker": ["متتبع الاستمرارية", "La-socodka joogtaynta"],
  "daily progress": ["التقدم اليومي", "horumarka maalinlaha ah"],
  "Routines": ["الروتين", "Jadwallada"],
  "Short goals": ["أهداف قصيرة", "Yoolal gaagaaban"],
  "Long goals": ["أهداف طويلة", "Yoolal dhaadheer"],
  "Your routines": ["روتينك", "Jadwalladaada"],
  "Your repeating habits": ["عاداتك المتكررة", "Caadooyinkaaga soo noqnoqda"],
  "Scheduled tasks": ["المهام المجدولة", "Hawlaha la qorsheeyay"],
  "Check off habits as you complete them.": ["ضع علامة على عاداتك عند إكمالها.", "Calaamadee caadooyinka markaad dhamayso."],
  "Tasks are counted on their scheduled date.": ["تُحتسب المهام في تاريخها المجدول.", "Hawlaha waxaa lagu xisaabiyaa taariikhda loo qorsheeyay."],
  "No tasks scheduled for this day.": ["لا توجد مهام مجدولة لهذا اليوم.", "Maalintan hawlo looma qorshayn."],
  "No routines added yet.": ["لم تتم إضافة روتين بعد.", "Weli jadwal lama darin."],
  "Build small habits you can return to every day.": ["أنشئ عادات صغيرة تلتزم بها كل يوم.", "Samee caadooyin yaryar oo aad maalin kasta ku celin karto."],
  "Keep track of things to do on a particular day.": ["تابع المهام المطلوب إنجازها في يوم محدد.", "La soco waxyaabaha ay tahay in la qabto maalin gaar ah."],
  "Turn near-term plans into small, trackable milestones.": ["حوّل خططك القريبة إلى مراحل صغيرة قابلة للمتابعة.", "Qorshayaasha dhow u beddel marxalado yaryar oo lala socon karo."],
  "Keep meaningful life and career goals moving forward.": ["واصل التقدم نحو أهدافك المهمة في الحياة والعمل.", "Hore ugu soco yoolalka muhiimka ah ee nolosha iyo shaqada."],
  "Add routine": ["إضافة روتين", "Ku dar jadwal"],
  "Add task": ["إضافة مهمة", "Ku dar hawl"],
  "＋ Add routine": ["＋ إضافة روتين", "＋ Ku dar jadwal"],
  "＋ Add task": ["＋ إضافة مهمة", "＋ Ku dar hawl"],
  "＋ Add goal": ["＋ إضافة هدف", "＋ Ku dar yool"],
  "Manage": ["إدارة", "Maamul"],
  "Edit": ["تعديل", "Wax ka beddel"],
  "Delete": ["حذف", "Tirtir"],
  "View another day": ["عرض يوم آخر", "Eeg maalin kale"],
  "Choose a custom accent color": ["اختر لونًا مميزًا مخصصًا", "Dooro midab gaar ah"],
  "This permanently removes all LifeSync data stored in this browser. Export a backup first if you may need it. Continue?": ["سيؤدي هذا إلى حذف جميع بيانات LifeSync المخزنة في هذا المتصفح نهائيًا. صدّر نسخة احتياطية أولًا إذا احتجت إليها. هل تريد المتابعة؟", "Tani waxay si joogto ah u tirtiraysaa dhammaan xogta LifeSync ee browser-kan. Marka hore dhoofi kayd haddii aad u baahan karto. Ma sii wadaysaa?"],
  "Import this backup and replace the data currently stored on this device?": ["هل تريد استيراد هذه النسخة الاحتياطية واستبدال البيانات المخزنة حاليًا على هذا الجهاز؟", "Ma soo dejinaysaa kaydkan oo ku beddelaysaa xogta hadda qalabkan ku kaydsan?"],
  "Delete this item? Its completion history will also be removed.": ["هل تريد حذف هذا العنصر؟ سيُحذف سجل إنجازه أيضًا.", "Ma tirtiraysaa shaygan? Taariikhda dhammaystirkiisana waa la tirtirayaa."],
  "Delete this goal and its milestones?": ["هل تريد حذف هذا الهدف ومراحله؟", "Ma tirtiraysaa yoolkan iyo marxaladihiisa?"],
  "Add goal": ["إضافة هدف", "Ku dar yool"],
  "Add a goal": ["إضافة هدف", "Ku dar yool"],
  "Edit goal": ["تعديل الهدف", "Wax ka beddel yoolka"],
  "Edit routine": ["تعديل الروتين", "Wax ka beddel jadwalka"],
  "Edit task": ["تعديل المهمة", "Wax ka beddel hawsha"],
  "Add routine": ["إضافة روتين", "Ku dar jadwal"],
  "Add task": ["إضافة مهمة", "Ku dar hawl"],
  "Add a routine": ["إضافة روتين", "Ku dar jadwal"],
  "Add a task": ["إضافة مهمة", "Ku dar hawl"],
  "Name": ["الاسم", "Magaca"],
  "Routine status": ["حالة الروتين", "Xaaladda jadwalka"],
  "Active": ["نشط", "Firfircoon"],
  "Paused": ["متوقف مؤقتًا", "Hakadsan"],
  "Due date": ["تاريخ الاستحقاق", "Taariikhda kama dambaysta ah"],
  "Save changes": ["حفظ التغييرات", "Kaydi isbeddellada"],
  "Cancel": ["إلغاء", "Jooji"],
  "Add a milestone": ["إضافة مرحلة", "Ku dar marxalad"],
  "First milestone": ["المرحلة الأولى", "Marxaladda koowaad"],
  "Add a milestone (optional)": ["إضافة مرحلة (اختياري)", "Ku dar marxalad (ikhtiyaari)"],
  "What would you like to accomplish?": ["ما الذي ترغب في إنجازه؟", "Maxaad jeclaan lahayd inaad gaarto?"],
  "e.g. Research the first steps": ["مثال: ابحث عن الخطوات الأولى", "tusaale: Baadh tallaabooyinka ugu horreeya"],
  "Optional": ["اختياري", "Ikhtiyaari"],
  "No target date": ["لا يوجد تاريخ مستهدف", "Taariikh bartilmaameed ma leh"],
  "milestones": ["مراحل", "marxalado"],
  "milestone": ["مرحلة", "marxalad"],
  "Add milestones to track progress.": ["أضف مراحل لمتابعة التقدم.", "Ku dar marxalado si aad ula socoto horumarka."],
  "Add a milestone": ["إضافة مرحلة", "Ku dar marxalad"],
  "Add": ["إضافة", "Ku dar"],
  "Monthly saving": ["ادخار شهري", "Kayd bille ah"],
  "Yearly saving": ["ادخار سنوي", "Kayd sannadle ah"],
  "Total income": ["إجمالي الدخل", "Wadarta dakhliga"],
  "Target savings amount": ["مبلغ الادخار المستهدف", "Qadarka kaydka la beegsanayo"],
  "Actual amount saved": ["مبلغ الادخار الفعلي", "Qadarka dhabta ah ee la kaydiyay"],
  "Target saving rate": ["نسبة الادخار المستهدفة", "Heerka kaydka la beegsanayo"],
  "Actual saving rate": ["نسبة الادخار الفعلية", "Heerka kaydka dhabta ah"],
  "Target amount": ["المبلغ المستهدف", "Qadarka la beegsanayo"],
  "Actual saved": ["المدخر الفعلي", "Kaydka dhabta ah"],
  "Income saved": ["الدخل المدخر", "Dakhliga la kaydiyay"],
  "Income not saved / spent": ["الدخل غير المدخر / المصروف", "Dakhliga aan la kaydin / la kharash gareeyay"],
  "A simple snapshot of your saving plan. All figures stay on your device.": ["ملخص بسيط لخطة ادخارك. تبقى جميع الأرقام على جهازك.", "Dulmar fudud oo qorshaha kaydkaaga ah. Dhammaan tirooyinku qalabkaaga ayay ku kaydsan yihiin."],
  "Check in with yourself. Your mood history is private and stored only on this device.": ["تفقّد حالتك. سجل مشاعرك خاص ومحفوظ على هذا الجهاز فقط.", "Iska war hay. Diiwaanka dareenkaagu waa gaar wuxuuna ku kaydsan yahay qalabkan oo keliya."],
  "How are you feeling today?": ["كيف تشعر اليوم؟", "Sidee ayaad maanta dareemaysaa?"],
  "Happy": ["سعيد", "Faraxsan"],
  "Normal": ["طبيعي", "Caadi"],
  "Energetic": ["نشيط", "Firfircoon"],
  "Tired": ["متعب", "Daalan"],
  "Lost": ["تائه", "Wareersan"],
  "Sad": ["حزين", "Murugaysan"],
  "Mood over time": ["المشاعر بمرور الوقت", "Dareenka muddo ka dib"],
  "Your patterns will appear as you check in.": ["ستظهر أنماطك عند تسجيل مشاعرك.", "Qaababka dareenkaagu waxay muuqan doonaan markaad is diiwaangeliso."],
  "check-ins recorded": ["تسجيلات للمشاعر", "diiwaanno dareen"],
  "Most frequent:": ["الأكثر تكرارًا:", "Kan ugu badan:"],
  "Target date": ["التاريخ المستهدف", "Taariikhda bartilmaameedka"],
  "a snapshot of your saving plan": ["ملخص لخطة ادخارك", "dulmar qorshaha kaydkaaga"],
  "First day of the week": ["أول يوم في الأسبوع", "Maalinta koowaad ee toddobaadka"],
  "Choose the first day shown in your weekly strip.": ["اختر أول يوم يظهر في شريط الأسبوع.", "Dooro maalinta koowaad ee ka muuqata toddobaadka."],
  "Default date display": ["عرض التاريخ الافتراضي", "Qaabka taariikhda caadiga ah"],
  "Show Gregorian dates with an optional Hijri date.": ["اعرض التاريخ الميلادي مع إمكانية عرض التاريخ الهجري.", "Muuji taariikhda Miilaadiga iyo ikhtiyaarka taariikhda Hijriga."],
  "Gregorian only": ["ميلادي فقط", "Miilaadi keliya"],
  "Gregorian + Hijri": ["ميلادي + هجري", "Miilaadi + Hijri"],
  "Language": ["اللغة", "Luqadda"],
  "Choose the language used throughout LifeSync.": ["اختر اللغة المستخدمة في LifeSync.", "Dooro luqadda laga isticmaalo LifeSync."],
  "Export backup": ["تصدير نسخة احتياطية", "Dhoofinta kaydka"],
  "Import backup": ["استيراد نسخة احتياطية", "Soo dejinta kaydka"],
  "Reset all local data": ["إعادة تعيين جميع البيانات المحلية", "Tirtir dhammaan xogta maxalliga ah"],
  "Privacy & offline use": ["الخصوصية والاستخدام دون اتصال", "Asturnaanta iyo isticmaalka offline"],
  "LifeSync has no account or external data service. Your routines, goals, budget, settings, and mood history are saved in this browser’s local storage. Data does not sync between devices; use Export and Import backup to move it.": ["لا يستخدم LifeSync حسابًا أو خدمة بيانات خارجية. تُحفظ بياناتك في مساحة التخزين المحلية لهذا المتصفح. لا تتزامن البيانات بين الأجهزة؛ استخدم تصدير واستيراد النسخة الاحتياطية لنقلها.", "LifeSync ma laha akoon ama adeeg xog dibadeed. Xogtaada waxaa lagu kaydiyaa browser-kan. Xogtu qalabka iskuma dhex-gasho; adeegso dhoofinta iyo soo dejinta kaydka si aad u wareejiso."],
  "Nothing here yet. Add your first routine to get started.": ["لا يوجد شيء هنا بعد. أضف روتينك الأول للبدء.", "Weli waxba halkan ma yaallaan. Ku dar jadwalkaaga koowaad si aad u bilowdo."],
  "Nothing here yet. Add your first task to get started.": ["لا يوجد شيء هنا بعد. أضف مهمتك الأولى للبدء.", "Weli waxba halkan ma yaallaan. Ku dar hawshaada koowaad si aad u bilowdo."],
  "No goals yet. Break a meaningful ambition into small, trackable milestones.": ["لا توجد أهداف بعد. قسّم طموحًا مهمًا إلى مراحل صغيرة قابلة للمتابعة.", "Weli yoolal ma jiraan. Himilo muhiim ah u qaybi marxalado yaryar oo lala socon karo."],
  "e.g. Morning stretch": ["مثال: تمارين التمدد صباحًا", "tusaale: Is kala bixi subaxdii"],
  "e.g. Pick up groceries": ["مثال: شراء مستلزمات البقالة", "tusaale: Soo iibso raashinka"],
  "View another day": ["عرض يوم آخر", "Eeg maalin kale"],
  "Delete this item? Its completion history will also be removed.": ["هل تريد حذف هذا العنصر؟ سيُحذف سجل إنجازه أيضًا.", "Ma tirtiraysaa shaygan? Taariikhda dhammaystirkiisana waa la tirtirayaa."],
  "Delete this goal and its milestones?": ["هل تريد حذف هذا الهدف ومراحله؟", "Ma tirtiraysaa yoolkan iyo marxaladihiisa?"],
  "Saved.": ["تم الحفظ.", "Waa la kaydiyay."],
  "Goal saved.": ["تم حفظ الهدف.", "Yoolka waa la kaydiyay."],
  "Goal name": ["اسم الهدف", "Magaca yoolka"],
  "Why it matters": ["لماذا هذا مهم؟", "Sababta uu muhiim u yahay"],
  "Saving period": ["فترة الادخار", "Muddada kaydka"],
  ". Tap another mood to update it.": ["اضغط على شعور آخر لتغييره.", "Taabo dareen kale si aad u beddesho."],
  "Your progress is saved on this device and available offline.": ["يُحفظ تقدمك على هذا الجهاز ومتاح دون اتصال.", "Horumarkaaga qalabkan ayaa lagu kaydiyaa, offline-na waa la heli karaa."],
  "Consistency tracker": ["متتبع الاستمرارية", "La-socodka joogtaynta"],
  "Set up your calendar and manage your local data.": ["اضبط التقويم وأدر بياناتك المحلية.", "Deji jadwalkaaga oo maamul xogtaada maxalliga ah."],
  "Milestone added.": ["تمت إضافة المرحلة.", "Marxaladda waa lagu daray."],
  "Item deleted.": ["تم حذف العنصر.", "Shayga waa la tirtiray."],
  "Goal deleted.": ["تم حذف الهدف.", "Yoolka waa la tirtiray."],
  "Backup exported.": ["تم تصدير النسخة الاحتياطية.", "Kaydka waa la dhoofiyay."],
  "Backup imported.": ["تم استيراد النسخة الاحتياطية.", "Kaydka waa la soo dejiyay."],
  "That file isn't valid JSON.": ["هذا الملف ليس بصيغة JSON صالحة.", "Faylkaasi ma aha JSON sax ah."],
  "Local data reset.": ["تمت إعادة تعيين البيانات المحلية.", "Xogtii maxalliga ahayd waa la tirtiray."],
  "Couldn't save changes. Check available device storage.": ["تعذر حفظ التغييرات. تحقق من مساحة التخزين المتاحة على الجهاز.", "Isbeddellada lama kaydin. Hubi booska kaydinta qalabka."],
  "Could not import backup.": ["تعذر استيراد النسخة الاحتياطية.", "Kaydka lama soo dejin karin."],
  "The selected file is not a valid LifeSync backup.": ["الملف المحدد ليس نسخة احتياطية صالحة من LifeSync.", "Faylka la doortay ma aha kayd LifeSync oo sax ah."],
  "Today’s check-in:": ["تسجيل اليوم:", "Diiwaanka maanta:"],
  "today": ["اليوم", "maanta"],
  "Edit": ["تعديل", "Wax ka beddel"],
  "Delete": ["حذف", "Tirtir"],
  "Settings": ["الإعدادات", "Dejimaha"],
  "Theme Color": ["لون السمة", "Midabka muuqaalka"]
};

let today = dateKey(new Date());
let state = loadState();
let activeView = "dashboard";
let selectedDate = today;
let editingId = null;
let deferredInstallPrompt = null;
let menuReturnFocus = null;
let modalReturnFocus = null;
let modalReturnDate = null;
let toastTimer;
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function setBudgetValue(field, value) {
  const amount = Number(value) || 0;
  state.budget[field] = amount;
  state.budget.periods[state.budget.mode][field] = amount;
  saveState();
}

function defaultState() {
  return {
    routines: [], tasks: [], shortGoals: [], longGoals: [], moods: {},
    budget: { income: 0, target: 0, saved: 0, mode: "monthly", periods: { monthly: { income: 0, target: 0, saved: 0 }, yearly: { income: 0, target: 0, saved: 0 } } },
    settings: {
      weekStartsOn: "0", showHijri: false, language: "en",
      progressYear: new Date().getFullYear(), progressMonth: new Date().getMonth() + 1,
      progressPeriodPinned: false
    }, theme: "purple", customTheme: null, themeMode: "light"
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return defaultState();
    const initial = defaultState();
    const savedBudget = saved.budget || initial.budget;
    const savedPeriods = savedBudget.periods || {};
    const activeValues = {
      income: Number(savedBudget.income) || 0,
      target: Number(savedBudget.target) || 0,
      saved: Number(savedBudget.saved) || 0
    };
    const budget = {
      ...initial.budget,
      ...savedBudget,
      periods: {
        monthly: { ...initial.budget.periods.monthly, ...(savedPeriods.monthly || (savedBudget.mode !== "yearly" ? activeValues : {})) },
        yearly: { ...initial.budget.periods.yearly, ...(savedPeriods.yearly || (savedBudget.mode === "yearly" ? activeValues : {})) }
      }
    };
    Object.assign(budget, budget.periods[budget.mode] || budget.periods.monthly);
    const savedSettings = saved.settings || {};
    const storedYear = Number(savedSettings.progressYear);
    const storedMonth = Number(savedSettings.progressMonth);
    const validPeriod = Number.isInteger(storedYear) && storedYear >= 1900 && storedYear <= 9999 &&
      Number.isInteger(storedMonth) && storedMonth >= 0 && storedMonth <= 12;
    const progressPeriodPinned = savedSettings.progressPeriodPinned === true && validPeriod;
    return {
      ...initial, ...saved,
      themeMode: saved.themeMode === "dark" ? "dark" : "light",
      routines: Array.isArray(saved.routines) ? saved.routines : [],
      tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
      shortGoals: Array.isArray(saved.shortGoals) ? saved.shortGoals : [],
      longGoals: Array.isArray(saved.longGoals) ? saved.longGoals : [],
      moods: saved.moods && typeof saved.moods === "object" ? saved.moods : {},
      budget,
      settings: {
        ...initial.settings,
        ...savedSettings,
        language: ["en", "ar", "so"].includes(savedSettings.language) ? savedSettings.language : "en",
        progressYear: progressPeriodPinned ? storedYear : initial.settings.progressYear,
        progressMonth: progressPeriodPinned ? storedMonth : initial.settings.progressMonth,
        progressPeriodPinned
      }
    };
  } catch (error) {
    console.error("Could not read LifeSync data from localStorage.", error);
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save LifeSync data to localStorage.", error);
    showToast("Couldn't save changes. Check available device storage.");
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function formatDate(key, options = { weekday: "long", year: "numeric", month: "long", day: "numeric" }) {
  const [year, month, day] = key.split("-").map(Number);
  if (state.settings.language === "so") {
    const date = new Date(year, month - 1, day, 12);
    const months = ["Jannaayo", "Febraayo", "Maarso", "Abriil", "Maajo", "Juun", "Luuliyo", "Agoosto", "Sebteembar", "Oktoobar", "Nofeembar", "Diseembar"];
    const weekdays = options.weekday === "short"
      ? ["Axd", "Isn", "Tal", "Arb", "Kha", "Jim", "Sab"]
      : ["Axad", "Isniin", "Talaado", "Arbaco", "Khamiis", "Jimco", "Sabti"];
    if (options.weekday && !options.day && !options.month) return weekdays[date.getDay()];
    const monthName = months[date.getMonth()];
    const dateText = options.year === "numeric"
      ? `${date.getDate()} ${monthName} ${date.getFullYear()}`
      : `${monthName} ${date.getDate()}`;
    return options.weekday ? `${weekdays[date.getDay()]}, ${dateText}` : dateText;
  }
  const locale = state.settings.language === "ar" ? "ar" : "en";
  return new Intl.DateTimeFormat(locale, options).format(new Date(year, month - 1, day, 12));
}

function translated(text) {
  const entry = UI_TEXT[text];
  if (!entry) return text;
  return state.settings.language === "ar" ? entry[0] : state.settings.language === "so" ? entry[1] : text;
}

function applyLanguage() {
  const language = ["en", "ar", "so"].includes(state.settings.language) ? state.settings.language : "en";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = language === "ar"
    ? "LifeSync — خطوات صغيرة، كل يوم"
    : language === "so" ? "LifeSync — Tallaabooyin yaryar, maalin kasta" : "LifeSync — Small steps, every day";

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest("[data-user-content]")) continue;
    const raw = originalTextNodes.get(node) || node.nodeValue;
    originalTextNodes.set(node, raw);
    const trimmed = raw.trim();
    if (!trimmed) continue;
    let result = translated(trimmed);
    if (result === trimmed) {
      const prefixes = {
        "Completion for ": ["نسبة الإنجاز في ", "Dhammaystirka "],
        "Overall daily progress ": ["نسبة التقدم اليومي ", "Horumarka maalinlaha ah "],
        "Target: ": ["الهدف: ", "Bartilmaameed: "],
        "Most frequent: ": ["الأكثر تكرارًا: ", "Kan ugu badan: "],
        "Today’s check-in: ": ["تسجيل اليوم: ", "Diiwaanka maanta: "],
        " · Paused": [" · متوقف مؤقتًا", " · Hakadsan"],
        "Completed (": ["مكتمل (", "La dhammeeyay ("],
        "Not completed (": ["غير مكتمل (", "Aan la dhammeeyn ("]
      };
      for (const [prefix, values] of Object.entries(prefixes)) {
        if (trimmed.startsWith(prefix)) {
          result = `${state.settings.language === "ar" ? values[0] : state.settings.language === "so" ? values[1] : prefix}${trimmed.slice(prefix.length)}`;
          break;
        }
      }
      const counts = trimmed.match(/^(\d+) completed out of (\d+) tracked items?$/);
      if (counts && state.settings.language !== "en") {
        result = state.settings.language === "ar"
          ? `${counts[1]} مكتمل من أصل ${counts[2]} عنصرًا تتم متابعته`
          : `${counts[1]} la dhammeeyay oo ka mid ah ${counts[2]} shay oo lala socdo`;
      }
      const milestones = trimmed.match(/^(\d+)\/(\d+) milestones · (\d+)%$/);
      if (milestones && state.settings.language !== "en") {
        result = state.settings.language === "ar"
          ? `${milestones[1]} من ${milestones[2]} مراحل · ${milestones[3]}٪`
          : `${milestones[1]}/${milestones[2]} marxaladood · ${milestones[3]}%`;
      }
      const checkIns = trimmed.match(/^(\d+) check-ins recorded$/);
      if (checkIns && state.settings.language !== "en") {
        result = state.settings.language === "ar"
          ? `${checkIns[1]} تسجيلات للمشاعر`
          : `${checkIns[1]} diiwaanno dareen`;
      }
    }
    node.nodeValue = raw.replace(trimmed, result);
  }

  document.querySelectorAll("[aria-label], [placeholder], [title]").forEach(element => {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = {};
      originalAttributes.set(element, originals);
    }
    for (const attribute of ["aria-label", "placeholder", "title"]) {
      const current = element.getAttribute(attribute);
      if (current && originals[attribute] === undefined) originals[attribute] = current;
      const value = originals[attribute];
      if (!value) continue;
      let result = translated(value);
      if (/^Edit /.test(value)) result = `${translated("Edit")} ${value.slice(5)}`;
      if (/^Delete /.test(value)) result = `${translated("Delete")} ${value.slice(7)}`;
      const progressLabel = value.match(/^Overall daily progress (\d+)%$/);
      if (progressLabel && state.settings.language !== "en") {
        result = state.settings.language === "ar"
          ? `نسبة التقدم اليومي ${progressLabel[1]}٪`
          : `Horumarka maalinlaha ah ${progressLabel[1]}%`;
      }
      const overallLabel = value.match(/^Overall progress (\d+)%$/);
      if (overallLabel && state.settings.language !== "en") {
        result = state.settings.language === "ar"
          ? `إجمالي التقدم ${overallLabel[1]}٪`
          : `Wadarta horumarka ${overallLabel[1]}%`;
      }
      if (/^Choose a custom accent color$/.test(value)) {
        result = state.settings.language === "ar" ? "اختر لونًا مميزًا مخصصًا" : state.settings.language === "so" ? "Dooro midab gaar ah" : value;
      }
      if (value.includes(", today")) {
        result = value.replace(", today", state.settings.language === "ar" ? "، اليوم" : state.settings.language === "so" ? ", maanta" : ", today");
      }
      element.setAttribute(attribute, result);
    }
  });
}

function applyTheme() {
  const palette = PALETTES.find(item => item.id === state.theme) || PALETTES[0];
  const accent = state.customTheme || palette.accent;
  const dark = state.themeMode === "dark";
  const visibleAccent = dark ? lightenHex(accent, .62) : accent;
  const visibleSecondary = dark ? lightenHex(palette.secondary, .45) : palette.secondary;
  document.documentElement.dataset.themeMode = dark ? "dark" : "light";
  document.documentElement.style.setProperty("--accent", visibleAccent);
  document.documentElement.style.setProperty("--accent-strong", accent);
  document.documentElement.style.setProperty("--accent-rgb", hexToRgb(visibleAccent).join(", "));
  document.documentElement.style.setProperty("--accent-strong-rgb", hexToRgb(accent).join(", "));
  document.documentElement.style.setProperty("--secondary", visibleSecondary);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#15121a" : accent;
}

function lightenHex(hex, amount) {
  const rgb = hexToRgb(hex).map(value => Math.round(value + (255 - value) * amount));
  return `#${rgb.map(value => value.toString(16).padStart(2, "0")).join("")}`;
}

function hexToRgb(hex) {
  const normalized = /^#[\da-f]{6}$/i.test(hex) ? hex : "#2e004f";
  return [1, 3, 5].map(offset => parseInt(normalized.slice(offset, offset + 2), 16));
}

function isDone(item, key) {
  return Array.isArray(item.doneDates) && item.doneDates.includes(key);
}

function setDone(item, key, done) {
  item.doneDates = Array.isArray(item.doneDates) ? item.doneDates : [];
  item.doneDates = done ? [...new Set([...item.doneDates, key])] : item.doneDates.filter(date => date !== key);
}

function dayTasks(key) {
  return state.tasks.filter(task => task.date === key);
}

function getGoals(kind) {
  return state[kind].flatMap(goal => (goal.milestones || []).map(milestone => ({
    ...milestone,
    title: `${goal.title}: ${milestone.title}`,
    createdDate: milestone.createdDate || goal.createdDate || today
  })));
}

function dayItems(key) {
  const routines = state.routines.filter(item => item.active !== false && (item.createdDate || today) <= key).map(item => ({ ...item, category: "Routine" }));
  const tasks = dayTasks(key).map(item => ({ ...item, category: "Task" }));
  const milestones = [...getGoals("shortGoals"), ...getGoals("longGoals")]
    .filter(item => item.createdDate <= key)
    .map(item => ({ ...item, category: "Milestone" }));
  return [...routines, ...tasks, ...milestones];
}

function completionFor(items, key) {
  if (!items.length) return 0;
  return Math.round(items.filter(item => isDone(item, key)).length / items.length * 100);
}

function getWeekDates(anchorKey) {
  const [year, month, day] = anchorKey.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  const start = Number(state.settings.weekStartsOn) || 0;
  date.setDate(date.getDate() - ((date.getDay() - start + 7) % 7));
  return Array.from({ length: 7 }, (_, index) => {
    const next = new Date(date);
    next.setDate(date.getDate() + index);
    return dateKey(next);
  });
}

function renderCalendar() {
  document.getElementById("today-date").textContent = formatDate(selectedDate);
  const hijri = document.getElementById("hijri-date");
  hijri.classList.toggle("hidden", !state.settings.showHijri);
  if (state.settings.showHijri) {
    const [year, month, day] = selectedDate.split("-").map(Number);
    const locale = { en: "en", ar: "ar", so: "so" }[state.settings.language] || "en";
    const options = {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    };
    const date = new Date(year, month - 1, day, 12);
    if (locale === "so") {
      const parts = Object.fromEntries(new Intl.DateTimeFormat("en-u-ca-islamic", options).formatToParts(date).map(part => [part.type, part.value]));
      const somaliMonths = {
        Muharram: "Muxarram", Safar: "Safar", "Rabiʻ I": "Rabiicul Awal", "Rabiʻ II": "Rabiicul Aakhir",
        "Jumada I": "Jamaadul Awal", "Jumada II": "Jamaadul Aakhir", Rajab: "Rajab", "Shaʻban": "Shacbaan",
        Ramadan: "Ramadaan", Shawwal: "Shawwaal", "Dhuʻl-Qiʻdah": "Dul-Qacda", "Dhuʻl-Hijjah": "Dul-Xijjah"
      };
      const weekday = ["Axad", "Isniin", "Talaado", "Arbaco", "Khamiis", "Jimco", "Sabti"][date.getDay()];
      hijri.textContent = `${weekday}, ${parts.day} ${somaliMonths[parts.month] || parts.month} ${parts.year} Hijri`;
    } else {
      hijri.textContent = new Intl.DateTimeFormat(`${locale}-u-ca-islamic`, options).format(date);
    }
  }
  document.getElementById("hijri-toggle").checked = Boolean(state.settings.showHijri);
  document.getElementById("week-start").value = state.settings.weekStartsOn;
  document.getElementById("date-picker").value = selectedDate;
  document.getElementById("week-strip").innerHTML = getWeekDates(selectedDate).map(key => {
    const [year, month, day] = key.split("-").map(Number);
    const date = new Date(year, month - 1, day, 12);
    const name = formatDate(key, { weekday: "short" });
    const done = dayItems(key).filter(item => isDone(item, key)).length;
    return `<button type="button" class="day-chip${key === selectedDate ? " selected" : ""}${key === today ? " today" : ""}" data-action="select-day" data-date="${key}" aria-label="${escapeHTML(formatDate(key))}${key === today ? ", today" : ""}">
      <span class="day-name">${escapeHTML(name)}</span><span class="day-number">${day}</span><span class="day-count">${done ? `${done} done` : " "}</span></button>`;
  }).join("");
}

function categoryProgress(list, key, predicate = () => true) {
  const items = list.filter(predicate);
  return { percent: completionFor(items, key), done: items.filter(item => isDone(item, key)).length, total: items.length };
}

function goalProgress(kind, key) {
  const items = getGoals(kind).filter(item => item.createdDate <= key);
  return { percent: completionFor(items, key), done: items.filter(item => isDone(item, key)).length, total: items.length };
}

function progressData(key) {
  return [
    { label: "Routines", ...categoryProgress(state.routines, key, item => item.active !== false) },
    { label: "Tasks", ...categoryProgress(state.tasks, key, item => item.date === key) },
    { label: "Short goals", ...goalProgress("shortGoals", key) },
    { label: "Long goals", ...goalProgress("longGoals", key) }
  ];
}

function progressMonthNames() {
  const english = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return english;
}

function progressMonthShortNames() {
  if (state.settings.language === "ar") return ["ينا", "فبر", "مار", "أبر", "مايو", "يون", "يول", "أغس", "سبت", "أكت", "نوف", "ديس"];
  if (state.settings.language === "so") return ["Jan", "Feb", "Mar", "Abr", "Maa", "Juun", "Luu", "Ago", "Seb", "Okt", "Nof", "Dis"];
  return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
}

function renderPeriodControls() {
  const yearDisplay = document.getElementById("progress-year");
  const monthSelect = document.getElementById("progress-month");
  if (!yearDisplay || !monthSelect) return;
  const year = Number(state.settings.progressYear);
  yearDisplay.textContent = String(year);
  const yearButtons = document.querySelectorAll(".year-stepper button");
  yearButtons[0].disabled = year <= 1900;
  yearButtons[1].disabled = year >= 9999;
  monthSelect.innerHTML = `<option value="0">${escapeHTML(translated("Full year"))}</option>${progressMonthShortNames().map((name, index) => `<option value="${index + 1}">${escapeHTML(name)}</option>`).join("")}`;
  monthSelect.value = String(state.settings.progressMonth);
}

function updateProgressPeriodPin() {
  const now = new Date();
  state.settings.progressPeriodPinned = Number(state.settings.progressYear) !== now.getFullYear() ||
    Number(state.settings.progressMonth) !== now.getMonth() + 1;
}

function syncRealDate() {
  const now = new Date();
  const nextToday = dateKey(now);
  if (nextToday === today) return;
  const previousToday = today;
  today = nextToday;
  if (selectedDate === previousToday) selectedDate = nextToday;
  if (!state.settings.progressPeriodPinned) {
    state.settings.progressYear = now.getFullYear();
    state.settings.progressMonth = now.getMonth() + 1;
  }
  saveState();
  renderView();
}

function progressDataForPeriod() {
  const year = Number(state.settings.progressYear);
  const month = Number(state.settings.progressMonth);
  const firstMonth = month || 1;
  const lastMonth = month || 12;
  const start = `${year}-${String(firstMonth).padStart(2, "0")}-01`;
  const periodEnd = dateKey(new Date(year, lastMonth, 0, 12));
  const cutoff = periodEnd > today ? today : periodEnd;
  const dates = [];
  if (start <= cutoff) {
    const cursor = new Date(year, firstMonth - 1, 1, 12);
    const [endYear, endMonth, endDay] = cutoff.split("-").map(Number);
    const end = new Date(endYear, endMonth - 1, endDay, 12);
    while (cursor <= end) {
      dates.push(dateKey(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
  }
  const routines = state.routines.filter(item => item.active !== false);
  const tasks = state.tasks.filter(item => item.date >= start && item.date <= cutoff);
  const milestones = [...getGoals("shortGoals"), ...getGoals("longGoals")].filter(item => {
    const createdInPeriod = item.createdDate >= start && item.createdDate <= cutoff;
    const completedInPeriod = (item.doneDates || []).some(key => key >= start && key <= cutoff);
    return createdInPeriod || completedInPeriod;
  });
  const routineTotal = routines.reduce((sum, item) => sum + dates.filter(key => (item.createdDate || "0000-01-01") <= key).length, 0);
  const routineDone = routines.reduce((sum, item) => sum + dates.filter(key => (item.createdDate || "0000-01-01") <= key && isDone(item, key)).length, 0);
  const taskDone = tasks.filter(item => isDone(item, item.date)).length;
  const rows = [
    { label: "Routines", done: routineDone, total: routineTotal },
    { label: "Tasks", done: taskDone, total: tasks.length },
    { label: "Short goals", done: 0, total: 0 },
    { label: "Long goals", done: 0, total: 0 }
  ];
  const shortMilestones = getGoals("shortGoals").filter(item => milestones.some(record => record.id === item.id));
  const longMilestones = getGoals("longGoals").filter(item => milestones.some(record => record.id === item.id));
  rows[2] = { label: "Short goals", done: shortMilestones.filter(item => (item.doneDates || []).some(key => key >= start && key <= cutoff)).length, total: shortMilestones.length };
  rows[3] = { label: "Long goals", done: longMilestones.filter(item => (item.doneDates || []).some(key => key >= start && key <= cutoff)).length, total: longMilestones.length };
  return rows.map(row => ({ ...row, percent: row.total ? Math.round(row.done / row.total * 100) : 0 }));
}

function renderWeeklyInsights() {
  const [year, month, day] = today.split("-").map(Number);
  const end = new Date(year, month - 1, day, 12);
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(end);
    date.setDate(end.getDate() - (6 - index));
    const key = dateKey(date);
    const items = dayItems(key);
    const done = items.filter(item => isDone(item, key)).length;
    return {
      key,
      label: formatDate(key, { weekday: "short" }),
      total: items.length,
      percent: items.length ? Math.round(done / items.length * 100) : 0
    };
  });
  const trackedDays = days.filter(day => day.total > 0);
  const average = trackedDays.length
    ? Math.round(trackedDays.reduce((sum, day) => sum + day.percent, 0) / trackedDays.length)
    : 0;
  const fullyCompleted = trackedDays.filter(day => day.percent === 100).length;
  return `<section class="card insight-card">
    <div class="card-heading"><div><h2 class="section-title">Last 7 days</h2><p>Daily completion</p><p class="insight-method-note">Average includes days with tracked activity only.</p></div></div>
    ${trackedDays.length ? `<div class="insight-stats">
      <div class="insight-stat"><span>Average completion</span><strong>${average}%</strong></div>
      <div class="insight-stat"><span>Days with activity</span><strong>${trackedDays.length}/7</strong></div>
      <div class="insight-stat"><span>Fully completed days</span><strong>${fullyCompleted}/${trackedDays.length}</strong></div>
    </div><div class="insight-chart" role="list" aria-label="Daily completion">${days.map(day => `
      <div class="insight-day${day.total ? "" : " no-activity"}" role="listitem">
        <span>${escapeHTML(day.label)}</span><div class="bar-track" role="img" aria-label="${escapeHTML(formatDate(day.key))}: ${day.total ? `${day.percent}%` : translated("No activity")}"><div class="bar-fill" style="width:${day.percent}%"></div></div>
        <strong>${day.total ? `${day.percent}%` : "—"}</strong>
      </div>`).join("")}</div>` : `<p class="empty-state">No tracked activity in the last 7 days.</p>`}
  </section>`;
}

function renderDashboard() {
  const data = progressDataForPeriod();
  const done = data.reduce((sum, item) => sum + item.done, 0);
  const total = data.reduce((sum, item) => sum + item.total, 0);
  const percent = total ? Math.round(done / total * 100) : 0;
  const selectedMonth = Number(state.settings.progressMonth) === 0
    ? "Full year"
    : progressMonthNames()[Number(state.settings.progressMonth) - 1];
  const periodLabel = Number(state.settings.progressMonth) === 0 ? "Yearly progress" : "Monthly progress";
  const routines = state.routines.filter(item => item.active !== false);
  const tasks = dayTasks(selectedDate);
  document.getElementById("dashboard-view").innerHTML = `
    <div class="period-caption"><strong>${periodLabel}</strong><span><span>${escapeHTML(selectedMonth)}</span> <bdi>${state.settings.progressYear}</bdi></span></div>
    <section class="card progress-card">
      <div class="progress-ring-wrap"><div class="progress-ring" style="--progress:${percent}" role="img" aria-label="Overall progress ${percent}%">
        <div class="progress-ring-content"><span class="progress-number">${percent}%</span><span class="progress-caption">Period progress</span></div>
      </div><span class="progress-ring-label">Consistency tracker</span></div>
      <div><div class="card-heading"><div><h2 class="section-title">Your progress</h2><p><span>${escapeHTML(selectedMonth)}</span> <bdi>${state.settings.progressYear}</bdi></p></div></div>
        <div class="breakdown">${data.map(item => `<div class="breakdown-row"><span class="breakdown-label">${item.label}</span><div class="bar-track"><div class="bar-fill" style="width:${item.percent}%"></div></div><span class="breakdown-value">${item.percent}%</span></div>`).join("")}</div>
      </div>
    </section>
    ${renderWeeklyInsights()}
    <div class="dashboard-columns">${dashboardListCard("Daily Routine", "routines", routines, selectedDate, "Your repeating habits")}${dashboardListCard("Tasks", "tasks", tasks, selectedDate, formatDate(selectedDate, { month: "short", day: "numeric" }))}</div>
    <div class="offline-note"><span class="offline-dot"></span> Your progress is saved on this device and available offline.</div>`;
}

function dashboardListCard(title, view, items, key, subtitle) {
  return `<section class="card"><div class="card-heading"><div><h2>${title}</h2><p>${escapeHTML(subtitle)}</p></div><button class="small-link" type="button" data-view="${view}">Manage</button></div>
    <div class="item-list">${items.length ? items.slice(0, 5).map(item => `<div class="check-item${isDone(item, key) ? " done" : ""}">
      <input type="checkbox" id="dash-${view}-${escapeHTML(item.id)}" data-action="toggle-item" data-kind="${view}" data-id="${escapeHTML(item.id)}" data-date="${key}" ${isDone(item, key) ? "checked" : ""}>
      <label for="dash-${view}-${escapeHTML(item.id)}"><span data-user-content>${escapeHTML(item.title)}</span></label></div>`).join("") : `<div class="empty-state">${view === "tasks" ? "No tasks scheduled for this day." : "No routines added yet."}</div>`}</div></section>`;
}

function renderListView(kind, title, description, items) {
  const isRoutine = kind === "routines";
  const isTask = kind === "tasks";
  const editing = editingId ? items.find(item => item.id === editingId) : null;
  const form = `<section class="card form-card ${editing ? "" : "hidden"}" id="item-form-card">
    <h3 class="section-title">${editing ? "Edit" : "Add"} ${isRoutine ? "routine" : "task"}</h3>
    <form id="item-form"><div class="form-grid">
      <label class="field full">Name<input name="title" maxlength="100" required value="${escapeHTML(editing?.title || "")}" placeholder="${isRoutine ? "e.g. Morning stretch" : "e.g. Pick up groceries"}"></label>
      ${isRoutine ? `<label class="field"><span>Routine status</span><select name="active"><option value="true" ${editing?.active !== false ? "selected" : ""}>Active</option><option value="false" ${editing?.active === false ? "selected" : ""}>Paused</option></select></label>` : `<label class="field">Due date<input name="date" type="date" required value="${escapeHTML(editing?.date || selectedDate)}"></label>`}
    </div><div class="form-actions"><button class="secondary-button" type="button" data-action="cancel-edit">Cancel</button><button class="primary-button" type="submit">${editing ? "Save changes" : `Add ${isRoutine ? "routine" : "task"}`}</button></div></form></section>`;
  return `<div class="view-heading"><div><h2>${title}</h2><p>${description}</p></div><button class="primary-button" type="button" data-action="new-item">＋ Add ${isRoutine ? "routine" : "task"}</button></div>${form}
    <section class="card"><div class="card-heading"><div><h2>${isRoutine ? "Your routines" : "Scheduled tasks"}</h2><p>${isRoutine ? "Check off habits as you complete them." : "Tasks are counted on their scheduled date."}</p></div></div>
    <div class="item-list">${items.length ? items.slice().sort((a,b) => (a.date || "").localeCompare(b.date || "")).map(item => {
      const checked = isDone(item, selectedDate);
      return `<div class="check-item${checked ? " done" : ""}"><input type="checkbox" id="item-${escapeHTML(item.id)}" data-action="toggle-item" data-kind="${kind}" data-id="${escapeHTML(item.id)}" data-date="${selectedDate}" ${checked ? "checked" : ""} ${isRoutine && item.active === false ? "disabled" : ""}>
        <label for="item-${escapeHTML(item.id)}"><span data-user-content>${escapeHTML(item.title)}</span>${isTask ? `<small class="goal-meta"> · ${escapeHTML(formatDate(item.date, { month: "short", day: "numeric", year: "numeric" }))}</small>` : item.active === false ? `<small class="goal-meta"> · Paused</small>` : ""}</label>
        <div class="goal-actions"><button type="button" data-action="edit-item" data-kind="${kind}" data-id="${escapeHTML(item.id)}" aria-label="Edit ${escapeHTML(item.title)}">Edit</button><button type="button" data-action="delete-item" data-kind="${kind}" data-id="${escapeHTML(item.id)}" aria-label="Delete ${escapeHTML(item.title)}">Delete</button></div></div>`;
    }).join("") : `<p class="empty-state">Nothing here yet. Add your first ${isRoutine ? "routine" : "task"} to get started.</p>`}</div></section>`;
}

function renderGoals(kind, title, description) {
  const items = state[kind];
  const editing = editingId ? items.find(item => item.id === editingId) : null;
  const form = `<section class="card form-card ${editing ? "" : "hidden"}" id="goal-form-card"><h3 class="section-title">${editing ? "Edit goal" : "Add a goal"}</h3>
    <form id="goal-form"><div class="form-grid">
      <label class="field full">Goal name<input name="title" maxlength="120" required value="${escapeHTML(editing?.title || "")}" placeholder="What would you like to accomplish?"></label>
      <label class="field">Target date<input name="targetDate" type="date" value="${escapeHTML(editing?.targetDate || "")}"></label>
      <label class="field">Why it matters<input name="reason" maxlength="180" value="${escapeHTML(editing?.reason || "")}" placeholder="Optional"></label>
      <label class="field full">First milestone<input name="milestone" maxlength="100" placeholder="${editing ? "Add a milestone (optional)" : "e.g. Research the first steps"}"></label>
    </div><div class="form-actions"><button class="secondary-button" type="button" data-action="cancel-edit">Cancel</button><button class="primary-button" type="submit">${editing ? "Save changes" : "Add goal"}</button></div></form></section>`;
  const cards = items.map(goal => {
    const milestones = goal.milestones || [];
    const count = milestones.filter(m => isDone(m, selectedDate)).length;
    const percent = milestones.length ? Math.round(count / milestones.length * 100) : 0;
    return `<article class="card goal-card"><div class="goal-top"><div><h3 data-user-content>${escapeHTML(goal.title)}</h3><p class="goal-meta">${goal.targetDate ? `Target: ${escapeHTML(formatDate(goal.targetDate, { month: "short", day: "numeric", year: "numeric" }))}` : "No target date"}${goal.reason ? ` · <span data-user-content>${escapeHTML(goal.reason)}</span>` : ""}</p></div>
      <div class="goal-actions"><button type="button" data-action="edit-goal" data-kind="${kind}" data-id="${escapeHTML(goal.id)}">Edit</button><button type="button" data-action="delete-goal" data-kind="${kind}" data-id="${escapeHTML(goal.id)}">Delete</button></div></div>
      <div class="goal-progress"><div class="bar-track"><div class="bar-fill" style="width:${percent}%"></div></div><small>${count}/${milestones.length} milestones · ${percent}%</small></div>
      <div class="milestone-list">${milestones.map(m => `<label class="milestone-row${isDone(m, selectedDate) ? " done" : ""}"><input type="checkbox" data-action="toggle-milestone" data-kind="${kind}" data-goal="${escapeHTML(goal.id)}" data-id="${escapeHTML(m.id)}" data-date="${selectedDate}" ${isDone(m, selectedDate) ? "checked" : ""}><span data-user-content>${escapeHTML(m.title)}</span></label>`).join("")}${milestones.length ? "" : `<span class="empty-state">Add milestones to track progress.</span>`}</div>
      <form class="inline-add" data-form="milestone" data-kind="${kind}" data-goal="${escapeHTML(goal.id)}"><input name="milestone" maxlength="100" required placeholder="Add a milestone"><button class="secondary-button" type="submit">Add</button></form></article>`;
  }).join("");
  return `<div class="view-heading"><div><h2>${title}</h2><p>${description}</p></div><button class="primary-button" type="button" data-action="new-goal">＋ Add goal</button></div>${form}<div>${cards || `<section class="card empty-state">No goals yet. Break a meaningful ambition into small, trackable milestones.</section>`}</div>`;
}

function renderBudget() {
  const budget = state.budget;
  const values = budget.periods?.[budget.mode] || budget;
  const income = Math.max(0, Number(values.income) || 0);
  const target = Math.max(0, Number(values.target) || 0);
  const saved = Math.max(0, Number(values.saved) || 0);
  const targetPct = income ? Math.min(100, target / income * 100) : 0;
  const savedPct = income ? Math.min(100, saved / income * 100) : 0;
  const spentPct = Math.max(0, 100 - savedPct);
  const locale = { en: "en", ar: "ar", so: "so" }[state.settings.language] || "en";
  const currency = amount => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(amount);
  return `<div class="view-heading"><div><h2>Budgeting</h2><p>A simple snapshot of your saving plan. All figures stay on your device.</p></div></div>
    <section class="card"><div class="mode-switch" role="group" aria-label="Saving period">
      <button type="button" data-action="budget-mode" data-mode="monthly" class="${budget.mode === "monthly" ? "active" : ""}">Monthly saving</button><button type="button" data-action="budget-mode" data-mode="yearly" class="${budget.mode === "yearly" ? "active" : ""}">Yearly saving</button></div>
      <div class="budget-fields"><label class="field">Total income<input type="number" min="0" step="0.01" data-budget="income" value="${escapeHTML(values.income)}" placeholder="0.00"></label>
      <label class="field">Target savings amount<input type="number" min="0" step="0.01" data-budget="target" value="${escapeHTML(values.target)}" placeholder="0.00"></label>
      <label class="field">Actual amount saved<input type="number" min="0" step="0.01" data-budget="saved" value="${escapeHTML(values.saved)}" placeholder="0.00"></label></div>
      <div class="budget-stats"><div class="stat-tile"><span>Target saving rate</span><strong>${targetPct.toFixed(1)}%</strong></div><div class="stat-tile"><span>Actual saving rate</span><strong>${savedPct.toFixed(1)}%</strong></div>
        <div class="stat-tile"><span>Target amount</span><strong>${currency(target)}</strong></div><div class="stat-tile"><span>Actual saved</span><strong>${currency(saved)}</strong></div></div>
      <div class="budget-bars"><div class="budget-bar saved"><div class="budget-bar-head"><span>Income saved</span><strong>${savedPct.toFixed(1)}%</strong></div><div class="bar-track"><div class="bar-fill" style="width:${savedPct}%"></div></div></div>
      <div class="budget-bar spent"><div class="budget-bar-head"><span>Income not saved / spent</span><strong>${spentPct.toFixed(1)}%</strong></div><div class="bar-track"><div class="bar-fill" style="width:${spentPct}%"></div></div></div></div>
    </section>`;
}

function renderMood() {
  const chosen = state.moods[today];
  const counts = Object.fromEntries(MOODS.map(mood => [mood.id, 0]));
  Object.values(state.moods).forEach(id => { if (counts[id] !== undefined) counts[id] += 1; });
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  const top = total ? MOODS.reduce((best, mood) => counts[mood.id] > counts[best.id] ? mood : best, MOODS[0]) : null;
  return `<div class="view-heading"><div><h2>How You Feel Today</h2><p>Check in with yourself. Your mood history is private and stored only on this device.</p></div></div>
    <section class="card"><h3 class="section-title">How are you feeling today?</h3><p class="section-subtitle">${escapeHTML(formatDate(today))}</p>
      <div class="mood-grid">${MOODS.map(mood => `<button type="button" class="mood-option${chosen === mood.id ? " selected" : ""}" data-action="set-mood" data-mood="${mood.id}" aria-pressed="${chosen === mood.id}"><span class="emoji" aria-hidden="true">${mood.emoji}</span><span>${mood.label}</span></button>`).join("")}</div>
      ${chosen ? `<p class="section-subtitle">Today’s check-in: <strong>${MOODS.find(m => m.id === chosen)?.emoji} ${escapeHTML(MOODS.find(m => m.id === chosen)?.label)}</strong>. Tap another mood to update it.</p>` : ""}</section>
    <section class="card"><div class="card-heading"><div><h2>Mood over time</h2><p>${total ? `${total} check-in${total === 1 ? "" : "s"} recorded` : "Your patterns will appear as you check in."}</p></div></div>
      ${top ? `<p class="section-subtitle">Most frequent: <strong>${top.emoji} ${top.label}</strong> (${Math.round(counts[top.id] / total * 100)}%)</p>` : ""}
      <div class="mood-analytics">${MOODS.map(mood => { const pct = total ? Math.round(counts[mood.id] / total * 100) : 0;
        return `<div class="mood-row"><span class="mood-label">${mood.emoji} ${mood.label}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><strong>${pct}%</strong></div>`;
      }).join("")}</div></section>`;
}

function renderTheme() {
  const palette = PALETTES.find(item => item.id === state.theme) || PALETTES[0];
  return `<div class="view-heading"><div><h2>Theme Color</h2><p>Choose an accent to make LifeSync feel like yours.</p></div></div>
    <section class="card">
      <div class="theme-mode-row"><div><strong>Dark theme</strong><p>Use a darker appearance for low-light settings.</p></div>
        <input id="dark-theme-toggle" type="checkbox" aria-label="Dark theme" ${state.themeMode === "dark" ? "checked" : ""}></div>
      <h3 class="section-title">Preset palettes</h3><div class="palette-grid">${PALETTES.map(item =>
      `<button type="button" class="palette-option${state.theme === item.id && !state.customTheme ? " selected" : ""}" data-action="set-theme" data-theme="${item.id}" aria-pressed="${state.theme === item.id && !state.customTheme}">
        <span class="swatch" style="--swatch:${item.accent}"></span><span>${item.label}</span></button>`).join("")}</div>
      <label class="custom-color">Custom accent <input type="color" id="custom-color" value="${state.customTheme || palette.accent}" aria-label="Choose a custom accent color"></label></section>`;
}

function renderSettings() {
  return `<div class="view-heading"><div><h2>Settings</h2><p>Set up your calendar and manage your local data.</p></div></div>
    <section class="card"><div class="settings-list">
      <div class="settings-row"><div><strong>Language</strong><p>Choose the language used throughout LifeSync.</p></div><select id="settings-language" aria-label="Language"><option value="en">English</option><option value="ar">العربية</option><option value="so">Soomaali</option></select></div>
      <div class="settings-row"><div><strong>First day of the week</strong><p>Choose the first day shown in your weekly strip.</p></div><select id="settings-week-start"><option value="0">Sunday</option><option value="1">Monday</option><option value="6">Saturday</option></select></div>
      <div class="settings-row"><div><strong>Default date display</strong><p>Show Gregorian dates with an optional Hijri date.</p></div><select id="settings-date-mode"><option value="gregorian">Gregorian only</option><option value="hijri">Gregorian + Hijri</option></select></div></div>
      <div class="settings-actions"><button class="secondary-button" type="button" data-action="export">Export backup</button><label class="secondary-button file-button">Import backup<input class="hidden" type="file" id="import-file" accept="application/json,.json"></label><button class="danger-button" type="button" data-action="reset">Reset all local data</button></div>
    </section>
    <section class="card"><h3 class="section-title">Privacy & offline use</h3><p class="section-subtitle">LifeSync has no account or external data service. Your routines, goals, budget, settings, and mood history are saved in this browser’s local storage. Data does not sync between devices; use Export and Import backup to move it.</p>
      <details class="install-guide"><summary>Install on mobile or desktop</summary><div class="install-guide-body">
        <p>On iPhone or iPad, open LifeSync in Safari, tap Share, then Add to Home Screen.</p>
        <p>On Android, use your browser menu and choose Install app or Add to Home screen.</p>
        <p>On desktop, use the install icon in the address bar or your browser menu.</p>
        <p>Installation and offline use require HTTPS, except on localhost for testing. Opening index.html directly will not enable them.</p>
      </div></details>
    </section>`;
}

function renderView() {
  applyLanguage();
  applyTheme();
  renderPeriodControls();
  renderCalendar();
  const container = document.getElementById("dashboard-view");
  if (activeView === "dashboard") renderDashboard();
  else if (activeView === "routines") container.innerHTML = renderListView("routines", "Daily Routine", "Build small habits you can return to every day.", state.routines);
  else if (activeView === "tasks") container.innerHTML = renderListView("tasks", "Tasks", "Keep track of things to do on a particular day.", state.tasks);
  else if (activeView === "shortGoals") container.innerHTML = renderGoals("shortGoals", "Short-Term Goals", "Turn near-term plans into small, trackable milestones.");
  else if (activeView === "longGoals") container.innerHTML = renderGoals("longGoals", "Long-Term Goals", "Keep meaningful life and career goals moving forward.");
  else if (activeView === "budget") container.innerHTML = renderBudget();
  else if (activeView === "mood") container.innerHTML = renderMood();
  else if (activeView === "theme") container.innerHTML = renderTheme();
  else if (activeView === "settings") container.innerHTML = renderSettings();
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === activeView));
  const weekSetting = document.getElementById("settings-week-start");
  const dateSetting = document.getElementById("settings-date-mode");
  const languageSetting = document.getElementById("settings-language");
  if (weekSetting) weekSetting.value = state.settings.weekStartsOn;
  if (dateSetting) dateSetting.value = state.settings.showHijri ? "hijri" : "gregorian";
  if (languageSetting) languageSetting.value = state.settings.language;
  applyLanguage();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = translated(message);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function openMenu() {
  const sidebar = document.getElementById("sidebar");
  menuReturnFocus = document.activeElement;
  sidebar.removeAttribute("inert");
  sidebar.classList.add("open");
  sidebar.setAttribute("aria-hidden", "false");
  document.querySelector(".scrim").classList.remove("hidden");
  document.querySelector(".menu-button").setAttribute("aria-expanded", "true");
  sidebar.querySelector(".close-menu").focus();
}

function closeMenu() {
  const sidebar = document.getElementById("sidebar");
  const wasOpen = sidebar.classList.contains("open");
  sidebar.classList.remove("open");
  sidebar.setAttribute("aria-hidden", "true");
  sidebar.setAttribute("inert", "");
  document.querySelector(".scrim").classList.add("hidden");
  document.querySelector(".menu-button").setAttribute("aria-expanded", "false");
  if (wasOpen && menuReturnFocus?.isConnected) menuReturnFocus.focus();
  menuReturnFocus = null;
}

function showDaySummary(key, trigger) {
  modalReturnFocus = trigger;
  modalReturnDate = key;
  const items = dayItems(key);
  const doneItems = items.filter(item => isDone(item, key));
  const missedItems = items.filter(item => !isDone(item, key));
  const percent = completionFor(items, key);
  document.getElementById("summary-content").innerHTML = `<h2 id="summary-title">${escapeHTML(formatDate(key))}</h2>
    <p class="section-subtitle">A snapshot of your routines, scheduled tasks, and milestones.</p>
    <div class="summary-score"><strong>${percent}%</strong><span>${doneItems.length} completed out of ${items.length} tracked item${items.length === 1 ? "" : "s"}</span></div>
    <div class="summary-group"><h3>Completed (${doneItems.length})</h3>${doneItems.length ? doneItems.map(item => `<div class="summary-line complete"><span>✓</span><span data-user-content>${escapeHTML(item.title)}</span></div>`).join("") : `<p class="empty-state">No completed items recorded.</p>`}</div>
    <div class="summary-group"><h3>Not completed (${missedItems.length})</h3>${missedItems.length ? missedItems.map(item => `<div class="summary-line"><span>○</span><span data-user-content>${escapeHTML(item.title)}</span></div>`).join("") : `<p class="empty-state">${items.length ? "Everything tracked is complete." : "No items were scheduled for this day."}</p>`}</div>`;
  applyLanguage();
  document.getElementById("modal-backdrop").classList.remove("hidden");
  document.querySelector(".modal-close").focus();
}

function closeModal() {
  const backdrop = document.getElementById("modal-backdrop");
  if (backdrop.classList.contains("hidden")) return;
  backdrop.classList.add("hidden");
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus();
  else if (modalReturnDate) document.querySelector(`.day-chip[data-date="${modalReturnDate}"]`)?.focus();
  modalReturnFocus = null;
  modalReturnDate = null;
}

function trapTabFocus(event, container) {
  const focusable = [...container.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
    .filter(element => element.getClientRects().length > 0);
  if (!focusable.length) {
    event.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

function id() {
  return globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function findById(list, itemId) {
  return list.find(item => item.id === itemId);
}

function onClick(event) {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    activeView = viewButton.dataset.view;
    editingId = null;
    closeMenu();
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action } = button.dataset;
  if (action === "open-menu") openMenu();
  else if (action === "close-menu") closeMenu();
  else if (action === "toggle-calendar") document.getElementById("calendar-picker").classList.toggle("hidden");
  else if (action === "today") { selectedDate = today; renderView(); }
  else if (action === "select-day") { selectedDate = button.dataset.date; renderView(); showDaySummary(selectedDate, button); }
  else if (action === "close-modal") closeModal();
  else if (action === "install") installApp();
  else if (action === "year-step") {
    const nextYear = Number(state.settings.progressYear) + Number(button.dataset.step);
    state.settings.progressYear = Math.min(9999, Math.max(1900, nextYear));
    updateProgressPeriodPin();
    saveState();
    renderView();
  }
  else if (action === "new-item") { editingId = null; renderView(); document.getElementById("item-form-card")?.classList.remove("hidden"); document.querySelector('#item-form input[name="title"]')?.focus(); }
  else if (action === "cancel-edit") { editingId = null; renderView(); }
  else if (action === "edit-item") { editingId = button.dataset.id; renderView(); document.getElementById("item-form-card")?.classList.remove("hidden"); }
  else if (action === "delete-item") deleteItem(button.dataset.kind, button.dataset.id);
  else if (action === "new-goal") { editingId = null; renderView(); document.getElementById("goal-form-card")?.classList.remove("hidden"); }
  else if (action === "edit-goal") { editingId = button.dataset.id; renderView(); document.getElementById("goal-form-card")?.classList.remove("hidden"); }
  else if (action === "delete-goal") deleteGoal(button.dataset.kind, button.dataset.id);
  else if (action === "budget-mode") {
    state.budget.periods[state.budget.mode] = { income: state.budget.income, target: state.budget.target, saved: state.budget.saved };
    state.budget.mode = button.dataset.mode;
    Object.assign(state.budget, state.budget.periods[state.budget.mode]);
    saveState(); renderView();
  }
  else if (action === "set-mood") { state.moods[today] = button.dataset.mood; saveState(); renderView(); }
  else if (action === "set-theme") { state.theme = button.dataset.theme; state.customTheme = null; saveState(); renderView(); }
  else if (action === "export") exportBackup();
  else if (action === "reset") resetData();
}

function deleteItem(kind, itemId) {
  if (!confirm(translated("Delete this item? Its completion history will also be removed."))) return;
  state[kind] = state[kind].filter(item => item.id !== itemId);
  saveState(); renderView(); showToast("Item deleted.");
}

function deleteGoal(kind, goalId) {
  if (!confirm(translated("Delete this goal and its milestones?"))) return;
  state[kind] = state[kind].filter(goal => goal.id !== goalId);
  saveState(); renderView(); showToast("Goal deleted.");
}

function onChange(event) {
  const target = event.target;
  if (target.id === "hijri-toggle") {
    state.settings.showHijri = target.checked; saveState(); renderCalendar();
  } else if (target.id === "settings-language") {
    state.settings.language = target.value;
    saveState();
    renderView();
  } else if (target.id === "progress-month") {
    state.settings.progressMonth = Number(target.value);
    updateProgressPeriodPin();
    saveState();
    renderView();
  } else if (target.id === "dark-theme-toggle") {
    state.themeMode = target.checked ? "dark" : "light";
    saveState();
    renderView();
  } else if (target.id === "week-start" || target.id === "settings-week-start") {
    state.settings.weekStartsOn = target.value; saveState(); renderView();
  } else if (target.id === "settings-date-mode") {
    state.settings.showHijri = target.value === "hijri"; saveState(); renderView();
  } else if (target.id === "date-picker") {
    if (target.value) { selectedDate = target.value; renderView(); }
  } else if (target.matches('[data-action="toggle-item"]')) {
    const list = state[target.dataset.kind];
    const item = list && findById(list, target.dataset.id);
    if (item) { setDone(item, target.dataset.date, target.checked); saveState(); renderView(); }
  } else if (target.matches('[data-action="toggle-milestone"]')) {
    const goal = findById(state[target.dataset.kind], target.dataset.goal);
    const milestone = goal && findById(goal.milestones || [], target.dataset.id);
    if (milestone) {
      setDone(milestone, target.dataset.date, target.checked);
      milestone.done = isDone(milestone, today);
      saveState(); renderView();
    }
  } else if (target.matches("[data-budget]")) {
    setBudgetValue(target.dataset.budget, target.value);
    renderView();
  } else if (target.id === "custom-color") {
    state.customTheme = target.value; saveState(); renderView();
  } else if (target.id === "import-file" && target.files?.[0]) {
    importBackup(target.files[0]);
  }
}

function onSubmit(event) {
  const form = event.target;
  if (form.id === "item-form") {
    event.preventDefault();
    const values = new FormData(form);
    const kind = activeView;
    if (kind !== "routines" && kind !== "tasks") return;
    const list = state[kind];
    if (editingId) {
      const item = findById(list, editingId);
      if (item) {
        item.title = String(values.get("title")).trim();
        if (kind === "tasks") item.date = String(values.get("date") || selectedDate);
        else item.active = values.get("active") === "true";
      }
    } else {
      const item = { id: id(), title: String(values.get("title")).trim(), doneDates: [] };
      if (kind === "tasks") item.date = String(values.get("date") || selectedDate);
      else { item.active = true; item.createdDate = today; }
      list.push(item);
    }
    editingId = null; saveState(); renderView(); showToast("Saved.");
  } else if (form.id === "goal-form") {
    event.preventDefault();
    const values = new FormData(form);
    const list = state[activeView];
    let goal;
    if (editingId) {
      goal = findById(list, editingId);
      if (goal) Object.assign(goal, { title: String(values.get("title")).trim(), targetDate: String(values.get("targetDate") || ""), reason: String(values.get("reason") || "").trim() });
    } else {
      goal = { id: id(), title: String(values.get("title")).trim(), targetDate: String(values.get("targetDate") || ""), reason: String(values.get("reason") || "").trim(), milestones: [] };
      list.push(goal);
    }
    const firstMilestone = String(values.get("milestone") || "").trim();
    if (goal && firstMilestone) {
      goal.milestones = goal.milestones || [];
      goal.milestones.push({ id: id(), title: firstMilestone, done: false, createdDate: today, doneDates: [] });
    }
    editingId = null; saveState(); renderView(); showToast("Goal saved.");
  } else if (form.matches('[data-form="milestone"]')) {
    event.preventDefault();
    const goal = findById(state[form.dataset.kind], form.dataset.goal);
    const title = String(new FormData(form).get("milestone") || "").trim();
    if (goal && title) {
      goal.milestones = goal.milestones || [];
      goal.milestones.push({ id: id(), title, done: false, createdDate: today, doneDates: [] });
      saveState(); renderView(); showToast("Milestone added.");
    }
  }
}

function exportBackup() {
  const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data: state }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = `lifesync-backup-${today}.json`; link.click();
  URL.revokeObjectURL(url);
  showToast("Backup exported.");
}

async function importBackup(file) {
  try {
    const backup = JSON.parse(await file.text());
    const candidate = backup?.data || backup;
    if (!candidate || !Array.isArray(candidate.routines) || !Array.isArray(candidate.tasks) ||
        !Array.isArray(candidate.shortGoals) || !Array.isArray(candidate.longGoals) ||
        !candidate.settings || !candidate.budget || typeof candidate.moods !== "object") {
      throw new Error("The selected file is not a valid LifeSync backup.");
    }
    if (!confirm(translated("Import this backup and replace the data currently stored on this device?"))) return;
    const language = ["en", "ar", "so"].includes(candidate.settings.language) ? candidate.settings.language : "en";
    const importDefaults = defaultState().settings;
    const importedMonth = Number(candidate.settings.progressMonth);
    const importedYear = Number(candidate.settings.progressYear);
    const validPeriod = Number.isInteger(importedYear) && importedYear >= 1900 && importedYear <= 9999 &&
      Number.isInteger(importedMonth) && importedMonth >= 0 && importedMonth <= 12;
    const progressPeriodPinned = candidate.settings.progressPeriodPinned === true && validPeriod;
    state = {
      ...defaultState(), ...candidate,
      themeMode: candidate.themeMode === "dark" ? "dark" : "light",
      settings: {
        ...importDefaults, ...candidate.settings, language,
        progressYear: progressPeriodPinned ? importedYear : importDefaults.progressYear,
        progressMonth: progressPeriodPinned ? importedMonth : importDefaults.progressMonth,
        progressPeriodPinned
      },
      budget: { ...defaultState().budget, ...candidate.budget }
    };
    saveState(); renderView(); showToast("Backup imported.");
  } catch (error) {
    console.error("Could not import LifeSync backup.", error);
    showToast(error instanceof SyntaxError ? "That file isn't valid JSON." : error.message || "Could not import backup.");
  } finally {
    const input = document.getElementById("import-file");
    if (input) input.value = "";
  }
}

function resetData() {
  if (!confirm(translated("This permanently removes all LifeSync data stored in this browser. Export a backup first if you may need it. Continue?"))) return;
  state = defaultState(); selectedDate = today; activeView = "dashboard"; editingId = null;
  saveState(); renderView(); showToast("Local data reset.");
}

async function installApp() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.querySelector(".install-button").classList.add("hidden");
}

document.addEventListener("click", onClick);
document.addEventListener("change", onChange);
document.addEventListener("submit", onSubmit);
document.addEventListener("input", event => {
  if (event.target.matches("[data-budget]")) {
    setBudgetValue(event.target.dataset.budget, event.target.value);
  }
});
document.addEventListener("keydown", event => {
  const modal = document.getElementById("modal-backdrop");
  const sidebar = document.getElementById("sidebar");
  if (event.key === "Escape") {
    if (!modal.classList.contains("hidden")) closeModal();
    else if (sidebar.classList.contains("open")) closeMenu();
    return;
  }
  if (event.key !== "Tab") return;
  if (!modal.classList.contains("hidden")) trapTabFocus(event, modal.querySelector(".summary-modal"));
  else if (sidebar.classList.contains("open")) trapTabFocus(event, sidebar);
});
document.addEventListener("visibilitychange", syncRealDate);
window.setInterval(syncRealDate, 60000);
document.getElementById("modal-backdrop").addEventListener("click", event => {
  if (event.target.id === "modal-backdrop") closeModal();
});
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault(); deferredInstallPrompt = event;
  document.querySelector(".install-button").classList.remove("hidden");
});
window.addEventListener("appinstalled", () => showToast("LifeSync installed."));

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(error => {
    console.error("LifeSync service worker registration failed.", error);
  }));
}

renderView();
