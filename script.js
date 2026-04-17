// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Select the time element using the required data-testid
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  
  if (!timeElement) {
    console.error('Time element not found');
    return;
  }
  
  // Function to update the current time in milliseconds
  function updateCurrentTime() {
    const now = Date.now();
    timeElement.textContent = `Current epoch time: ${now} ms`;
  }
  
  // Initial update
  updateCurrentTime();
  
  // Update every second (1000ms)
  setInterval(updateCurrentTime, 1000);
  
});
