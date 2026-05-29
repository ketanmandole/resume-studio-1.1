const sampleData = {
  name: "Aarav Sharma",
  title: "Frontend Developer",
  email: "aarav@example.com",
  phone: "+91 98765 43210",
  location: "Bengaluru, India",
  website: "aarav.dev",
  linkedin: "linkedin.com/in/aaravsharma",
  github: "github.com/aarav-ui",
  summary: "Creative frontend developer with 3+ years of experience building accessible, responsive web apps with clean interfaces, fast performance, and reliable user flows.",
  experience: "Frontend Developer | PixelCraft Labs, 2023 - Present | Built reusable UI components, improved page speed by 38%, and shipped responsive dashboards for 40k+ monthly users.\nWeb Developer Intern | BrightByte, 2022 - 2023 | Created landing pages, fixed UI bugs, and supported analytics setup across marketing campaigns.",
  projects: "Resume Studio | HTML, CSS, JavaScript | Built a live resume editor with theme controls, instant preview, and local document export.\nTaskFlow Dashboard | React, Charts, REST API | Designed clean task analytics screens and reduced repeated support questions with better status states.",
  education: "B.Tech in Computer Science | PES University, 2022 | Coursework in web engineering, data structures, and human-computer interaction.",
  skills: "HTML, CSS, JavaScript, React, Git, Figma, Accessibility, Responsive Design",
  certifications: "Google UX Design, Meta Front-End Developer",
  languages: "English, Hindi, Kannada",
  achievements: "Performance Award | PixelCraft Labs | Recognized for improving Core Web Vitals across the customer portal."
};

const emptyData = Object.fromEntries(Object.keys(sampleData).map((key) => [key, ""]));
const fields = Object.fromEntries([...document.querySelectorAll("[data-field]")].map((field) => [field.dataset.field, field]));

const preview = {
  avatar: document.getElementById("previewAvatar"),
  name: document.getElementById("previewName"),
  title: document.getElementById("previewTitle"),
  contactList: document.getElementById("contactList"),
  summary: document.getElementById("previewSummary"),
  experience: document.getElementById("previewExperience"),
  projects: document.getElementById("previewProjects"),
  education: document.getElementById("previewEducation"),
  skills: document.getElementById("previewSkills"),
  certifications: document.getElementById("previewCertifications"),
  languages: document.getElementById("previewLanguages"),
  achievements: document.getElementById("previewAchievements"),
  scoreValue: document.getElementById("scoreValue"),
  scoreBar: document.getElementById("scoreBar")
};

function setFormData(data) {
  Object.entries(fields).forEach(([key, field]) => {
    field.value = data[key] || "";
  });
  updatePreview();
}

function safeText(value, fallback) {
  const text = value.trim();
  return text || fallback;
}

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts[0]?.[0] || "Y") + (parts[1]?.[0] || "R");
}

function splitList(value) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function renderContact() {
  const contactItems = [fields.email.value, fields.phone.value, fields.location.value, fields.website.value, fields.linkedin.value, fields.github.value]
    .map((item) => item.trim())
    .filter(Boolean);

  preview.contactList.innerHTML = "";
  contactItems.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    preview.contactList.appendChild(li);
  });
}

function renderLines(container, value, emptyText) {
  const lines = value.split("\n").map((line) => line.trim()).filter(Boolean);
  container.innerHTML = "";

  if (!lines.length) {
    const item = document.createElement("p");
    item.textContent = emptyText;
    container.appendChild(item);
    return;
  }

  lines.forEach((line) => {
    const item = document.createElement("div");
    const [heading, meta, ...details] = line.split("|").map((part) => part.trim());
    item.className = "timeline-item";

    const strong = document.createElement("strong");
    strong.textContent = heading || line;
    item.appendChild(strong);

    if (meta) {
      const em = document.createElement("em");
      em.textContent = meta;
      item.appendChild(em);
    }

    if (details.length) {
      const span = document.createElement("span");
      span.textContent = details.join(" | ");
      item.appendChild(span);
    }

    container.appendChild(item);
  });
}

