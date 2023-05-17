import WebContent from './WebContent'
import WebFooter from './WebFooter'
import WebHeader from './WebHeader'
import WebSidebar from './WebSidebar'

async function WebLayout({ children }) {
   
  return (
    <>
      <WebHeader />
      <div className='container mx-auto'>
          <main className='flex flex-col md:flex-row'>
              <WebSidebar />
              <WebContent>
                  { children }
              </WebContent>
          </main>
      </div>
      <WebFooter />
    </>
  )
};


export default WebLayout;