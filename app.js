pdfjsLib.GlobalWorkerOptions.workerSrc = "libs/pdf.worker.min.js";

// --- IMPORTED FILES STATE & SIDEBAR RENDERER ---
const importedFilesState = {
  pdf: [],
  excelMain: "",
  excelIrregular: "",
  elec: "",
  edc: ""
};

function updateImportedFilesSidebar() {
  const pdfListContainer = document.getElementById("sidebarPdfList");
  if (importedFilesState.pdf && importedFilesState.pdf.length > 0) {
    pdfListContainer.innerHTML = importedFilesState.pdf.map((filename, idx) => {
      const ext = filename.split(".").pop().toLowerCase();
      const isExcel = ["xls", "xlsx", "xlsm", "csv"].includes(ext);
      const iconClass = isExcel
        ? "fa-solid fa-file-excel text-green-500 text-xs"
        : "fa-solid fa-file-pdf text-red-500 text-xs";
      
      const syncBtnHtml = isExcel
        ? `<button onclick="syncSidebarFileToMain(event)" title="បញ្ជូនទៅឯកសារដើម Excel" class="text-gray-400 hover:text-indigo-500 p-0.5 rounded transition-colors mr-1">
             <i class="fa-solid fa-arrows-spin text-xs"></i>
           </button>`
        : "";

      return `
        <div class="flex items-center justify-between bg-gray-50 dark:bg-gray-900/50 p-1.5 rounded-lg border border-gray-150 dark:border-gray-700/60 mt-1">
          <span class="truncate max-w-[130px] text-gray-700 dark:text-gray-300 font-medium text-[11px] flex items-center gap-1" title="${filename}">
            <i class="${iconClass}"></i> ${filename}
          </span>
          <div class="flex items-center">
            ${syncBtnHtml}
            <button onclick="clearDailyPrintingSingleFile(event, ${idx})" class="text-gray-400 hover:text-red-500 p-0.5 rounded transition-colors">
              <i class="fa-solid fa-xmark text-xs"></i>
            </button>
          </div>
        </div>
      `;
    }).join("");
  } else {
    pdfListContainer.innerHTML = `<p class="text-gray-400 dark:text-gray-550 italic text-[11px]">មិនទាន់មានឯកសារ</p>`;
  }

  const excelMainEl = document.getElementById("sidebarExcelMain");
  if (importedFilesState.excelMain) {
    excelMainEl.innerHTML = `
      <div class="flex items-center justify-between bg-gray-50 dark:bg-gray-900/50 p-1.5 rounded-lg border border-gray-150 dark:border-gray-700/60 mt-1">
        <span class="truncate max-w-[160px] text-gray-700 dark:text-gray-300 font-medium text-[11px] flex items-center gap-1" title="${importedFilesState.excelMain}">
          <i class="fa-solid fa-file-excel text-green-500 text-xs"></i> ${importedFilesState.excelMain}
        </span>
        <button onclick="clearExcelMainSingle(event)" class="text-gray-400 hover:text-red-500 p-0.5 rounded transition-colors">
          <i class="fa-solid fa-xmark text-xs"></i>
        </button>
      </div>
    `;
  } else {
    excelMainEl.innerHTML = `<p class="text-gray-450 dark:text-gray-500 italic text-[11px]">មិនទាន់មានឯកសារ</p>`;
  }

  const excelIrregularEl = document.getElementById("sidebarExcelIrregular");
  if (importedFilesState.excelIrregular) {
    excelIrregularEl.innerHTML = `
      <div class="flex items-center justify-between bg-gray-50 dark:bg-gray-900/50 p-1.5 rounded-lg border border-gray-150 dark:border-gray-700/60 mt-1">
        <span class="truncate max-w-[130px] text-gray-700 dark:text-gray-300 font-medium text-[11px] flex items-center gap-1" title="${importedFilesState.excelIrregular}">
          <i class="fa-solid fa-file-excel text-purple-500 text-xs"></i> ${importedFilesState.excelIrregular}
        </span>
        <div class="flex items-center">
          <button onclick="syncSidebarIrregularToElec(event)" title="បញ្ជូនទៅច្រោះឌីជីថល" class="text-gray-400 hover:text-purple-500 p-0.5 rounded transition-colors mr-1">
            <i class="fa-solid fa-arrows-spin text-xs"></i>
          </button>
          <button onclick="clearExcelIrregularSingle(event)" class="text-gray-400 hover:text-red-500 p-0.5 rounded transition-colors">
            <i class="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>
      </div>
    `;
  } else {
    excelIrregularEl.innerHTML = `<p class="text-gray-450 dark:text-gray-550 italic text-[11px]">មិនទាន់មានឯកសារ</p>`;
  }

  const elecListContainer = document.getElementById("sidebarElecList");
  if (importedFilesState.elec) {
    elecListContainer.innerHTML = `
      <div class="flex items-center justify-between bg-gray-50 dark:bg-gray-900/50 p-1.5 rounded-lg border border-gray-150 dark:border-gray-700/60 mt-1">
        <span class="truncate max-w-[160px] text-gray-700 dark:text-gray-300 font-medium text-[11px] flex items-center gap-1" title="${importedFilesState.elec}">
          <i class="fa-solid fa-file-csv text-amber-500 text-xs"></i> ${importedFilesState.elec}
        </span>
        <button onclick="clearElecFile(event)" class="text-gray-400 hover:text-red-500 p-0.5 rounded transition-colors">
          <i class="fa-solid fa-xmark text-xs"></i>
        </button>
      </div>
    `;
  } else {
    elecListContainer.innerHTML = `<p class="text-gray-400 dark:text-gray-555 italic text-[11px]">មិនទាន់មានឯកសារ</p>`;
  }

  const edcListContainer = document.getElementById("sidebarEdcList");
  if (importedFilesState.edc) {
    edcListContainer.innerHTML = `
      <div class="flex items-center justify-between bg-gray-50 dark:bg-gray-900/50 p-1.5 rounded-lg border border-gray-150 dark:border-gray-700/60 mt-1">
        <span class="truncate max-w-[160px] text-gray-700 dark:text-gray-300 font-medium text-[11px] flex items-center gap-1" title="${importedFilesState.edc}">
          <i class="fa-solid fa-file-excel text-emerald-500 text-xs"></i> ${importedFilesState.edc}
        </span>
        <button onclick="clearEdcFile(event)" class="text-gray-400 hover:text-red-500 p-0.5 rounded transition-colors">
          <i class="fa-solid fa-xmark text-xs"></i>
        </button>
      </div>
    `;
  } else {
    edcListContainer.innerHTML = `<p class="text-gray-400 dark:text-gray-555 italic text-[11px]">មិនទាន់មានឯកសារ</p>`;
  }

  let totalCount = 0;
  totalCount += (importedFilesState.pdf ? importedFilesState.pdf.length : 0);
  if (importedFilesState.excelMain) totalCount++;
  if (importedFilesState.excelIrregular) totalCount++;
  if (importedFilesState.elec) totalCount++;
  if (importedFilesState.edc) totalCount++;

  document.getElementById("sidebarTotalBadge").textContent = `${totalCount} ឯកសារ`;

  // Show/Hide active dots & tooltips
  const pdfActive = importedFilesState.pdf && importedFilesState.pdf.length > 0;
  const pdfDot = document.querySelector('[data-category="pdf"] .sidebar-dot');
  if (pdfDot) pdfDot.classList.toggle("hidden", !pdfActive);
  const pdfCat = document.querySelector('[data-category="pdf"] > div');
  if (pdfCat) pdfCat.setAttribute("title", "Daily Printing" + (pdfActive ? " - " + importedFilesState.pdf.join(", ") : ""));

  const excelActive = importedFilesState.excelMain || importedFilesState.excelIrregular;
  const excelDot = document.querySelector('[data-category="excel"] .sidebar-dot');
  if (excelDot) excelDot.classList.toggle("hidden", !excelActive);
  const excelCat = document.querySelector('[data-category="excel"] > div');
  if (excelCat) {
    const list = [importedFilesState.excelMain, importedFilesState.excelIrregular].filter(Boolean).join(", ");
    excelCat.setAttribute("title", "Excel Calculator" + (excelActive ? " - " + list : ""));
  }

  const elecActive = !!importedFilesState.elec;
  const elecDot = document.querySelector('[data-category="elec"] .sidebar-dot');
  if (elecDot) elecDot.classList.toggle("hidden", !elecActive);
  const elecCat = document.querySelector('[data-category="elec"] > div');
  if (elecCat) elecCat.setAttribute("title", "ច្រោះឌីជីថល (មិនបោះពុម្ព)" + (elecActive ? " - " + importedFilesState.elec : ""));

  const edcActive = !!importedFilesState.edc;
  const edcDot = document.querySelector('[data-category="edc"] .sidebar-dot');
  if (edcDot) edcDot.classList.toggle("hidden", !edcActive);
  const edcCat = document.querySelector('[data-category="edc"] > div');
  if (edcCat) edcCat.setAttribute("title", "ច្រោះឌីជីថល (សរុបទាំងអស់)" + (edcActive ? " - " + importedFilesState.edc : ""));
}

// --- GLOBAL SINGLE FILE CLEARERS FOR SIDEBAR ---
window.clearExcelMainSingle = function(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  parsedMainData = null;
  document.getElementById("excelMainFileInput").value = "";
  document.getElementById("excelMainFileStatus").innerHTML = "";
  importedFilesState.excelMain = "";
  updateImportedFilesSidebar();
  if (!parsedMainData && Object.keys(parsedIrregularExcelData).length === 0) {
    document.getElementById("excelExportBtn").disabled = true;
    document.getElementById("excelResultArea").innerHTML =
      '<p class="text-center text-gray-400 py-8">លទ្ធផលនឹងបង្ហាញនៅទីនេះ...</p>';
  }
  showToast("បានលុបឯកសារដើម", "success");
};

window.clearExcelIrregularSingle = function(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  parsedIrregularExcelData = {};
  lastUploadedIrregularFile = null;
  document.getElementById("excelIrregularFileInput").value = "";
  document.getElementById("excelIrregularFileStatus").innerHTML = "";
  importedFilesState.excelIrregular = "";
  updateImportedFilesSidebar();
  
  const syncBtn = document.getElementById("excelIrregularSyncBtn");
  if (syncBtn) syncBtn.classList.add("hidden");

  if (!parsedMainData && Object.keys(parsedIrregularExcelData).length === 0) {
    document.getElementById("excelExportBtn").disabled = true;
    document.getElementById("excelResultArea").innerHTML =
      '<p class="text-center text-gray-400 py-8">លទ្ធផលនឹងបង្ហាញនៅទីនេះ...</p>';
  }
  showToast("បានលុបឯកសារថាមពល(0)", "success");
};

window.clearDailyPrintingSingleFile = function(e, index) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  document.getElementById("pdfResetBtn").click();
};

window.toggleSidebar = function(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  const sidebar = document.getElementById("sidebarSection");
  const isCollapsed = sidebar.classList.toggle("collapsed");
  localStorage.setItem("sidebarCollapsed", isCollapsed ? "true" : "false");

  // Update toggle icon
  const icon = document.getElementById("sidebarToggleIcon");
  if (icon) {
    if (isCollapsed) {
      icon.className = "fa-solid fa-chevron-right";
    } else {
      icon.className = "fa-solid fa-chevron-left";
    }
  }
};

// Load sidebar collapse preference from localStorage
const storedCollapsed = localStorage.getItem("sidebarCollapsed");
if (storedCollapsed === "true") {
  const sidebar = document.getElementById("sidebarSection");
  if (sidebar) {
    sidebar.classList.add("collapsed");
    const icon = document.getElementById("sidebarToggleIcon");
    if (icon) {
      icon.className = "fa-solid fa-chevron-right";
    }
  }
}

