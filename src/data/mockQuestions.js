// ─── Mock data ────────────────────────────────────────────────────────────────
const mockQuestions = [
  {
    id: 1,
    number: 1,
    content: "Which of the following is the primary site of photosynthesis in a eukaryotic plant cell?",
    marks: 4,
    options: [
      { id: "A", text: "Mitochondria" },
      { id: "B", text: "Chloroplast" },
      { id: "C", text: "Ribosome" },
      { id: "D", text: "Golgi apparatus" },
      { id: "E", text: "Endoplasmic reticulum" }
    ]
  },
  {
    id: 2,
    number: 2,
    content: "Which of the following nitrogenous bases is found in RNA but NOT in DNA?",
    marks: 4,
    options: [
      { id: "A", text: "Adenine" },
      { id: "B", text: "Cytosine" },
      { id: "C", text: "Guanine" },
      { id: "D", text: "Thymine" },
      { id: "E", text: "Uracil" }
    ]
  },
  {
    id: 3,
    number: 3,
    content: "What type of chemical bond holds the two strands of a DNA double helix together?",
    marks: 4,
    options: [
      { id: "A", text: "Covalent bonds" },
      { id: "B", text: "Ionic bonds" },
      { id: "C", text: "Hydrogen bonds" },
      { id: "D", text: "Metallic bonds" },
      { id: "E", text: "Disulfide bonds" }
    ]
  },
  {
    id: 4,
    number: 4,
    content: "Which organelle is responsible for cellular respiration and ATP generation?",
    marks: 4,
    options: [
      { id: "A", text: "Lysosome" },
      { id: "B", text: "Nucleus" },
      { id: "C", text: "Chloroplast" },
      { id: "D", text: "Mitochondrion" },
      { id: "E", text: "Peroxisome" }
    ]
  },
  {
    id: 5,
    number: 5,
    content: "What is the process of cell division that results in four daughter cells, each with half the number of chromosomes of the parent cell?",
    marks: 4,
    options: [
      { id: "A", text: "Mitosis" },
      { id: "B", text: "Meiosis" },
      { id: "C", text: "Binary fission" },
      { id: "D", text: "Budding" },
      { id: "E", text: "Cytokinesis" }
    ]
  },
  ...Array.from({ length: 8 }, (_, i) => ({
    id: i + 6,
    number: i + 6,
    content: `Which biological process is correctly associated with the organelle or enzyme responsible for its execution in eukaryotic cells? (Topic Part ${i + 6})`,
    marks: 4,
    options: [
      { id: "A", text: "Translation occurs on free ribosomes or rough ER" },
      { id: "B", text: "Transcription takes place in the nucleolus only" },
      { id: "C", text: "Lipid synthesis takes place in the lysosome" },
      { id: "D", text: "Protein degradation happens in the centriole" },
      { id: "E", text: "Glycolysis takes place inside the mitochondrial matrix" }
    ]
  })),
  {
    id: 14,
    number: 14,
    content: "Which of the following is a characteristic of prokaryotic cells?",
    marks: 4,
    options: [
      { id: "A", text: "Presence of membrane-bound organelles" },
      { id: "B", text: "Linear DNA associated with histones" },
      { id: "C", text: "Presence of 70S ribosomes in the cytoplasm" },
      { id: "D", text: "A nuclear envelope with pores" },
      { id: "E", text: "Divide by mitosis and meiosis" }
    ],
    imageUrl: "/images/cell_organelles.png",
    imageCaption: "Figure 14.1: Structural comparison of cellular organelles (Reference only)"
  },
  ...Array.from({ length: 36 }, (_, i) => {
    const qNum = i + 15;
    return {
      id: qNum,
      number: qNum,
      content: `Biology Question ${qNum}: Identify the key macromolecule or enzyme involved in the transport mechanism of cells.`,
      marks: 4,
      options: [
        { id: "A", text: `Active transport via carrier proteins utilizing ATP for Question ${qNum}` },
        { id: "B", text: `Facilitated diffusion through channel proteins for Question ${qNum}` },
        { id: "C", text: `Simple diffusion of polar molecules across lipid bilayer for Question ${qNum}` },
        { id: "D", text: `Osmosis of water molecules against concentration gradient for Question ${qNum}` },
        { id: "E", text: `Endocytosis of large macromolecules without vesicular formation for Question ${qNum}` }
      ]
    };
  })
];

const initialAnswers = {
  0: "B", 1: "E", 2: "C", 4: "A", 5: "A", 6: "A", 7: "A", 8: "A", 9: "A", 10: "A",
  12: "C", 13: "C", 16: "B", 20: "A", 23: "D",
  26: "A", 27: "B", 28: "C", 29: "D", 30: "E",
  31: "A", 32: "B", 33: "C", 34: "D", 35: "E",
  36: "A", 37: "B", 38: "C", 39: "D", 40: "E",
  41: "A", 42: "B", 43: "C"
};

const initialFlagged = { 3: true, 11: true };

// ─── Practice mode + answer key ───────────────────────────────────────────────
const PRACTICE_MODE = true;
const correctById = { 1: "B", 2: "E", 3: "C", 4: "D", 5: "B", 14: "C" };
const getCorrectId = (q) => q.correctId ?? correctById[q.id] ?? "A";

export { mockQuestions,initialAnswers,initialFlagged,getCorrectId};