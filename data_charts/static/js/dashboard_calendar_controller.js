import ActivityCalendar from "./activity_calendar.js";
import { fetchCalendarData, updatePopover } from './calendar_service.js';


const calendarContainer = document.getElementById("calendar-grid");

const backendCalendarData = await fetchCalendarData() ?? [];
// The calendar request can cross midnight after the page was rendered.
const today = backendCalendarData.find(day => day.is_today);
const heading = document.getElementById('dashboard-date');
if (today && heading.dateTime !== today.date) {
    heading.dateTime = today.date;
    heading.textContent = new Date(today.date + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'long', month: 'long', day: 'numeric'
    });
}

const activityCalendar = new ActivityCalendar(calendarContainer, backendCalendarData);
activityCalendar.render();

calendarContainer.addEventListener("click", (e) => {
    const card = e.target.closest(".day");
    if (!card) {
        menu.hidePopover();
        return;
    }
    const day = activityCalendar.dayData.get(card);
    document.getElementById("menu-info").textContent =
        [day.date, day.workout_type, day.nutritionInfo, day.weightInfo].filter(Boolean).join('\n');
    updatePopover(day);
    menu.showPopover();
});
