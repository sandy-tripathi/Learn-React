import {logo_URL} from "../utils/constants"
const Header = () => {
  return (
    <div className="header">
      <div className="image-layout">
        <img
          className="logo"
          src={logo_URL}
        />
      </div>

      <div className="navigations">
        <ul>
          <li>Home</li>
          <li>Contact Us</li>
          <li>About Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;