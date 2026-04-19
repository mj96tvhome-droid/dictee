const spellingData = [
    // --- 🍎 Nourriture (الطعام) ---
    { ar: "الخبز", word: "le pain", cat: "Nourriture 🍎" },
    { ar: "الجبن", word: "le fromage", cat: "Nourriture 🍎" },
    { ar: "الأرز", word: "le riz", cat: "Nourriture 🍎" },
    { ar: "الدجاج", word: "le poulet", cat: "Nourriture 🍎" },
    { ar: "اللحم", word: "la viande", cat: "Nourriture 🍎" },
    { ar: "السمك", word: "le poisson", cat: "Nourriture 🍎" },
    { ar: "السلطة", word: "la salade", cat: "Nourriture 🍎" },
    { ar: "الحساء", word: "la soupe", cat: "Nourriture 🍎" },
    { ar: "السكر", word: "le sucre", cat: "Nourriture 🍎" },
    { ar: "التفاح", word: "la pomme", cat: "Nourriture 🍎" },
    { ar: "الموز", word: "la banane", cat: "Nourriture 🍎" },
    { ar: "البرتقال", word: "l'orange", cat: "Nourriture 🍎" },
    { ar: "الفراولة", word: "la fraise", cat: "Nourriture 🍎" },
    { ar: "توت العليق", word: "la framboise", cat: "Nourriture 🍎" },
    { ar: "توت أسود", word: "la mûre", cat: "Nourriture 🍎" },
    { ar: "الطماطم", word: "la tomate", cat: "Nourriture 🍎" },
    { ar: "البطاطا", word: "la pomme de terre", cat: "Nourriture 🍎" },
    { ar: "الجزر", word: "la carotte", cat: "Nourriture 🍎" },
    { ar: "البصل", word: "l'oignon", cat: "Nourriture 🍎" },
    { ar: "المربى", word: "la confiture", cat: "Nourriture 🍎" },
    { ar: "البيتزا", word: "la pizza", cat: "Nourriture 🍎" },
    { ar: "المايونيز", word: "la mayonnaise", cat: "Nourriture 🍎" },
    { ar: "الخردل", word: "la moutarde", cat: "Nourriture 🍎" },
    { ar: "الخضروات", word: "les légumes", cat: "Nourriture 🍎" },
    { ar: "الفواكه", word: "les fruits", cat: "Nourriture 🍎" },
    { ar: "الفاصوليا", word: "les haricots", cat: "Nourriture 🍎" },
    { ar: "العدس", word: "les lentilles", cat: "Nourriture 🍎" },
    { ar: "الحبوب", word: "les céréales", cat: "Nourriture 🍎" },
    { ar: "الفول السوداني", word: "la cacahuète", cat: "Nourriture 🍎" },
    { ar: "كرواسون", word: "un croissant", cat: "Nourriture 🍎" },
    { ar: "فطور", word: "le petit-déjeuner", cat: "Nourriture 🍎" },
    { ar: "غداء", word: "le déjeuner", cat: "Nourriture 🍎" },
    { ar: "عشاء", word: "le dîner", cat: "Nourriture 🍎" },
    { ar: "بيضة", word: "un œuf", cat: "Nourriture 🍎" },
    { ar: "حليب", word: "le lait", cat: "Nourriture 🍎" },
    { ar: "زبدة", word: "le beurre", cat: "Nourriture 🍎" },
    { ar: "ملح", word: "le sel", cat: "Nourriture 🍎" },
    { ar: "فلفل", word: "le poivre", cat: "Nourriture 🍎" },
    { ar: "ماء", word: "l'eau", cat: "Nourriture 🍎" },
    { ar: "عصير", word: "le jus", cat: "Nourriture 🍎" },
    { ar: "قهوة", word: "le café", cat: "Nourriture 🍎" },
    { ar: "شاي", word: "le thé", cat: "Nourriture 🍎" },

    // --- 🏠 Logement & Meubles (السكن والأثاث) ---
    { ar: "شقة", word: "l'appartement", cat: "Logement 🏠" },
    { ar: "منزل", word: "une maison", cat: "Logement 🏠" },
    { ar: "شاليه", word: "un chalet", cat: "Logement 🏠" },
    { ar: "استوديو", word: "un studio", cat: "Logement 🏠" },
    { ar: "دوبلكس", word: "un duplex", cat: "Logement 🏠" },
    { ar: "عمارة", word: "un immeuble", cat: "Logement 🏠" },
    { ar: "فيلا", word: "une villa", cat: "Logement 🏠" },
    { ar: "خيمة", word: "une tente", cat: "Logement 🏠" },
    { ar: "قصر", word: "un château", cat: "Logement 🏠" },
    { ar: "غرفة", word: "une chambre", cat: "Logement 🏠" },
    { ar: "مطبخ", word: "une cuisine", cat: "Logement 🏠" },
    { ar: "حمام", word: "une salle de bain", cat: "Logement 🏠" },
    { ar: "غرفة الجلوس", word: "le salon", cat: "Logement 🏠" },
    { ar: "غرفة الطعام", word: "la salle à manger", cat: "Logement 🏠" },
    { ar: "قبو", word: "la cave", cat: "Logement 🏠" },
    { ar: "غرفة الملابس", word: "le dressing", cat: "Logement 🏠" },
    { ar: "مرحاض", word: "les toilettes", cat: "Logement 🏠" },
    { ar: "المدخل", word: "l'entrée", cat: "Logement 🏠" },
    { ar: "مرآب", word: "le garage", cat: "Logement 🏠" },
    { ar: "حديقة", word: "un jardin", cat: "Logement 🏠" },
    { ar: "شرفة أرضية", word: "la terrasse", cat: "Logement 🏠" },
    { ar: "شرفة", word: "le balcon", cat: "Logement 🏠" },
    { ar: "سطح", word: "le toit", cat: "Logement 🏠" },
    { ar: "مدخنة", word: "la cheminée", cat: "Logement 🏠" },
    { ar: "باب", word: "la porte", cat: "Logement 🏠" },
    { ar: "نافذة", word: "la fenêtre", cat: "Logement 🏠" },
    { ar: "سياج", word: "la clôture", cat: "Logement 🏠" },
    { ar: "بوابة", word: "le portail", cat: "Logement 🏠" },
    { ar: "ممر", word: "l'allée", cat: "Logement 🏠" },
    { ar: "طابق", word: "l'étage", cat: "Logement 🏠" },
    { ar: "الطابق الأرضي", word: "le rez-de-chaussée", cat: "Logement 🏠" },
    { ar: "درج", word: "l'escalier", cat: "Logement 🏠" },
    { ar: "مصعد", word: "l'ascenseur", cat: "Logement 🏠" },
    { ar: "بيت الدرج", word: "la cage d'escalier", cat: "Logement 🏠" },
    { ar: "ممر داخلي", word: "le couloir", cat: "Logement 🏠" },
    { ar: "أرضية", word: "le plancher", cat: "Logement 🏠" },
    { ar: "سقف", word: "le plafond", cat: "Logement 🏠" },
    { ar: "سرير", word: "un lit", cat: "Meubles 🪑" },
    { ar: "طاولة", word: "une table", cat: "Meubles 🪑" },
    { ar: "طاولة منخفضة", word: "une table basse", cat: "Meubles 🪑" },
    { ar: "طاولة جانبية", word: "une table de chevet", cat: "Meubles 🪑" },
    { ar: "كرسي", word: "une chaise", cat: "Meubles 🪑" },
    { ar: "كرسي مريح", word: "un fauteuil", cat: "Meubles 🪑" },
    { ar: "أريكة", word: "un canapé", cat: "Meubles 🪑" },
    { ar: "كنبة", word: "un sofa", cat: "Meubles 🪑" },
    { ar: "سجادة", word: "un tapis", cat: "Meubles 🪑" },
    { ar: "مكتب", word: "un bureau", cat: "Meubles 🪑" },
    { ar: "مكتبة كتب", word: "une bibliothèque", cat: "Meubles 🪑" },
    { ar: "خزانة ملابس", word: "une armoire", cat: "Meubles 🪑" },
    { ar: "خزانة أدراج", word: "une commode", cat: "Meubles 🪑" },
    { ar: "رف", word: "une étagère", cat: "Meubles 🪑" },
    { ar: "خزانة مطبخ", word: "un placard", cat: "Meubles 🪑" },
    { ar: "مرآة", word: "un miroir", cat: "Meubles 🪑" },
    { ar: "ستائر", word: "des rideaux", cat: "Meubles 🪑" },
    { ar: "مصباح", word: "une lampe", cat: "Meubles 🪑" },
    { ar: "نجفة", word: "un lustre", cat: "Meubles 🪑" },
    { ar: "ساعة حائط", word: "une horloge", cat: "Meubles 🪑" },
    { ar: "لوحة", word: "un tableau", cat: "Meubles 🪑" },
    { ar: "وسادة", word: "un oreiller", cat: "Meubles 🪑" },
    { ar: "وسادة أريكة", word: "un coussin", cat: "Meubles 🪑" },
    { ar: "غطاء سرير", word: "une couverture", cat: "Meubles 🪑" },
    { ar: "ملاءة", word: "un drap", cat: "Meubles 🪑" },
    { ar: "مرتبة", word: "un matelas", cat: "Meubles 🪑" },
    { ar: "مزهرية", word: "un vase", cat: "Meubles 🪑" },
    { ar: "سلة مهملات", word: "une poubelle", cat: "Meubles 🪑" },
    { ar: "شماعة", word: "un cintre", cat: "Meubles 🪑" },
    { ar: "مروحة", word: "un ventilateur", cat: "Meubles 🪑" },
    { ar: "مدفأة", word: "un radiateur", cat: "Meubles 🪑" },
    { ar: "تكييف", word: "un climatiseur", cat: "Meubles 🪑" },
    { ar: "ثلاجة", word: "un frigo", cat: "Meubles 🪑" },
    { ar: "فرن", word: "un four", cat: "Meubles 🪑" },
    { ar: "ميكروويف", word: "un micro-ondes", cat: "Meubles 🪑" },

    // --- 🧍 Corps & Organes (الجسم والأعضاء) ---
    { ar: "الشعر", word: "les cheveux", cat: "Corps 🧍" },
    { ar: "الرأس", word: "la tête", cat: "Corps 🧍" },
    { ar: "الجلد", word: "la peau", cat: "Corps 🧍" },
    { ar: "العيون", word: "les yeux", cat: "Corps 🧍" },
    { ar: "الأذنان", word: "les oreilles", cat: "Corps 🧍" },
    { ar: "الأنف", word: "le nez", cat: "Corps 🧍" },
    { ar: "الخدود", word: "les joues", cat: "Corps 🧍" },
    { ar: "الفم", word: "la bouche", cat: "Corps 🧍" },
    { ar: "الشفاه", word: "les lèvres", cat: "Corps 🧍" },
    { ar: "الأسنان", word: "les dents", cat: "Corps 🧍" },
    { ar: "اللسان", word: "la langue", cat: "Corps 🧍" },
    { ar: "الذقن", word: "le menton", cat: "Corps 🧍" },
    { ar: "الجبهة", word: "le front", cat: "Corps 🧍" },
    { ar: "الرقبة", word: "le cou", cat: "Corps 🧍" },
    { ar: "الأكتاف", word: "les épaules", cat: "Corps 🧍" },
    { ar: "الذراع", word: "le bras", cat: "Corps 🧍" },
    { ar: "المرفق", word: "le coude", cat: "Corps 🧍" },
    { ar: "المعصم", word: "le poignet", cat: "Corps 🧍" },
    { ar: "اليد", word: "la main", cat: "Corps 🧍" },
    { ar: "الإصبع", word: "le doigt", cat: "Corps 🧍" },
    { ar: "الصدر", word: "la poitrine", cat: "Corps 🧍" },
    { ar: "الظهر", word: "le dos", cat: "Corps 🧍" },
    { ar: "العمود الفقري", word: "la colonne vertébrale", cat: "Corps 🧍" },
    { ar: "الأرداف", word: "les fesses", cat: "Corps 🧍" },
    { ar: "البطن", word: "le ventre", cat: "Corps 🧍" },
    { ar: "الساق", word: "la jambe", cat: "Corps 🧍" },
    { ar: "الفخذ", word: "la cuisse", cat: "Corps 🧍" },
    { ar: "الركبة", word: "le genou", cat: "Corps 🧍" },
    { ar: "القدم", word: "le pied", cat: "Corps 🧍" },
    { ar: "إصبع القدم", word: "l'orteil", cat: "Corps 🧍" },
    { ar: "الكعب", word: "le talon", cat: "Corps 🧍" },
    { ar: "الكاحل", word: "la cheville", cat: "Corps 🧍" },
    { ar: "العضلات", word: "les muscles", cat: "Corps 🧍" },
    { ar: "القلب", word: "le cœur", cat: "Organes 🫀" },
    { ar: "الدماغ", word: "le cerveau", cat: "Organes 🫀" },
    { ar: "المعدة", word: "l'estomac", cat: "Organes 🫀" },
    { ar: "الكبد", word: "le foie", cat: "Organes 🫀" },
    { ar: "الرئتان", word: "les poumons", cat: "Organes 🫀" },
    { ar: "الدم", word: "le sang", cat: "Organes 🫀" },

    // --- 🤒 Santé & Traitement (الصحة والعلاج) ---
    { ar: "يشعر بالبرد", word: "avoir froid", cat: "Santé 🏥" },
    { ar: "يشعر بالحر", word: "avoir chaud", cat: "Santé 🏥" },
    { ar: "يشعر بألم", word: "avoir mal", cat: "Santé 🏥" },
    { ar: "يعاني من آلام", word: "avoir des maux", cat: "Santé 🏥" },
    { ar: "لديه ألم", word: "avoir une douleur", cat: "Santé 🏥" },
    { ar: "يشعر بخير", word: "se sentir bien", cat: "Santé 🏥" },
    { ar: "يشعر بسوء", word: "se sentir mal", cat: "Santé 🏥" },
    { ar: "لديه حمى", word: "avoir de la fièvre", cat: "Santé 🏥" },
    { ar: "يعطس", word: "éternuer", cat: "Santé 🏥" },
    { ar: "سيلان الأنف", word: "avoir le nez qui coule", cat: "Santé 🏥" },
    { ar: "مصاب بزكام", word: "avoir un rhume", cat: "Santé 🏥" },
    { ar: "مزكوم", word: "être enrhumé", cat: "Santé 🏥" },
    { ar: "يسعل", word: "tousser", cat: "Santé 🏥" },
    { ar: "لديه سعال", word: "avoir de la toux", cat: "Santé 🏥" },
    { ar: "آلام عضلية", word: "avoir des courbatures", cat: "Santé 🏥" },
    { ar: "قشعريرة", word: "avoir des frissons", cat: "Santé 🏥" },
    { ar: "ينتفخ", word: "gonfler", cat: "Santé 🏥" },
    { ar: "منتفخ", word: "être gonflé", cat: "Santé 🏥" },
    { ar: "دوخة", word: "avoir des vertiges", cat: "Santé 🏥" },
    { ar: "غثيان", word: "avoir des nausées", cat: "Santé 🏥" },
    { ar: "رغبة في التقيؤ", word: "avoir envie de vomir", cat: "Santé 🏥" },
    { ar: "إغماء", word: "faire un malaise", cat: "Santé 🏥" },
    { ar: "حبوب", word: "avoir des boutons", cat: "Santé 🏥" },
    { ar: "طفح", word: "avoir des plaques", cat: "Santé 🏥" },
    { ar: "يحك", word: "se gratter", cat: "Santé 🏥" },
    { ar: "ينزف", word: "saigner", cat: "Santé 🏥" },
    { ar: "يعالج", word: "soigner", cat: "Santé 🏥" },
    { ar: "يشفى", word: "guérir", cat: "Santé 🏥" },
    { ar: "أدوية", word: "des médicaments", cat: "Santé 🏥" },
    { ar: "شراب", word: "du sirop", cat: "Santé 🏥" },
    { ar: "أقراص", word: "des comprimés", cat: "Santé 🏥" },
    { ar: "مضادات حيوية", word: "des antibiotiques", cat: "Santé 🏥" },
    { ar: "قطرات", word: "des gouttes", cat: "Santé 🏥" },
    { ar: "كريم", word: "de la crème", cat: "Santé 🏥" },
    { ar: "لقاح", word: "un vaccin", cat: "Santé 🏥" },
    { ar: "يتلقى لقاح", word: "se faire vacciner", cat: "Santé 🏥" },
    { ar: "ضماد", word: "un pansement", cat: "Santé 🏥" },
    { ar: "جبس", word: "un plâtre", cat: "Santé 🏥" },
    { ar: "تحليل", word: "une analyse", cat: "Santé 🏥" },
    { ar: "تحليل دم", word: "une prise de sang", cat: "Santé 🏥" },
    { ar: "تصوير", word: "une échographie", cat: "Santé 🏥" },
    { ar: "أشعة", word: "une radio", cat: "Santé 🏥" },
    { ar: "يفحص", word: "examiner", cat: "Santé 🏥" },
    { ar: "يجري عملية", word: "se faire opérer", cat: "Santé 🏥" },
    { ar: "وصفة طبية", word: "une ordonnance", cat: "Santé 🏥" },
    { ar: "استشارة", word: "une consultation", cat: "Santé 🏥" },
    { ar: "عيادة", word: "une clinique", cat: "Santé 🏥" },
    { ar: "الطوارئ", word: "les urgences", cat: "Santé 🏥" },
    { ar: "شهادة طبية", word: "un certificat médical", cat: "Santé 🏥" },
    { ar: "إجازة مرضية", word: "un arrêt maladie", cat: "Santé 🏥" },
    { ar: "ممرضة", word: "une infirmière", cat: "Santé 🏥" },
    { ar: "مساعد صحي", word: "un aide-soignant", cat: "Santé 🏥" },
    { ar: "صيدلي", word: "un pharmacien", cat: "Santé 🏥" },
    { ar: "طبيب أسنان", word: "un dentiste", cat: "Santé 🏥" },
    { ar: "جراح", word: "un chirurgien", cat: "Santé 🏥" },
    { ar: "طبيب أطفال", word: "un pédiatre", cat: "Santé 🏥" },
    { ar: "مستشفى", word: "un hôpital", cat: "Santé 🏥" },
    { ar: "صيدلية", word: "une pharmacie", cat: "Santé 🏥" },
    { ar: "موعد", word: "un rendez-vous", cat: "Santé 🏥" },

    // --- 📚 Général & Abstrait (كلمات مجردة وعامة) ---
    { ar: "الخبرة", word: "l'expérience", cat: "Général 📚" },
    { ar: "القرار", word: "la décision", cat: "Général 📚" },
    { ar: "النصيحة", word: "le conseil", cat: "Général 📚" },
    { ar: "الحل", word: "la solution", cat: "Général 📚" },
    { ar: "المشكلة", word: "le problème", cat: "Général 📚" },
    { ar: "التقدم", word: "le progrès", cat: "Général 📚" },
    { ar: "الهدف", word: "l'objectif", cat: "Général 📚" },
    { ar: "النجاح", word: "la réussite", cat: "Général 📚" },
    { ar: "الصعوبة", word: "la difficulté", cat: "Général 📚" },
    { ar: "العادة", word: "l'habitude", cat: "Général 📚" },
    { ar: "السبب", word: "la raison", cat: "Général 📚" },
    { ar: "الأصل", word: "l'origine", cat: "Général 📚" },
    { ar: "القصة", word: "l'histoire", cat: "Général 📚" },
    { ar: "ملخص", word: "un résumé", cat: "Général 📚" },
    { ar: "موضوع", word: "un sujet", cat: "Général 📚" },
    { ar: "القواعد", word: "les règles", cat: "Général 📚" },
    { ar: "معادلات", word: "les équations", cat: "Général 📚" },
    { ar: "الحياة", word: "la vie", cat: "Général 📚" },
    { ar: "حلم", word: "un rêve", cat: "Général 📚" },
    { ar: "أمل", word: "un espoir", cat: "Général 📚" },
    { ar: "الطاقة", word: "l'énergie", cat: "Général 📚" },
    { ar: "استراحة", word: "une pause", cat: "Général 📚" },
    { ar: "قراءة", word: "une lecture", cat: "Général 📚" },
    { ar: "نوم", word: "le sommeil", cat: "Général 📚" },
    { ar: "ضوء", word: "la lumière", cat: "Général 📚" },
    { ar: "خطوات", word: "les étapes", cat: "Général 📚" },
    { ar: "الاسترخاء", word: "le cocooning", cat: "Général 📚" },
    { ar: "الوقت", word: "le temps", cat: "Général 📚" },
    { ar: "الفكرة", word: "l'idée", cat: "Général 📚" },
    { ar: "الحقيقة", word: "la vérité", cat: "Général 📚" },
    { ar: "الكذب", word: "le mensonge", cat: "Général 📚" },
    { ar: "الحب", word: "l'amour", cat: "Général 📚" },
    { ar: "السلام", word: "la paix", cat: "Général 📚" },
    { ar: "الحرب", word: "la guerre", cat: "Général 📚" },
    { ar: "القوة", word: "la force", cat: "Général 📚" },
    { ar: "الضعف", word: "la faiblesse", cat: "Général 📚" },
    { ar: "الجمال", word: "la beauté", cat: "Général 📚" },
    { ar: "الطبيعة", word: "la nature", cat: "Général 📚" },

    // --- ✨ Adjectifs (الصفات) ---
    { ar: "شعبي", word: "populaire", cat: "Adjectifs ✨" },
    { ar: "كفؤ", word: "compétent", cat: "Adjectifs ✨" },
    { ar: "سعيد", word: "content", cat: "Adjectifs ✨" },
    { ar: "حزين", word: "triste", cat: "Adjectifs ✨" },
    { ar: "شاب", word: "jeune", cat: "Adjectifs ✨" },
    { ar: "مسن", word: "âgé", cat: "Adjectifs ✨" },
    { ar: "مثير", word: "intéressant", cat: "Adjectifs ✨" },
    { ar: "مهم", word: "important", cat: "Adjectifs ✨" },
    { ar: "رائع", word: "super", cat: "Adjectifs ✨" },
    { ar: "صحيح", word: "correct", cat: "Adjectifs ✨" },
    { ar: "ممتاز", word: "excellent", cat: "Adjectifs ✨" },
    { ar: "سهل", word: "facile", cat: "Adjectifs ✨" },
    { ar: "صعب", word: "difficile", cat: "Adjectifs ✨" },
    { ar: "مفيد", word: "utile", cat: "Adjectifs ✨" },
    { ar: "خفيف", word: "léger", cat: "Adjectifs ✨" },
    { ar: "ممتلئ", word: "plein", cat: "Adjectifs ✨" },
    { ar: "عالٍ", word: "haut", cat: "Adjectifs ✨" },
    { ar: "ممل", word: "ennuyeux", cat: "Adjectifs ✨" },
    { ar: "مُجهِد", word: "stressant", cat: "Adjectifs ✨" },
    { ar: "صحي", word: "sain", cat: "Adjectifs ✨" },
    { ar: "ممتع", word: "amusant", cat: "Adjectifs ✨" },
    { ar: "مُشغَّلة", word: "allumée", cat: "Adjectifs ✨" },
    { ar: "سريع", word: "rapide", cat: "Adjectifs ✨" },
    { ar: "بطيء", word: "lent", cat: "Adjectifs ✨" },
    { ar: "قوي", word: "fort", cat: "Adjectifs ✨" },
    { ar: "ضعيف", word: "faible", cat: "Adjectifs ✨" },
    { ar: "نظيف", word: "propre", cat: "Adjectifs ✨" },
    { ar: "متسخ", word: "sale", cat: "Adjectifs ✨" },
    { ar: "كبير", word: "grand", cat: "Adjectifs ✨" },
    { ar: "صغير", word: "petit", cat: "Adjectifs ✨" },
    { ar: "جميل", word: "beau", cat: "Adjectifs ✨" },
    { ar: "قبيح", word: "laid", cat: "Adjectifs ✨" },
    { ar: "جديد", word: "nouveau", cat: "Adjectifs ✨" },
    { ar: "قديم", word: "vieux", cat: "Adjectifs ✨" },
    { ar: "حار", word: "chaud", cat: "Adjectifs ✨" },
    { ar: "بارد", word: "froid", cat: "Adjectifs ✨" },
    { ar: "غني", word: "riche", cat: "Adjectifs ✨" },
    { ar: "فقير", word: "pauvre", cat: "Adjectifs ✨" },
    { ar: "غالي", word: "cher", cat: "Adjectifs ✨" },
    { ar: "مجاني", word: "gratuit", cat: "Adjectifs ✨" },

    // --- ⏳ Adverbes & Expressions (الظروف والتعابير) ---
    { ar: "دائمًا", word: "toujours", cat: "Adverbes ⏳" },
    { ar: "غالبًا", word: "souvent", cat: "Adverbes ⏳" },
    { ar: "أحيانًا", word: "parfois", cat: "Adverbes ⏳" },
    { ar: "أحيانًا أخرى", word: "quelquefois", cat: "Adverbes ⏳" },
    { ar: "أبدًا", word: "jamais", cat: "Adverbes ⏳" },
    { ar: "كثيرًا", word: "beaucoup", cat: "Adverbes ⏳" },
    { ar: "ما زال", word: "encore", cat: "Adverbes ⏳" },
    { ar: "بالفعل", word: "déjà", cat: "Adverbes ⏳" },
    { ar: "فقط", word: "seulement", cat: "Adverbes ⏳" },
    { ar: "الآن", word: "maintenant", cat: "Adverbes ⏳" },
    { ar: "لفترة طويلة", word: "longtemps", cat: "Adverbes ⏳" },
    { ar: "معًا", word: "ensemble", cat: "Adverbes ⏳" },
    { ar: "في مكان آخر", word: "ailleurs", cat: "Adverbes ⏳" },
    { ar: "خاصةً", word: "surtout", cat: "Adverbes ⏳" },
    { ar: "قريبًا", word: "bientôt", cat: "Adverbes ⏳" },
    { ar: "ببطء", word: "lentement", cat: "Adverbes ⏳" },
    { ar: "بسرعة", word: "rapidement", cat: "Adverbes ⏳" },
    { ar: "أفضل", word: "mieux", cat: "Adverbes ⏳" },
    { ar: "بالضبط", word: "exactement", cat: "Adverbes ⏳" },
    { ar: "كفاية", word: "assez", cat: "Adverbes ⏳" },
    { ar: "في كل مكان", word: "partout", cat: "Adverbes ⏳" },
    { ar: "أولًا", word: "d'abord", cat: "Adverbes ⏳" },
    { ar: "حالًا", word: "tout de suite", cat: "Adverbes ⏳" },
    { ar: "قبل قليل", word: "tout à l'heure", cat: "Adverbes ⏳" },
    { ar: "تمامًا", word: "tout à fait", cat: "Adverbes ⏳" },
    { ar: "فجأة", word: "tout à coup", cat: "Adverbes ⏳" },
    { ar: "لأن", word: "parce que", cat: "Adverbes ⏳" },
    { ar: "لماذا", word: "pourquoi", cat: "Adverbes ⏳" },
    { ar: "كيف", word: "comment", cat: "Adverbes ⏳" },
    { ar: "أين", word: "où", cat: "Adverbes ⏳" },
    { ar: "متى", word: "quand", cat: "Adverbes ⏳" },
    { ar: "أيضًا", word: "même", cat: "Adverbes ⏳" },
    { ar: "شيء ما", word: "quelque chose", cat: "Adverbes ⏳" },
    { ar: "أمس", word: "hier", cat: "Adverbes ⏳" },
    { ar: "اليوم", word: "aujourd'hui", cat: "Adverbes ⏳" },
    { ar: "غدًا", word: "demain", cat: "Adverbes ⏳" },
    { ar: "بعد ذلك", word: "ensuite", cat: "Adverbes ⏳" },
    { ar: "ثم", word: "puis", cat: "Adverbes ⏳" },
    { ar: "قبل", word: "avant", cat: "Adverbes ⏳" },
    { ar: "بعد", word: "après", cat: "Adverbes ⏳" },
    { ar: "أثناء", word: "pendant", cat: "Adverbes ⏳" },

    // --- ⭐ Verbes (الأفعال الأساسية وغيرها) ---
    { ar: "يكون", word: "être", cat: "Verbes ⭐" },
    { ar: "يملك", word: "avoir", cat: "Verbes ⭐" },
    { ar: "يذهب", word: "aller", cat: "Verbes ⭐" },
    { ar: "يفعل", word: "faire", cat: "Verbes ⭐" },
    { ar: "يقول", word: "dire", cat: "Verbes ⭐" },
    { ar: "يرى", word: "voir", cat: "Verbes ⭐" },
    { ar: "يعرف", word: "savoir", cat: "Verbes ⭐" },
    { ar: "يستطيع", word: "pouvoir", cat: "Verbes ⭐" },
    { ar: "يريد", word: "vouloir", cat: "Verbes ⭐" },
    { ar: "يجب", word: "devoir", cat: "Verbes ⭐" },
    { ar: "يقرأ", word: "lire", cat: "Verbes ⭐" },
    { ar: "يكتب", word: "écrire", cat: "Verbes ⭐" },
    { ar: "يشرب", word: "boire", cat: "Verbes ⭐" },
    { ar: "يعتقد", word: "croire", cat: "Verbes ⭐" },
    { ar: "يأخذ", word: "prendre", cat: "Verbes ⭐" },
    { ar: "يضع", word: "mettre", cat: "Verbes ⭐" },
    { ar: "يضرب", word: "battre", cat: "Verbes ⭐" },
    { ar: "يفتح", word: "ouvrir", cat: "Verbes ⭐" },
    { ar: "يجري", word: "courir", cat: "Verbes ⭐" },
    { ar: "يأتي", word: "venir", cat: "Verbes ⭐" },
    { ar: "يمسك", word: "tenir", cat: "Verbes ⭐" },
    { ar: "يموت", word: "mourir", cat: "Verbes ⭐" },
    { ar: "يتكلم", word: "parler", cat: "Verbes ⭐" },
    { ar: "يحب", word: "aimer", cat: "Verbes ⭐" },
    { ar: "يعمل", word: "travailler", cat: "Verbes ⭐" },
    { ar: "ينظر", word: "regarder", cat: "Verbes ⭐" },
    { ar: "يستمع", word: "écouter", cat: "Verbes ⭐" },
    { ar: "يسكن", word: "habiter", cat: "Verbes ⭐" },
    { ar: "يطلب", word: "demander", cat: "Verbes ⭐" },
    { ar: "يفكر", word: "penser", cat: "Verbes ⭐" },
    { ar: "يحمل", word: "porter", cat: "Verbes ⭐" },
    { ar: "يجد", word: "trouver", cat: "Verbes ⭐" },
    { ar: "يبقى", word: "rester", cat: "Verbes ⭐" },
    { ar: "يصل", word: "arriver", cat: "Verbes ⭐" },
    { ar: "يدخل", word: "entrer", cat: "Verbes ⭐" },
    { ar: "يسقط", word: "tomber", cat: "Verbes ⭐" },
    { ar: "يحتفظ", word: "garder", cat: "Verbes ⭐" },
    { ar: "يظهر", word: "montrer", cat: "Verbes ⭐" },
    { ar: "يستخدم", word: "utiliser", cat: "Verbes ⭐" },
    { ar: "يزور", word: "visiter", cat: "Verbes ⭐" },
    { ar: "يجهز", word: "préparer", cat: "Verbes ⭐" },
    { ar: "يغير", word: "changer", cat: "Verbes ⭐" },
    { ar: "يبدأ", word: "commencer", cat: "Verbes ⭐" },
    { ar: "يشرح", word: "expliquer", cat: "Verbes ⭐" },
    { ar: "يستمر", word: "continuer", cat: "Verbes ⭐" },
    { ar: "ينقل", word: "transporter", cat: "Verbes ⭐" },
    { ar: "يقترح", word: "proposer", cat: "Verbes ⭐" },
    { ar: "يخمن", word: "deviner", cat: "Verbes ⭐" },
    { ar: "يتذوق", word: "déguster", cat: "Verbes ⭐" },
    { ar: "يأمل", word: "espérer", cat: "Verbes ⭐" },
    { ar: "يخطط", word: "planifier", cat: "Verbes ⭐" },
    { ar: "يعير", word: "prêter", cat: "Verbes ⭐" },
    { ar: "يصعد", word: "monter", cat: "Verbes ⭐" },
    { ar: "يعود", word: "retourner", cat: "Verbes ⭐" },
    { ar: "يمر", word: "passer", cat: "Verbes ⭐" },
    { ar: "يرجع", word: "rentrer", cat: "Verbes ⭐" },
    { ar: "يتمنى", word: "souhaiter", cat: "Verbes ⭐" },
    { ar: "يحقق", word: "réaliser", cat: "Verbes ⭐" },
    { ar: "يحلم", word: "rêver", cat: "Verbes ⭐" },
    { ar: "يناقش", word: "discuter", cat: "Verbes ⭐" },
    { ar: "يأذن", word: "autoriser", cat: "Verbes ⭐" },
    { ar: "يمنع", word: "empêcher", cat: "Verbes ⭐" },
    { ar: "يخاطر", word: "risquer", cat: "Verbes ⭐" },
    { ar: "يتخيل", word: "imaginer", cat: "Verbes ⭐" },
    { ar: "يأكل", word: "manger", cat: "Verbes ⭐" },
    { ar: "ينهي", word: "finir", cat: "Verbes ⭐" },
    { ar: "يختار", word: "choisir", cat: "Verbes ⭐" },
    { ar: "ينجح", word: "réussir", cat: "Verbes ⭐" },
    { ar: "يكبر", word: "grandir", cat: "Verbes ⭐" },
    { ar: "يسمن", word: "grossir", cat: "Verbes ⭐" },
    { ar: "ينحف", word: "maigrir", cat: "Verbes ⭐" },
    { ar: "يملأ", word: "remplir", cat: "Verbes ⭐" },
    { ar: "يفكر ملياً", word: "réfléchir", cat: "Verbes ⭐" },
    { ar: "يطيع", word: "obéir", cat: "Verbes ⭐" },
    { ar: "يعالج", word: "guérir", cat: "Verbes ⭐" },
    { ar: "يعاقب", word: "punir", cat: "Verbes ⭐" },
    { ar: "يتحد", word: "unir", cat: "Verbes ⭐" },
    { ar: "يتصرف", word: "agir", cat: "Verbes ⭐" },
    { ar: "يبني", word: "bâtir", cat: "Verbes ⭐" },
    { ar: "يشيخ", word: "vieillir", cat: "Verbes ⭐" },
    { ar: "ينجز", word: "accomplir", cat: "Verbes ⭐" },
    { ar: "يصفق", word: "applaudir", cat: "Verbes ⭐" },
    { ar: "يزهر", word: "fleurir", cat: "Verbes ⭐" },
    { ar: "يغذي", word: "nourrir", cat: "Verbes ⭐" },
    { ar: "يحذر", word: "avertir", cat: "Verbes ⭐" },
    { ar: "يمسك بشدة", word: "saisir", cat: "Verbes ⭐" },
    { ar: "يغادر", word: "partir", cat: "Verbes ⭐" },
    { ar: "يخرج", word: "sortir", cat: "Verbes ⭐" },
    { ar: "ينام", word: "dormir", cat: "Verbes ⭐" },
    { ar: "يخدم", word: "servir", cat: "Verbes ⭐" },
    { ar: "يشعر", word: "sentir", cat: "Verbes ⭐" },
    { ar: "يكذب", word: "mentir", cat: "Verbes ⭐" },
    { ar: "يوافق", word: "consentir", cat: "Verbes ⭐" },
    { ar: "يحس", word: "ressentir", cat: "Verbes ⭐" }
];

