const chatBox = document.getElementById('chat-box');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const sendButton = document.querySelector('button');
const fileInput = document.getElementById('file-input');
const imagePreviewContainer = document.getElementById('image-preview-container');
const mediaPreview = document.getElementById('media-preview');
const removeImageBtn = document.getElementById('remove-image');

let currentFile = null;

fileInput.addEventListener('change', function() {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      mediaPreview.innerHTML = ''; // Clear previous preview
      const src = e.target.result;
      const type = file.type;

      if (type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = src;
        mediaPreview.appendChild(img);
      } else if (type.startsWith('video/')) {
        const video = document.createElement('video');
        video.src = src;
        video.style.maxHeight = '60px';
        mediaPreview.appendChild(video);
      } else if (type.startsWith('audio/')) {
        const audio = document.createElement('audio');
        audio.src = src;
        audio.controls = true;
        mediaPreview.appendChild(audio);
      } else {
        mediaPreview.textContent = `📄 ${file.name}`;
      }

      imagePreviewContainer.style.display = 'flex';
      // Save file data to be sent
      const base64Data = e.target.result.split(',')[1];
      currentFile = {
        mimeType: file.type,
        data: base64Data
      };
    };
    reader.readAsDataURL(file);
  }
});

removeImageBtn.addEventListener('click', () => {
  fileInput.value = '';
  currentFile = null;
  imagePreviewContainer.style.display = 'none';
  mediaPreview.innerHTML = '';
});

function appendMessage(text, sender, fileData = null) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', sender);
  
  const textDiv = document.createElement('div');
  textDiv.textContent = text;
  messageDiv.appendChild(textDiv);

  if (fileData) {
    const src = `data:${fileData.mimeType};base64,${fileData.data}`;
    if (fileData.mimeType.startsWith('image/')) {
      const img = document.createElement('img');
      img.src = src;
      messageDiv.appendChild(img);
    } else if (fileData.mimeType.startsWith('video/')) {
      const video = document.createElement('video');
      video.src = src;
      video.controls = true;
      messageDiv.appendChild(video);
    } else if (fileData.mimeType.startsWith('audio/')) {
      const audio = document.createElement('audio');
      audio.src = src;
      audio.controls = true;
      messageDiv.appendChild(audio);
    } else {
      const docInfo = document.createElement('div');
      docInfo.textContent = '📄 Attached Document';
      docInfo.style.fontStyle = 'italic';
      docInfo.style.marginTop = '5px';
      messageDiv.appendChild(docInfo);
    }
  }

  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showLoading() {
  const loadingDiv = document.createElement('div');
  loadingDiv.id = 'loading-indicator';
  loadingDiv.classList.add('message', 'bot', 'loading');
  loadingDiv.textContent = 'Gemini is thinking...';
  chatBox.appendChild(loadingDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function hideLoading() {
  const loadingDiv = document.getElementById('loading-indicator');
  if (loadingDiv) {
    loadingDiv.remove();
  }
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const message = userInput.value.trim();
  if (!message && !currentFile) return;

  // Display the user's message (including file if any)
  appendMessage(message, 'user', currentFile);

  userInput.value = '';
  userInput.disabled = true;
  sendButton.disabled = true;
  
  // Reset file input UI
  fileInput.value = '';
  imagePreviewContainer.style.display = 'none';
  mediaPreview.innerHTML = '';

  showLoading();

  // Prepare the payload with 'file' instead of 'image'
  const userMessage = { role: 'user', text: message };
  if (currentFile) {
    userMessage.file = currentFile;
  }
  
  // Reset currentFile immediately
  currentFile = null;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        conversation: [userMessage]
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    hideLoading();

    // Adjust 'response' key based on your actual backend API
    const botReply = data.result || data.response || data.message || JSON.stringify(data);
    appendMessage(botReply, 'bot');

  } catch (error) {
    hideLoading();
    appendMessage(`Error: ${error.message}`, 'bot');
    console.error(error);
  } finally {
    userInput.disabled = false;
    sendButton.disabled = false;
    userInput.focus();
  }
});