// --- HELPER FUNCTION FOR DAILY PRINTING SEQUENCE FORMATTING ---
function formatSeq(rawSeq) {
  let seq = (rawSeq || "").trim();
  if (!seq) {
    return "E";
  }
  
  const isWorker = /(?:^|\s|\d)(?:ew|w|worker)$/i.test(seq);
  
  if (isWorker) {
    const useEW = /(?:ew|worker)$/i.test(seq);
    const suffix = useEW ? "EW" : "W";
    
    let cleanSeq = seq.replace(/\s*(ew|w|worker)$/i, "").trim();
    cleanSeq = cleanSeq.replace(/^#\s*/, "").trim();
    
    return cleanSeq ? `${cleanSeq}${suffix}` : suffix;
  } else {
    let cleanSeq = seq.replace(/\s*e$/i, "").trim();
    cleanSeq = cleanSeq.replace(/^#\s*/, "").trim();
    
    return cleanSeq ? `${cleanSeq}E` : "E";
  }
}

// --- GLOBAL TOAST SYSTEM ---
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  const isError = type === "error";
  toast.className = `toast-enter flex items-center p-3.5 w-full max-w-xs rounded-xl shadow-lg text-white text-xs sm:text-sm font-medium ${isError ? "bg-red-500" : "bg-green-500"}`;
  toast.innerHTML = `<span>${isError ? "⚠️" : "✅"} ${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- THEME & TAB TOGGLE LOGIC ---
const themeToggle = document.getElementById("themeToggle");
const htmlElement = document.documentElement;
const sunIcon = document.getElementById("sunIcon");
const moonIcon = document.getElementById("moonIcon");

if (
  localStorage.getItem("theme") === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  htmlElement.classList.add("dark");
  sunIcon.classList.remove("hidden");
  moonIcon.classList.add("hidden");
}

themeToggle.addEventListener("click", () => {
  htmlElement.classList.toggle("dark");
  const isDark = htmlElement.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  sunIcon.classList.toggle("hidden", !isDark);
  moonIcon.classList.toggle("hidden", isDark);
});

function switchTab(tab) {
  document
    .getElementById("pdfTabSection")
    .classList.toggle("hidden", tab !== "pdf");
  document
    .getElementById("excelTabSection")
    .classList.toggle("hidden", tab !== "excel");
  document
    .getElementById("elecTabSection")
    .classList.toggle("hidden", tab !== "elec");
  document
    .getElementById("edcTabSection")
    .classList.toggle("hidden", tab !== "edc");

  document
    .getElementById("tabPdfBtn")
    .classList.toggle("active", tab === "pdf");
  document
    .getElementById("tabExcelBtn")
    .classList.toggle("active", tab === "excel");
  document
    .getElementById("tabElecBtn")
    .classList.toggle("active", tab === "elec");
  document
    .getElementById("tabEdcBtn")
    .classList.toggle("active", tab === "edc");
}

// --- KEYBOARD SHORTCUTS ---
window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    calculateExcel();
  }
});

// =========================================================================
// MODULE 1: DAILY PRINTING DATA EXTRACTOR LOGIC
// =========================================================================
let globalProcessedData = null;
let originalFileName = "Result";
let lastUploadedExcelFile = null; // Store the Excel file object from Daily Printing for synchronization

const pdfDropZone = document.getElementById("pdfDropZone");
const pdfFileInput = document.getElementById("pdfFileInput");
const pdfLoadingIndicator = document.getElementById("pdfLoadingIndicator");
const pdfPreviewSection = document.getElementById("pdfPreviewSection");
const pdfDownloadBtn = document.getElementById("pdfDownloadBtn");
const pdfCopyDataBtn = document.getElementById("pdfCopyDataBtn"); // New button reference
const pdfResetBtn = document.getElementById("pdfResetBtn");
const googleSheetUrl = document.getElementById("googleSheetUrl");
const googleSheetImportBtn = document.getElementById("googleSheetImportBtn");

if (pdfDropZone && pdfFileInput) {
  pdfDropZone.addEventListener("click", () => pdfFileInput.click());

  pdfDropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    pdfDropZone.classList.add("drag-active");
  });

  pdfDropZone.addEventListener("dragleave", (e) => {
    e.preventDefault();
    pdfDropZone.classList.remove("drag-active");
  });

  pdfDropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    pdfDropZone.classList.remove("drag-active");
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      pdfFileInput.files = e.dataTransfer.files;
      handleDailyPrintingFiles(e.dataTransfer.files);
    }
  });

  pdfFileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleDailyPrintingFiles(e.target.files);
    }
  });
}

if (googleSheetImportBtn) {
  googleSheetImportBtn.addEventListener("click", importGoogleSheet);
}

if (pdfCopyDataBtn) {
  pdfCopyDataBtn.addEventListener("click", copyPdfDataToClipboard);
}

async function handleDailyPrintingFiles(files) {
  const validFiles = Array.from(files).filter((file) => {
    const extension = file.name.split(".").pop().toLowerCase();
    return (
      file.type === "application/pdf" ||
      ["xls", "xlsx", "csv"].includes(extension)
    );
  });

  if (validFiles.length === 0) {
    showToast("សូមជ្រើសរើស PDF ឬ Excel (.xls, .xlsx, .csv)!", "error");
    return;
  }

  pdfLoadingIndicator.classList.remove("hidden");
  pdfPreviewSection.classList.add("hidden");

  for (let file of validFiles) {
    originalFileName = file.name.replace(/\.[^/.]+$/, "");
    try {
      if (
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
      ) {
        const text = await extractTextFromPDF(await file.arrayBuffer());
        processPDFText(text);
        
        // Hide sync button if a PDF is processed
        const syncBtn = document.getElementById("pdfSyncExcelBtn");
        if (syncBtn) syncBtn.classList.add("hidden");
      } else {
        lastUploadedExcelFile = file;
        processDailyPrintingRows(await readDailyPrintingFile(file));
        
        // Auto-sync or show manual sync button
        const autoSyncCheck = document.getElementById("autoSyncExcelCheck");
        const syncBtn = document.getElementById("pdfSyncExcelBtn");
        if (autoSyncCheck && autoSyncCheck.checked) {
          handleExcelMainFile(file);
          if (syncBtn) syncBtn.classList.add("hidden");
        } else {
          if (syncBtn) syncBtn.classList.remove("hidden");
        }
      }
    } catch (error) {
      console.error(error);
      showToast(`មានបញ្ហាក្នុងការអាន ${file.name}៖ ${error.message}`, "error");
    }
  }
  importedFilesState.pdf = validFiles.map((file) => file.name);
  updateImportedFilesSidebar();
  pdfLoadingIndicator.classList.add("hidden");
}

window.syncCurrentExcelToMain = function() {
  if (!lastUploadedExcelFile) {
    showToast("មិនមានឯកសារ Excel សម្រាប់ផ្ទេរទេ", "error");
    return;
  }
  
  handleExcelMainFile(lastUploadedExcelFile);
  showToast("បានភ្ជាប់ឯកសារទៅ ១. ឯកសារដើម រួចរាល់!", "success");
  
  // Switch to the excel calculator tab
  switchTab("excel");
  
  // Highlight the Excel Main drop zone to show the user where it went
  const targetZone = document.getElementById("excelMainDropZone");
  if (targetZone) {
    targetZone.scrollIntoView({ behavior: "smooth", block: "center" });
    targetZone.classList.add("ring-4", "ring-blue-400", "ring-offset-2");
    setTimeout(() => {
      targetZone.classList.remove("ring-4", "ring-blue-400", "ring-offset-2");
    }, 2000);
  }
};

window.syncSidebarFileToMain = function(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  syncCurrentExcelToMain();
};

async function readDailyPrintingFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  if (extension === "csv") {
    return Papa.parse(await file.text(), { skipEmptyLines: false }).data;
  }
  const workbook = XLSX.read(await file.arrayBuffer(), { type: "array" });
  return XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], {
    header: 1,
    defval: "",
  });
}

// --- DAILY PRINTING HELPERS & PARSERS ---
const groupPatternStr =
  "(?:OP|PT|P|F|D|RG)\\d{1,5}[A-Z]?|PES|EOMI|EDMI|GS\\s*&\\s*PROVINCE|GS\\s*PV|GS-សាធារណៈ|REGULAR|MP\\s*HEADQUARTER|\\d{2,5}[A-Z]?";
const headerGroupRegex = new RegExp(`^(${groupPatternStr})$`, "i");
const inlineGroupRegex = new RegExp(`(${groupPatternStr})`, "i");

function parseMeterDetail(str, currentGroup) {
  str = String(str || "").trim();
  if (!str) return null;

  // 1. Standard pattern with #: '1 EDMI CABIN 201 # 1', '1 201 # 1', '1 OP01 # WORKER', '1 RG 201 # 1', '1 # 1', '1 P030 # 1'
  let m = str.match(/^(\d+)\s+.*?(?:#\s*(.*?))$/i);
  if (m) {
    const id = Number(m[1]);
    const rawSeq = m[2] !== undefined && m[2] !== "" ? m[2].trim() : "WORKER";
    return { id, seq: formatSeq(rawSeq) };
  }

  // 2. Pattern where sequence is explicitly WORKER / EW / W or number at end
  m = str.match(/^(\d+)\s+(?:.*?)\s+(WORKER|EW|W|\d+[A-Z]?)$/i);
  if (m) {
    const id = Number(m[1]);
    const tail = m[2].trim();
    if (currentGroup && tail.toUpperCase() === currentGroup.toUpperCase()) {
      return { id, seq: formatSeq("") };
    }
    return { id, seq: formatSeq(tail) };
  }

  // 3. Pattern '1 201' or '1 EDMI CABIN 201' or bare ID
  m = str.match(/^(\d+)(?:\s+.*)?$/);
  if (m) {
    const id = Number(m[1]);
    return { id, seq: formatSeq("") };
  }

  return null;
}

function extractMeterFromRow(
  row,
  detailColumn,
  countColumn,
  locationColumn,
  currentGroup,
) {
  const cDetail = detailColumn >= 0 ? String(row[detailColumn] || "").trim() : "";
  const prevDetail = detailColumn > 0 ? String(row[detailColumn - 1] || "").trim() : "";
  const nextDetail =
    detailColumn >= 0 && detailColumn + 1 < row.length
      ? String(row[detailColumn + 1] || "").trim()
      : "";
  const col0 = String(row[0] || "").trim();
  const col2 = String(row[2] || "").trim();
  const col3 = String(row[3] || "").trim();

  // Prioritize multi-token / rich candidates first, before bare single-token candidates
  const compoundCandidates = [
    (col2 + " " + col3).trim(),
    (prevDetail + " " + cDetail).trim(),
    (cDetail + " " + nextDetail).trim(),
  ].filter((s) => s && s.includes(" "));

  const singleCandidates = [cDetail, col3, col2, prevDetail].filter(Boolean);

  let parsed = null;
  // First check if any compound string has full meter info (with # or description)
  for (const cand of compoundCandidates) {
    parsed = parseMeterDetail(cand, currentGroup);
    if (parsed && parsed.seq !== "E") break;
  }

  if (!parsed || parsed.seq === "E") {
    for (const cand of singleCandidates) {
      const p = parseMeterDetail(cand, currentGroup);
      if (p && p.seq !== "E") {
        parsed = p;
        break;
      }
    }
  }

  if (!parsed) {
    for (const cand of [...compoundCandidates, ...singleCandidates]) {
      parsed = parseMeterDetail(cand, currentGroup);
      if (parsed) break;
    }
  }

  if (!parsed) {
    const idCand = Number(col0) || Number(col2);
    if (idCand && !isNaN(idCand) && idCand < 1000) {
      const textCand = [cDetail, prevDetail, nextDetail, col3].find(
        (s) => s && isNaN(Number(s)),
      );
      if (textCand) {
        parsed = parseMeterDetail(idCand + " " + textCand, currentGroup);
      }
    }
  }

  if (!parsed) return null;

  const primaryCount =
    countColumn !== -1 ? String(row[countColumn] ?? "").trim() : "";
  const fallbackCount =
    locationColumn !== -1 ? String(row[locationColumn] ?? "").trim() : "";

  let count = null;
  if (
    primaryCount &&
    primaryCount !== "-" &&
    !isNaN(Number(primaryCount.replace(/,/g, "")))
  ) {
    count = primaryCount;
  } else if (
    fallbackCount &&
    fallbackCount !== "-" &&
    !isNaN(Number(fallbackCount.replace(/,/g, "")))
  ) {
    count = fallbackCount;
  } else {
    for (
      let c = Math.max(detailColumn + 1, 3);
      c < Math.min(row.length, 15);
      c++
    ) {
      const v = String(row[c] ?? "")
        .trim()
        .replace(/,/g, "");
      if (v !== "" && v !== "-" && !isNaN(Number(v)) && Number(v) < 100000) {
        count = v;
        break;
      }
    }
  }

  return { id: parsed.id, seq: parsed.seq, count };
}

function processDailyPrintingRows(rows) {
  const headerIndex = rows.findIndex(
    (row) =>
      Array.isArray(row) &&
      row.some((value) => String(value || "").trim() === "ល.រ") &&
      row.some((value) => {
        const str = String(value || "").trim();
        return (
          str.includes("ក្រុម") ||
          str.includes("ដុំស្រង់") ||
          str.includes("ចំ.ទីតាំង") ||
          str.includes("ចំ.ដុំស្រង់")
        );
      }),
  );
  if (headerIndex === -1)
    throw new Error("មិនឃើញជួរក្បាលតារាង (ល.រ) ក្នុងឯកសារទេ។");

  const header = rows[headerIndex].map((value) => String(value || "").trim());
  let groupColumn = header.findIndex(
    (value) =>
      value.includes("ក្រុមដុំស្រង់") ||
      value === "ក្រុម" ||
      value.includes("ប.ត"),
  );
  if (groupColumn === -1) groupColumn = 1;

  let detailColumn = header.findIndex(
    (value) =>
      value.includes("ដុំស្រង់") &&
      !value.includes("ក្រុម") &&
      !value.includes("ចំ."),
  );
  if (detailColumn === -1) detailColumn = 2;

  let countColumn = header.findIndex(
    (value) =>
      value === "ចំ.ដុំស្រង់" ||
      value.includes("ចំ.ដុំស្រង់") ||
      value.includes("ចំ.វិក្កយបត្រ") ||
      value.includes("វិក្កយបត្រ"),
  );
  if (countColumn === -1) countColumn = 5;

  const locationColumn = header.findIndex((value) =>
    value.includes("ចំ.ទីតាំង"),
  );

  const groups = new Map();
  let currentGroup = "";
  for (const row of rows.slice(headerIndex + 1)) {
    if (!Array.isArray(row)) continue;
    const firstCell = String(row[0] || "").trim();
    const groupCell = String(row[groupColumn] || "").trim();

    if (
      groupCell &&
      !["ក្រុមដុំស្រង់", "ក្រុម", "សរុប", "Total", "nan", "ប.ត"].includes(
        groupCell,
      )
    ) {
      currentGroup = groupCell;
    }
    if (
      !currentGroup ||
      firstCell.includes("សរុប") ||
      firstCell.includes("Total")
    )
      continue;

    const meter = extractMeterFromRow(
      row,
      detailColumn,
      countColumn,
      locationColumn,
      currentGroup,
    );
    if (!meter) continue;

    if (!groups.has(currentGroup)) groups.set(currentGroup, []);
    groups.get(currentGroup).push(meter);
  }

  if (groups.size === 0)
    throw new Error("មិនឃើញទិន្នន័យដុំស្រង់ក្នុងឯកសារទេ។");
  renderDailyPrintingGroups(groups);
  showToast("នាំចូល Excel ជោគជ័យ!", "success");
}

async function importGoogleSheet() {
  const rawUrl = googleSheetUrl.value.trim();
  if (!rawUrl) {
    showToast("សូមបិទភ្ជាប់ Google Sheet URL ជាមុន!", "error");
    return;
  }

  try {
    const csvUrl = toGoogleSheetCsvUrl(rawUrl);
    pdfLoadingIndicator.classList.remove("hidden");
    const response = await fetch(csvUrl);
    if (!response.ok)
      throw new Error(
        "Google Sheet មិនអាចចូលបាន។ សូមពិនិត្យការចែករំលែកជា Public/Published។",
      );
    processDailyPrintingRows(
      Papa.parse(await response.text(), { skipEmptyLines: false }).data,
    );
    originalFileName = "Google_Sheet_Daily_Printing";
    importedFilesState.pdf = ["Google Sheet: " + originalFileName];
    updateImportedFilesSidebar();
  } catch (error) {
    console.error(error);
    showToast(error.message || "នាំចូល Google Sheet មិនបាន។", "error");
  } finally {
    pdfLoadingIndicator.classList.add("hidden");
  }
}

function toGoogleSheetCsvUrl(rawUrl) {
  const url = new URL(rawUrl);
  if (!url.hostname.includes("docs.google.com"))
    throw new Error("សូមប្រើ Google Sheet URL ត្រឹមត្រូវ។");
  if (
    url.searchParams.get("output") === "csv" ||
    url.pathname.includes("/gviz/tq")
  )
    return rawUrl;
  const match = url.pathname.match(/\/spreadsheets\/d\/([^/]+)/);
  if (!match) throw new Error("មិនឃើញ Google Sheet ID ក្នុង URL ទេ។");
  const gid = url.searchParams.get("gid") || "0";
  return `https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:csv&gid=${encodeURIComponent(gid)}`;
}

async function extractTextFromPDF(buffer) {
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  let fullText = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();

    const items = textContent.items.sort((a, b) => {
      if (Math.abs(b.transform[5] - a.transform[5]) > 5)
        return b.transform[5] - a.transform[5];
      return a.transform[4] - b.transform[4];
    });

    let lastY = -1;
    for (let item of items) {
      if (lastY !== -1 && Math.abs(item.transform[5] - lastY) > 5) {
        fullText += "\n";
      } else if (lastY !== -1) {
        fullText += " \t ";
      }
      fullText += item.str.trim();
      lastY = item.transform[5];
    }
    fullText += "\n";
  }
  return fullText;
}

function processPDFText(text) {
  let groupsMap = new Map();
  let currentGroup = "";
  const lines = text.split("\n");

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    if (!line) continue;
    if (line.startsWith("សរុប") || line.startsWith("Total")) continue;

    const parts = line.split("\t").map((s) => s.trim());
    let detailIndex = parts.findIndex(
      (p) =>
        p.toUpperCase().includes("EDMI") ||
        p.toUpperCase().includes("EOMI") ||
        p.includes("#") ||
        /(?:^|\s)\d+\s+(?:EDMI|EOMI|RG|REGULAR|CABIN|\d{2,5}|(?:OP|PT|P|F|D|RG)\d{1,5})/i.test(
          p,
        ),
    );

    if (detailIndex === -1) {
      let altMatch = line.match(headerGroupRegex);
      if (!altMatch) altMatch = line.match(inlineGroupRegex);
      if (
        altMatch &&
        !["EDMI", "EOMI", "CABIN", "REGULAR"].includes(altMatch[1].toUpperCase())
      ) {
        currentGroup = altMatch[1].trim();
      }
      continue;
    }

    const meterCell = parts[detailIndex].trim();
    for (let p = 0; p < detailIndex; p++) {
      const gMatch = parts[p].match(headerGroupRegex);
      if (
        gMatch &&
        !["EDMI", "EOMI", "CABIN", "REGULAR"].includes(gMatch[1].toUpperCase())
      ) {
        currentGroup = gMatch[1].trim();
        break;
      }
    }

    // Check if group is specified in meterCell itself
    const groupMatch = meterCell.match(new RegExp(`(${groupPatternStr})`, "i"));
    if (
      groupMatch &&
      !["EDMI", "EOMI", "CABIN", "REGULAR"].includes(
        groupMatch[1].toUpperCase(),
      )
    ) {
      currentGroup = groupMatch[1].trim();
    }

    const parsed = parseMeterDetail(meterCell, currentGroup);
    if (!parsed) continue;

    let count = null;
    for (let p = detailIndex + 1; p < parts.length; p++) {
      const value = parts[p].trim().replace(/,/g, "");
      if (value !== "" && !isNaN(value) && Number(value) !== parsed.id) {
        const num = Number(value);
        if (num >= 0 && num < 100000) {
          count = num;
          break;
        }
      }
    }

    if (!currentGroup) continue;

    if (!groupsMap.has(currentGroup)) groupsMap.set(currentGroup, []);
    groupsMap.get(currentGroup).push({
      id: parsed.id,
      seq: parsed.seq,
      count,
    });
  }

  if (groupsMap.size === 0) {
    showToast("ទម្រង់ PDF មិនត្រឹមត្រូវ ឬគ្មានទិន្នន័យ។", "error");
    return;
  }

  // In this report, WORKER text is sometimes not extractable from PDF text.
  // It appears as a repeated sequence within the same group (for example,
  // # 1 followed by another # 1). Keep the first sequence unchanged and
  // mark its later duplicate as "<sequence> w".
  groupsMap.forEach((items) => {
    const seenSequences = new Set();
    items.forEach((item) => {
      const sequence = String(item.seq || "").trim();
      const numPart = sequence.replace(/\s*([eE][wW]?|[wW])$/g, "").trim();
      if (/^\d+$/.test(numPart) && seenSequences.has(numPart)) {
        item.seq = `${numPart}EW`;
      } else if (/^\d+$/.test(numPart)) {
        seenSequences.add(numPart);
      }
    });
  });

  renderDailyPrintingGroups(groupsMap);
  showToast("ទាញយកទិន្នន័យពេញលេញជោគជ័យ!", "success");
}

function renderDailyPrintingGroups(groupsMap) {
  let outputData = [];
  let maxItems = 0;
  groupsMap.forEach((items) => {
    if (items.length > maxItems) maxItems = items.length;
  });

  let headerRow = ["ល.រ", "ក្រុមដុំស្រង់"];
  for (let i = 0; i < maxItems; i++)
    headerRow.push(i === 0 ? "ដុំស្រង់" : "ដុំស្រង់." + i);
  outputData.push(headerRow);

  let groupNum = 1;
  groupsMap.forEach((items, groupName) => {
    let r1 = [groupNum++, groupName];
    items.forEach((item) => r1.push(item.id));
    while (r1.length < headerRow.length) r1.push(null);
    outputData.push(r1);

    let r2 = [null, null];
    items.forEach((item) => r2.push(item.seq));
    while (r2.length < headerRow.length) r2.push(null);
    outputData.push(r2);

    let r3 = [null, null];
    items.forEach((item) => r3.push(item.count));
    while (r3.length < headerRow.length) r3.push(null);
    outputData.push(r3);
  });

  globalProcessedData = outputData;
  renderPdfPreview(outputData);
}

function copyPdfDataToClipboard() {
  if (!globalProcessedData) {
    showToast("មិនមានទិន្នន័យសម្រាប់ចម្លងទេ!", "error");
    return;
  }

  // Convert array of arrays to tab-separated string for Excel pasting
  const dataToCopy = globalProcessedData
    .slice(1) // Skip header row
    .map((row) =>
      row
        .slice(1)
        .map((cell) => (cell === null ? "" : String(cell)))
        .join("\t"),
    ) // Skip first column (ល.រ)
    .join("\n");

  navigator.clipboard
    .writeText(dataToCopy)
    .then(() => {
      showToast("បានចម្លងទិន្នន័យជោគជ័យ!", "success");
    })
    .catch((err) => {
      console.error("Clipboard copy failed:", err);
      showToast(
        "ការចម្លងលម្អិតបរាជ័យ! សូមសាកល្បងម្តងទៀត ឬដំណើរការលើ Local Server។",
        "error",
      );
    });
}

function renderPdfPreviewFooter(data) {
  const tfoot = document.getElementById("pdfPreviewFoot");
  tfoot.innerHTML = "";

  if (data.length <= 1) return;

  // 1. Calculate total groups, total meters, and column sums
  const numCols = data[0].length;
  const totalGroups = (data.length - 1) / 3;
  let totalMeters = 0;
  let grandTotalCount = 0;
  let hasCounts = false;

  let workerMeters = 0;
  let workerTotalCount = 0;
  let hasWorkerCounts = false;

  // Iterate through groups (each group is 3 rows)
  for (let i = 1; i < data.length; i += 3) {
    const idRow = data[i]; // Row with meter IDs
    const seqRow = data[i + 1]; // Row with sequences
    const countRow = data[i + 2]; // Row with counts

    if (idRow) {
      for (let j = 2; j < numCols; j++) {
        // Count meters if an ID exists
        if (idRow[j] !== null && String(idRow[j]).trim() !== "") {
          totalMeters++;

          // Check if sequence is WORKER (ew, w, 1 ew, 2 ew, etc.)
          const seqVal = seqRow && seqRow[j] ? String(seqRow[j]).trim() : "";
          if (/e?w/i.test(seqVal)) {
            workerMeters++;
            if (countRow) {
              const val = parseFloat(String(countRow[j]).replace(/,/g, ""));
              if (!isNaN(val)) {
                workerTotalCount += val;
                hasWorkerCounts = true;
              }
            }
          }
        }
      }
    }

    if (countRow) {
      for (let j = 2; j < numCols; j++) {
        const val = parseFloat(String(countRow[j]).replace(/,/g, ""));
        if (!isNaN(val)) {
          grandTotalCount += val;
          hasCounts = true;
        }
      }
    }
  }

  // 2. Render the footer
  const tr1 = document.createElement("tr");
  const th1 = document.createElement("th");
  th1.colSpan = numCols;
  th1.className = "px-4 py-2 text-left text-xs sm:text-sm font-medium";
  th1.innerHTML = `
    <div class="flex flex-wrap justify-between items-center w-full gap-2">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-1">
        <span><i class="fa-solid fa-layer-group text-blue-500 mr-1.5"></i>ចំនួនក្រុមដុំស្រង់: <strong class="text-blue-600 dark:text-blue-400">${totalGroups.toLocaleString()}</strong></span>
        <span><i class="fa-solid fa-microchip text-purple-500 mr-1.5"></i>ចំនួនដុំស្រង់: <strong class="text-purple-600 dark:text-purple-400">${totalMeters.toLocaleString()}</strong></span>
        ${hasCounts ? `<span><i class="fa-solid fa-calculator text-green-500 mr-1.5"></i>សរុបតម្លៃដុំស្រង់: <strong class="text-green-600 dark:text-green-400">${grandTotalCount.toLocaleString()}</strong></span>` : ""}
        <span><i class="fa-solid fa-person-digging text-amber-500 mr-1.5"></i>ចំនួនដុំស្រង់ WORKER: <strong class="text-amber-600 dark:text-amber-400">${workerMeters.toLocaleString()}</strong></span>
        ${hasWorkerCounts ? `<span><i class="fa-solid fa-square-poll-vertical text-orange-500 mr-1.5"></i>សរុបតម្លៃ WORKER: <strong class="text-orange-600 dark:text-orange-400">${workerTotalCount.toLocaleString()}</strong></span>` : ""}
      </div>
      <button id="copySummaryBtn" class="text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors px-2 py-1 rounded-md bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700">
        <i class="fa-regular fa-copy mr-1"></i>ចម្លងសេចក្តីសង្ខេប
      </button>
    </div>
  `;
  tr1.appendChild(th1);
  tfoot.appendChild(tr1);

  const copyBtn = document.getElementById("copySummaryBtn");
  if (copyBtn) {
    const summaryText = `ចំនួនក្រុមដុំស្រង់: ${totalGroups.toLocaleString()}
ចំនួនដុំស្រង់: ${totalMeters.toLocaleString()}${hasCounts ? `\nសរុបតម្លៃដុំស្រង់: ${grandTotalCount.toLocaleString()}` : ""}
ចំនួនដុំស្រង់ WORKER: ${workerMeters.toLocaleString()}${hasWorkerCounts ? `\nសរុបតម្លៃ WORKER: ${workerTotalCount.toLocaleString()}` : ""}`;

    copyBtn.addEventListener("click", () => {
      navigator.clipboard
        .writeText(summaryText)
        .then(() => {
          showToast("បានចម្លងសេចក្តីសង្ខេបជោគជ័យ!", "success");
        })
        .catch((err) => {
          console.error("Clipboard copy failed:", err);
          showToast("ការចម្លងលម្អិតបរាជ័យ!", "error");
        });
    });
  }
}

function renderPdfPreview(data) {
  const thead = document.getElementById("pdfPreviewHead");
  const tbody = document.getElementById("pdfPreviewBody");
  const tfoot = document.getElementById("pdfPreviewFoot");
  thead.innerHTML = "";
  tbody.innerHTML = "";
  tfoot.innerHTML = "";

  const headerRowHtml = document.createElement("tr");
  data[0].forEach((cell) => {
    const th = document.createElement("th");
    th.className =
      "px-4 py-3.5 text-left font-bold text-gray-600 dark:text-gray-300 tracking-wider";
    th.textContent = cell;
    headerRowHtml.appendChild(th);
  });
  thead.appendChild(headerRowHtml);

  for (let i = 1; i < data.length; i++) {
    const tr = document.createElement("tr");
    // The count row is the 3rd row in a group, so its index is a multiple of 3
    if (i % 3 === 0) {
      tr.className = "bg-green-50/50 dark:bg-green-900/10";
    }

    data[i].forEach((cell, colIndex) => {
      const td = document.createElement("td");
      if (colIndex > 1 || (colIndex === 1 && cell !== null)) {
        td.contentEditable = "true";
        td.className =
          "px-4 py-3 outline-none focus:bg-blue-50 dark:focus:bg-blue-900/20 focus:ring-1 ring-blue-400 transition-colors cursor-text";
        td.addEventListener("input", (e) => {
          const newValue = e.target.textContent.trim();
          globalProcessedData[i][colIndex] = newValue === "" ? null : newValue;
          // Update footer in real-time if a count value or sequence changes
          if (i % 3 === 0 || i % 3 === 2) {
            renderPdfPreviewFooter(globalProcessedData);
          }
        });
      } else {
        td.className =
          "px-4 py-3 text-gray-400 dark:text-gray-500 pointer-events-none";
      }
      td.textContent = cell !== null ? cell : "";
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  }

  renderPdfPreviewFooter(data);

  pdfPreviewSection.classList.remove("hidden");
  pdfPreviewSection.classList.add("flex");
}

pdfDownloadBtn.addEventListener("click", () => {
  if (!globalProcessedData) return;

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(globalProcessedData);
  const colWidths = [{ wch: 6 }, { wch: 15 }];
  for (let i = 2; i < globalProcessedData[0].length; i++)
    colWidths.push({ wch: 12 });
  ws["!cols"] = colWidths;

  for (let cell in ws) {
    if (cell.startsWith("!")) continue;
    const cellRef = XLSX.utils.decode_cell(cell);
    const rowIndex = cellRef.r;

    let cellStyle = {
      font: { name: "Khmer OS System", sz: 10, color: { rgb: "000000" } },
      alignment: { vertical: "center", horizontal: "center" },
      border: {
        top: { style: "thin", color: { rgb: "D9D9D9" } },
        bottom: { style: "thin", color: { rgb: "D9D9D9" } },
        left: { style: "thin", color: { rgb: "D9D9D9" } },
        right: { style: "thin", color: { rgb: "D9D9D9" } },
      },
    };

    if (rowIndex === 0) {
      cellStyle.font.bold = true;
      cellStyle.fill = { fgColor: { rgb: "F2F2F2" } };
      cellStyle.border.bottom = { style: "medium", color: { rgb: "A6A6A6" } };
    }
    ws[cell].s = cellStyle;
  }

  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  const exportFileName = originalFileName + "_v2.xlsx";
  XLSX.writeFile(wb, exportFileName);
  showToast("ទាញយក " + exportFileName + " ជោគជ័យ!", "success");
});

pdfResetBtn.addEventListener("click", () => {
  globalProcessedData = null;
  originalFileName = "Result";
  lastUploadedExcelFile = null;
  pdfFileInput.value = "";
  pdfPreviewSection.classList.add("hidden");
  document.getElementById("pdfPreviewHead").innerHTML = "";
  document.getElementById("pdfPreviewBody").innerHTML = "";
  importedFilesState.pdf = [];
  updateImportedFilesSidebar();
  
  const syncBtn = document.getElementById("pdfSyncExcelBtn");
  if (syncBtn) syncBtn.classList.add("hidden");
});

// =========================================================================
// MODULE 2: EXCEL INVOICE CALCULATOR LOGIC (FIXED TAB 2 PARSING & E COLUMN COPY)
// =========================================================================
let parsedMainData = null;
let parsedIrregularExcelData = {};
let lastUploadedIrregularFile = null; // Store the B22 Excel file object from Excel Calculator for synchronization
let groupOrder = [];
let lastCalculatedResults = null;

let agentMapping = {};

async function loadAgentMapping() {
  const statusEl = document.getElementById("agentMappingStatus");
  const textEl = document.getElementById("agentMappingText");
  const iconEl = document.getElementById("agentMappingIcon");

  if (!statusEl || !textEl || !iconEl) return;

  statusEl.classList.remove("hidden");
  statusEl.className = "p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 shadow-sm";
  iconEl.className = "fa-solid fa-spinner animate-spin text-blue-500 text-sm";
  textEl.innerHTML = "កំពុងស្វែងរក និងផ្ទុកឯកសារ <strong>agent.xlsx</strong>...";

  try {
    const response = await fetch("agent.xlsx");
    if (!response.ok) {
      throw new Error("File not found");
    }
    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: "array" });
    const firstSheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[firstSheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

    processAgentRows(rows);
  } catch (error) {
    console.log("agent.xlsx loading skipped/failed:", error);
    statusEl.className = "p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all bg-gray-50 dark:bg-gray-800/40 border-gray-200 dark:border-gray-700/60 text-gray-500 dark:text-gray-400 shadow-sm";
    iconEl.className = "fa-solid fa-circle-info text-gray-400 dark:text-gray-500 text-sm";
    textEl.innerHTML = `មិនទាន់មានឯកសារ <strong>agent.xlsx</strong> សម្រាប់ផ្គូផ្គងទេ (ប្រព័ន្ធនឹងបង្ហាញ '-' ជាភ្នាក់ងារចែកលំនាំដើម)`;
  }
}

function processAgentRows(rows) {
  const statusEl = document.getElementById("agentMappingStatus");
  const textEl = document.getElementById("agentMappingText");
  const iconEl = document.getElementById("agentMappingIcon");

  if (rows.length === 0) {
    throw new Error("Empty file");
  }

  // Parse rows to find mapping columns
  let groupCol = -1;
  let agentCol = -1;

  // Scan the first few rows to find header
  let headerIdx = -1;
  for (let i = 0; i < Math.min(10, rows.length); i++) {
    const row = rows[i];
    for (let j = 0; j < row.length; j++) {
      const val = row[j] ? row[j].toString().trim() : "";
      if (val === "ល.រ") continue;
      if (val.includes("ក្រុម") || val.includes("ប.ត") || val.includes("Substation") || val.includes("កាប៊ីន") || val.includes("Cabin")) {
        groupCol = j;
      }
      if (val.includes("ភ្នាក់ងារ") || val.includes("អ្នកចែក") || val.includes("Name") || val.includes("Agent")) {
        agentCol = j;
      }
    }
    if (groupCol !== -1 && agentCol !== -1) {
      headerIdx = i;
      break;
    }
  }

  // Fallback default column indices if headers aren't detected
  if (groupCol === -1) groupCol = 0;
  if (agentCol === -1) agentCol = 1;

  agentMapping = {}; // reset mapping
  let count = 0;
  const startIdx = headerIdx !== -1 ? headerIdx + 1 : 0;
  for (let i = startIdx; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.length === 0) continue;
    const groupVal = row[groupCol] ? row[groupCol].toString().trim() : "";
    const agentVal = row[agentCol] ? row[agentCol].toString().trim() : "";
    
    if (groupVal && agentVal && 
        groupVal !== "ក្រុមដុំស្រង់" && groupVal !== "ក្រុម" && groupVal !== "ប.ត" && 
        agentVal !== "ភ្នាក់ងារចែក" && agentVal !== "ភ្នាក់ងារ") {
      agentMapping[groupVal] = agentVal;
      count++;
    }
  }

  if (count > 0) {
    statusEl.className = "p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 shadow-sm";
    iconEl.className = "fa-solid fa-circle-check text-green-500 text-sm";
    textEl.innerHTML = `បានផ្ទុកបញ្ជីភ្នាក់ងារចែកពី <strong>agent.xlsx</strong> ចំនួន <strong>${count} ក្រុម</strong> រួចរាល់!`;
    showToast(`ផ្ទុកបញ្ជីភ្នាក់ងារចែកបាន ${count} ក្រុម`, "success");
    
    // Auto-recalculate if main Excel data is already loaded
    if (parsedMainData) {
      calculateExcel();
    }
  } else {
    throw new Error("No valid mappings found in file");
  }
}

async function handleAgentMappingUpload(input) {
  const file = input.files[0];
  if (!file) return;

  const statusEl = document.getElementById("agentMappingStatus");
  const textEl = document.getElementById("agentMappingText");
  const iconEl = document.getElementById("agentMappingIcon");

  statusEl.className = "p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 shadow-sm";
  iconEl.className = "fa-solid fa-spinner animate-spin text-blue-500 text-sm";
  textEl.innerHTML = `កំពុងអានឯកសារភ្នាក់ងារ <strong>${file.name}</strong>...`;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

      processAgentRows(rows);
    } catch (err) {
      showToast("ផ្ទុកឯកសារភ្នាក់ងារបរាជ័យ៖ " + err.message, "error");
      statusEl.className = "p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all bg-red-50/50 dark:bg-red-900/10 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 shadow-sm";
      iconEl.className = "fa-solid fa-circle-xmark text-red-500 text-sm";
      textEl.innerHTML = `អានឯកសារភ្នាក់ងារមិនបាន៖ ${err.message}`;
    }
  };
  reader.readAsArrayBuffer(file);
}

const excelMainDropZone = document.getElementById("excelMainDropZone");
const excelMainFileInput = document.getElementById("excelMainFileInput");
const excelMainFileStatus = document.getElementById("excelMainFileStatus");

excelMainDropZone.addEventListener("click", () => excelMainFileInput.click());
excelMainDropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  excelMainDropZone.classList.add("bg-blue-50");
});
excelMainDropZone.addEventListener("dragleave", () =>
  excelMainDropZone.classList.remove("bg-blue-50"),
);
excelMainDropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  excelMainDropZone.classList.remove("bg-blue-50");
  if (e.dataTransfer.files.length) {
    excelMainFileInput.files = e.dataTransfer.files;
    handleExcelMainFile(e.dataTransfer.files[0]);
  }
});
excelMainFileInput.addEventListener("change", (e) => {
  if (e.target.files.length) handleExcelMainFile(e.target.files[0]);
});

const excelIrregularDropZone = document.getElementById(
  "excelIrregularDropZone",
);
const excelIrregularFileInput = document.getElementById(
  "excelIrregularFileInput",
);
const excelIrregularFileStatus = document.getElementById(
  "excelIrregularFileStatus",
);

excelIrregularDropZone.addEventListener("click", () =>
  excelIrregularFileInput.click(),
);
excelIrregularDropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  excelIrregularDropZone.classList.add("bg-purple-50");
});
excelIrregularDropZone.addEventListener("dragleave", () =>
  excelIrregularDropZone.classList.remove("bg-purple-50"),
);
excelIrregularDropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  excelIrregularDropZone.classList.remove("bg-purple-50");
  if (e.dataTransfer.files.length) {
    excelIrregularFileInput.files = e.dataTransfer.files;
    handleIrregularFile(e.dataTransfer.files[0]);
  }
});
excelIrregularFileInput.addEventListener("change", (e) => {
  if (e.target.files.length) handleIrregularFile(e.target.files[0]);
});

function cleanNum(val) {
  if (!val || val === "-" || val === "nan") return 0;
  let str = val.toString().replace(/,/g, "").trim();
  let num = parseFloat(str);
  return isNaN(num) ? 0 : num;
}

function handleExcelMainFile(file) {
  const ext = file.name.split(".").pop().toLowerCase();
  if (!["xls", "xlsx", "xlsm"].includes(ext)) {
    showToast("សូមទាញតែហ្វាល់ Excel (.xls, .xlsx)!", "error");
    return;
  }
  excelMainFileStatus.innerHTML = `✅ បានផ្ទុក៖ <strong>${file.name}</strong>`;
  importedFilesState.excelMain = file.name;
  updateImportedFilesSidebar();
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
      const result = parseMainExcel(rows);
      if (result) {
        parsedMainData = result.data;
        groupOrder = result.order;
        showToast(
          `ផ្ទុកហ្វាល់មេជោគជ័យ (${groupOrder.length} ក្រុម)!`,
          "success",
        );
        document.getElementById("excelExportBtn").disabled = false;
      }
    } catch (err) {
      showToast("អានហ្វាល់មិនបាន៖ " + err.message, "error");
      parsedMainData = null;
    }
  };
  reader.readAsArrayBuffer(file);
}

function handleIrregularFile(file) {
  const ext = file.name.split(".").pop().toLowerCase();
  if (!["xls", "xlsx", "xlsm"].includes(ext)) {
    showToast("សូមទាញតែហ្វាល់ Excel!", "error");
    return;
  }
  
  lastUploadedIrregularFile = file;
  excelIrregularFileStatus.innerHTML = `✅ បានផ្ទុក៖ <strong>${file.name}</strong>`;
  importedFilesState.excelIrregular = file.name;
  updateImportedFilesSidebar();
  
  // Auto-sync or show manual sync button
  const autoSyncCheck = document.getElementById("autoSyncElecCheck");
  const syncBtn = document.getElementById("excelIrregularSyncBtn");
  if (autoSyncCheck && autoSyncCheck.checked) {
    handleElecFile(file);
    if (syncBtn) syncBtn.classList.add("hidden");
  } else {
    if (syncBtn) syncBtn.classList.remove("hidden");
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
      parsedIrregularExcelData = parseIrregularExcel(rows);
      showToast(
        `ទទួលបាន B22 ចំនួន ${Object.keys(parsedIrregularExcelData).length} ក្រុម`,
        "success",
      );
    } catch (err) {
      showToast("អានហ្វាល់ B22 មិនបាន៖ " + err.message, "error");
      parsedIrregularExcelData = {};
    }
  };
  reader.readAsArrayBuffer(file);
}

window.syncCurrentIrregularToElec = function(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (!lastUploadedIrregularFile) {
    showToast("មិនមានឯកសារ B22 (ថាមពល 0) សម្រាប់ផ្ទេរទេ", "error");
    return;
  }
  
  handleElecFile(lastUploadedIrregularFile);
  showToast("បានភ្ជាប់ឯកសារទៅ ច្រោះឌីជីថល (មិនបោះពុម្ព) រួចរាល់!", "success");
  
  // Switch to the elec tab
  switchTab("elec");
  
  // Highlight the elec drop zone to show the user where it went
  const targetZone = document.getElementById("elecDropZone");
  if (targetZone) {
    targetZone.scrollIntoView({ behavior: "smooth", block: "center" });
    targetZone.classList.add("ring-4", "ring-amber-400", "ring-offset-2");
    setTimeout(() => {
      targetZone.classList.remove("ring-4", "ring-amber-400", "ring-offset-2");
    }, 2000);
  }
};

window.syncSidebarIrregularToElec = function(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  syncCurrentIrregularToElec();
};

function parseIrregularExcel(rows) {
  let results = {};
  let headerIdx = -1;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][0] && rows[i][0].toString().trim() === "ល.រ") {
      headerIdx = i;
      break;
    }
  }

  let groupCol = 1,
    countCol = 26;
  if (headerIdx !== -1) {
    for (let j = 0; j < rows[headerIdx].length; j++) {
      let colText = rows[headerIdx][j]
        ? rows[headerIdx][j].toString().trim()
        : "";
      if (colText === "ក្រុមដុំស្រង់" || colText === "ក្រុម") groupCol = j;
      if (colText.includes("ថាមពល") || colText.includes("វិ.ថាមពល(0)"))
        countCol = j;
    }
  }

  let currentGroup = "";
  for (let i = headerIdx !== -1 ? headerIdx + 1 : 0; i < rows.length; i++) {
    let row = rows[i];
    if (!row || row.length === 0) continue;
    let firstCol = row[0] ? row[0].toString().trim() : "";
    let groupVal = row[groupCol] ? row[groupCol].toString().trim() : "";

    if (
      ["បានឃើញ", "បោះពុម្ពដោយ", "អគ្គិសនីកម្ពុជា", "ព័ត៌មានដុំស្រង់"].includes(
        firstCol,
      )
    )
      continue;

    if (groupVal && !["nan", "ក្រុមដុំស្រង់", "សរុប"].includes(groupVal)) {
      currentGroup = groupVal;
    }

    if (currentGroup && firstCol !== "សរុប" && firstCol !== "ល.រ") {
      let val = cleanNum(row[countCol]);
      if (!results[currentGroup]) results[currentGroup] = 0;
      results[currentGroup] += val;
    }
  }
  return results;
}

function parseMainExcel(rows) {
  let headerIdx = -1;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][0] && rows[i][0].toString().trim() === "ល.រ") {
      headerIdx = i;
      break;
    }
  }
  if (headerIdx === -1) {
    showToast("មិនឃើញជួរក្បាលតារាង (ល.រ)!", "error");
    return null;
  }

  const COL_A = 0,
    COL_B = 1,
    COL_H = 7,
    COL_J = 9,
    COL_K = 10,
    COL_M = 12,
    COL_N = 13;
  let results = {},
    order = [],
    currentGroup = "",
    detailRows = [];

  for (let i = headerIdx + 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.length === 0) continue;
    const firstCol = row[COL_A] ? row[COL_A].toString().trim() : "";
    const secondCol = row[COL_B] ? row[COL_B].toString().trim() : "";

    if (
      [
        "",
        "ល.រ",
        "បានឃើញ",
        "បោះពុម្ពដោយ",
        "អគ្គិសនីកម្ពុជា",
        "របាយការណ៍",
      ].includes(firstCol) ||
      secondCol === "ក្រុមដុំស្រង់"
    )
      continue;

    if (secondCol && !["សរុប", "ក្រុមដុំស្រង់", "nan"].includes(secondCol)) {
      currentGroup = secondCol;
      if (!order.includes(currentGroup)) order.push(currentGroup);
    }

    if (currentGroup) {
      if (!results[currentGroup]) {
        results[currentGroup] = { 
          D: 0, 
          F: 0, 
          zeroAmt: 0, 
          digitalBill: 0, 
          agent: agentMapping[currentGroup] || "-" 
        };
      }
    }

    if (firstCol === "សរុប") {
      const loc = cleanNum(row[COL_H]);
      const bill = cleanNum(row[COL_J]);
      const zeroAmt = cleanNum(row[COL_M]);
      const digitalBill = cleanNum(row[COL_N]);
      const d = loc - bill;
      if (currentGroup) {
        if (!results[currentGroup]) {
          results[currentGroup] = { 
            D: 0, 
            F: 0, 
            zeroAmt: 0, 
            digitalBill: 0, 
            agent: agentMapping[currentGroup] || "-" 
          };
        }
        results[currentGroup].D = d;
        results[currentGroup].zeroAmt = zeroAmt;
        results[currentGroup].digitalBill = digitalBill;
      }
      continue;
    }

    if (!isNaN(parseFloat(firstCol)) && currentGroup) {
      let batch =
        (row[3] ? row[3].toString() : "") +
        " " +
        (row[2] ? row[2].toString() : "");
      if (batch.toUpperCase().includes("WORKER")) {
        const kVal = cleanNum(row[COL_K]);
        detailRows.push({ group: currentGroup, kVal });
      }
    }
  }

  for (let item of detailRows) {
    if (!results[item.group]) {
      results[item.group] = { 
        D: 0, 
        F: 0, 
        zeroAmt: 0, 
        digitalBill: 0, 
        agent: agentMapping[item.group] || "-" 
      };
    }
    results[item.group].F += item.kVal;
  }

  for (let g of order) {
    if (!results[g]) {
      results[g] = { 
        D: 0, 
        F: 0, 
        zeroAmt: 0, 
        digitalBill: 0, 
        agent: agentMapping[g] || "-" 
      };
    }
  }

  return { data: results, order: order };
}

function calculateExcel() {
  if (!parsedMainData) {
    showToast("សូមទាញហ្វាល់ Excel ចូលជាមុន!", "error");
    return;
  }

  let results = JSON.parse(JSON.stringify(parsedMainData));

  for (let g in results) {
    results[g].E =
      parsedIrregularExcelData[g] !== undefined
        ? parsedIrregularExcelData[g]
        : null;

    // Apply the latest agent mapping from agentMapping when calculating
    results[g].agent = agentMapping[g] || "-";
  }

  lastCalculatedResults = { data: results, order: groupOrder.slice() };
  displayExcelResults(results);

  showToast("ការគណនារួចរាល់!", "success");
}

function displayExcelResults(results) {
  const keys = groupOrder.filter((g) => results[g]);
  let totalD = 0,
    totalZeroAmt = 0,
    totalDigital = 0,
    totalE = 0,
    totalF = 0,
    hasE = false;

  let html = `<table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                <thead><tr class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">ល.រ</th>
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">ក្រុមដុំស្រង់</th>
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">ភ្នាក់ងារចែក</th>
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">ចំ.វិ.បោះពុម្ព (D)</th>
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">ចំ.វិ.ទឹកប្រាក់(0)</th>
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">Digital Bill</th>
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">ចំ.វិ.ថាមពល(0) (E)</th>
                    <th class="py-3 px-2 border border-gray-200 dark:border-gray-600">ចំ.វិ.បន្ទប់ជួល (F)</th>
                </tr></thead><tbody>`;

  let idx = 1;
  for (let key of keys) {
    const val = results[key];
    totalD += val.D;
    totalZeroAmt += val.zeroAmt || 0;
    totalDigital += val.digitalBill || 0;
    if (val.E !== null && !isNaN(val.E)) {
      totalE += val.E;
      hasE = true;
    }
    totalF += val.F;

    const eDisplay = val.E !== null && !isNaN(val.E) ? val.E : "N/A";
    const agentDisplay = val.agent || "-";
    html += `<tr class="text-center hover:bg-gray-50 dark:hover:bg-gray-700/40">
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700">${idx++}</td>
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700 font-bold">${key}</td>
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700 font-medium">${agentDisplay}</td>
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700">${val.D}</td>
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700">${val.zeroAmt || 0}</td>
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700">${val.digitalBill || 0}</td>
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700">${eDisplay}</td>
                    <td class="py-2 px-2 border border-gray-200 dark:border-gray-700">${val.F}</td>
                </tr>`;
  }

  html += `<tr class="font-bold text-center bg-gray-200 dark:bg-gray-600">
                <td colspan="3" class="py-3 px-2">សរុប</td>
                <td>${totalD}</td>
                <td>${totalZeroAmt}</td>
                <td>${totalDigital}</td>
                <td>${hasE ? totalE : "N/A"}</td>
                <td>${totalF}</td>
            </tr></tbody></table>`;

  document.getElementById("excelResultArea").innerHTML = html;
}

// --- COPYING HELPERS ---
function copyTextToClipboard(text, message) {
  if (!lastCalculatedResults) {
    showToast('សូមចុច "គណនា" ជាមុនសិន!', "error");
    return;
  }
  navigator.clipboard
    .writeText(text)
    .then(() => showToast(message, "success"))
    .catch((err) => showToast("ចម្លងមិនបាន៖ " + err, "error"));
}

function copyGroups() {
  copyTextToClipboard(
    lastCalculatedResults.order.join("\n"),
    "✅ បានចម្លងឈ្មោះក្រុមដុំស្រង់!",
  );
}
function copyColumnD() {
  const vals = lastCalculatedResults.order.map((g) =>
    lastCalculatedResults.data[g] ? lastCalculatedResults.data[g].D : 0,
  );
  copyTextToClipboard(vals.join("\n"), "✅ បានចម្លងទិន្នន័យចំ.វិ.បោះពុម្ព!");
}

function copyColumnZeroAmountWithGap() {
  if (!lastCalculatedResults) {
    showToast('សូមចុច "គណនា" ជាមុនសិន!', "error");
    return;
  }
  const vals = lastCalculatedResults.order.map((g) =>
    lastCalculatedResults.data[g]
      ? lastCalculatedResults.data[g].zeroAmt || 0
      : 0,
  );
  const formattedText = vals.join("\n\n\n");
  navigator.clipboard
    .writeText(formattedText)
    .then(() =>
      showToast("✅ បានចម្លង វិ.ទឹកប្រាក់(0) (រំលង ២ ជួរដេក)!", "success"),
    )
    .catch((err) => showToast("ចម្លងមិនបាន៖ " + err, "error"));
}

function copyColumnDigitalBillWithGap() {
  if (!lastCalculatedResults) {
    showToast('សូមចុច "គណនា" ជាមុនសិន!', "error");
    return;
  }
  const vals = lastCalculatedResults.order.map((g) =>
    lastCalculatedResults.data[g]
      ? lastCalculatedResults.data[g].digitalBill || 0
      : 0,
  );
  const formattedText = vals.join("\n\n\n");
  navigator.clipboard
    .writeText(formattedText)
    .then(() =>
      showToast("✅ បានចម្លង Digital Bill (រំលង ២ ជួរដេក)!", "success"),
    )
    .catch((err) => showToast("ចម្លងមិនបាន៖ " + err, "error"));
}

function copyColumnE() {
  if (!lastCalculatedResults) {
    showToast('សូមចុច "គណនា" ជាមុនសិន!', "error");
    return;
  }
  const vals = lastCalculatedResults.order.map((g) => {
    const item = lastCalculatedResults.data[g];
    return item && item.E !== null && !isNaN(item.E) ? item.E : 0;
  });
  copyTextToClipboard(vals.join("\n"), "✅ បានចម្លងចំ.វិ.ថាមពល(0) (E)!");
}

function copyColumnF() {
  if (!lastCalculatedResults) {
    showToast('សូមចុច "គណនា" ជាមុនសិន!', "error");
    return;
  }
  const vals = lastCalculatedResults.order.map((g) =>
    lastCalculatedResults.data[g] ? lastCalculatedResults.data[g].F : 0,
  );
  copyTextToClipboard(vals.join("\n"), "✅ បានចម្លងចំ.វិ.បន្ទប់ជួល (F)!");
}

function copyColumnEandF() {
  const combined = lastCalculatedResults.order.map((g) => {
    const eVal =
      lastCalculatedResults.data[g] && lastCalculatedResults.data[g].E !== null
        ? lastCalculatedResults.data[g].E
        : 0;
    const fVal = lastCalculatedResults.data[g]
      ? lastCalculatedResults.data[g].F
      : 0;
    return `${eVal}\t${fVal}`;
  });
  copyTextToClipboard(combined.join("\n"), "✅ បានចម្លង E & F ព្រមគ្នា!");
}

function exportExcelResult() {
  if (!lastCalculatedResults) return;
  const results = lastCalculatedResults.data;
  const order = lastCalculatedResults.order;

  const sheetData = [
    [
      "តារាងប្រគល់វិក្កយបត្រ និងពិនិត្យទិន្នផលការងារ",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ],
    [
      "ប្រចាំថ្ងៃទី១៣ ខែ៧ ឆ្នាំ២០២៦ / វគ្គស្រង់ថ្ងៃទី៧ ខែ៧ ឆ្នាំ២០២៦",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ],
    [
      "ផុតកំណត់បង់ប្រាក់ថ្ងៃទី២៦ ខែ៧ ឆ្នាំ២០២៦ / ពិនិត្យទិន្នផលការងារ ថ្ងៃទី២០ ខែ៧ ឆ្នាំ២០២៦",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ],
    ["", "", "", "", "", "", "", "", "", "", ""],
    [
      "ល.រ",
      "ប.ត",
      "ភ្នាក់ងារចែក",
      "ចំ.វិ.បោះពុម្ព",
      "ចំ.វិ.ទឹកប្រាក់(0)",
      "Digital Bill",
      "ចំ.វិ.ថាមពល(0)",
      "ចំ.វិ.បន្ទប់ជួល",
      "បរិច្ឆេទចែក.វិ.រួច",
      "ហត្ថលេខា",
      "ផ្សេងៗ",
    ],
  ];

  let totalD = 0,
    totalZeroAmt = 0,
    totalDigital = 0,
    totalE = 0,
    totalF = 0,
    idx = 1;

  for (let group of order) {
    if (!results[group]) continue;
    const val = results[group];
    const eVal = val.E !== null && !isNaN(val.E) ? val.E : "";
    totalD += val.D;
    totalZeroAmt += val.zeroAmt || 0;
    totalDigital += val.digitalBill || 0;
    if (val.E !== null && !isNaN(val.E)) totalE += val.E;
    totalF += val.F;

    sheetData.push([
      idx++,
      group,
      val.agent || "-",
      val.D,
      val.zeroAmt || 0,
      val.digitalBill || 0,
      eVal,
      val.F,
      "",
      "",
      "",
    ]);
  }

  sheetData.push([
    "សរុប",
    "",
    "",
    totalD,
    totalZeroAmt,
    totalDigital,
    totalE,
    totalF,
    "",
    "",
    "",
  ]);

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(sheetData);
  ws["!cols"] = [
    { wch: 8 },
    { wch: 14 },
    { wch: 20 },
    { wch: 16 },
    { wch: 18 },
    { wch: 16 },
    { wch: 18 },
    { wch: 18 },
    { wch: 20 },
    { wch: 14 },
    { wch: 14 },
  ];
  XLSX.utils.book_append_sheet(wb, ws, "M07.07.13");
  XLSX.writeFile(wb, "result.xlsx");
  showToast("ទាញយក Excel រួចរាល់!", "success");
}

function clearExcelAll() {
  parsedMainData = null;
  parsedIrregularExcelData = {};
  lastCalculatedResults = null;
  lastUploadedIrregularFile = null;
  groupOrder = [];
  document.getElementById("excelMainFileInput").value = "";
  document.getElementById("excelMainFileStatus").innerHTML = "";
  document.getElementById("excelIrregularFileInput").value = "";
  document.getElementById("excelIrregularFileStatus").innerHTML = "";
  
  const syncBtn = document.getElementById("excelIrregularSyncBtn");
  if (syncBtn) syncBtn.classList.add("hidden");

  document.getElementById("excelResultArea").innerHTML =
    '<p class="text-center text-gray-400 py-8">លទ្ធផលនឹងបង្ហាញនៅទីនេះ...</p>';
  document.getElementById("excelExportBtn").disabled = true;
  importedFilesState.excelMain = "";
  importedFilesState.excelIrregular = "";
  updateImportedFilesSidebar();
  showToast("សម្អាតទិន្នន័យរួចរាល់", "success");
}

// =========================================================================
// MODULE 3: DIGITAL INVOICE FILTER ENGINE (UNPRINTED)
// =========================================================================
let selectedElecFile = null;
let globalExtractedElecData = [];

const elecDropZone = document.getElementById("elecDropZone");
const elecFileInput = document.getElementById("elecFileInput");

if (elecDropZone && elecFileInput) {
  elecDropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    elecDropZone.classList.add("drag-active");
  });
  ["dragleave", "dragend"].forEach((type) => {
    elecDropZone.addEventListener(type, (e) => {
      e.preventDefault();
      elecDropZone.classList.remove("drag-active");
    });
  });
  elecDropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    elecDropZone.classList.remove("drag-active");
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      elecFileInput.files = e.dataTransfer.files;
      handleElecFileSelect(elecFileInput);
    }
  });
}

function updateElecBtnState(state) {
  const btn = document.getElementById("elecProcessBtn");
  const btnIcon = document.getElementById("elecBtnIcon");
  const btnText = document.getElementById("elecBtnText");
  if (!btn || !btnIcon || !btnText) return;

  const baseClasses = "w-full text-white font-bold py-3.5 rounded-xl shadow transition flex justify-center items-center gap-2";

  if (state === "initial") {
    btn.disabled = true;
    btn.className = `${baseClasses} bg-amber-500 hover:bg-amber-600 disabled:bg-gray-400`;
    btnIcon.className = "fa-solid fa-gears";
    btnText.textContent = "វិភាគទិន្នន័យ";
  } else if (state === "ready") {
    btn.disabled = false;
    btn.className = `${baseClasses} bg-amber-500 hover:bg-amber-600`;
    btnIcon.className = "fa-solid fa-gears";
    btnText.textContent = "វិភាគទិន្នន័យ";
  } else if (state === "loading") {
    btn.disabled = true;
    btn.className = `${baseClasses} bg-amber-400 cursor-wait`;
    btnIcon.className = "fa-solid fa-spinner animate-spin";
    btnText.textContent = "កំពុងអានទិន្នន័យ...";
  } else if (state === "success") {
    btn.disabled = false;
    btn.className = `${baseClasses} bg-green-600 hover:bg-green-700`;
    btnIcon.className = "fa-solid fa-circle-check";
    btnText.textContent = "វិភាគទិន្នន័យរួចរាល់";
  } else if (state === "failed") {
    btn.disabled = false;
    btn.className = `${baseClasses} bg-red-600 hover:bg-red-700`;
    btnIcon.className = "fa-solid fa-circle-xmark";
    btnText.textContent = "វិភាគទិន្នន័យបរាជ័យ";
  }
}

function handleElecFile(file) {
  selectedElecFile = file;
  document.getElementById("elecFileNameDisplay").textContent =
    selectedElecFile.name;
  document.getElementById("elecFileSizeDisplay").textContent =
    (selectedElecFile.size / 1024).toFixed(2) + " KB";

  document.getElementById("elecUploadContent").classList.add("hidden");
  document
    .getElementById("elecFileSelectedContent")
    .classList.remove("hidden");
  
  updateElecBtnState("ready");
  importedFilesState.elec = selectedElecFile.name;
  updateImportedFilesSidebar();
  processElecData();
}

function handleElecFileSelect(input) {
  if (input.files.length > 0) {
    handleElecFile(input.files[0]);
  }
}

function clearElecFile(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  document.getElementById("elecFileInput").value = "";
  selectedElecFile = null;
  globalExtractedElecData = [];

  document.getElementById("elecUploadContent").classList.remove("hidden");
  document.getElementById("elecFileSelectedContent").classList.add("hidden");
  
  updateElecBtnState("initial");

  document.getElementById("elecPreviewPlaceholder").classList.remove("hidden");
  document.getElementById("elecDashboard").classList.add("hidden");
  importedFilesState.elec = "";
  updateImportedFilesSidebar();
}

function processElecData() {
  if (!selectedElecFile) return;

  updateElecBtnState("loading");

  const reader = new FileReader();
  reader.onload = async function (e) {
    try {
      const data = new Uint8Array(e.target.result);
      let rows = [];

      const isZip = data.length > 2 && data[0] === 0x50 && data[1] === 0x4b;
      const isOLE =
        data.length > 4 &&
        data[0] === 0xd0 &&
        data[1] === 0xcf &&
        data[2] === 0x11 &&
        data[3] === 0xe0;

      if (isZip || isOLE) {
        const readWorkbook = XLSX.read(data, { type: "array" });
        const firstSheetName = readWorkbook.SheetNames[0];
        rows = XLSX.utils.sheet_to_json(readWorkbook.Sheets[firstSheetName], {
          header: 1,
          raw: false,
          defval: "",
        });
      } else {
        let textData = new TextDecoder(
          data[0] === 0xff && data[1] === 0xfe ? "utf-16le" : "utf-8",
        ).decode(data);
        let parsed = Papa.parse(textData, { skipEmptyLines: false });
        rows = parsed.data;

        if (textData.toLowerCase().includes("<table")) {
          const readWorkbook = XLSX.read(textData, { type: "string" });
          const firstSheetName = readWorkbook.SheetNames[0];
          rows = XLSX.utils.sheet_to_json(readWorkbook.Sheets[firstSheetName], {
            header: 1,
            raw: false,
            defval: "",
          });
        }
      }

      // Check if file contains a designated unprinted section marker
      let hasUnprintedMarker = false;
      for (let i = 0; i < rows.length; i++) {
        let rText = (rows[i] || []).join(" ");
        if (
          rText.includes("មិនបោះពុម្ព") &&
          (rText.includes("ទីតាំង") || rText.includes("វិក្កយបត្រ")) &&
          !rText.includes("ព័ត៌មានដុំស្រង់")
        ) {
          hasUnprintedMarker = true;
          break;
        }
      }

      let extractedData = [];
      let isCapturing = !hasUnprintedMarker;
      let colMap = {
        no: -1,
        in: -1,
        name: -1,
        loc: -1,
        meter: -1,
        kwh: -1,
        kvar: -1,
        money: -1,
      };
      let currentCurrency = "KHR";

      for (let i = 0; i < rows.length; i++) {
        let row = rows[i];
        if (!row || !Array.isArray(row) || row.length === 0) continue;

        let rowText = row.join(" ");

        // Check if we entered the unprinted section
        if (
          rowText.includes("មិនបោះពុម្ព") &&
          (rowText.includes("ទីតាំង") || rowText.includes("វិក្កយបត្រ")) &&
          !rowText.includes("ព័ត៌មានដុំស្រង់")
        ) {
          isCapturing = true;
          continue;
        }

        if (!isCapturing) continue;

        // Check for report footer or zero-amount / non-digital sections (Stop capturing)
        if (
          rowText.includes("បោះពុម្ពដោយ") ||
          rowText.includes("វិក្កយបត្រទឹកប្រាក់") ||
          rowText.includes("វិក្កយបត្រថាមពល")
        ) {
          break;
        }

        // Check if row indicates currency
        if (rowText.includes("ដុល្លា")) {
          currentCurrency = "USD";
        } else if (rowText.includes("រៀល")) {
          currentCurrency = "KHR";
        }

        // Check if row is a sub-table header
        let hasNo = false;
        let hasIn = false;
        let tempColMap = {
          no: -1,
          in: -1,
          name: -1,
          loc: -1,
          meter: -1,
          kwh: -1,
          kvar: -1,
          money: -1,
        };

        for (let c = 0; c < row.length; c++) {
          let cellVal = (row[c] || "")
            .toString()
            .replace(/[\u200B-\u200D\uFEFF\s]+/g, "")
            .toLowerCase();
          if (!cellVal) continue;
          if (cellVal.includes("ល.រ") || cellVal === "លរ") {
            tempColMap.no = c;
            hasNo = true;
          } else if (cellVal.includes("លេខទីតាំង")) {
            tempColMap.in = c;
            hasIn = true;
          } else if (
            cellVal.includes("ឈ្មោះ") ||
            cellVal.includes("អតិថិជន")
          ) {
            tempColMap.name = c;
          } else if (
            cellVal.includes("ទីតាំងប្រើប្រាស់") ||
            cellVal.includes("ទីតាំង")
          ) {
            tempColMap.loc = c;
          } else if (cellVal.includes("ដុំស្រង់")) {
            tempColMap.meter = c;
          } else if (cellVal.includes("kwh")) {
            tempColMap.kwh = c;
          } else if (cellVal.includes("kvar")) {
            tempColMap.kvar = c;
          } else if (
            cellVal.includes("ទឹកប្រាក់") ||
            cellVal.includes("ចំណាំ") ||
            cellVal.includes("សម្គាល់")
          ) {
            tempColMap.money = c;
          }
        }

        if (hasNo && hasIn) {
          colMap = tempColMap;
          continue;
        }

        // Skip subtotal rows (do not break out of loop!)
        let isSubtotal = false;
        for (let c = 0; c < Math.min(row.length, 4); c++) {
          if (
            (row[c] || "").toString().replace(/\s+/g, "").includes("សរុប")
          ) {
            isSubtotal = true;
            break;
          }
        }
        if (isSubtotal) continue;

        // Extract customer data
        let d_no_str =
          colMap.no !== -1 ? (row[colMap.no] || "").toString().trim() : "";
        let digits = d_no_str.replace(/[^\d]/g, "");
        let in_val =
          colMap.in !== -1 ? (row[colMap.in] || "").toString().trim() : "";

        if (digits && in_val && !in_val.startsWith("លេខ")) {
          let seqNo = extractedData.length + 1;
          let nameVal =
            colMap.name !== -1
              ? (row[colMap.name] || "").toString().trim()
              : "";
          let locVal =
            colMap.loc !== -1
              ? (row[colMap.loc] || "").toString().trim()
              : "";
          let meterVal =
            colMap.meter !== -1
              ? (row[colMap.meter] || "").toString().trim()
              : "";
          let kwhVal =
            colMap.kwh !== -1
              ? (row[colMap.kwh] || "").toString().trim() || "0"
              : "0";
          let kvarVal =
            colMap.kvar !== -1
              ? (row[colMap.kvar] || "").toString().trim() || "0"
              : "0";
          let moneyVal =
            colMap.money !== -1
              ? (row[colMap.money] || "").toString().trim()
              : "0";

          extractedData.push([
            seqNo,
            in_val,
            nameVal,
            locVal,
            meterVal,
            kwhVal,
            kvarVal,
            moneyVal,
            currentCurrency,
          ]);
        }
      }

      if (extractedData.length === 0)
        throw new Error("រកមិនឃើញទិន្នន័យអតិថិជនក្នុងទម្រង់ដែលបានកំណត់ឡើយ។");

      globalExtractedElecData = extractedData;
      updateElecDashboard(extractedData);
      showToast("វិភាគទិន្នន័យជោគជ័យ!", "success");
      updateElecBtnState("success");
    } catch (err) {
      showToast(err.message, "error");
      updateElecBtnState("failed");
    }
  };
  reader.readAsArrayBuffer(selectedElecFile);
}

function updateElecDashboard(data) {
  document.getElementById("elecPreviewPlaceholder").classList.add("hidden");
  document.getElementById("elecDashboard").classList.remove("hidden");
  document.getElementById("elecDashboard").classList.add("flex");

  document.getElementById("elecStatRows").textContent =
    data.length.toLocaleString("en-US");

  let totalMoneyKHR = 0,
    totalMoneyUSD = 0,
    totalKwh = 0,
    totalKvar = 0;

  data.forEach((r) => {
    let curr = r[8] || "";
    let rawMoney = (r[7] || "").toString().replace(/[^\d.-]/g, "");
    let m = parseFloat(rawMoney);
    if (!isNaN(m)) {
      if (curr === "USD" || rawMoney.includes(".")) {
        totalMoneyUSD += m;
      } else if (curr === "KHR" || m > 1000) {
        totalMoneyKHR += m;
      }
    }
    let k = parseFloat((r[5] || "").toString().replace(/[^\d.-]/g, ""));
    if (!isNaN(k)) totalKwh += k;
    let kv = parseFloat((r[6] || "").toString().replace(/[^\d.-]/g, ""));
    if (!isNaN(kv)) totalKvar += kv;
  });

  let moneyDisplay = "";
  if (totalMoneyUSD > 0 && totalMoneyKHR > 0) {
    moneyDisplay = `$${totalMoneyUSD.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / ${totalMoneyKHR.toLocaleString("en-US")} ៛`;
  } else if (totalMoneyUSD > 0) {
    moneyDisplay = `$${totalMoneyUSD.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  } else if (totalMoneyKHR > 0) {
    moneyDisplay = `${totalMoneyKHR.toLocaleString("en-US")} ៛`;
  } else {
    moneyDisplay = "0 ៛";
  }

  const statMoneyEl = document.getElementById("elecStatMoney");
  statMoneyEl.textContent = moneyDisplay;
  statMoneyEl.title = `ដុល្លារ: $${totalMoneyUSD.toLocaleString("en-US", { minimumFractionDigits: 2 })} | រៀល: ${totalMoneyKHR.toLocaleString("en-US")} ៛`;
  if (totalMoneyUSD > 0 && totalMoneyKHR > 0) {
    statMoneyEl.className = "text-base sm:text-lg font-bold text-green-600 mt-1 truncate";
  } else {
    statMoneyEl.className = "text-xl font-bold text-green-600 mt-1";
  }

  document.getElementById("elecStatKwh").textContent =
    totalKwh.toLocaleString("en-US");
  document.getElementById("elecStatKvar").textContent =
    totalKvar.toLocaleString("en-US");
  document.getElementById("elecTableCount").textContent =
    data.length.toLocaleString("en-US");

  const tbody = document.getElementById("elecPreviewBody");
  tbody.innerHTML = "";
  data.forEach((row) => {
    let currBadge = "";
    if (row[8] === "USD") {
      currBadge = '<span class="text-[10px] text-blue-500 font-semibold ml-1">$</span>';
    } else if (row[8] === "KHR") {
      currBadge = '<span class="text-[10px] text-amber-600 font-semibold ml-1">៛</span>';
    }
    tbody.innerHTML += `
                    <tr class="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                        <td class="p-2">${row[0]}</td>
                        <td class="p-2 font-medium text-blue-600 dark:text-blue-400">${row[1]}</td>
                        <td class="p-2 truncate max-w-[150px]" title="${row[2]}">${row[2]}</td>
                        <td class="p-2 truncate max-w-[200px]" title="${row[3]}">${row[3]}</td>
                        <td class="p-2 text-center">${row[4]}</td>
                        <td class="p-2 text-center">${row[5]}</td>
                        <td class="p-2 text-center">${row[6]}</td>
                        <td class="p-2 text-right font-medium text-green-600">${row[7]}${currBadge}</td>
                    </tr>
                `;
  });
}

function copyElecDataToClipboard() {
  if (!globalExtractedElecData || globalExtractedElecData.length === 0) {
    showToast("មិនមានទិន្នន័យសម្រាប់ចម្លងទេ!", "error");
    return;
  }

  // Convert array of arrays to tab-separated string (first 4 columns only)
  const dataToCopy = globalExtractedElecData
    .map((row) => row.slice(0, 4).map((cell) => (cell === null ? "" : String(cell))).join("\t"))
    .join("\n");

  navigator.clipboard
    .writeText(dataToCopy)
    .then(() => {
      showToast("បានចម្លងទិន្នន័យ ៤ ជួរឈរដំបូងជោគជ័យ!", "success");
    })
    .catch((err) => {
      console.log("Clipboard copy failed:", err);
      showToast("ការចម្លងបដិសេធ! សូមព្យាយាមម្តងទៀត ឬដំណើរការលើ Local Server។", "error");
    });
}

async function downloadElecExcel() {
  if (!globalExtractedElecData || globalExtractedElecData.length === 0) return;

  const btn = document.getElementById("elecDownloadBtn");
  const originalText = btn.innerHTML;
  btn.innerHTML = `<i class="fa-solid fa-spinner animate-spin"></i> កំពុងរៀបចំ...`;

  try {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("របាយការណ៍");

    worksheet.addRow([
      "ល.រ",
      "លេខទីតាំង (IN)",
      "ឈ្មោះអតិថិជន",
      "ទីតាំងប្រើប្រាស់",
      "ដុំស្រង់",
      "សរុប (kWh)",
      "សរុប (kVar)",
      "ទឹកប្រាក់",
    ]);
    globalExtractedElecData.forEach((r) => worksheet.addRow(r.slice(0, 8)));

    worksheet.eachRow((row, rowNumber) => {
      row.eachCell((cell, colNumber) => {
        cell.font = {
          name: "Khmer OS Siemreap",
          size: 8,
          bold: rowNumber === 1,
        };
        cell.border = {
          top: { style: "thin", color: { argb: "FFBFBFBF" } },
          left: { style: "thin", color: { argb: "FFBFBFBF" } },
          bottom: { style: "thin", color: { argb: "FFBFBFBF" } },
          right: { style: "thin", color: { argb: "FFBFBFBF" } },
        };

        if (rowNumber === 1) {
          cell.alignment = {
            vertical: "middle",
            horizontal: "center",
            wrapText: true,
          };
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FFEFF6FF" },
          };
          cell.font.color = { argb: "FF1E3A8A" };
        } else {
          if ([1, 2, 6, 7].includes(colNumber))
            cell.alignment = { vertical: "middle", horizontal: "center" };
          else if (colNumber === 8)
            cell.alignment = { vertical: "middle", horizontal: "right" };
          else cell.alignment = { vertical: "middle", horizontal: "left" };
        }
      });
      if (rowNumber === 1) row.height = 25;
    });

    worksheet.columns = [
      { width: 6 },
      { width: 14 },
      { width: 28 },
      { width: 20 },
      { width: 24 },
      { width: 12 },
      { width: 12 },
      { width: 15 },
    ];

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    let outName = selectedElecFile
      ? selectedElecFile.name.replace(/\.[^/.]+$/, "") + "_v2.xlsx"
      : "B_Result.xlsx";
    saveAs(blob, outName);
    showToast(`ទាញយក ${outName} រួចរាល់!`, "success");
  } catch (err) {
    showToast("កំហុស៖ " + err.message, "error");
  } finally {
    btn.innerHTML = originalText;
  }
}

// =========================================================================
// MODULE 4: DIGITAL INVOICE FILTER ENGINE (ALL)
// =========================================================================
let edcSelectedFile = null;
let edcProcessedData = null;
let edcCurrentFileName = "";

const edcDropZone = document.getElementById("edcDropZone");
const edcFileInput = document.getElementById("edcFileInput");

edcDropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  edcDropZone.classList.add("drag-active");
});
["dragleave", "dragend"].forEach((type) => {
  edcDropZone.addEventListener(type, (e) => {
    e.preventDefault();
    edcDropZone.classList.remove("drag-active");
  });
});
edcDropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  edcDropZone.classList.remove("drag-active");
  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
    edcFileInput.files = e.dataTransfer.files;
    handleEdcFileSelect(edcFileInput);
  }
});

