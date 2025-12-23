import './index.css'

const Language = props => {
  const {detail, onClickButton, btnStyleName} = props
  const {id, buttonText} = detail

  const changeActiveLanguage = () => {
    onClickButton(id)
  }

  return (
    <li className="language-item">
      <button
        className={`btn ${btnStyleName}`}
        type="button"
        onClick={changeActiveLanguage}
      >
        {buttonText}
      </button>
    </li>
  )
}

export default Language
