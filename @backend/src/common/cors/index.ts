import cors from 'cors'
export function applyCors() {
    const whiteList = ["http://localhost:3000", "http://localhost:3001", "http://localhost:5000"];
    const options = {
        origin: (origin:any, callback:any) => {
            if( origin === undefined || whiteList.indexOf(origin) !== -1 ) {
                callback(null, true)
            } else {
                callback(new Error('Cors - оор хандахыг хориглосон'))
            }
        },
        allowedHeaders: "Authorization, Set-Cookie, Content-Type, Access-Control-Allow-Origin",
        methods: "GET, POST, PUT , DELETE",
        credentials: true,
    }
    return cors(options)
}