function clearEdcFile(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  resetEdcUI();
}

function handleEdcFileSelect(input) {
  const file = input.files[0];
  if (!file) return;

  edcSelectedFile = file;
  edcCurrentFileName = file.name;

  document.getElementById("edcUploadContent").classList.add("hidden");
  document.getElementById("edcFileSelectedContent").classList.remove("hidden");
  document.getElementById("edcFileNameDisplay").textContent = file.name;

  const btnText = document.getElementById("edcBtnText");
  btnText.innerHTML =
    '<i class="fa-solid fa-spinner animate-spin"></i> កំពុងអានទិន្នន័យ...';
  document.getElementById("edcProcessBtn").disabled = true;

  importedFilesState.edc = file.name;
  updateImportedFilesSidebar();

  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const rawData = XLSX.utils.sheet_to_json(firstSheet, {
        header: 1,
        defval: "",
      });

      let startIndex = -1;
      for (let i = 0; i < Math.min(30, rawData.length); i++) {
        let row = rawData[i];
        if (!row) continue;
        let val0 = String(row[0] || "").trim();
        let val1 = String(row[1] || "").trim();
        if (val1.includes("លេខ (IN)") || val0.includes("ល.រ")) {
          startIndex = i;
          break;
        }
      }
      if (startIndex === -1) startIndex = 13;

      let processedData = [];
      for (let i = startIndex + 1; i < rawData.length; i++) {
        let row = rawData[i];
        if (!row) continue;
        let col0 = String(row[0] || "").trim();
        let col1 = String(row[1] || "").trim();

        if (
          col1 === "" ||
          col1.includes("អគ្គិសនីកម្ពុជា") ||
          col1.includes("សរុប") ||
          col1.includes("លេខ (IN)") ||
          col0.includes("ល.រ")
        ) {
          continue;
        }

        processedData.push({
          "លេខ (IN)": String(row[1] || "").trim(),
          អតិថិជន: String(row[2] || "").trim(),
          កាប៊ីន: String(row[3] || "").trim(),
          ទ្វារចរន្ត: String(row[5] || "").trim(),
          លេខប្រអប់: String(row[6] || "").trim(),
          "Digital Bill": String(row[14] || "").trim(),
          "វិ.កបោះពុម្ព": String(row[15] || "").trim(),
          អាសយដ្ឋាន: String(row[16] || "").trim(),
        });
      }

      if (processedData.length === 0)
        throw new Error(
          "មិនមានទិន្នន័យត្រូវនឹងទម្រង់ទេ សូមពិនិត្យឯកសារឡើងវិញ។",
        );

      processedData.sort((a, b) => {
        let cabA = (a["កាប៊ីន"] || "").toString();
        let cabB = (b["កាប៊ីន"] || "").toString();
        if (cabA === cabB) {
          let doorA = (a["ទ្វារចរន្ត"] || "").toString();
          let doorB = (b["ទ្វារចរន្ត"] || "").toString();
          if (doorA === doorB)
            return (a["លេខប្រអប់"] || "")
              .toString()
              .localeCompare((b["លេខប្រអប់"] || "").toString());
          return doorA.localeCompare(doorB);
        }
        return cabA.localeCompare(cabB);
      });

      edcProcessedData = processedData.map((item, index) => {
        return { "ល.រ": index + 1, ...item };
      });

      updateEdcDashboard(edcProcessedData);
      btnText.innerHTML = "បំប្លែងទិន្នន័យ Convert";
      document.getElementById("edcProcessBtn").disabled = false;
      showToast("អានទិន្នន័យជោគជ័យ!", "success");
    } catch (err) {
      showToast(err.message || "បញ្ហាបច្ចេកទេសអានឯកសារ", "error");
      resetEdcUI();
    }
  };
  reader.readAsArrayBuffer(file);
}

