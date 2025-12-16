import {Component} from 'react'
import './index.css'

class Home extends Component {
  state = {input: '', text: '', showInput: true}

  onInput = event => {
    this.setState({input: event.target.value})
  }

  onSaveButton = () => {
    this.setState(prevState => ({
      text: prevState.input,
      showInput: false,
    }))
  }

  onEditButton = () => {
    this.setState(prevState => ({
      input: prevState.text,
      showInput: true,
    }))
  }

  render() {
    const {text, input, showInput} = this.state
    return (
      <div className='app-bg-container'>
        <div className='card-container'>
          <h1>Editable Text Input</h1>
          {showInput ? (
            <div className='input-button-div'>
              <input
                value={input}
                onChange={this.onInput}
                type='text'
                placeholder=''
                className='input'
              />
              <button
                onClick={this.onSaveButton}
                type='button'
                className='save-button'
              >
                Save
              </button>
            </div>
          ) : (
            <div className='text-edit-button-div'>
              <p>{text}</p>
              <button
                onClick={this.onEditButton}
                type='button'
                className='save-button'
              >
                Edit
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }
}
export default Home
