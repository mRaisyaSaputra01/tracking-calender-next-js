'use client'

import { useState } from 'react'

import { Calendar } from './render-calendar'
import { Todolist } from './todolist'
import { Clock } from './update-clock'

function getTodayWIB() {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(new Date())

    const values = Object.fromEntries(
        parts.map(({ type, value }) => [type, value])
    )

    return `${values.year}-${values.month}-${values.day}`
}

export const Wrapper = ({
    tasks,
    dailyResults,
}) => {
    const [selectedDate, setSelectedDate] = useState()
    const today = getTodayWIB()

    return (
        <>
            <div className="main">
                <section className="calendar-container">
                    <Calendar
                    tasks={tasks}
                    dailyResults={dailyResults}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                    today={today}
                    />
                </section>
                <aside>
                    <Clock />
                    <Todolist 
                    tasks={tasks}
                    dailyResults={dailyResults}
                    selectedDate={selectedDate}
                    today={today}   
                    />
                </aside>
            </div>
        </>
    )

}