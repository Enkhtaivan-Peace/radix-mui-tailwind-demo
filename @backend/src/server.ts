import http from 'http'
import express from 'express'
import * as dotenv from 'dotenv'
import { createSocketService } from './common/socket/socketService'
import { createExpressService } from './common/express/createExpressService'
import { ServerSocket } from './common/socket/socket'
dotenv.config()

const app = express()
const httpServer = http.createServer(app) 
// createSocketService(httpServer)
new ServerSocket(httpServer)
createExpressService(app, express, httpServer)
