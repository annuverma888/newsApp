import { Link, useSearchParams ,useNavigate} from 'react-router-dom'
import React, { useState, useEffect } from 'react'


export default function Navbar() {
    let[q,setQ]=useState('All')
    let[lang,setLang]=useState('hi')
    let[searchParams]=useSearchParams()

    let [search,setSearch] = useState('')
    let navigate = useNavigate()

    function postSearch(e){
        e.preventDefault()
        navigate (`/?q=${search}&lang=${lang}`)
        setSearch('')
    }

    useEffect(()=>{
        setQ(searchParams.get('q') ?? 'All')
        setLang(searchParams.get('lang') ?? 'hi')
    },[searchParams])
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-dark sticky-top">
                <div className="container-fluid">
                    <Link className="navbar-brand text-light" to={`/?q=All&lang=${lang}`}>NewsAPP</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link text-light active" aria-current="page" to={`/?q=All&lang=${lang}`}>All</Link>
                            </li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Politics&lang=${lang}`}>Politics</Link></li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Crime&lang=${lang}`}>Crime</Link></li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Education&lang=${lang}`}>Education </Link></li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Science&lang=${lang}`}>Science</Link></li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Technology&lang=${lang}`}>Technology</Link></li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Sports&lang=${lang}`}>Sports</Link></li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Cricket&lang=${lang}`}>Cricket</Link></li>
                            <li className="nav-item"><Link className="nav-link text-light" to={`/?q=IPL&lang=${lang}`}>IPL</Link></li>
                           
                            <li className="nav-item dropdown">
                                <a className="nav-link text-light dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Other
                                </a>
                                <ul className="dropdown-menu">
                                    
                                    <li><Link className="dropdown-item" to={`/?q=Entertainment&lang=${lang}`}>Entertainment</Link></li>
                                    <li><Link className="dropdown-item" to={`/?q=Business&lang=${lang}`}>Business</Link></li>
                                    <li><Link className="dropdown-item" to ={`/?q=Economics&lang=${lang}`}>Economics</Link></li>
                                    <li><Link className="dropdown-item" to={`/?q=World&lang=${lang}`}>World</Link></li>
                                    <li><Link className="dropdown-item" to={`/?q=India&lang=${lang}`}>India</Link></li>
                                    <li><Link className="dropdown-item" to={`/?q=World&lang=${lang}`}>World</Link></li>
                                    <li><Link className="dropdown-item" to={`/?q=Jokes&lang=${lang}`}>Jokes</Link></li>
                                    <li><Link className="dropdown-item" to={`/?q=Fashion&lang=${lang}`}>Fashion</Link></li>




                                </ul>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link text-light dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Language
                                </a>
                                <ul className="dropdown-menu">
                                    
                                    <li><Link className="dropdown-item" to={`/?q=${q}&lang=hi`}>Hindi</Link></li>
                                    <li><Link className="dropdown-item" to={`/?q=${q}&lang=en`}>English</Link></li>
                      
                                    </ul>
                             </li>
                            
                        </ul>
                        <form className="d-flex" role="search" onSubmit = {postSearch}>
                            <input className="form-control me-2" onChange={(e)=>setSearch(e.target.value)} value ={search} type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-light" type="submit">Search</button>
                        </form>
                    </div>
                </div>
            </nav>
        </>
    )
}

