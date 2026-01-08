// Change app.js to:
let textArea;
let defaultFontSize = 16;

// Define functions
function increaseFont() {
  textArea.style.fontSize = `${++defaultFontSize}px`;
}

function decreaseFont() {
  textArea.style.fontSize = `${--defaultFontSize}px`;
}

function saveText() {
  let text = textArea.value;
  console.log(text);
  window.electronAPI.saveText(text);
}

// Add this function if you want to show a success notification
function showSaveSuccessNotification() {
  const notification = document.createElement('div');
  notification.textContent = 'File saved successfully!';
  notification.style.position = 'fixed';
  notification.style.bottom = '20px';
  notification.style.right = '20px';
  notification.style.backgroundColor = '#4CAF50';
  notification.style.color = 'white';
  notification.style.padding = '10px';
  notification.style.borderRadius = '5px';
  notification.style.zIndex = '1000';

  document.body.appendChild(notification);

  // Remove the notification after 3 seconds
  setTimeout(() => {
    document.body.removeChild(notification);
  }, 3000);
}

function showSaveErrorNotification() {
  const notification = document.createElement('div');
  notification.textContent = 'Error saving file';
  notification.style.position = 'fixed';
  notification.style.bottom = '20px';
  notification.style.right = '20px';
  notification.style.backgroundColor = '#C00000';
  notification.style.color = 'white';
  notification.style.padding = '10px';
  notification.style.borderRadius = '5px';
  notification.style.zIndex = '1000';

  document.body.appendChild(notification);

  // Remove the notification after 3 seconds
  setTimeout(() => {
    document.body.removeChild(notification);
  }, 3000);
}

// Initialize when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
  textArea = document.querySelector('textarea');

  // Add event listeners to buttons
  document.getElementById('increase-font-btn').addEventListener('click', increaseFont);
  document.getElementById('decrease-font-btn').addEventListener('click', decreaseFont);
  document.getElementById('save-btn').addEventListener('click', saveText);
});

// Set up a handler for when a file is saved
window.electronAPI.onSaved((event, status) => {
  if (status === 'success') {
    // Show a notification to the user
    console.log('File saved successfully!');
    // You could also update UI elements here, for example:
    // document.getElementById('save-status').textContent = 'Saved!';
    // Or show a temporary notification:
    showSaveSuccessNotification();
  } else {
    console.log('Error saving file.');
    showSaveErrorNotification();
  }
});

window.electronAPI.onMenuSave(() => {
  // Trigger the same save action as the button
  const text = document.querySelector('textarea').value;
  window.electronAPI.saveText(text);
});
