import '../globals.css'
import prisma from '@/libs/prisma'
import { auth } from "@/auth"
import { Wrapper } from '@/component/wrapper'

export default async function Page() {
    const session = await auth()
    const userId = Number(session.user.id)
    const [tasks, dailyResults] = await Promise.all([
        prisma.tasks.findMany({
            where: {
                user_id: userId
            },
            orderBy: {
                id: 'desc'
            }
        }),
        prisma.daily_results.findMany({
            where: {
                user_id: userId
            },
            orderBy: {
                date: 'asc'
            }
        })
    ])

    return (
        <>
            <Wrapper 
            tasks={tasks}
            dailyResults={dailyResults}
            />
        </>
    )
}