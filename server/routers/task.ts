import { z } from "zod";
import { router, publicProcedure } from "../trpc";

type Task = {
  id: string;
  titulo: string;
  descricao?: string;
  dataCriacao: number;
};

let tasks: Task[] = [];

export const taskRouter = router({
  list: publicProcedure.query(() => tasks),

  create: publicProcedure
    .input(z.object({
      titulo: z.string().min(1, "Título obrigatório"),
      descricao: z.string().optional(),
    }))
    .mutation(({ input }) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        titulo: input.titulo,
        descricao: input.descricao,
        dataCriacao: Date.now(),
      };
      tasks.push(newTask);
      return newTask;
    }),

  update: publicProcedure
    .input(z.object({
      id: z.string(),
      titulo: z.string().min(1),
      descricao: z.string().optional(),
    }))
    .mutation(({ input }) => {
      const task = tasks.find(t => t.id === input.id);
      if (!task) throw new Error("Tarefa não encontrada");

      task.titulo = input.titulo;
      task.descricao = input.descricao;

      return task;
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      const index = tasks.findIndex(t => t.id === input.id);
      if (index === -1) throw new Error("Tarefa não encontrada");

      tasks.splice(index, 1);
      return true;
    }),
});
