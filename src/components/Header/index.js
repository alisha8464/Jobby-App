import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {MdHome} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <div className="header-container">
      <div className="header-content">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png "
            className="header-logo"
            alt="website logo"
          />
        </Link>
        <ul className="nav-list">
          <li>
            <Link className="link-item" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="link-item" to="/jobs">
              Jobs
            </Link>
          </li>
        </ul>
        <button type="button" className="logout-btn" onClick={onClickLogout}>
          Logout
        </button>
        <div className="nav-icons-container">
          <MdHome color="white" size={30} className="icon" />
          <BsBriefcaseFill color="white" size={30} className="icon" />
          <FiLogOut color="white" size={30} onClick={onClickLogout} />
        </div>
      </div>
    </div>
  )
}
export default withRouter(Header)
