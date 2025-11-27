import { useState } from 'react'
import './App.css'
import { useLocalStorage } from './useLocalStorage';

type Todo = {
  id: string;
  content: string
}
const currentTime = Date.now()
function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', [])
  const [text, setText] = useState<string>('')
  const [editingText, setEditingText] = useState<string>('');
  const [editingTodoId, setEditingTodoId] = useState<string | null>(null);

  const handleAddTodo = (content: string) => {
    if (content.trim() === '') return

    setTodos((prev: Todo[]) => (
      [...prev,
      {
        content,
        id: Math.random().toString(36)
      }])
    )
    setText('');
  }

  const handleDeleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }


  const handlEditTodo = (id: string) => {
    const editedTodo = todos.filter(todo => todo.id === id)[0]
    editedTodo.content = editingText;
    setTodos(prev =>
      ([...prev.filter((todo) => todo.id !== id), editedTodo]))
    setEditingTodoId(null);
  }

  const handleStartEdit = (id: string) => {
    setEditingTodoId(id)
    setEditingText(todos.filter((todo) => todo.id === id).map((todo) => todo.content)[0])
  }


  return (
    <div className="app">
      <div >
        <h1>Сегодня {(new Date(currentTime)).toLocaleString('ru', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        })}</h1>

        <h1>Список заметок</h1>

        <div className="input-section">
          <input
            onChange={(e) => setText(e.target.value)}
            value={text}
            placeholder="Введите заметку..."
            className="todo-input"
          />
          <button
            onClick={() => handleAddTodo(text)}
            className="add-button"
          >
            Добавить заметку
          </button>
        </div>

        <div className="todos-list">
          {todos.map((todo: Todo) => (
            <div key={todo.id} className="todo-item">
              {editingTodoId === todo.id ?
                (<div className='todo-item'>
                  <input
                    onChange={(e) => setEditingText(e.target.value)}
                    value={editingText} />
                  <button onClick={() => handlEditTodo(todo.id)}>Применить</button>
                </div>)

                : (<div className='todo-item'><span>{todo.content} </span>
                  <button
                    className='edit'
                    onClick={() => handleStartEdit(todo.id)}>
                    Редактировать
                  </button>
                </div>)}
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="delete-button"
              >
                X
              </button>
            </div>
          ))}
          {todos.length === 0 && (
            <div className="empty-state">Нет заметок</div>
          )}
        </div>
      </div >
    </div >
  )
}

export default App