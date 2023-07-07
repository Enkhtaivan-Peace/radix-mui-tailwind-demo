import DummyCard from './_feature/card/DummyCard'
function PostListServer({ data }) {
    
  return (
    <>
      {
          data.map( (post, idx) => (
              <DummyCard key={'post-' + idx} {...post} />
          ))
      }
    </>
  )
}

export default PostListServer