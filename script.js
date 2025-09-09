document.addEventListener('DOMContentLoaded', () => {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');
  const preview = document.getElementById('preview');

  // Click drop zone to trigger hidden input
  dropZone.addEventListener('click', () => {
    fileInput.click();
  });

  // Keyboard accessibility
  dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });

  // Drag & drop events
  dropZone.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });

  dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');

    const files = e.dataTransfer.files;
    console.log('Dropped Files:', files);
    handleFiles(files);
  });

  // Handle file selection via input
  fileInput.addEventListener('change', () => {
    const files = fileInput.files;
    console.log('Selected Files:', files);
    handleFiles(files);
  });

  // Display previews
  function handleFiles(files) {
    preview.innerHTML = '';

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.onload = () => URL.revokeObjectURL(img.src); // free memory
        preview.appendChild(img);
      } else {
        const p = document.createElement('p');
        p.textContent = file.name;
        preview.appendChild(p);
      }
    });
  }
});
