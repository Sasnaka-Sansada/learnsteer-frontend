export const testmockQuestions = [
  {
    id: 1, number: 1, marks: 4,
    content: "Which of the following is the primary site of photosynthesis in a eukaryotic plant cell?",
    options: [
      { id: "A", text: "Mitochondria" },
      { id: "B", text: "Chloroplast" },
      { id: "C", text: "Ribosome" },
      { id: "D", text: "Golgi apparatus" },
      { id: "E", text: "Endoplasmic reticulum" },
    ],
  },
  {
    id: 2, number: 2, marks: 4,
    content: "Which of the following nitrogenous bases is found in RNA but NOT in DNA?",
    options: [
      { id: "A", text: "Adenine" },
      { id: "B", text: "Cytosine" },
      { id: "C", text: "Guanine" },
      { id: "D", text: "Thymine" },
      { id: "E", text: "Uracil" },
    ],
  },
  {
    id: 3, number: 3, marks: 4,
    content: "What type of chemical bond holds the two strands of a DNA double helix together?",
    options: [
      { id: "A", text: "Covalent bonds" },
      { id: "B", text: "Ionic bonds" },
      { id: "C", text: "Hydrogen bonds" },
      { id: "D", text: "Metallic bonds" },
      { id: "E", text: "Disulfide bonds" },
    ],
  },
  {
    id: 4, number: 4, marks: 4,
    content: "Which organelle is responsible for cellular respiration and ATP generation?",
    options: [
      { id: "A", text: "Lysosome" },
      { id: "B", text: "Nucleus" },
      { id: "C", text: "Chloroplast" },
      { id: "D", text: "Mitochondrion" },
      { id: "E", text: "Peroxisome" },
    ],
  },
  {
    id: 5, number: 5, marks: 4,
    content: "What is the process of cell division that results in four daughter cells, each with half the number of chromosomes of the parent cell?",
    options: [
      { id: "A", text: "Mitosis" },
      { id: "B", text: "Meiosis" },
      { id: "C", text: "Binary fission" },
      { id: "D", text: "Budding" },
      { id: "E", text: "Cytokinesis" },
    ],
  },
  {
    id: 6, number: 6, marks: 4,
    content: "Which of the following is a characteristic of prokaryotic cells?",
    options: [
      { id: "A", text: "Presence of membrane-bound organelles" },
      { id: "B", text: "Linear DNA associated with histones" },
      { id: "C", text: "Presence of 70S ribosomes in the cytoplasm" },
      { id: "D", text: "A nuclear envelope with pores" },
      { id: "E", text: "Divide by mitosis and meiosis" },
    ],
    imageUrl: "/images/cell_organelles.png",
    imageCaption: "Figure 14.1: Structural comparison of cellular organelles (Reference only)",
  },
    {
    id: 1, number: 7, marks: 4,
    content: "පහත සදහන් ජලයේ ගුණ සහ කෘත්‍ය අතරින් නිවැරදි සංකලනය වන්නේ?",
    options: [
      { id: "A", text: "අයනික ස්වභාවය - ග්ලූකෝස් ජලයේ දියවීම" },
      { id: "B", text: "හිමායනයේදී සිදුවන ප්‍රසාරණය - 0°C දී ජලයට උපරිම ඝනත්වයක් ඇත" },
      { id: "C", text: "අධික විශිෂ්ට තාපය - ශාක දේහ පෘෂ්ඨය සිසිල් වීම" },
      { id: "D", text: "ඉහළ පෘෂ්ඨික ආතතිය - දිය ලිස්සන්නා ජල පෘෂ්ඨය මත ඇවිදීම" },
      { id: "E", text: "ආසක්තිය - ධ්‍රැව ප්‍රදේශ වල ප්ල ස්කධ තුළ සිටින ජිටිත් ශිත සෘතුවේදී නොනැසී පැවතීම" },
    ],
  },
];

// Test data only. In production both start as {}.
export const initialAnswers = {
};

