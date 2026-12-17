import test from "node:test";
import assert from "node:assert/strict";
import { moveTask, sample, sprintProgress } from "./board.js";

test("Marcar una historia como terminada aumenta el avance de su sprint", () => {
  const { tasks } = sample();
  assert.deepEqual(sprintProgress(tasks, "s1"), { total: 23, finished: 10, percentage: 43 });

  const historia = tasks.find((task) => task.title === "Mostrar los horarios disponibles");
  const despues = tasks.map((task) => task.id === historia.id ? moveTask(task, "done", "s1") : task);

  assert.deepEqual(sprintProgress(despues, "s1"), { total: 23, finished: 15, percentage: 65 });
  assert.deepEqual(sprintProgress(despues, "s2"), sprintProgress(tasks, "s2"));
});

test("Un sprint sin historias tiene avance 0 y no divide entre cero", () => {
  assert.deepEqual(sprintProgress([], "s1"), { total: 0, finished: 0, percentage: 0 });
  assert.deepEqual(sprintProgress(sample().tasks, "inexistente"), { total: 0, finished: 0, percentage: 0 });
});