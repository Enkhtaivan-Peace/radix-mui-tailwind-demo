import WebMenu from "../webMenu/WebMenu"

async function WebHeader() {
  return (
    <header className="px-4 py-2 bg-blue">
        <div className="container mx-auto">
            <WebMenu />
        </div>
    </header>
  )
}

export default WebHeader