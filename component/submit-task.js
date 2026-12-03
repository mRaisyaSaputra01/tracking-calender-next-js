'use client'

export const SubmitTask = ({
    addTask,
    selectedDate,
    today
}) => {

    const isPastDate = selectedDate < today

    return (
        <div className="submit-todolist">
            <form action={addTask}>
                <input
                    type="hidden"
                    name="date"
                    value={selectedDate}
                />

                <div className={`input-wrapper ${isPastDate ? "past-date" : ""}`}>
                    <input
                        type="text"
                        id="tasks"
                        name="tasks"
                        placeholder={isPastDate ? "" : "Tambahkan Tugas Disini"}
                        disabled={isPastDate}
                        required
                    />

                    {isPastDate && (
                        <div className="marquee">
                            <span>
                                Ngapain ngasih tugas di masa lampau? &nbsp;&nbsp;&nbsp;
                                Ngapain ngasih tugas di masa lampau?
                            </span>
                        </div>
                    )}
                </div>

                <button
                    className="submit-btn"
                    type="submit"
                    disabled={isPastDate}
                >
                    Tambah
                </button>
            </form>
        </div>
    )
}