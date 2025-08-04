import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tarefas-angular');

   novaTarefa = '';
  listaTarefas: string[] = [];

  adicionarTarefa() {
    if (this.novaTarefa.trim()) {
      this.listaTarefas.push(this.novaTarefa.trim());
      this.novaTarefa = '';
    }
  }

  removerTarefa(index: number) {
    this.listaTarefas.splice(index, 1);
  }
}

