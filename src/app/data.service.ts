import { Injectable, signal, computed } from '@angular/core';
import { User, Board, Column, Task } from './models';

@Injectable({ providedIn: 'root' })
export class DataService {
  private usersKey = 'kanban_users';
  private boardsKey = 'kanban_boards';

  users = signal<User[]>([]);
  boards = signal<Board[]>([]);
  activeBoardId = signal<string | null>(null);

  activeBoard = computed(() => {
    const id = this.activeBoardId();
    if (!id) return null;
    return this.boards().find(b => b.id === id) || null;
  });

  constructor() {
    this.loadData();
  }

  private loadData() {
    const storedUsers = localStorage.getItem(this.usersKey);
    if (storedUsers) {
      this.users.set(JSON.parse(storedUsers));
    }

    const storedBoards = localStorage.getItem(this.boardsKey);
    if (storedBoards) {
      const boardsParsed = JSON.parse(storedBoards);
      this.boards.set(boardsParsed);
      if (boardsParsed.length > 0) {
        this.activeBoardId.set(boardsParsed[0].id);
      }
    } else {
      const defaultBoard: Board = {
        id: 'b1',
        name: 'Tablero Principal',
        backgroundImage: 'https://images.unsplash.com/photo-1506744626753-2fea95e1afc6?q=80&w=2000&auto=format&fit=crop',
        columns: [
          { id: 'c1', name: 'Por hacer', tasks: [] },
          { id: 'c2', name: 'En proceso', tasks: [] },
          { id: 'c3', name: 'Realizado', tasks: [] }
        ]
      };
      this.boards.set([defaultBoard]);
      this.activeBoardId.set(defaultBoard.id);
      this.persistBoards();
    }
  }

  persistUsers() { localStorage.setItem(this.usersKey, JSON.stringify(this.users())); }
  persistBoards() { localStorage.setItem(this.boardsKey, JSON.stringify(this.boards())); }

  addUser(user: User) {
    this.users.update(u => [...u, user]);
    this.persistUsers();
  }
  updateUser(user: User) {
    this.users.update(u => u.map(x => x.id === user.id ? user : x));
    this.persistUsers();
  }
  deleteUser(id: string) {
    this.users.update(u => u.filter(x => x.id !== id));
    this.persistUsers();
  }

  addBoard(board: Board) {
    this.boards.update(b => [...b, board]);
    this.persistBoards();
    this.activeBoardId.set(board.id);
  }
  
  updateBoard(board: Board) {
    this.boards.update(b => b.map(x => x.id === board.id ? board : x));
    this.persistBoards();
  }
}