function formatEdcCheckbox(val) {
  if (!val) return "";
  const cleanVal = String(val).trim();
  if (cleanVal === "þ") {
    return '<i class="fa-solid fa-square-check text-emerald-500 text-base" title="☑"></i>';
  } else if (cleanVal === "¨") {
    return '<i class="fa-regular fa-square text-gray-300 dark:text-gray-600 text-base" title="☐"></i>';
  }
  return cleanVal;
}

function updateEdcDashboard(data) {
  document.getElementById("edcEmptyState").classList.add("hidden");
  document.getElementById("edcDashboardContent").classList.remove("hidden");
  document.getElementById("edcDashboardContent").classList.add("flex");

  document.getElementById("edcStatTotal").textContent = data.length;
  const uniqueCabins = new Set(data.map((item) => item["កាប៊ីន"])).size;
  document.getElementById("edcStatCabin").textContent = uniqueCabins;
  
  const totalDigitalBills = data.filter((item) => String(item["Digital Bill"]).trim() === "þ").length;
  document.getElementById("edcStatDigitalBill").textContent = totalDigitalBills;

  const totalPrintedInvs = data.filter((item) => String(item["វិ.កបោះពុម្ព"]).trim() === "þ").length;
  document.getElementById("edcStatPrintedInv").textContent = totalPrintedInvs;

  document.getElementById("edcTableCount").textContent = data.length;

  const tbody = document.getElementById("edcPreviewTableBody");
  tbody.innerHTML = "";

  data.forEach((row) => {
    tbody.innerHTML += `
                    <tr class="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                        <td class="p-2">${row["ល.រ"]}</td>
                        <td class="p-2 font-mono text-blue-600 dark:text-blue-400">${row["លេខ (IN)"]}</td>
                        <td class="p-2 truncate max-w-[150px]" title="${row["អតិថិជន"]}">${row["អតិថិជន"]}</td>
                        <td class="p-2 text-center font-medium">${row["កាប៊ីន"]}</td>
                        <td class="p-2 text-center">${row["ទ្វារចរន្ត"]}</td>
                        <td class="p-2 text-center">${row["លេខប្រអប់"]}</td>
                        <td class="p-2 text-center">${formatEdcCheckbox(row["Digital Bill"])}</td>
                        <td class="p-2 text-center">${formatEdcCheckbox(row["វិ.កបោះពុម្ព"])}</td>
                        <td class="p-2 truncate max-w-[200px]" title="${row["អាសយដ្ឋាន"]}">${row["អាសយដ្ឋាន"]}</td>
                    </tr>
                `;
  });
}

