import prisma from "@/libs/prisma";

// Mengambil tanggal hari ini berdasarkan WIB
function getTodayWIB() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(new Date());

    const values = Object.fromEntries(
        parts.map(({ type, value }) => [type, value])
    );

    return `${values.year}-${values.month}-${values.day}`;
}

// Mengubah Date menjadi YYYY-MM-DD
function formatDate(date) {
    return date.toISOString().slice(0, 10);
}

// Mengubah YYYY-MM-DD menjadi Date untuk Prisma @db.Date
function toPrismaDate(dateString) {
    return new Date(`${dateString}T00:00:00.000Z`);
}

// Menambahkan satu hari
function addOneDay(dateString) {
    const date = toPrismaDate(dateString);
    date.setUTCDate(date.getUTCDate() + 1);

    return formatDate(date);
}

// Mengambil tanggal kemarin berdasarkan WIB
function getYesterdayWIB() {
    const today = toPrismaDate(getTodayWIB());
    today.setUTCDate(today.getUTCDate() - 1);

    return formatDate(today);
}

// Mengambil tanggal pertama pengguna mulai tracking berdasarkan WIB
function getTrackingStartDate(date) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(date);
}

// Memproses satu pengguna
async function processUser(user) {
    const yesterday = getYesterdayWIB();

    // Menentukan tanggal pertama yang belum diproses
    let nextDate = user.last_processed_date
        ? addOneDay(formatDate(user.last_processed_date))
        : getTrackingStartDate(user.tracking_started_at);

    let processedDates = 0;

    // Proses semua tanggal sampai kemarin
    while (nextDate <= yesterday) {
        const currentDate = toPrismaDate(nextDate);

        await prisma.$transaction(async (tx) => {
            // Periksa apakah hasil tanggal tersebut sudah tersedia
            const existingResult = await tx.daily_results.findFirst({
                where: {
                    user_id: user.id,
                    date: currentDate,
                },
                select: {
                    id: true,
                },
            });

            // Jika belum ada hasil, hitung status tracking
            if (!existingResult) {
                const totalTasks = await tx.tasks.count({
                    where: {
                        user_id: user.id,
                        date: currentDate,
                    },
                });

                const incompleteTasks = await tx.tasks.count({
                    where: {
                        user_id: user.id,
                        date: currentDate,
                        completed: false,
                    },
                });

                const status =
                    totalTasks > 0 && incompleteTasks === 0;

                await tx.daily_results.create({
                    data: {
                        user_id: user.id,
                        date: currentDate,
                        status,
                    },
                });
            }

            // Kunci seluruh tugas pada tanggal tersebut
            await tx.tasks.updateMany({
                where: {
                    user_id: user.id,
                    date: currentDate,
                },
                data: {
                    locked: true,
                },
            });

            // Perbarui penanda tanggal terakhir yang berhasil diproses
            await tx.users.update({
                where: {
                    id: user.id,
                },
                data: {
                    last_processed_date: currentDate,
                },
            });
        });

        processedDates++;
        nextDate = addOneDay(nextDate);
    }

    return processedDates;
}

// Memproses seluruh pengguna
export async function processDailyTracking() {
    const users = await prisma.users.findMany({
        select: {
            id: true,
            tracking_started_at: true,
            last_processed_date: true,
        },
    });

    let processedUsers = 0;
    let processedDates = 0;
    let failedUsers = 0;

    for (const user of users) {
        try {
            const count = await processUser(user);

            if (count > 0) {
                processedUsers++;
                processedDates += count;
            }
        } catch (error) {
            failedUsers++;

            console.error(
                `Daily tracking failed for user ${user.id}:`,
                error
            );
        }
    }

    return {
        totalUsers: users.length,
        processedUsers,
        processedDates,
        failedUsers,
    };
}