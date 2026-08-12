let autoUpdateInterval = null;
let isAutoUpdating = false;

const yearDisplay = document.querySelector('#yearDisplay');
const monthDisplay = document.querySelector('#monthDisplay');
const dayDisplay = document.querySelector('#dayDisplay');
const fullDateDisplay = document.querySelector('#fullDateDisplay');
const autoRefreshBtn = document.querySelector('#autoRefreshBtn');

function refreshDateTime() {
  const now = new Date();
  const year = now.getFullYear();

  yearDisplay.textContent = year;

  const monthIndex = now.getMonth();
  
  const monthNames = [
     "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
  ];
  const monthName = monthNames[monthIndex];
  monthDisplay.textContent = monthName;

  const day = now.getDate();
  dayDisplay.textContent = day;

  const dayIndex = now.getDay();
  const dayNames = [
     "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
  ];
  const dayName = dayNames[dayIndex];
  
  const fullDate = dayName + ", " + monthName + " " + day + ", " + year;
  fullDateDisplay.textContent = fullDate;
}



function autoRefreshDateTime () {
  if (isAutoUpdating) {
    clearInterval(autoUpdateInterval);
    isAutoUpdating = false;
    autoRefreshBtn.textContent = "▶️ Auto-Update";
    autoRefreshBtn.style.backgroundColor = "#0984e3";
    
  } else {
    autoUpdateInterval = setInterval(refreshDateTime, 1000)
    isAutoUpdating = true;
    autoRefreshBtn.textContent = "⏸️ Stop Updates";
    autoRefreshBtn.style.backgroundColor = "#e17055"
  }
}