function resetEdcUI() {
  edcFileInput.value = "";
  edcSelectedFile = null;
  edcProcessedData = null;
  document.getElementById("edcUploadContent").classList.remove("hidden");
  document.getElementById("edcFileSelectedContent").classList.add("hidden");
  document.getElementById("edcProcessBtn").disabled = true;
  document.getElementById("edcBtnText").innerHTML = "បំប្លែងទិន្នន័យ Convert";
  document.getElementById("edcEmptyState").classList.remove("hidden");
  document.getElementById("edcDashboardContent").classList.add("hidden");
  importedFilesState.edc = "";
  updateImportedFilesSidebar();
}

function copyEdcDataToClipboard() {
  if (!edcProcessedData || edcProcessedData.length === 0) {
    showToast("មិនមានទិន្នន័យសម្រាប់ចម្លងទេ!", "error");
    return;
  }

  // Skip the first column ("ល.រ") by starting from the 2nd column
  const keys = ["លេខ (IN)", "អតិថិជន", "កាប៊ីន", "ទ្វារចរន្ត", "លេខប្រអប់", "Digital Bill", "វិ.កបោះពុម្ព", "អាសយដ្ឋាន"];
  
  // Convert array of objects to tab-separated string for Excel pasting
  const dataToCopy = edcProcessedData
    .map((item) => keys.map((key) => item[key] === null || item[key] === undefined ? "" : String(item[key])).join("\t"))
    .join("\n");

  navigator.clipboard
    .writeText(dataToCopy)
    .then(() => {
      showToast("បានចម្លងទិន្នន័យ (ចាប់ពីជួរឈរទី២) ជោគជ័យ!", "success");
    })
    .catch((err) => {
      console.log("Clipboard copy failed:", err);
      showToast("ការចម្លងបដិសេធ! សូមព្យាយាមម្តងទៀត ឬដំណើរការលើ Local Server។", "error");
    });
}

