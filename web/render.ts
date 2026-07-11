import './styles.css';

// function render() {
//   const app = document.getElementById('app');
//   if (!app) return;

//   app.textContent = 'Electron + Webpack + TypeScript 7';

//   if (window.electronAPI) {
//     console.log('electronAPI available');
//   }

//   document.getElementById('btn')?.addEventListener('click', () => {
//     const input = document.getElementById('message') as HTMLInputElement | null;
//     window.electronAPI?.send('message-from-renderer', input?.value ?? '');
//   });
// }

// async function logElectronVersion() {
//   console.log('Requesting Electron version...');
//   const version = await window.electronAPI?.invoke('get-version', 'hello');
//   console.log('Electron version:', version);
// }

// window.electronAPI?.on('message-from-main', (msg) => {
//   console.log('Received message from main:', msg);
//   const msgDiv = document.getElementById('msg') as HTMLDivElement | null;
//   if (msgDiv) msgDiv.textContent = String(msg);
// });

// // render();
// void logElectronVersion();


// // 本地存储工具（使用localStorage持久化数据）
// const NoteStore = {
//   // 获取所有备忘录
//   getAllNotes() {
//     const notes = localStorage.getItem('electronNotes')
//     return notes ? JSON.parse(notes) : []
//   },
//   // 添加备忘录
//   addNote(content: string) {
//     const notes = this.getAllNotes()
//     const newNote = {
//       id: Date.now(), // 用时间戳作为唯一ID
//       content: content,
//       time: new Date().toLocaleString() // 格式化时间
//     }
//     notes.unshift(newNote) // 新增笔记放最前面
//     localStorage.setItem('electronNotes', JSON.stringify(notes))
//     return newNote
//   },
//   // 删除备忘录
//   deleteNote(id: number) {
//     let notes = this.getAllNotes()
//     notes = notes.filter((note:any) => note.id !== id)
//     localStorage.setItem('electronNotes', JSON.stringify(notes))
//   }
// }
 
// // 渲染备忘录列表
// function renderNotes() {
//   const noteList = document.getElementById('noteList') as HTMLDivElement | null
//   if (!noteList) return;
//   const notes = NoteStore.getAllNotes()
//   noteList.innerHTML = '' // 清空列表
 
//   notes.forEach((note: {id:number; time: string; content: string }) => {
//     const noteItem = document.createElement('div')
//     noteItem.className = 'note-item'
//     noteItem.innerHTML = `
//       <div class="note-time">${note.time}</div>
//       <div class="note-content">${note.content}</div>
//       <button onclick="deleteNote(${note.id})" style="margin-top:10px; padding:5px 10px; background:#e74c3c; color:white; border:none; border-radius:4px; cursor:pointer;">删除</button>
//     `
//     noteList.appendChild(noteItem)
//   })
// }
 
// // 添加备忘录事件
// document.getElementById('addNoteBtn')?.addEventListener('click', () => {
//   console.log('addNoteBtn clicked');
//   const content = document.getElementById('noteContent') as HTMLInputElement | null;
//   if (content && content.value.trim()) {
//     NoteStore.addNote(content.value.trim());
//     content.value = ''; // 清空输入框
//     renderNotes(); // 重新渲染列表
//   }
// })
 
// // 删除备忘录函数（暴露到全局）
// window.deleteNote = function(id: number) {
//   if (confirm('确定要删除这条备忘录吗？')) {
//     NoteStore.deleteNote(id)
//     renderNotes()
//   }
// }
 
// // 页面加载时渲染已有备忘录
// window.onload = renderNotes


type Note = {
  id: number;
  content: string;
  time: string;
};

// 本地存储工具
const NoteStore = {
  getAllNotes(): Note[] {
    const notes = localStorage.getItem('electronNotes');

    try {
      return notes ? JSON.parse(notes) : [];
    } catch {
      return [];
    }
  },

  addNote(content: string): Note {
    const notes = this.getAllNotes();

    const newNote: Note = {
      id: Date.now(),
      content,
      time: new Date().toLocaleString(),
    };

    notes.unshift(newNote);

    localStorage.setItem('electronNotes', JSON.stringify(notes));

    return newNote;
  },

  deleteNote(id: number): void {
    const notes = this.getAllNotes().filter((note) => note.id !== id);

    localStorage.setItem('electronNotes', JSON.stringify(notes));
  },
};

// 渲染备忘录列表
function renderNotes() {
  const noteList = document.getElementById('noteList') as HTMLDivElement | null;

  if (!noteList) return;

  const notes = NoteStore.getAllNotes();

  noteList.innerHTML = '';

  notes.forEach((note) => {
    const noteItem = document.createElement('div');
    noteItem.className = 'note-item';

    const timeEl = document.createElement('div');
    timeEl.className = 'note-time';
    timeEl.textContent = note.time;

    const contentEl = document.createElement('div');
    contentEl.className = 'note-content';
    contentEl.textContent = note.content;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '删除';
    deleteBtn.style.marginTop = '10px';
    deleteBtn.style.padding = '5px 10px';
    deleteBtn.style.background = '#e74c3c';
    deleteBtn.style.color = 'white';
    deleteBtn.style.border = 'none';
    deleteBtn.style.borderRadius = '4px';
    deleteBtn.style.cursor = 'pointer';

    deleteBtn.addEventListener('click', () => {
      if (confirm('确定要删除这条备忘录吗？')) {
        NoteStore.deleteNote(note.id);
        renderNotes();
      }
    });

    noteItem.appendChild(timeEl);
    noteItem.appendChild(contentEl);
    noteItem.appendChild(deleteBtn);

    noteList.appendChild(noteItem);
  });
}

// 添加备忘录事件
document.getElementById('addNoteBtn')?.addEventListener('click', () => {
  const content = document.getElementById(
    'noteContent',
  ) as HTMLInputElement | HTMLTextAreaElement | null;

  if (content && content.value.trim()) {
    NoteStore.addNote(content.value.trim());
    content.value = '';
    renderNotes();
  }
});

// 页面加载时渲染已有备忘录
window.addEventListener('load', renderNotes);