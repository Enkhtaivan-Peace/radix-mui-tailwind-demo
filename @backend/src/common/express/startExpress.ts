import { Express } from "express";
import { Server } from "http";
export async function startExpress(app:Server, port:number | string):Promise<void> {
    try { 
        app.listen(port, () => {
            console.log('Listening on port: ' + port)
        })
    } catch( error ) {
        console.error(error)
        process.exit(1)
    }
}