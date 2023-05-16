import { use } from 'react'
import WebContent from './WebContent'
import WebFooter from './WebFooter'
import WebHeader from './WebHeader'
import WebSidebar from './WebSidebar'

async function WebLayout({ children }) {
    async function getData(url) {
        'use server'
        const data = await fetch(url)
    return data.json()
  }
    const data = use(getData('https://jsonplaceholder.typicode.com/posts'))
  // console.log('data', data)
  return (
    <>
        <WebHeader />
        <WebSidebar />
        <WebContent>
            { children }
        </WebContent>
        <WebFooter />
    </>
  )
}

export default WebLayout