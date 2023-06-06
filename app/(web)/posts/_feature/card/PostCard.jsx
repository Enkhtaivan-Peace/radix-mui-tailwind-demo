import MainCard from 'a/app/(web)/@components/card/Card'
import { excerpt } from 'a/utils/string'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function PostCard(props) {
    const { title, body, userId, id } = props
  return (
    <MainCard>
      <Link href={'/posts/'+ id}>
          <Image 
              src={'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-1.jpg'}
              width={500} 
              height={500}
          />
          <MainCard.Content>
              <h3>{ excerpt(title, 15)}</h3>
              {/* <h3>{ title}</h3> */}
              <p className='pt-8'>{ excerpt(body, 20) }</p>
              {/* <p className='pt-8'>{ body }</p> */}
          </MainCard.Content>
      </Link>  
    </MainCard>
  )
}

export default PostCard