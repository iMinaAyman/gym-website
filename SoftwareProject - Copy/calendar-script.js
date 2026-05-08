// calendar-script.js

document.addEventListener("DOMContentLoaded", () => {
    const daysContainer = document.getElementById("calendar-days");
  
    const sessions = [
      "Personal Training",
      "Yoga Classes",
      "Belly Dancing",
      "Online Coaching",
      "MMA",
      "Functional Training",
      "Nutrition"
    ];
  
    const daysToShow = 7;
    const today = new Date();
  
    for (let i = 0; i < daysToShow; i++) {
      const currentDate = new Date();
      currentDate.setDate(today.getDate() + i);
  
      const dayName = currentDate.toLocaleDateString("en-US", { weekday: "long" });
      const dateStr = currentDate.toLocaleDateString("en-US");
  
      const dayCard = document.createElement("div");
      dayCard.classList.add("day-card");
      dayCard.setAttribute("data-date", dateStr);
  
      // بناء قائمة الجلسات
      let sessionHTML = '<ul>';
      sessions.forEach(session => {
        sessionHTML += `
          <li>
            ${session}
            <button onclick="bookSession('${session}', '${dateStr}')">Book</button>
          </li>`;
      });
      sessionHTML += '</ul>';
  
      dayCard.innerHTML = `
        <h3>${dayName}</h3>
        <p>${dateStr}</p>
        <div class="sessions">
          ${sessionHTML}
        </div>
      `;
  
      daysContainer.appendChild(dayCard);
    }
  });
  
  // دالة لحجز الجلسة (تنتقل للصفحة مع باراميتر)
  function bookSession(sessionName, date) {
    const encodedSession = encodeURIComponent(sessionName);
    const encodedDate = encodeURIComponent(date);
    window.location.href = `booking-confirmation.html?session=${encodedSession}&date=${encodedDate}`;
  }
  
  