function startEdcExporting() {
  if (!edcProcessedData) return;

  const btnText = document.getElementById("edcBtnText");
  btnText.innerHTML =
    '<i class="fa-solid fa-spinner animate-spin"></i> កំពុង Export...';
  document.getElementById("edcProcessBtn").disabled = true;

  setTimeout(() => {
    try {
      const newSheet = XLSX.utils.json_to_sheet(edcProcessedData);

      for (let cellAddress in newSheet) {
        if (cellAddress.startsWith("!")) continue;
        const cell = newSheet[cellAddress];
        const col = cellAddress.replace(/[0-9]/g, "");
        const row = parseInt(cellAddress.replace(/[^0-9]/g, ""));

        let cellStyle = {
          font: { name: "Khmer OS Siemreap", sz: 10 },
          alignment: { vertical: "center", horizontal: "left" },
        };

        if (["A", "B", "D", "E", "F"].includes(col))
          cellStyle.alignment.horizontal = "center";

        if (row === 1) {
          cellStyle.font.bold = true;
          cellStyle.alignment.horizontal = "center";
          cellStyle.fill = { patternType: "solid", fgColor: { rgb: "E2EFDA" } };
          cellStyle.border = {
            top: { style: "thin", color: { rgb: "000000" } },
            bottom: { style: "thin", color: { rgb: "000000" } },
            left: { style: "thin", color: { rgb: "000000" } },
            right: { style: "thin", color: { rgb: "000000" } },
          };
        } else if (col === "G" || col === "H") {
          cellStyle.font = { name: "Wingdings", sz: 10 };
          cellStyle.alignment.horizontal = "center";
        }
        cell.s = cellStyle;
      }

      let maxAddressLength = 15;
      edcProcessedData.forEach((item) => {
        let addressText = item["អាសយដ្ឋាន"] ? item["អាសយដ្ឋាន"].toString() : "";
        if (addressText.length > maxAddressLength)
          maxAddressLength = addressText.length;
      });

      newSheet["!cols"] = [
        { wch: 6 },
        { wch: 12 },
        { wch: 25 },
        { wch: 10 },
        { wch: 10 },
        { wch: 10 },
        { wch: 15 },
        { wch: 15 },
        { wch: maxAddressLength + 5 },
      ];

      const newWorkbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(newWorkbook, newSheet, "EDC_Processed");

      const newFileName =
        edcCurrentFileName.substring(0, edcCurrentFileName.lastIndexOf(".")) +
        "_v2.xlsx";
      XLSX.writeFile(newWorkbook, newFileName, { cellStyles: true });

      showToast(`ទាញយក ${newFileName} រួចរាល់!`, "success");

      setTimeout(() => {
        resetEdcUI();
      }, 3000);
    } catch (error) {
      console.error(error);
      showToast("❌ " + (error.message || "បញ្ហាបច្ចេកទេស Export"), "error");
      btnText.innerHTML = "បំប្លែងទិន្នន័យ Convert";
      document.getElementById("edcProcessBtn").disabled = false;
    }
  }, 100);
}

