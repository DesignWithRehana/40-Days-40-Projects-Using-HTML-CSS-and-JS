function uploadFiles() {
  const fileInput = document.getElementById("fileInput");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");
  const fileList = document.getElementById("fileList");

  if (!fileInput.files.length) {
    alert("Please select at least one file.");
    return;
  }

  let progress = 0;
  progressBar.style.width = "0%";
  progressText.innerText = "0%";

  const interval = setInterval(() => {
    progress += 5;
    progressBar.style.width = progress + "%";
    progressText.innerText = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      progressText.innerText = "Upload Complete ✅";

      displayFiles(fileInput.files);
    }
  }, 150);
}

function displayFiles(files) {
  const fileList = document.getElementById("fileList");

  Array.from(files).forEach(file => {
    const fileItem = document.createElement("div");
    fileItem.classList.add("file-item");

    const fileURL = URL.createObjectURL(file);

    fileItem.innerHTML = `
      <strong>${file.name}</strong><br>
      Size: ${(file.size / 1024).toFixed(2)} KB<br>
      <a href="${fileURL}" download="${file.name}" class="download-btn">Download</a>
    `;

    // If image, show preview
    if (file.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = fileURL;
      fileItem.appendChild(img);
    }

    fileList.appendChild(fileItem);
  });
}