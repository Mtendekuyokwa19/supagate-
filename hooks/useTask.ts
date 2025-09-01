export class Task {
  private title: string;
  private date: Date;
  private description: string;
  private id: string;
  constructor(title: string, date: Date, description: string) {
    this.id = crypto.randomUUID();
    this.date = date;
    this.title = title;
    this.description = description;
  }
  getid() {
    return this.id;
  }
}
export let allTasks: Task[] = [];
function removeTask(task: Task) {
  allTasks.slice(allTasks.indexOf(task), 1);
}
export function addTask(task: Task) {
  allTasks.push(task);
}
