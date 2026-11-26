export const mockQuestions = [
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
  0: "B", 1: "E", 2: "E", 4: "A", 5:"A"
};

export const initialFlagged = {  };

// Placeholder key. Replace with a `correctId` field on each question from your API.
export const correctById = { 1: "B", 2: "E", 3: "C", 4: "D", 5: "B", 6: "A",7:"D" };