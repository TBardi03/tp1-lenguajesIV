const fileInput = document.getElementById("fileInput");
const clearBtn = document.getElementById("clearBtn");
const status = document.getElementById("status");
const preview = document.getElementById("preview");
const dropzone = document.getElementById("dropzone");

function showFile(file) {
  if (!file.type.startsWith("image/")) {
    status.textContent = "⚠️ Solo se permiten imágenes.";
    preview.hidden = true;
    clearBtn.disabled = true;
    return;
  }

  const reader = new FileReader();
  reader.onload = e => {
    preview.innerHTML = `<img src="${e.target.result}" alt="preview">`;
    preview.hidden = false;
    status.textContent = `✅ Archivo cargado: ${file.name}`;
    clearBtn.disabled = false;
  };
  reader.readAsDataURL(file);
}

fileInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (file) showFile(file);
});

clearBtn.addEventListener("click", () => {
  fileInput.value = "";
  preview.hidden = true;
  status.textContent = "Aún no se seleccionó ningún archivo.";
  clearBtn.disabled = true;
});

dropzone.addEventListener("dragover", e => {
  e.preventDefault();
  dropzone.classList.add("dragover");
});

dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("dragover");
});

dropzone.addEventListener("drop", e => {
  e.preventDefault();
  dropzone.classList.remove("dragover");

  const file = e.dataTransfer.files[0];
  if (file) showFile(file);
});
