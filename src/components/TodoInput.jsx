import {useState} from 'react'
 
export function TodoInput(props){

    const{ handleAddTodo} = props
    const [inputValue, setInputValue] = useState('')
    console.log(inputValue)

    return (
        <div className="input-container">
            <input value={inputValue} onChange={(newfuckingevent)=>{
                setInputValue(newfuckingevent.target.value)
            }} placeholder="Add task"/>
            <button onClick={() => {
                if(!inputValue) {return} // if no value.. just exit function
                handleAddTodo(inputValue)
                setInputValue('')
            }}>
                <i className="fa-solid fa-plus"></i>
            </button>
        </div>
    )
}