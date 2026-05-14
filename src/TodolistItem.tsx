import type { Task, Todolist } from "./App"
import { Button } from "./Button"
import type {FilterValues } from "./App"
import {   type ChangeEvent,  } from "react"
import { CreateItemForm } from "./CreateItemForm"
import {EditableSpan} from "./EditableSpan"



export type TodolistItemPropsType = {
    todolist: Todolist
    tasks: Task[]
    date?: string
    deleteTask: (todolistId: string, taskId: string) => void
   changeFilter: (todolistId: string, filter: FilterValues) => void
   createTask: (todolistId: string, title: string) => void
   changeTaskStatus: (todolistId: string, taskId: string, isDone: boolean) => void
   deleteTodolist: (todolistId: string) => void
   changeTaskTitle: (todolistId: string, taskId: string, title: string) => void
   changeTodolistTitle: (todolistId: string, title: string) => void
}


export const TodolistItem = ({todolist: {id, title, filter}, 
                             tasks, 
                             date, 
                             deleteTask, 
                             changeFilter, 
                             createTask,
                             changeTaskStatus,
                             deleteTodolist,
                             changeTaskTitle,
                             changeTodolistTitle,
                            } : TodolistItemPropsType) => {

                            

   const createTaskHandler = (title: string) => {
    createTask(id, title)
  }

   

   

   const changeFilterHandler = (filter: FilterValues) => {
    changeFilter(id, filter)
  }

  const deleteTodolistHandler = () => {
    deleteTodolist(id)
  }

  const changeTodolistTitleHandler = (title: string) => {
    changeTodolistTitle(id, title)
  }

  return (
        <div>
          <div className={'container'}>
            <EditableSpan value={title} onChange={changeTodolistTitleHandler} />
            <Button name={"X"} onClick={deleteTodolistHandler}/>
          </div>
        <CreateItemForm onCreateItem={createTaskHandler}/>
        {tasks.length === 0? (<p>Тасок нет</p>) : (
            <ul>
          {tasks.map(
            task => {
              const deleteTaskHandler = () => {
                deleteTask(id, task.id)
              }

              const changeTaskStatusHandler = (event: ChangeEvent<HTMLInputElement>) => {
              const newStatusValue = event.currentTarget.checked
              changeTaskStatus(id, task.id, newStatusValue)
            }

            const changeTaskTitleHandler = (title: string) => {
              changeTaskTitle(id, task.id, title)
            }

                return(
             <li key={task.id} className={task.isDone ? 'is-done' : ''}>
              <input type="checkbox" 
                     checked={task.isDone}
                     onChange={changeTaskStatusHandler} 
                     />
              <EditableSpan value={task.title}  onChange={changeTaskTitleHandler}/>
              <Button name={'x'} onClick={deleteTaskHandler}/>
            </li>
                )
            }
          )}
        </ul>
        )}
        
        <div>
          <Button name={'All'} 
                  onClick={() => {changeFilterHandler('all')}}
                  className={filter === 'all' ? 'active-filter' : ''}
                  />
          <Button name={'Active'} 
                  onClick={() => {changeFilterHandler('active')}}
                  className={filter === 'active' ? 'active-filter' : ''}
          />
          <Button name={'Completeted'} 
                  onClick={() => {changeFilterHandler('completed')}}
                  className={filter === 'completed' ? 'active-filter' : ''}
          />
        </div>
        <div>{date}</div>
      </div>
    )
}


 
  