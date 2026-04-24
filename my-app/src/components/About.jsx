import { Link, Outlet } from "react-router";

export default function About() {
    return (
        <div>
            <Link to="/about/user" className="btn btn-secondary btn-sm">user</Link>
            <Link to="/about/commpany" className="btn btn-secondary btn-sm">company</Link>
            <Outlet></Outlet>
        </div>
    )
}
