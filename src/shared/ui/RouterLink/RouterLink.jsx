import { Link } from "react-router-dom"
import clsx from "clsx"
import "./RouterLink.scss"

const RouterLink = (props) => {
  const {
    className,
    to,
    children,
    routerLinkMode = "default",
  } = props;

  const routerLinkModes = {
    "default": "link--mode-default",
    "button": "link--mode-button",
  }

  const modeClass = routerLinkModes[routerLinkMode] ?? routerLinkModes["default"]


  return (
    <Link to={to} className={clsx("link", modeClass, className)}>
      {children}
    </Link>
  );
};

export default RouterLink;