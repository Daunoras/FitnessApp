class ActivityCalendar {
    constructor(container, datesData) {
        this.container = container;
        this.days = datesData;
        this.dayData = new WeakMap();
    }

    render() {
        const format = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short'});
        for (const day of this.days) {
            const card = document.createElement('button');
            card.className = 'day';
            card.textContent = format.format(new Date(day.date + 'T12:00:00'));
            if (day.is_today) {
                card.classList.add('today');
                card.setAttribute('aria-current', 'date');
            }
            if (day.is_future) card.classList.add('future');
            const details = [day.workout_type, day.nutritionInfo, day.weightInfo].filter(Boolean);
            card.setAttribute('aria-label', [day.date, ...details].join(', '));
            for (const detail of details) {
                const line = document.createElement('span');
                line.textContent = detail;
                card.appendChild(line);
            }
            this.container.appendChild(card);
            this.dayData.set(card, day);
        }
    }
}

export default ActivityCalendar;
