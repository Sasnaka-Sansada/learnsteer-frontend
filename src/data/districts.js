export const SRI_LANKA_DISTRICTS = Object.freeze({
  AMPARA: "Ampara",
  ANURADHAPURA: "Anuradhapura",
  BADULLA: "Badulla",
  BATTICALOA: "Batticaloa",
  COLOMBO: "Colombo",
  GALLE: "Galle",
  GAMPAHA: "Gampaha",
  HAMBANTOTA: "Hambantota",
  JAFFNA: "Jaffna",
  KALUTARA: "Kalutara",
  KANDY: "Kandy",
  KEGALLE: "Kegalle",
  KILINOCHCHI: "Kilinochchi",
  KURUNEGALA: "Kurunegala",
  MANNAR: "Mannar",
  MATALE: "Matale",
  MATARA: "Matara",
  MONERAGALA: "Monaragala",
  MULLAITIVU: "Mullaitivu",
  NUWARA_ELIYA: "Nuwara Eliya",
  POLONNARUWA: "Polonnaruwa",
  PUTTALAM: "Puttalam",
  RATNAPURA: "Ratnapura",
  TRINCOMALEE: "Trincomalee",
  VAVUNIYA: "Vavuniya",
});

// Alphabetical list for dropdowns.
export const DISTRICT_OPTIONS = Object.values(SRI_LANKA_DISTRICTS).sort();

// Older or misspelled values that may already be saved in the database.
const DISTRICT_ALIASES = {
  moneragala: "Monaragala",
  nuwara: "Nuwara Eliya",
  nuwaraeliya: "Nuwara Eliya",
  batticalo: "Batticaloa",
  batti: "Batticaloa",
  trinco: "Trincomalee",
  hambanthota: "Hambantota",
  kegalla: "Kegalle",
  rathnapura: "Ratnapura",
  kaluthara: "Kalutara",
  kurunegalla: "Kurunegala",
  kilinochi: "Kilinochchi",
  mullaitive: "Mullaitivu",
  mullathivu: "Mullaitivu",
  mulaitivu: "Mullaitivu",
  vavniya: "Vavuniya",
};

// "colombo ", "Kegalla District" etc. -> official name.
// Unrecognised text is returned unchanged so no saved data is lost.
export const normalizeDistrict = (value) => {
  if (!value) return "";
  const key = String(value)
    .toLowerCase()
    .replace(/\bdistrict\b/g, "")
    .replace(/[^a-z]/g, "");
  const match = DISTRICT_OPTIONS.find(
    (name) => name.toLowerCase().replace(/\s/g, "") === key
  );
  return match || DISTRICT_ALIASES[key] || value;
};