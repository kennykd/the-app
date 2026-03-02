import prisma from '@/lib/prisma';
import { sanitizeInput } from '@/lib/utils/sanitize';
import type { ToDo, CreateToDo } from '@/types/todo';

export async function createToDo(
  userId: string, 
  todoData: CreateToDo
): Promise<ToDo> {
  try {
    console.log('Service: Creating todo for user:', userId);

    // Additional business logic here
    // For example: check if user has reached task limit
    const userTodoCount = await prisma.todo.count({
      where: { userId: userId }
    });

    if (userTodoCount >= 100) {
      throw new Error('Task limit reached (max 100 tasks per user)');
    }

    // Sanitize text inputs to prevent XSS
    const sanitizedTitle = sanitizeInput(todoData.title);
    const sanitizedDescription = todoData.description 
      ? sanitizeInput(todoData.description) 
      : null;

    // Prepare data for database
    const todoToCreate = {
      userId: userId,
      title: sanitizedTitle,
      description: sanitizedDescription,
      completed: todoData.completed,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    console.log('Sending to database:', todoToCreate);

    // Call Prisma to insert into database
    const newTodo = await prisma.todo.create({
      data: todoToCreate
    });

    console.log('Service: Todo created with ID:', newTodo.id);

    return newTodo;

  } catch (error) {
    console.error('Service error:', error);
    throw error;
  }
}