let state = {
    currentWords: [],
    currentIndex: 0,
    stats: { correct: 0, mistakes: 0 }
};

// 2. المحركات
const speak = (text) => {
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = "fr-FR";
    msg.rate = 0.85;
    window.speechSynthesis.speak(msg);
};

const normalize = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
              .toLowerCase().trim()
              .replace(/^(le\s|la\s|l'|l’|les\s|un\s|une\s|des\s)/, "");
};

// 3. إدارة الواجهة والعودة
const showScreen = (screenId) => {
    document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
    document.getElementById(screenId).style.display = 'block';
};

const goToHome = () => {
    state.currentIndex = 0;
    state.stats = { correct: 0, mistakes: 0 };
    showScreen('homeScreen');
    updateMistakesList();
};

// 4. سجل الأخطاء
const updateMistakesList = () => {
    const list = document.getElementById("mistakesList");
    const errors = JSON.parse(localStorage.getItem('errorList') || "[]");
    
    if (errors.length === 0) {
        list.innerHTML = "<p style='text-align:center; opacity:0.5;'>لا توجد أخطاء مسجلة</p>";
        return;
    }
    
    list.innerHTML = errors.map(e => `
        <div class="mistake-item">
            <span>${e.ar}</span>
            <span style="color:var(--success); font-weight:bold;">${e.word}</span>
        </div>
    `).reverse().join('');
};

const saveMistake = (wordObj) => {
    let errors = JSON.parse(localStorage.getItem('errorList') || "[]");
    if (!errors.find(e => e.word === wordObj.word)) {
        errors.push(wordObj);
        localStorage.setItem('errorList', JSON.stringify(errors));
        updateMistakesList();
    }
};

// 5. منطق الاختبار
const initQuiz = (data) => {
    if (data.length === 0) return alert("اختر فئة واحدة على الأقل!");
    state.currentWords = [...data].sort(() => Math.random() - 0.5);
    state.currentIndex = 0;
    state.stats = { correct: 0, mistakes: 0 };
    showScreen('quizScreen');
    renderQuestion();
};

const renderQuestion = () => {
    if (state.currentIndex >= state.currentWords.length) return finishQuiz();
    
    const q = state.currentWords[state.currentIndex];
    document.getElementById("catLabel").innerText = q.cat;
    document.getElementById("counter").innerText = `${state.currentIndex + 1} / ${state.currentWords.length}`;
    document.getElementById("arabicWord").innerText = q.ar;
    document.getElementById("answerInput").value = "";
    document.getElementById("answerInput").focus();
    
    const progress = (state.currentIndex / state.currentWords.length) * 100;
    document.getElementById("progressBar").style.width = `${progress}%`;
    
    speak(q.word);
};

const checkAnswer = () => {
    const input = document.getElementById("answerInput");
    const userAns = input.value;
    const correctAns = state.currentWords[state.currentIndex].word;

    if (normalize(userAns) === normalize(correctAns)) {
        state.stats.correct++;
        state.currentIndex++;
        renderQuestion();
    } else {
        state.stats.mistakes++;
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 500);
        saveMistake(state.currentWords[state.currentIndex]);
    }
};

