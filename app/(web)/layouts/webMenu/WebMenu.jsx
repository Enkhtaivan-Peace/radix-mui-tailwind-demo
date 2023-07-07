import { webMenus } from "a/lib/menus"
import WebMenuItem from "./WebMenuItem"

async function WebMenu() {
  return (
    <nav className="flex gap-3">
        {
          webMenus.map( (menu, idx) => (
            <WebMenuItem key={'menu-'+ idx} {...menu} />
          ))
        }
    </nav>
  )
}

export default WebMenu