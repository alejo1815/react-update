export interface Todo {
    id: number
    text: string
    completed: boolean
}

export interface State {
    tasks: Todo[]
    completed: number
    total: number
}

export const getInitialState = (): State => {
    const localState = localStorage.getItem("tasks_state")
    if (!localState) {
        return {
            tasks: [],
            completed: 0,
            total: 0,
        }
    }

    return JSON.parse(localState)
}

type Action =
    | { type: "ADD_TODO"; payload: string }
    | { type: "REMOVE_TODO"; payload: number }
    | { type: "TOGGLE_TODO"; payload: number }

export const tasksReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "ADD_TODO": {
            return {
                ...state,
                tasks: [
                    {
                        id: Math.floor(Math.random() * 100) + 1,
                        completed: false,
                        text: action.payload,
                    },
                    ...state.tasks,
                ],
                total: state.total + 1,
            }
        }
        case "REMOVE_TODO": {
            const taskToRemove: Todo | undefined = state.tasks.find(
                (task) => task.id === action.payload,
            )
            if (!taskToRemove) return state

            const updatedTasks = state.tasks.filter((task) => {
                return task.id !== action.payload
            })

            return {
                ...state,
                tasks: updatedTasks,
                total: state.total - 1,
                completed:
                    taskToRemove.completed === true
                        ? state.completed - 1
                        : state.completed,
            }
        }
        case "TOGGLE_TODO": {
            let isDone = false
            const updatedTasks = state.tasks.map((task) => {
                if (task.id === action.payload) {
                    isDone = task.completed
                    return { ...task, completed: !task.completed }
                }
                return task
            })

            return {
                ...state,
                tasks: updatedTasks,
                completed: isDone ? state.completed - 1 : state.completed + 1,
            }
        }

        default:
            return state
    }
}
