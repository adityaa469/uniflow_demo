import { Outlet, Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
export default function PublicLayout(){return <div className="public-site"><header className="public-header"><Link to="/" className="public-brand"><GraduationCap size={25}/><strong>Uniflow</strong><span>KATHMANDU UNIVERSITY</span></Link><Link className="button button-primary" to="/login">Login</Link></header><Outlet/><footer className="public-footer"><span>© 2026 Kathmandu University · Uniflow</span></footer></div>}
