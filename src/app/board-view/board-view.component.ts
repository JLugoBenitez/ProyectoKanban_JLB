import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { DataService } from '../data.service';
import { Task, Column } from '../models';

@Component({
  selector: 'app-board-view',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './board-view.component.html',
  styleUrls: ['./board-view.component.css']
})
export class BoardViewComponent {
  dataService = inject(DataService);
  
  showNewTaskModal = false;
  selectedColumnId: string | null = null;
  
  newTaskTitle = '';
  newTaskDesc = '';
  newTaskHours = 1;
  newTaskUserId = '';

  showNewColumnModal = false;
  newColumnName = '';

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
    const board = this.dataService.activeBoard();
    if (board) {
      this.dataService.updateBoard(board);
    }
  }

  openNewTaskModal() {
    this.showNewTaskModal = true;
    this.newTaskTitle = '';
    this.newTaskDesc = '';
    this.newTaskHours = 1;
    this.newTaskUserId = '';
    
    // Default to 'Por hacer' column or the first column available
    const board = this.dataService.activeBoard();
    if (board && board.columns.length > 0) {
      const porHacer = board.columns.find(c => c.name.toLowerCase() === 'por hacer');
      this.selectedColumnId = porHacer ? porHacer.id : board.columns[0].id;
    } else {
      this.selectedColumnId = null;
    }
  }

  createNewTask() {
    if (!this.newTaskTitle.trim() || !this.selectedColumnId) return;
    
    const newTask: Task = {
      id: 't' + Date.now(),
      title: this.newTaskTitle,
      description: this.newTaskDesc,
      estimatedHours: this.newTaskHours,
      userId: this.newTaskUserId
    };

    const board = this.dataService.activeBoard();
    if (board) {
      const column = board.columns.find(c => c.id === this.selectedColumnId);
      if (column) {
        column.tasks.push(newTask);
        this.dataService.updateBoard(board);
      }
    }
    this.showNewTaskModal = false;
  }

  deleteTask(colId: string, taskId: string) {
    const board = this.dataService.activeBoard();
    if (board) {
      const column = board.columns.find(c => c.id === colId);
      if (column) {
        column.tasks = column.tasks.filter(t => t.id !== taskId);
        this.dataService.updateBoard(board);
      }
    }
  }

  createNewColumn() {
    if (!this.newColumnName.trim()) return;
    const board = this.dataService.activeBoard();
    if (board) {
      if (board.columns.length >= 5) {
        alert('Límite de 5 columnas alcanzado');
        return;
      }
      board.columns.push({
        id: 'c' + Date.now(),
        name: this.newColumnName,
        tasks: []
      });
      this.dataService.updateBoard(board);
      this.showNewColumnModal = false;
      this.newColumnName = '';
    }
  }

  getUserName(userId?: string): string {
    if (!userId) return 'Sin asignar';
    const user = this.dataService.users().find(u => u.id === userId);
    return user ? `${user.name} ${user.surnames}` : 'Usuario borrado';
  }
}
