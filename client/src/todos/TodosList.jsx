import { useEffect } from 'react'
import { useState } from 'react'
import Axios from 'axios'
import TodosView from './TodosView'
import AddTodoModal from './AddTodoModal'
import { demoTodos } from '../demoData'
const TodosList = () => {
    const [todos, setTodos] = useState([])
    const [search, setSearch] = useState("")
    const [select, setSelect] = useState("all")
    const fetchTodos = async () => {
        try {
            const params = {}
            if (select == 'Uncompleted todos')
                params.completed = false
            else if (select == 'completed todos')
                params.completed = true
            const { data } = await Axios.get('http://localhost:7002/api/todos', { params })
            setTodos(data)
        }
        catch (err) {
            console.error('Error fetching todos:', err)
            setTodos(demoTodos)

        }
    }
    useEffect(() => {
        fetchTodos()
    }, [select])

    if (todos.length === 0)
        return <>
            <AddTodoModal onTodoCreated={fetchTodos} />
            <div className="toolbar">
                <select value={select} onChange={(e) => setSelect(e.target.value)}>
                    <option value={'all'}>הכל</option>
                    <option value={'completed todos'}>משימות שהושלמו</option>
                    <option value={'Uncompleted todos'}>משימות שלא הושלמו</option>
                </select>
            </div>
            <h1>loading...</h1>
        </>
    return (<>
        <AddTodoModal onTodoCreated={fetchTodos} />
        <div className="toolbar">
            <input placeholder='לסינון לפי טקסט' value={search} onChange={(e) => { setSearch(e.target.value) }}></input>
            <select value={select} onChange={(e) => setSelect(e.target.value)}>
                <option value={'all'}>הכל</option>
                <option value={'completed todos'}>משימות שהושלמו</option>
                <option value={'Uncompleted todos'}>משימות שלא הושלמו</option>
            </select>
        </div>
        {todos.filter(todo => todo.title.includes(search)).map((todo) =>
            <TodosView fetchTodos={fetchTodos} key={todo._id} todo={todo} />
        )}

    </>
    )
}

export default TodosList