import {Component} from 'react'

import Language from '../Language'

import './index.css'

class Greetings extends Component {
  constructor(props) {
    super(props)
    const {languageGreetingsList} = this.props
    this.state = {activeLanguage: languageGreetingsList[0]}
  }

  changeActiveLanguage = id => {
    const {languageGreetingsList} = this.props
    const updatedActiveLanguage = languageGreetingsList.find(
      eachLanguage => eachLanguage.id === id,
    )
    this.setState({activeLanguage: updatedActiveLanguage})
  }

  render() {
    const {activeLanguage} = this.state
    const {languageGreetingsList} = this.props
    return (
      <div className="app-container">
        <h1 className="heading">Multilingual Greetings</h1>
        <ul className="language-btn-container">
          {languageGreetingsList.map(eachLanguage => (
            <Language
              key={eachLanguage.id}
              detail={eachLanguage}
              onClickButton={this.changeActiveLanguage}
              btnStyleName={
                activeLanguage.id === eachLanguage.id
                  ? 'active-btn'
                  : 'inactive-btn'
              }
            />
          ))}
        </ul>
        <img
          src={activeLanguage.imageUrl}
          alt={activeLanguage.imageAltText}
          className="greeting-img"
        />
      </div>
    )
  }
}

export default Greetings