function renderPills(container, value, emptyText) {
  const items = splitList(value);
  container.innerHTML = "";

  if (!items.length) {
    const item = document.createElement("span");
    item.textContent = emptyText;
    container.appendChild(item);
    return;
  }

  items.forEach((text) => {
    const item = document.createElement("span");
    item.textContent = text;
    container.appendChild(item);
  });
}

function updateScore() {
  const importantFields = ["name", "title", "email", "phone", "summary", "experience", "education", "skills", "projects", "website"];
  const filled = importantFields.filter((key) => fields[key].value.trim()).length;
  const score = Math.round((filled / importantFields.length) * 100);

  preview.scoreValue.textContent = `${score}%`;
  preview.scoreBar.style.width = `${score}%`;
}

function updatePreview() {
  const name = safeText(fields.name.value, "Your Name");

  preview.name.textContent = name;
  preview.avatar.textContent = initials(name).toUpperCase();
  preview.title.textContent = safeText(fields.title.value, "Your Job Title");
  preview.summary.textContent = safeText(fields.summary.value, "Add a short professional summary that highlights your strengths and target role.");

  renderContact();
  renderLines(preview.experience, fields.experience.value, "Add your work experience.");
  renderLines(preview.projects, fields.projects.value, "Add projects that prove your skills.");
  renderLines(preview.education, fields.education.value, "Add your education.");
  renderPills(preview.skills, fields.skills.value, "Add your skills");
  renderPills(preview.certifications, fields.certifications.value, "Add certifications");
  renderPills(preview.languages, fields.languages.value, "Add languages");
  renderLines(preview.achievements, fields.achievements.value, "Add achievements or awards.");
  updateScore();
}

function getFileName(extension) {
  const name = preview.name.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "resume";
  return `${name}-resume.${extension}`;
}

function getDocumentStyles() {
  const styles = getComputedStyle(document.body);
  return `
    body { margin: 0; font-family: Arial, sans-serif; color: #17202a; background: #ffffff; }
    .resume-page { width: 100%; background: #ffffff; padding: 32px; }
    .resume-header { display: table; width: 100%; padding-bottom: 22px; border-bottom: 4px solid ${styles.getPropertyValue("--accent")}; }
    .identity-block { display: table-cell; vertical-align: middle; }
    .avatar { display: none; }
    .resume-header h2 { margin: 0 0 8px; font-size: 34px; line-height: 1; }
    .resume-header p { margin: 0; color: ${styles.getPropertyValue("--accent-dark")}; font-size: 17px; font-weight: bold; }
    .contact-list { display: table-cell; vertical-align: top; margin: 0; padding: 0; color: #657181; font-size: 13px; list-style: none; text-align: right; }
    .contact-list li { margin-bottom: 6px; }
    .resume-section { margin-top: 24px; }
    .resume-section h3 { margin: 0 0 10px; color: ${styles.getPropertyValue("--accent-dark")}; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #d8dee6; padding-bottom: 6px; }
    .resume-section p, .timeline-item span { color: #334155; line-height: 1.55; }
    .timeline-item { margin-bottom: 12px; padding-left: 12px; border-left: 3px solid ${styles.getPropertyValue("--accent-soft")}; }
    .timeline-item strong { display: block; margin-bottom: 4px; }
    .timeline-item em { display: block; margin-bottom: 4px; color: ${styles.getPropertyValue("--accent-dark")}; font-style: normal; font-weight: bold; }
    .skill-list span, .mini-list span { display: inline-block; margin: 0 6px 7px 0; border: 1px solid #9bd5ce; border-radius: 16px; background: ${styles.getPropertyValue("--accent-soft")}; color: ${styles.getPropertyValue("--accent-dark")}; padding: 6px 10px; font-size: 13px; font-weight: bold; }
    .extras-grid { display: table; width: 100%; }
    .extras-grid > div { display: table-cell; width: 50%; vertical-align: top; }
  `;
}