export const initialFlagged = {  };

  export const apiResponse ={
    "data": {
      "id": 10,
      "created_at": "2026-11-22T14:26:31.171Z",
      "updated_at": "2026-11-27T20:40:00.76Z",
      "title": "A/L Biology - 2026 Model Paper 01",
      "description": "ජීව විද්‍යාව - බහුවරණ ප්‍රශ්න පත්‍රය",
      "medium": "Sinhala",
      "stream": ["Bio Science"],
      "is_visible": true,
      "is_deleted": false,
      "duration_min": 120,
      "release_date": "2026-11-28T00:00:00+05:30",
      "end_date": "2026-12-3T23:59:00+05:30",
      "marking_scheme_url": "https://stlearnsteermedia01.blob.core.windows.net/media/uploads/Screenshot_2026_11_27_at_20_08_22_b478c736dd.png",
      "subject_id": 1,
      "unit_id": 1,
      "is_mock": true,
      "session_number": 1,
      "questions": [
        {
          "id": 1001,
          "quiz_id": 10,
          "type": "STANDARD",
          "text_markdown": "පහත සදහන් ජලයේ ගුණ සහ කෘත්‍ය අතරින් නිවැරදි සංකලනය වන්නේ?",
          "image_url": null,
          "unit_name": "ජීවයේ රසායනික හා සෛලීය පදනම",
          "points": 4,
          "order_index": 1,
          "metadata": {},
          "options": [
            {
              "id": 5001,
              "question_id": 1001,
              "order_index": 1,
              "text": "අයනික ස්වභාවය - ග්ලූකෝස් ජලයේ දියවීම",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5002,
              "question_id": 1001,
              "order_index": 2,
              "text": "හිමායනයේදී සිදුවන ප්‍රසාරණය - 0°C දී ජලයට උපරිම ඝනත්වයක් ඇත.",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5003,
              "question_id": 1001,
              "order_index": 3,
              "text": "අධික විශිෂ්ට තාපය - ශාක දේහ පෘෂ්ඨය සිසිල් වීම",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5004,
              "question_id": 1001,
              "order_index": 4,
              "text": "ඉහළ පෘෂ්ඨික ආතතිය - දිය ලිස්සන්නා ජල පෘෂ්ඨය මත ඇවිදීම",
              "image_url": null,
              "metadata": {},
              "is_correct": true
            },
            {
              "id": 5005,
              "question_id": 1001,
              "order_index": 5,
              "text": "ආසක්තිය - ධ්‍රැව ප්‍රදේශ වල ජල ස්කන්ධ තුළ සිටින ජීවීන් ශීත ඍතුවේදී නොනැසී පැවතීම",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            }
          ],
          "explanations": [
            {
              "label": "(1)",
              "is_correct": false,
              "text": "ග්ලූකෝස් ධ්‍රැවීය අණුවකි. එය ජලයේ දියවේ. ජල අණු එක් එක් ද්‍රාව්‍ය අණු වටකර, ඒවා සමග හයිඩ්‍රජන් බන්ධන සාදයි. එම නිසා ද්‍රාව්‍යතාව අයනික ස්වභාවය මත නොව, ද්‍රාව්‍යයක ධ්‍රැවීයතාව මත රදා පවතී."
            },
            {
              "label": "(2)",
              "is_correct": false,
              "text": "ද්‍රව්‍යයක උෂ්ණත්වය වැඩිවන විට ඝනත්වය අඩුවේ. ජලයේ උෂ්ණත්වය 4°C ට වඩා අඩුවන විට හිමායනය වීම ආරම්භ වී අයිස් කුට්ටි ලෙස ස්ඵටික දැලිස් සාදයි. ඒ අනුව ජලයට 4°C දී උපරිම ඝනත්වයක් ඇත."
            },
            {
              "label": "(3)",
              "is_correct": false,
              "text": "ජලයේ අධික විශිෂ්ට තාපය නිසා ජීවි පද්ධති සහ ජල ස්කන්ධ තුල ජලය තාප ස්වාරක්ෂකයක් ලෙස ක්‍රියා කරයි. නමුත් ශාක දේහ පෘෂ්ඨ සිසිල් කරනු ලබන්නේ ජලයේ අධික වාෂ්පීකරණ තාපයක් ඇති නිසාය."
            },
            {
              "label": "(4)",
              "is_correct": true,
              "text": "ජලයට ඉහල පෘෂ්ටික ආතතියක් ඇත. එම නිසා ජලජ පද්ධතියක ඉහල පෘෂ්ටයේ ජල අණු, පහල පෘෂ්ටයේ ජල අණු මගින් ආකර්‌ෂණය කර ජල පටලයක් සාදයි. මේ නිසා කුඩා කෘමින්ට පොකුණක ජල පෘෂ්ටය මත ඇවිදීමට හැකිය. දිය ලිස්සන්නා යනු කෘමි විශේෂයකි."
            },
            {
              "label": "(5)",
              "is_correct": false,
              "text": "4°C දී ජලයට උපරිම ඝනත්වයක් ඇති නිසා ජල ස්කන්ධවල මතුපිට පෘෂ්ඨයේ අයිස් පාවේ. මෙය ධ්‍රැව ප්‍රදේශ වල ජල ස්කන්ධ තුල සිටින ජීවීන්ට ශීත ඍතුවේදී නොනැසී සිටීමට දායක වේ."
            }
          ]
        },
        {
          "id": 1002,
          "quiz_id": 10,
          "type": "STANDARD",
          "text_markdown": "ජෛව පරිණාමයේ දී සිදුවන්නට ඇතැයි සැලකෙන පියවර කිහිපයක් පහත දක්වා ඇත.\n\n* **A.** ලිපිඩ වලින් වටවූ ආශයිකා තුළට RNA සහ වෙනත් කාබනික අණු ඇසිරීමෙන් මුල්ම ජීවීන්ට සමාන ලෙස ප්‍රාක් සෛල ඇතිවීම\n* **B.** මුල්ම ප්‍රභාසංශ්ලේෂකයන් ලෙස සයනොබැක්ටීරියා ඇතිවීම\n* **C.** කුඩා අකාබනික අණුවල අජෛවී සංශ්ලේෂණය නිසා කුඩා කාබනික අණු ඇතිවීම\n* **D.** කුඩා කාබනික අණු බහු අවයවීකරණයෙන් කාබනික මහා අණු ඇතිවීම\n\nඉහත අවස්ථාවල නිවැරදි අනුපිළිවෙළ වන්නේ",
          "image_url": null,
          "unit_name": "ජීවයේ පරිණාමය හා විවිධත්වය",
          "points": 4,
          "order_index": 2,
          "metadata": {},
          "options": [
            {
              "id": 5006,
              "question_id": 1002,
              "order_index": 1,
              "text": "D, C, B, A",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5007,
              "question_id": 1002,
              "order_index": 2,
              "text": "C, D, A, B",
              "image_url": null,
              "metadata": {},
              "is_correct": true
            },
            {
              "id": 5008,
              "question_id": 1002,
              "order_index": 3,
              "text": "C, D, B, A",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5009,
              "question_id": 1002,
              "order_index": 4,
              "text": "C, D, A, B",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5010,
              "question_id": 1002,
              "order_index": 5,
              "text": "B, D, C, A",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            }
          ],
          "explanations": [
            {
              "label": "(1)",
              "is_correct": false,
              "text": "මුලින්ම ආදි පෘථිවි වායුගෝලයේ තිබූ කුඩා අකාබනික අණු (ජල වාෂ්ප, මීතේන්, ඇමෝනියා වැනි) අජෛවී ලෙස සංශ්ලේෂණය වී ඇමයිනෝ අම්ල, නයිට්‍රජනීය භෂ්ම වැනි කුඩා කාබනික අණු සෑදිණි."
            },
            {
              "label": "(2)",
              "is_correct": true,
              "text": "එම කුඩා කාබනික අණු එකිනෙක බැඳී බහු අවයවීකරණය වීමෙන් ප්‍රෝටීන සහ න්‍යෂ්ටික අම්ල (RNA) වැනි කාබනික මහා අණු ඇති විය."
            },
            {
              "label": "(3)",
              "is_correct": false,
              "text": "මෙලෙස සෑදුණු RNA සහ අනෙකුත් කාබනික අණු, ලිපිඩ පටල වලින් වටවූ ආශයිකා තුළට ඇසිරීමෙන් මුල්ම ප්‍රාක් සෛල බිහි විය."
            },
            {
              "label": "(4)",
              "is_correct": false,
              "text": "කාලයත් සමඟ සැබෑ සෛල පරිණාමය වූ පසු, මුල්ම ප්‍රභාසංශ්ලේෂක ජීවීන් ලෙස සයනොබැක්ටීරියා බිහි විය."
            }
          ]
        },
        {
          "id": 1003,
          "quiz_id": 10,
          "type": "STANDARD",
          "text_markdown": "ස්ථුල කෝණාස්තර සහ දෘඪස්තර පටක නිවැරදිව සංසන්දනය කර නොමැත්තේ පහත සඳහන් කවරක ද? (ස්ථුල කෝණාස්තර | දෘඪස්තර)",
          "image_url": null,
          "unit_name": "ශාක ආකාරය සහ ක්‍රියාකාරිත්වය",
          "points": 4,
          "order_index": 3,
          "metadata": {},
          "options": [
            {
              "id": 5011,
              "question_id": 1003,
              "order_index": 1,
              "text": "යාන්ත්‍රික සන්ධාරණයට වැදගත් වේ. | යාන්ත්‍රික සන්ධාරණයට වැදගත් වේ.",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5012,
              "question_id": 1003,
              "order_index": 2,
              "text": "ප්‍රධාන සෛල බිත්ති සංඝටකය සෙලියුලෝස්ය. | ප්‍රධාන සෛල බිත්ති සංඝටක සෙලියුලෝස් සහ ලිග්නින් ය.",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5013,
              "question_id": 1003,
              "order_index": 3,
              "text": "ප්‍රාථමික බිත්තියක් සහිත සෛල අජීවී වේ | ද්විතීයික බිත්තියක් සහිත සෛල අජීවී වේ",
              "image_url": null,
              "metadata": {},
              "is_correct": true
            },
            {
              "id": 5014,
              "question_id": 1003,
              "order_index": 4,
              "text": "සෛලම පටකයේ නැත. | සෛලම පටකයේ ඇත.",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5015,
              "question_id": 1003,
              "order_index": 5,
              "text": "සෛල බිත්ති විෂමකාරව ඝන වී ඇත | සෛල බිත්ති සමකාරව ඝන වී ඇත.",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            }
          ],
          "explanations": [
            {
              "label": "(1)",
              "is_correct": false,
              "text": "නිවැරදියි: ස්ථුලකෝණාස්තර සහ දෘඪස්තර යන පටක දෙකම ශාකයට යාන්ත්‍රික සන්ධාරණය ලබා දෙයි."
            },
            {
              "label": "(2)",
              "is_correct": false,
              "text": "නිවැරදියි: ස්ථුලකෝණාස්තර සෛල බිත්ති ප්‍රධාන වශයෙන් සෙලියුලෝස් වලින් සෑදී ඇති අතර, දෘඪස්තර සෛල බිත්තිවල සෙලියුලෝස් සහ ලිග්නින් අඩංගු වේ."
            },
            {
              "label": "(3)",
              "is_correct": true,
              "text": "වැරදියි: ස්ථුලකෝණාස්තර සෛලවලට ඇත්තේ ප්‍රාථමික සෛල බිත්තියක් පමණක් වන අතර, පරිණත වූ විටත් ඒවා සජීවී සෛල වේ. දෘඪස්තර සෛලවල ලිග්නින් තැන්පත් වූ ද්විතීයික බිත්තියක් ඇති අතර පරිණත වූ විට ඒවා අජීවී වේ."
            },
            {
              "label": "(4)",
              "is_correct": false,
              "text": "නිවැරදියි: සෛලම පටකය තුළ ස්ථූලකෝණාස්තර සෛල අඩංගු නොවේ. නමුත් සෛලම තන්තු ලෙස දෘඪස්තර සෛල සෛලම පටකය තුළ පවතී."
            },
            {
              "label": "(5)",
              "is_correct": false,
              "text": "නිවැරදියි: ස්ථූලකෝණාස්තර සෛල බිත්තිවල මුළු ආශ්‍රිතව වැඩිපුර ඝන වී ඇති නිසා විෂමකාරව ඝන වී ඇත. දෘඪස්තර සෛල බිත්ති මුළු පෘෂ්ඨය පුරාම සමකාරව ඝන වී ඇත."
            }
          ]
        },
        {
          "id": 1004,
          "quiz_id": 10,
          "type": "STANDARD",
          "text_markdown": "මානව හෘදයේ සන්නායක පද්ධතියට අයත් ව්‍යුහයන් ඒවා පිහිටන ස්ථාන නිවැරදිව සඳහන් ප්‍රකාශය තෝරන්න.",
          "image_url": null,
          "unit_name": "සත්ත්ව ආකාරය සහ ක්‍රියාකාරිත්වය",
          "points": 4,
          "order_index": 4,
          "metadata": {},
          "options": [
            {
              "id": 5016,
              "question_id": 1004,
              "order_index": 1,
              "text": "සයිනොහෘත් කර්‌ණික ගැටය - වම් කර්‌ණිකාවේ මයෝකාඩියම තුල",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5017,
              "question_id": 1004,
              "order_index": 2,
              "text": "කණිකා කෝෂිකා ගැටය - දකුණු කර්‌ණිකා බිත්තියේ",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5018,
              "question_id": 1004,
              "order_index": 3,
              "text": "හිස් ගොනුව - අන්තර් කෝෂිකා ආවාරයේ පහළ කොටසේ",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5019,
              "question_id": 1004,
              "order_index": 4,
              "text": "පර්කින්ජි තන්තු - කර්‌ණිකා බිත්තියේ",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5020,
              "question_id": 1004,
              "order_index": 5,
              "text": "හිස් ගොනුවේ ශාඛාවන් - අන්තර් කෝෂිකා ආවාරයේ",
              "image_url": null,
              "metadata": {},
              "is_correct": true
            }
          ],
          "explanations": [
            {
              "label": "(1)",
              "is_correct": false,
              "text": "SA ගැටය පිහිටා ඇත්තේ වම් කර්‌ණිකාවේ නොව, දකුණු කර්‌ණිකා බිත්තියේය (උත්තර මහා ශිරාව හෘදයට විවෘත වන ස්ථානයට ආසන්නව)."
            },
            {
              "label": "(2)",
              "is_correct": false,
              "text": "කණිකා කෝෂිකා ගැටය (AV ගැටය) පිහිටා ඇත්තේ දකුණු කණිකා බිත්තියේ නොව, දකුණු කර්‌ණිකාව හා වම් කර්‌ණිකාව අතර පිහිටන කර්‌ණික ආවාර බිත්තියේ ය."
            },
            {
              "label": "(3)",
              "is_correct": false,
              "text": "හිස් ගොනුව පිහිටා ඇත්තේ අන්තර් කෝෂිකා ආවාරයේ පහළ කොටසේ නොව, කෝශිකාන්තර ආවාරයේ ඉහළ කොටසේ ය."
            },
            {
              "label": "(4)",
              "is_correct": false,
              "text": "පර්කින්ජි තන්තු විහිදී ඇත්තේ කණිකා මයෝකාඩියමේ නොව, කෝෂිකා මයෝකාඩියම පුරා ය."
            },
            {
              "label": "(5)",
              "is_correct": true,
              "text": "හිස් ගොනුවෙන් බෙදී යන දකුණු හා වම් හිස් ගොනුවේ ශාඛාවන් හෘදයේ අග්‍රය දෙසට අන්තර් කෝෂිකා ආවාරය දිගේ ගමන් කරයි."
            }
          ]
        },
        {
          "id": 1005,
          "quiz_id": 10,
          "type": "STANDARD",
          "text_markdown": "මිනිස් වෘක්කාණුව පිළිබඳ පහත සඳහන් ප්‍රකාශ අතුරෙන් වැරදි වන්නේ කුමක් ද?/කුමන ඒවා ද?",
          "image_url": null,
          "unit_name": "සත්ත්ව ආකාරය සහ ක්‍රියාකාරිත්වය",
          "points": 4,
          "order_index": 5,
          "metadata": {},
          "options": [
            {
              "id": 5021,
              "question_id": 1005,
              "order_index": 1,
              "text": "(A) ජලය ප්‍රතිශෝෂණය අවිදුර සංවලිත නාලිකාවේදී හෙන්ලේ පුඩුවේ ආරෝහණ බාහුවේදී සහ විදුර සංවලිත නාලිකාවේදී සිදුවිය හැකිය.",
              "image_url": null,
              "metadata": {},
              "is_correct": true
            },
            {
              "id": 5022,
              "question_id": 1005,
              "order_index": 2,
              "text": "(B) අවිදුර සංවලිත නාලිකාවේදී යූරියා සක්‍රිය ලෙස ප්‍රතිශෝෂණය කෙරේ.",
              "image_url": null,
              "metadata": {},
              "is_correct": true
            },
            {
              "id": 5023,
              "question_id": 1005,
              "order_index": 3,
              "text": "(C) ජක්ස්ට මජ්ජා වෘක්කාණු වලට මජ්ජාවේ ගැඹුරට විහිදෙන හෙන්ලේ පුඩු ඇත.",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            },
            {
              "id": 5024,
              "question_id": 1005,
              "order_index": 4,
              "text": "(D) Na+ විදුර සංවලිත නලිකාවේදී ස්‍රාවය වීම සිදුවේ.",
              "image_url": null,
              "metadata": {},
              "is_correct": true
            },
            {
              "id": 5025,
              "question_id": 1005,
              "order_index": 5,
              "text": "(E) එය රුධිර පරිමාව පාලනය කිරීමට උපකාරී වේ.",
              "image_url": null,
              "metadata": {},
              "is_correct": false
            }
          ],
          "explanations": [
            {
              "label": "(A)",
              "is_correct": true,
              "text": "හෙන්ලේ පුඩුවේ ආරෝහණ බාහුව ජලයට අපාරගම්‍ය වේ. ජලය ප්‍රතිශෝෂණය සිදුවන්නේ අවිදුර සංවලිත නාලිකාව, හෙන්ලේ පුඩුවේ අවරෝහණ බාහුව, විදුර සංවලිත නාලිකාව සහ සංග්‍රාහක ප්‍රණාලයේදීය."
            },
            {
              "label": "(B)",
              "is_correct": true,
              "text": "අවිදුර සංවලිත නාලිකාවේදී යූරියා ප්‍රතිශෝෂණය වන්නේ අක්‍රියව (විසරණය මගින්) මිස සක්‍රියව නොවේ."
            },
            {
              "label": "(C)",
              "is_correct": false,
              "text": "ජක්ස්ට මජ්ජා වෘක්කාණු වලට වෘක්ක මජ්ජාව තුළට ගැඹුරට විහිදෙන දිග හෙන්ලේ පුඩු පවතී."
            },
            {
              "label": "(D)",
              "is_correct": true,
              "text": "Na+ විදුර සංවලිත නාලිකාවේදී ස්‍රාවය නොවේ. නමුත් ප්‍රතිශෝෂණය වේ."
            },
            {
              "label": "(E)",
              "is_correct": false,
              "text": "රුධිර පරිමාව සහ රුධිර පීඩනය නියතව පවත්වා ගැනීමට වෘක්කාණු උපකාරී වේ."
            }
          ]
        }
      ]
    }
  }
  export const getApiResponse = () => apiResponse;

  export const mockQuestions = apiResponse.data.questions;