import { Link } from "react-router-dom"
// import { useState } from "react"
const navData = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/' },
  { name: 'Projects', href: '/' },
  { name: 'Contact', href: '/' },
  { name: 'login', href: '/' },
  { name: 'signup', href: '/' },
]
const LandingNavBar = () => {
    // const [isOpen, setIsOpen] = useState(false);

  return (
    <nav>
        <div>
            
            <ul className="flex flex-row gap-4">
                {navData.map((item) => (
                    <li key = {item.name}>
                        <Link to={item.href}>{item.name}</Link>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default LandingNavBar