function createResumeBlob() {
  updatePreview();
  const resumeHtml = document.getElementById("resumePreview").outerHTML;
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${preview.name.textContent} Resume</title><style>${getDocumentStyles()}</style></head><body>${resumeHtml}</body></html>`;
  return new Blob([html], { type: "application/msword;charset=utf-8" });
}

function getResumeData() {
  updatePreview();
  return {
    name: safeText(fields.name.value, "Your Name"),
    title: safeText(fields.title.value, "Your Job Title"),
    contact: [fields.email.value, fields.phone.value, fields.location.value, fields.website.value, fields.linkedin.value, fields.github.value].map((item) => item.trim()).filter(Boolean),
    summary: fields.summary.value.trim(),
    experience: fields.experience.value.trim(),
    projects: fields.projects.value.trim(),
    education: fields.education.value.trim(),
    skills: fields.skills.value.trim(),
    certifications: fields.certifications.value.trim(),
    languages: fields.languages.value.trim(),
    achievements: fields.achievements.value.trim()
  };
}
let activeDownloadUrl = "";

function downloadWithLink(blob, extension = "pdf") {
  const manualLink = document.getElementById("manualDownloadLink");
  const fileName = getFileName(extension);

  if (activeDownloadUrl) {
    URL.revokeObjectURL(activeDownloadUrl);
  }

  activeDownloadUrl = URL.createObjectURL(blob);
  manualLink.href = activeDownloadUrl;
  manualLink.download = fileName;
  manualLink.textContent = `Click here to download ${fileName}`;
  manualLink.hidden = false;

  const link = document.createElement("a");
  link.href = activeDownloadUrl;
  link.download = fileName;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function escapePdfText(text) {
  return String(text || "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[\r\n]+/g, " ");
}

function wrapPdfText(text, maxChars = 92) {
  const words = String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });

  if (line) lines.push(line);
  return lines;
}

function buildPdfBlob(data) {
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 42;
  const bottom = 46;
  const pages = [[]];
  let y = pageHeight - margin;

  const currentPage = () => pages[pages.length - 1];
  const addPage = () => {
    pages.push([]);
    y = pageHeight - margin;
  };
  const ensure = (height) => {
    if (y - height < bottom) addPage();
  };
  const addText = (text, size = 10.5, style = "regular", color = "0.20 0.25 0.33") => {
    const maxChars = size >= 20 ? 34 : size >= 13 ? 72 : 92;
    wrapPdfText(text, maxChars).forEach((line) => {
      ensure(size + 8);
      currentPage().push({ type: "text", text: line, x: margin, y, size, style, color });
      y -= size + 4;
    });
  };
  const addRule = (color = "0.06 0.46 0.43", width = 2) => {
    ensure(14);
    currentPage().push({ type: "line", x1: margin, y1: y, x2: pageWidth - margin, y2: y, color, width });
    y -= 18;
  };
  const addSection = (title, value, isList = false) => {
    if (!String(value || "").trim()) return;
    ensure(42);
    y -= 8;
    addText(title.toUpperCase(), 11, "bold", "0.06 0.46 0.43");
    addRule("0.85 0.87 0.90", 0.8);
    const rows = isList ? linesFromBlock(value) : [value];
    rows.forEach((row) => {
      addText(String(row).replace(/\s*\|\s*/g, " - "), 10.5, "regular", "0.20 0.25 0.33");
      y -= 3;
    });
  };

  addText(data.name, 26, "bold", "0.09 0.13 0.16");
  addText(data.title, 13, "bold", "0.07 0.31 0.29");
  addText(data.contact.join(" | "), 9.5, "regular", "0.40 0.44 0.51");
  y -= 8;
  addRule();

  addSection("Summary", data.summary);
  addSection("Experience", data.experience, true);
  addSection("Projects", data.projects, true);
  addSection("Education", data.education, true);
  addSection("Skills", data.skills);
  addSection("Certifications", data.certifications);
  addSection("Languages", data.languages);
  addSection("Achievements", data.achievements, true);

  const objects = [];
  const addObject = (body) => {
    objects.push(body);
    return objects.length;
  };

  const fontRegular = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBold = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
  const pageRefs = [];

  pages.forEach((items) => {
    let stream = "";
    items.forEach((item) => {
      if (item.type === "line") {
        stream += `${item.color} RG ${item.width} w ${item.x1.toFixed(2)} ${item.y1.toFixed(2)} m ${item.x2.toFixed(2)} ${item.y2.toFixed(2)} l S\n`;
      } else {
        const font = item.style === "bold" ? "F2" : "F1";
        stream += `BT ${item.color} rg /${font} ${item.size} Tf ${item.x.toFixed(2)} ${item.y.toFixed(2)} Td (${escapePdfText(item.text)}) Tj ET\n`;
      }
    });
    const streamRef = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
    const pageRef = addObject(`<< /Type /Page /Parent PAGES_REF 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> /Contents ${streamRef} 0 R >>`);
    pageRefs.push(pageRef);
  });

  const pagesRef = addObject(`<< /Type /Pages /Kids [${pageRefs.map((ref) => `${ref} 0 R`).join(" ")}] /Count ${pageRefs.length} >>`);
  const catalogRef = addObject(`<< /Type /Catalog /Pages ${pagesRef} 0 R >>`);

  for (let i = 0; i < objects.length; i += 1) {
    objects[i] = objects[i].replace(/PAGES_REF/g, String(pagesRef));
  }

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogRef} 0 R >>\nstartxref\n${xref}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

async function downloadPreviewPdf() {
  const button = document.getElementById("downloadBtn");
  const data = getResumeData();

  button.disabled = true;
  button.textContent = "Downloading PDF...";

  try {
    downloadWithLink(buildPdfBlob(data), "pdf");
    button.textContent = "PDF Downloaded";
  } catch (error) {
    downloadWithLink(createResumeBlob(), "doc");
    button.textContent = "DOC Downloaded";
  } finally {
    setTimeout(() => {
      button.disabled = false;
      button.textContent = "Download Resume";
    }, 900);
  }
}
const analyzer = {
  input: document.getElementById("analysisInput"),
  score: document.getElementById("analysisScore"),
  results: document.getElementById("analysisResults"),
  fileInput: document.getElementById("resumeFileInput"),
  uploadStatus: document.getElementById("uploadStatus"),
  lastReport: ""
};


function setUploadStatus(message, isError = false) {
  analyzer.uploadStatus.textContent = message;
  analyzer.uploadStatus.classList.toggle("is-error", isError);
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
}

function cleanExtractedText(text) {
  return String(text || "")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function bytesToText(bytes) {
  let output = "";
  const chunkSize = 8192;

  for (let i = 0; i < bytes.length; i += chunkSize) {
    output += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }

  return output;
}

function extractReadableTextFromBuffer(buffer) {
  const bytes = new Uint8Array(buffer);
  const asciiParts = [];
  let current = "";

  for (const byte of bytes) {
    if (byte >= 32 && byte <= 126) {
      current += String.fromCharCode(byte);
    } else {
      if (current.length >= 3) asciiParts.push(current);
      current = "";
    }
  }
  if (current.length >= 3) asciiParts.push(current);

  let utf16Text = "";
  try {
    utf16Text = new TextDecoder("utf-16le").decode(buffer);
  } catch (error) {
    utf16Text = "";
  }

  return cleanExtractedText(`${asciiParts.join(" ")} ${utf16Text}`);
}

async function ocrPdfPage(page, pageNumber, totalPages) {
  if (!window.Tesseract) {
    throw new Error("OCR reader could not load. Connect to the internet, refresh, or paste the resume text.");
  }

  const viewport = page.getViewport({ scale: 2 });
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  await page.render({ canvasContext: context, viewport }).promise;
  setUploadStatus(`Scanning PDF page ${pageNumber} of ${totalPages}...`);

  const result = await window.Tesseract.recognize(canvas, "eng", {
    logger(progress) {
      if (progress.status === "recognizing text") {
        const percent = Math.round((progress.progress || 0) * 100);
        setUploadStatus(`OCR page ${pageNumber}/${totalPages}: ${percent}%`);
      }
    }
  });

  canvas.width = 0;
  canvas.height = 0;
  return cleanExtractedText(result.data?.text || "");
}

async function extractPdfResumeText(file) {
  if (!window.pdfjsLib) {
    throw new Error("PDF reader did not load. Refresh the page and try again.");
  }

  const buffer = await readFileAsArrayBuffer(file);
  const loadingTask = window.pdfjsLib.getDocument({
    data: buffer.slice(0),
    disableWorker: true,
    useWorkerFetch: false,
    isEvalSupported: false,
    disableFontFace: true
  });
  const pdf = await loadingTask.promise;
  const pages = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    pages.push(content.items.map((item) => item.str || "").join(" "));
  }

  const text = cleanExtractedText(pages.join("\n"));
  if (text.length >= 25) {
    return { text, format: "PDF" };
  }

  const ocrPages = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    ocrPages.push(await ocrPdfPage(page, pageNumber, pdf.numPages));
  }

  const ocrText = cleanExtractedText(ocrPages.join("\n"));
  if (ocrText.length < 25) {
    throw new Error("OCR could not read enough text from this scanned PDF. Try a clearer PDF/image or paste the resume text.");
  }

  return { text: ocrText, format: "SCANNED PDF OCR" };
}
async function extractDocxResumeText(file) {
  if (!window.mammoth) {
    throw new Error("DOCX reader did not load. Refresh the page and try again.");
  }

  const buffer = await readFileAsArrayBuffer(file);
  const result = await window.mammoth.extractRawText({ arrayBuffer: buffer.slice(0) });
  const text = cleanExtractedText(result.value || "");

  if (text.length < 25) {
    throw new Error("Could not find enough readable text in this DOCX file.");
  }
  return { text, format: "DOCX" };
}

async function extractDocResumeText(file) {
  const buffer = await readFileAsArrayBuffer(file);
  const rawText = await readFileAsText(file).catch(() => "");
  const fallbackText = extractReadableTextFromBuffer(buffer);
  const text = cleanExtractedText(rawText.length > fallbackText.length ? rawText : fallbackText);

  if (text.length < 25) {
    throw new Error("This DOC file could not be read clearly. Save it as DOCX or PDF, or paste the resume text.");
  }
  return { text, format: "DOC" };
}

async function extractTxtResumeText(file) {
  const text = cleanExtractedText(await readFileAsText(file));
  if (text.length < 25) {
    throw new Error("This text file does not contain enough resume text.");
  }
  return { text, format: "TXT" };
}


function isImageResumeFile(file) {
  const name = file.name.toLowerCase();
  return file.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(name);
}

async function extractImageResumeText(file) {
  if (!window.Tesseract) {
    throw new Error("Image OCR reader could not load. Connect to the internet, refresh, or paste the resume text.");
  }

  setUploadStatus(`Scanning image resume ${file.name}... this may take a moment.`);
  const result = await window.Tesseract.recognize(file, "eng", {
    logger(progress) {
      if (progress.status === "recognizing text") {
        const percent = Math.round((progress.progress || 0) * 100);
        setUploadStatus(`Scanning image text... ${percent}%`);
      }
    }
  });

  const text = cleanExtractedText(result.data?.text || "");
  if (text.length < 25) {
    throw new Error("Could not read enough text from this image. Try a clearer image, crop only the resume, or paste the resume text.");
  }

  return { text, format: "IMAGE OCR" };
}
async function extractUploadedResume(file) {
  const name = file.name.toLowerCase();
  const type = file.type || "";

  if (isImageResumeFile(file)) return extractImageResumeText(file);
  if (name.endsWith(".pdf") || type === "application/pdf") return extractPdfResumeText(file);
  if (name.endsWith(".docx") || type.includes("officedocument")) return extractDocxResumeText(file);
  if (name.endsWith(".doc") || type === "application/msword") return extractDocResumeText(file);
  if (name.endsWith(".txt") || type === "text/plain") return extractTxtResumeText(file);

  throw new Error("Upload a PDF, DOCX, DOC, TXT, PNG, JPG, or WebP resume file.");
}

async function analyzeUploadedResume(file) {
  setUploadStatus(`Reading ${file.name}...`);

  try {
    const result = await extractUploadedResume(file);
    analyzer.input.value = result.text;
    setUploadStatus(`${result.format} resume loaded. Extracted ${result.text.split(/\s+/).length} words and analyzed it.`);
    runAnalysis();
  } catch (error) {
    analyzer.score.textContent = "--";
    analyzer.results.innerHTML = `
      <div class="analysis-summary">
        <strong>Could not analyze this uploaded file.</strong>
        <p>${error.message || "The browser could not extract readable text from this document."}</p>
      </div>
      <div class="analysis-box">
        <h4>Fix it</h4>
        <ul>
          <li>For scanned PDFs/images, use a clear file with readable text and wait for OCR to finish.</li>
          <li>For DOC, save it again as DOCX if possible.</li>
          <li>Or open the resume, copy the text, paste it into the analyzer, and click Analyze Resume.</li>
        </ul>
      </div>
    `;
    setUploadStatus(error.message || "Could not read this resume file.", true);
  }
}

function handleResumeUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  analyzeUploadedResume(file);
}

function analyzeSelectedFile() {
  const file = analyzer.fileInput.files[0];
  if (!file) {
    setUploadStatus("Choose a PDF, DOCX, DOC, or TXT resume first.", true);
    return;
  }
  analyzeUploadedResume(file);
}
function getCurrentResumeText() {
  return [
    fields.name.value, fields.title.value, fields.email.value, fields.phone.value,
    fields.location.value, fields.website.value, fields.linkedin.value, fields.github.value,
    fields.summary.value, fields.experience.value, fields.projects.value, fields.education.value,
    fields.skills.value, fields.certifications.value, fields.languages.value, fields.achievements.value
  ].filter(Boolean).join("\n");
}

function analyzeResumeText(text) {
  const clean = text.trim();
  const lower = clean.toLowerCase();
  const words = clean.match(/\b[\w+.-]+\b/g) || [];
  const numbers = clean.match(/\b\d+[%+]?\b/g) || [];
  const actionVerbs = ["built", "created", "improved", "led", "managed", "designed", "developed", "launched", "reduced", "increased", "optimized", "delivered", "implemented"];
  const sectionWords = ["experience", "education", "skills", "project", "summary", "certification", "achievement"];
  const hasEmail = /\S+@\S+\.\S+/.test(clean);
  const hasPhone = /(\+?\d[\d\s-]{7,}\d)/.test(clean);
  const hasLink = /(linkedin|github|https?:\/\/|www\.)/i.test(clean);
  const actionCount = actionVerbs.filter((verb) => lower.includes(verb)).length;
  const sectionCount = sectionWords.filter((word) => lower.includes(word)).length;
  const hasMetrics = numbers.length >= 2;
  const hasGoodLength = words.length >= 180 && words.length <= 750;
  const hasSkills = /(html|css|javascript|react|python|java|sql|excel|figma|git|node|communication|leadership|analysis)/i.test(clean);

  const checks = [
    { ok: words.length >= 120, points: 12, strength: "Enough content to understand the candidate.", fix: "Add more detail. Aim for at least 120-180 words with role, skills, projects, and results." },
    { ok: hasGoodLength, points: 10, strength: "Resume length is in a healthy range.", fix: "Keep it focused. A strong resume is usually one page for freshers and one to two pages for experienced candidates." },
    { ok: hasEmail && hasPhone, points: 12, strength: "Contact details are easy to find.", fix: "Add both email and phone near the top." },
    { ok: hasLink, points: 8, strength: "Professional links are included.", fix: "Add LinkedIn, GitHub, or portfolio links to prove your work." },
    { ok: sectionCount >= 4, points: 14, strength: "Important resume sections are present.", fix: "Add clear sections like Summary, Experience, Projects, Education, and Skills." },
    { ok: actionCount >= 4, points: 14, strength: "Uses strong action verbs.", fix: "Start bullets with action verbs like built, improved, led, designed, launched, or optimized." },
    { ok: hasMetrics, points: 14, strength: "Includes measurable impact.", fix: "Add numbers wherever possible: percentages, time saved, users served, revenue, accuracy, speed, or team size." },
    { ok: hasSkills, points: 10, strength: "Relevant skills are visible.", fix: "Add a focused skills section matched to the job you want." },
    { ok: !/(responsible for|hard working|good communication skills)/i.test(clean), points: 6, strength: "Avoids common weak phrases.", fix: "Replace vague phrases like 'responsible for' with specific outcomes and tools used." }
  ];

  const score = Math.min(100, checks.reduce((total, check) => total + (check.ok ? check.points : 0), 0));
  const strengths = checks.filter((check) => check.ok).map((check) => check.strength);
  const fixes = checks.filter((check) => !check.ok).map((check) => check.fix);
  const verdict = score >= 85 ? "Excellent resume. Now tailor it for each job description." : score >= 65 ? "Good base. A few targeted improvements can make it much stronger." : score >= 40 ? "Promising start. Add proof, sections, and measurable results." : "Needs work. Build the basics first: contact, summary, skills, education, and experience/projects.";

  return { score, strengths, fixes, verdict, wordCount: words.length, metricCount: numbers.length, actionCount };
}

function renderAnalysis(report) {
  analyzer.score.textContent = `${report.score}%`;
  const strengths = report.strengths.length ? report.strengths : ["There is a foundation to build from."];
  const fixes = report.fixes.length ? report.fixes : ["Tailor keywords and bullet points for the exact job before applying."];
  analyzer.lastReport = `Resume Score: ${report.score}%\n${report.verdict}\n\nStrengths:\n- ${strengths.join("\n- ")}\n\nImprove Next:\n- ${fixes.join("\n- ")}`;

  analyzer.results.innerHTML = `
    <div class="analysis-summary">
      <strong>${report.verdict}</strong>
      <p>${report.wordCount} words, ${report.metricCount} numbers/metrics, ${report.actionCount} action-verb signals found.</p>
    </div>
    <div class="analysis-grid">
      <div class="analysis-box"><h4>What is good</h4><ul>${strengths.map((item) => `<li>${item}</li>`).join("")}</ul></div>
      <div class="analysis-box"><h4>What to do next</h4><ul>${fixes.map((item) => `<li>${item}</li>`).join("")}</ul></div>
    </div>
  `;
}

function runAnalysis() {
  const text = analyzer.input.value.trim();
  if (!text) {
    analyzer.score.textContent = "--";
    analyzer.results.innerHTML = '<p class="empty-analysis">Paste a resume first, or click Use Current to analyze the resume in the builder.</p>';
    return;
  }

  renderAnalysis(analyzeResumeText(text));
}

async function copyAnalysisReport() {
  const report = analyzer.lastReport || "Analyze a resume first to create a report.";

  try {
    await navigator.clipboard.writeText(report);
    document.getElementById("copyReportBtn").textContent = "Copied";
  } catch (error) {
    analyzer.input.value = report;
  } finally {
    setTimeout(() => {
      document.getElementById("copyReportBtn").textContent = "Copy Report";
    }, 900);
  }
}
Object.values(fields).forEach((field) => field.addEventListener("input", updatePreview));

document.getElementById("sampleBtn").addEventListener("click", () => setFormData(sampleData));
document.getElementById("clearBtn").addEventListener("click", () => setFormData(emptyData));

document.getElementById("analyzeBtn").addEventListener("click", runAnalysis);
document.getElementById("readFileBtn").addEventListener("click", analyzeSelectedFile);
document.getElementById("useCurrentBtn").addEventListener("click", () => {
  analyzer.input.value = getCurrentResumeText();
  runAnalysis();
});
document.getElementById("copyReportBtn").addEventListener("click", copyAnalysisReport);
analyzer.fileInput.addEventListener("change", handleResumeUpload);

document.getElementById("themeControls").addEventListener("click", (event) => {
  const button = event.target.closest("[data-theme]");
  if (!button) return;
  document.body.dataset.theme = button.dataset.theme;
  document.querySelectorAll("#themeControls [data-theme]").forEach((item) => item.classList.toggle("active", item === button));
});

document.getElementById("templateControls").addEventListener("click", (event) => {
  const button = event.target.closest("[data-template]");
  if (!button) return;
  document.body.dataset.template = button.dataset.template;
  document.querySelectorAll("#templateControls [data-template]").forEach((item) => item.classList.toggle("active", item === button));
});

setFormData(sampleData);























