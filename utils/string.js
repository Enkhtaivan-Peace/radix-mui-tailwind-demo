export function excerpt( str, number ) {
    if(!number) {
        throw new Error('excerpt function ruu number damjuulna uu')
    }
    let halfStr = str.substr(0, number)
    return  str.length < number ? halfStr : halfStr + ' ...'
}