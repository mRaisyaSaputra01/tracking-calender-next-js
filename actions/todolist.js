'use server';

import prisma from '@/libs/prisma';
import { revalidatePath } from 'next/cache';
import { auth } from "@/auth"

// Mengambil tanggal berdasarkan WIB
function getTodayWIB() {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(new Date());
    const values = Object.fromEntries(
        parts.map(({ type, value }) => [type, value])
    );
    return `${values.year}-${values.month}-${values.day}`;
}

// Validasi autentikasi
async function getAuthenticatedUser() {
    const session = await auth()

    if (!session?.user?.id) {
        throw new Error('Unauthorized');
    }
    return session.user.id;
}

// CREATE
export async function addTask(formData) {
    const userId = await getAuthenticatedUser();
    const tasks = formData.get('tasks')
    const date = new Date(`${formData.get('date')}T00:00:00.000Z`)

    await prisma.tasks.create({
        data: {
            user_id: userId,
            tasks: tasks.trim(),
            date,
            completed: false,
            locked: false

        }
    })
    revalidatePath('/');
}

// UPDATE
export async function toggleTask(taskId) {
    const userId = await getAuthenticatedUser();
    const id = Number(taskId)

    const task = await prisma.tasks.findFirst({
        where: { id, user_id: userId }
    })

    await prisma.tasks.update({
        where: { id },
        data: {
            completed: !task.completed
        }
    })
    revalidatePath('/');
}

// DELETE
export async function removeTask(taskId) {
    const userId = await getAuthenticatedUser();
    const id = Number(taskId);

    await prisma.tasks.findFirst({
        where: { id, user_id: userId }
    })

    await prisma.tasks.delete({
        where: {
            id,
            user_id: userId,
            locked: false
        }
    });
    revalidatePath('/');
}