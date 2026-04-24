"use strict";

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth(); // 0–11

    const monthNames = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    // display month and year
    getElement("#month_year").textContent = monthNames[month] + " " + year;

    const calendar = getElement("#calendar");

    // first day of month
    const firstDay = new Date(year, month, 1).getDay();

    // number of days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let row = document.createElement("tr");

    // empty cells before first day
    for (let i = 0; i < firstDay; i++) {
        row.appendChild(document.createElement("td"));
    }

    // fill days
    for (let day = 1; day <= daysInMonth; day++) {

        const cell = document.createElement("td");
        cell.textContent = day;

        // highlight today
        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            cell.classList.add("today");
        }

        row.appendChild(cell);

        // new row every 7 days
        if ((firstDay + day) % 7 === 0) {
            calendar.appendChild(row);
            row = document.createElement("tr");
        }
    }

    // append last row
    if (row.children.length > 0) {
        calendar.appendChild(row);
    }
});