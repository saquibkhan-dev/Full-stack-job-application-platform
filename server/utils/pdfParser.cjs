const pdfParse = require("pdf-parse");

module.exports = async function parsePdf(buffer) {
  const data = await pdfParse(buffer);
  return data.text;
};
