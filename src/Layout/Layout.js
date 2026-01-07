import Navbr from "../components/Nav/Nav"
import Footer from "../Footer/Footer"
import { Outlet } from "react-router-dom"

const Layout = () => {
    return (
        <>
            <Navbr />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}
export default Layout;