import { z } from 'zod';
import type { CreateTask } from '@/types/task';

// Define validation schema using Zod
const taskSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .max(200, 'Title too long'),
  description: z.string()
    .max(2000, 'Description too long')
    .optional(),
  completed: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date()
});

interface ValidationSuccess {
  success: true;
  data: CreateTask;
}

interface ValidationFailure {
  success: false;
  errors: Array<{
    field: string;
    message: string;
  }>;
}

type ValidationResult = ValidationSuccess | ValidationFailure;

export function validateTaskInput(data: unknown): ValidationResult {
  try {
    console.log('Validating task input...');
    
    // Parse and validate
    const validated = taskSchema.parse(data);
    
    console.log('Validation passed');
    
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Validation failed:', error.issues);
      
      return {
        success: false,
        errors: error.issues.map(e => ({
          field: e.path.join('.'),
          message: e.message
        }))
      };
    }
    
    throw error;
  }
}