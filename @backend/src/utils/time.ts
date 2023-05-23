export const withTimeout = (onSuccess:Function, onTimeout:Function, timeout:number) => {
    let called = false 
    const timer = setTimeout(() => {
        if(called) return
        called = true
        onTimeout()
    }, timeout)

    return (...args:any[]):any => {
        if(called) return
        called = true
        clearTimeout(timer)
        onSuccess.apply( this, args)
    }
}