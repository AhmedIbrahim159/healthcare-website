import { Link } from "react-router-dom"
import "../Banner/Banner.css"


const Banner = (props) => {
    return (
        <section className="banner">
            <div className="container">
                <div className="row">
                    <div className='col -md-12 col -lg-12'>
                        <h2>{props.title}</h2>
                        <li>
                            <Link to="/home"> home  </Link>
                            /  {props.title}
                        </li>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Banner