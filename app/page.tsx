import { appRouter } from "@/server";

export default async function Home() {
  const caller = appRouter.createCaller({});
  const tasks = await caller.task.list();

  return (
    <div>
      <h1>Tarefas</h1>

      {tasks.map(task => (
        <div key={task.id}>
          <h3>{task.titulo}</h3>
          <p>{task.descricao}</p>
        </div>
      ))}
    </div>
  );
}
