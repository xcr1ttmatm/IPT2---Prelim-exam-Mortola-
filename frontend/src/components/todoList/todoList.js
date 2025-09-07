import { getTodos, completeTodo } from '../../api/todoApi.js';
import JSConfetti from 'js-confetti';

const jsConfetti = new JSConfetti();
import "./todoList.css";

export async function renderTodoList() {
    const container = document.createElement("div");
    container.className = "todo-list";

    const todos = await getTodos();

    container.innerHTML = `
    <table border="1" cellpadding="8">
    <tr><th>Todo</th><th>Status</th><th>Action</th></tr>
    ${todos.map(t => `
        <tr>
            <td>${t.text}</td>
            <td>${t.completed ? "Completed" : "Pending"}</td>
            <td>
               ${!t.completed ? `<button data-id="${t.id}">Complete</button>` : ""}
            </td>
        </tr>
        `).join("")}
    </table>
    `;

    container.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", async () => {
            await completeTodo(Number(button.dataset.id));
            jsConfetti.addConfetti();
            const event = new Event("todoUpdated");
            document.dispatchEvent(event);
        });
    });

    return container;
}