const finishQuiz = () => {
    showScreen('resultScreen');
    document.getElementById("scoreDisplay").innerHTML = `
        <p style="font-size:1.2rem">أجبت على ${state.stats.correct} من ${state.currentWords.length}</p>
        <p style="color:var(--danger)">أخطاء الجلسة: ${state.stats.mistakes}</p>
    `;
};

// 6. الربط
document.getElementById("startBtn").onclick = () => {
    const checkedCats = [...document.querySelectorAll(".grid-cats input:checked")].map(i => i.value);
    const data = spellingData.filter(d => checkedCats.includes(d.cat));
    initQuiz(data);
};

document.getElementById("errorTestBtn").onclick = () => {
    const errors = JSON.parse(localStorage.getItem('errorList') || "[]");
    if (errors.length === 0) return alert("سجل الأخطاء فارغ!");
    initQuiz(errors);
};

document.getElementById("clearLogBtn").onclick = () => {
    if (confirm("مسح السجل؟")) {
        localStorage.removeItem('errorList');
        updateMistakesList();
    }
};

document.getElementById("checkBtn").onclick = checkAnswer;
document.getElementById("speakBtn").onclick = () => speak(state.currentWords[state.currentIndex].word);
document.getElementById("backToHome").onclick = goToHome;
document.getElementById("finalHomeBtn").onclick = goToHome;

document.getElementById("prevBtn").onclick = () => {
    if (state.currentIndex > 0) { state.currentIndex--; renderQuestion(); }
};
document.getElementById("nextBtn").onclick = () => {
    if (state.currentIndex < state.currentWords.length - 1) { state.currentIndex++; renderQuestion(); }
};

document.getElementById("answerInput").onkeydown = (e) => {
    if (e.key === "Enter") checkAnswer();
};

window.onload = () => {
    const cats = [...new Set(spellingData.map(item => item.cat))];
    document.getElementById("categoriesGrid").innerHTML = cats.map(c => `
        <label class="cat-item">
            <input type="checkbox" value="${c}" checked> ${c}
        </label>
    `).join('');
    updateMistakesList();
};