// Initial sidebar render
updateImportedFilesSidebar();
loadAgentMapping();

// Expose functions globally to ensure HTML inline events work reliably
window.switchTab = switchTab;
window.toggleGoogleSheetInput = function() {
  const collapseArea = document.getElementById("googleSheetCollapseArea");
  const chevron = document.getElementById("gSheetChevron");
  if (collapseArea && chevron) {
    const isHidden = collapseArea.classList.toggle("hidden");
    chevron.style.transform = isHidden ? "rotate(0deg)" : "rotate(180deg)";
  }
};
window.calculateExcel = calculateExcel;
window.exportExcelResult = exportExcelResult;
window.clearExcelAll = clearExcelAll;
window.copyGroups = copyGroups;
window.copyColumnD = copyColumnD;
window.copyColumnZeroAmountWithGap = copyColumnZeroAmountWithGap;
window.copyColumnDigitalBillWithGap = copyColumnDigitalBillWithGap;
window.copyColumnE = copyColumnE;
window.copyColumnF = copyColumnF;
window.copyColumnEandF = copyColumnEandF;
window.handleElecFileSelect = handleElecFileSelect;
window.clearElecFile = clearElecFile;
window.processElecData = processElecData;
window.copyElecDataToClipboard = copyElecDataToClipboard;
window.downloadElecExcel = downloadElecExcel;
window.clearEdcFile = clearEdcFile;
window.handleEdcFileSelect = handleEdcFileSelect;
window.copyEdcDataToClipboard = copyEdcDataToClipboard;
window.startEdcExporting = startEdcExporting;
window.handleAgentMappingUpload = handleAgentMappingUpload;
