import WebContent from './webContent/WebContent'
import WebFooter from './webFooter/WebFooter'
import WebHeader from './webHeader/WebHeader'
import WebSidebar from './webSidebar/WebSidebar'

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