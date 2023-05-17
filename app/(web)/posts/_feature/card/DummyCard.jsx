import MainCard from 'a/components/webUi/card/Card'
import Div from 'a/components/webUi/div/Div'
import { excerpt } from 'a/utils/string'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function DummyCard(props) {
    const { title, description, thumbnail, id } = props
  return (
    <MainCard>
      <Link href={'/posts/'+ id}>
        <div className=' max-h-[168px] aspect-video overflow-hidden'>
            <Image 
                src={thumbnail}
                width={500} 
                height={500}
                alt={title}
            />
         </div> 
          <MainCard.Content>
              <h3>{ excerpt(title, 15)}</h3>
              {/* <h3>{ title}</h3> */}
              <p className='pt-8'>{ excerpt(description, 20) }</p>
              {/* <p className='pt-8'>{ body }</p> */}
          </MainCard.Content>
      </Link>  
    </MainCard>
  )
}

export default DummyCard