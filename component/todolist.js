'use client'

import { useTransition } from 'react'
import { toggleTask, removeTask, addTask } from '@/actions/todolist'
import { SubmitTask } from './submit-task'
export const Todolist = ({
    tasks,
    dailyResults,
    selectedDate,
    today
}) => {
    const [isPending, startTransition] = useTransition()

    const isPastDate = selectedDate < today
    const selectedTasks = tasks.filter((task) => {
        const taskDate = new Date(task.date)
            .toISOString()
            .slice(0, 10)

        return taskDate === selectedDate
    })
    const dailyResult = dailyResults.find((result) => {
        const resultDate = new Date(result.date)
            .toISOString()
            .slice(0, 10)

        return resultDate === selectedDate
    })
    return (
        <div className="todolist-container">
            <p>
                Tanggal Dipilih: {selectedDate}
            </p>
            {dailyResult && (
                <p>
                    Status hari ini:{' '}
                    {dailyResult.status ? 'Berhasil' : 'Gagal'}
                </p>
            )}
            <div className="todolist">
                {selectedTasks.map((task) => (
                    <div className="task-item" key={task.id}>
                        <p className={task.completed ? 'completed' : ''}>
                            {task.tasks}
                        </p>

                        <div className="task-actions">
                            <button
                                type="button"
                                className="done-btn"
                                disabled={isPending || isPastDate}
                                onClick={() => {
                                    startTransition(async () => {
                                        await toggleTask(task.id)
                                    })
                                }}
                            >
                                ✓
                            </button>

                            <button
                                type="button"
                                className="remove-btn"
                                onClick={() => {
                                    startTransition(async () => {
                                        await removeTask(task.id)
                                    })
                                }}
                            >
                                ×
                            </button>
                        </div>
                    </div>
                ))}

                {selectedTasks.length === 0 && (
                    <p>TIdak ada tugas untuk tanggal ini.</p>
                )}
            </div>
            <SubmitTask 
            addTask={addTask}
            selectedDate={selectedDate}
            today={today}
            />
        </div>
    )
}