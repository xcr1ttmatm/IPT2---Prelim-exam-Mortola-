import { addTodo } from '../../api/todoApi.js';
import "./todoForm.css";

export function renderTodoForm() {
    const form = document.createElement("form");
    form.className = "todo-form";

    form.innerHTML = `
        <input type="text" class="todo-input" placeholder="Enter a new task" required />
        <button type="submit" class="todo-button">Add Task</button>
    `;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = form.querySelector("input");
        if (input.value.trim() !== "") {
            await addTodo(input.value);
            input.value = "";

            const event = new Event("todoUpdated");
            document.dispatchEvent(event);
            }
        });

    return form;
}