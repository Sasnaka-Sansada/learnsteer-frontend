
import Papa from "papaparse";

const SHEET_URL = import.meta.env.VITE_ACHIEVEMENTS_CSV_URL;

/**
 * Safely read a CSV value.
 */
function getValue(row, key) {
  return String(row[key] ?? "").trim();
}

/**
 * Convert Google Drive sharing links into displayable image URLs.
 */
function normalizePhotoUrl(url) {
  if (!url) return "";

  const match = url.match(
    /(?:id=|\/file\/d\/)([a-zA-Z0-9_-]+)/
  );

  if (match) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
  }

  return url;
}

/**
 * Normalize Google Sheets row into AchievementCard data.
 *
 * Expected columns:
 * name, district, stream, islandRank,
 * districtRank, zScore, photo
 */
function normalizeStudent(row, index) {
  const name = getValue(row, "name");

  const district = getValue(row, "district");
  const stream = getValue(row, "stream");

  const islandRank = getValue(row, "islandRank");
  const districtRank = getValue(row, "districtRank");

  const zScore = getValue(row, "zScore");
  const photo = getValue(row, "photo");

  return {
    id:
      getValue(row, "id") ||
      `student-${index + 1}`,

    name,

    photo: normalizePhotoUrl(photo),

    district,
    stream,

    islandRank,
    districtRank,
    zScore,

    achievement: islandRank
      ? `Island Rank #${islandRank}`
      : "A/L Achiever",

    // The current public Google Sheet does not
    // contain subject names or grades.
    results: {},
  };
}

/**
 * Fetch and parse Google Sheets CSV data.
 */
export async function getAchievements() {
  if (!SHEET_URL) {
    throw new Error(
      "Google Sheets CSV URL is missing. Add VITE_ACHIEVEMENTS_CSV_URL to your .env file."
    );
  }

  try {
    // Prevent browser caching.
    const separator = SHEET_URL.includes("?") ? "&" : "?";

    const url = `${SHEET_URL}${separator}_=${Date.now()}`;

    //console.log("Fetching achievements from Google Sheets...");

    const response = await fetch(url, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `Google Sheets request failed. HTTP status: ${response.status}`
      );
    }

    const csv = await response.text();

    // Debug: inspect the actual response.
    //console.log("Google Sheets CSV response preview:");
    //console.log(csv.slice(0, 1500));

    if (!csv.trim()) {
      throw new Error(
        "Google Sheets returned an empty response."
      );
    }

    // Detect HTML instead of CSV.
    if (
      csv.trimStart().startsWith("<!DOCTYPE html") ||
      csv.trimStart().startsWith("<html")
    ) {
      throw new Error(
        "Google Sheets returned an HTML page instead of CSV. Check your Publish to web CSV URL."
      );
    }

    // Parse CSV.
    const parsed = Papa.parse(csv, {
      header: true,
      skipEmptyLines: "greedy",

      transformHeader: (header) => header.trim(),

      dynamicTyping: false,
    });

    // Debug: inspect parsed headers and data.
    //console.log("Google Sheets CSV headers:", parsed.meta.fields);

    //console.log("Google Sheets first rows:",parsed.data.slice(0, 3));

    if (parsed.errors.length > 0) {
      //console.warn("Google Sheets CSV parsing warnings:", parsed.errors);
    }

    // Validate expected columns.
    const headers = parsed.meta.fields || [];

    const requiredColumns = [
      "name",
      "district",
      "stream",
      "islandRank",
      "districtRank",
      "zScore",
      "photo",
    ];

    const missingColumns = requiredColumns.filter(
      (column) => !headers.includes(column)
    );

    if (missingColumns.length > 0) {
      throw new Error(
        `CSV is missing these columns: ${missingColumns.join(", ")}. Check your Sheet1 headings and published CSV URL.`
      );
    }

    // If publicationStatus exists, only show PUBLISHED rows.
    const hasPublicationStatus =
      headers.includes("publicationStatus");

    const students = parsed.data
      .filter((row) => {
        const name = getValue(row, "name");
        const islandRank = getValue(row, "islandRank");

        const status = getValue(
          row,
          "publicationStatus"
        ).toUpperCase();

        const isPublished = hasPublicationStatus
          ? status === "PUBLISHED"
          : true;

        return (
          name !== "" &&
          islandRank !== "" &&
          isPublished
        );
      })
      .map((row, index) =>
        normalizeStudent(row, index)
      );

    //console.log(`Successfully loaded ${students.length} achievements.`);

    return students;
  } catch (error) {
    console.error("Achievement service error:",error);

    throw error;
  }
}
