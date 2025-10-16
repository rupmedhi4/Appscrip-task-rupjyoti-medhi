import './TopBar.css'
import { FiCircle } from 'react-icons/fi'

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="top-links">
        <div className="top-link-item">
          <FiCircle className="top-icon"/>
          <span>Lorem ipsum</span>
        </div>
        <div className="top-link-item">
          <FiCircle className="top-icon"/>
          <span>Dolor sit</span>
        </div>
        <div className="top-link-item">
          <FiCircle className="top-icon"/>
          <span>Consectetur</span>
        </div>
      </div>
    </div>
  )
}
