import { useState } from 'react'
import { Header } from './Header.jsx'
import { Forms } from './Forms.jsx'
import { Todos } from './Todos.jsx'


function App() {
  const [todos, setTodos] = useState([
    {favorite: false, text: "Купить продукты"},
    {favorite: false, text: "Купить бананы"},
    {favorite: true, text: "Купить машину"},
    {favorite: false, text: "Купить дом"},
    {favorite: false, text: "Купить участок"}
  ])

  const [text, setText] = useState("");

  const deleteTodo = (i) => {
    const filterTodos = todos.filter((todo, index) => {
      if(index === i) {
        return false
      }
      return true
    })
    setTodos(filterTodos)
  }

  const makeFavorite = (i) => {
    const newTodos = todos.map((item, index) => {
      if(index === i) {
        return {
          ...item,
          favorite: !item.favorite
        }
      }
      return item
    })
    setTodos(newTodos)
  }

  const addTodo = () => {
    setTodos([
      {
        text: text,
        favorite: false
      },
      ...todos
    ])
    setText("")
  }

  
  return (
    <div className="App">
      <Header />
      <Forms 
      text={text} 
      addTodo={addTodo} 
      setText={setText}
      />
      <Todos 
      todos={todos}
      makeFavorite={makeFavorite}
      deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;
