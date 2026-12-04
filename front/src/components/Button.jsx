import './Button.css'

const Button = ({ text, type = "primary" }) => {
  return (
    <div className={`btn ${type}`}>
        {text}
    </div>
  )
}

export default Button