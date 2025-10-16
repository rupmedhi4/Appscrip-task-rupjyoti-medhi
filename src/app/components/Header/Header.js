import './Header.css'
import TopBar from './Topbar/TopBar'
import HeaderRow from './HeaderRow/HeaderRow'
import NavBar from './NavBar/NavBar'

export default function Header() {
  return (
    <header>
      <TopBar />
      <HeaderRow />
      <NavBar />
    </header>
  )
}
