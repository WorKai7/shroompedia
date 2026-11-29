import JohnCena from "../assets/not_found.webp"
import Header from "../components/Header"
import "./NotFoundPage.css"

const NotFoundPage = () => {
  return (
    <div className="notFound">
        <Header />
        <div className="msg">
            <h1>404 : Sorry, we didn't find the page you are looking for</h1>
            <img src={JohnCena} alt="John Cena Picture" />
        </div>
    </div>
  )
}

export default NotFoundPage