export const samplePaper = {
    id: "2024-AL-PHY-PART1",
    title: "2024 A/L Physics - Part I",
    durationMinutes: 120,
    questions: Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        number: i + 1,
        // Tall narrow image for question stem to simulate real paper cuts
        questionImage: `https://placehold.co/700x150/f1f5f9/1e293b?text=Question+${i+1}+Stem+(Sinhala+Image)`,
        options: [
            { id: "1", type: "image", content: `https://placehold.co/300x40/ffffff/000000?text=Q${i+1}+Option+1` },
            { id: "2", type: "image", content: `https://placehold.co/300x40/ffffff/000000?text=Q${i+1}+Option+2` },
            { id: "3", type: "image", content: `https://placehold.co/300x40/ffffff/000000?text=Q${i+1}+Option+3` },
            { id: "4", type: "image", content: `https://placehold.co/300x40/ffffff/000000?text=Q${i+1}+Option+4` },
            { id: "5", type: "image", content: `https://placehold.co/300x40/ffffff/000000?text=Q${i+1}+Option+5` },
        ]
    }))
};