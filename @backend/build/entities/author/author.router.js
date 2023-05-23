"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorRouter = void 0;
const express_1 = __importDefault(require("express"));
const author_controller_1 = require("./author.controller");
const express_validator_1 = require("express-validator");
exports.authorRouter = express_1.default.Router();
exports.authorRouter.get('/', author_controller_1.getAuthors);
exports.authorRouter.get('/:id', author_controller_1.getAuthor);
exports.authorRouter.post('/', (0, express_validator_1.body)('firstName').isString(), (0, express_validator_1.body)('lastName').isString(), author_controller_1.addAuthor);
exports.authorRouter.put('/:id', (0, express_validator_1.body)('firstName').isString(), (0, express_validator_1.body)('lastName').isString(), author_controller_1.editAuthor);
exports.authorRouter.delete('/:id', author_controller_1.deleteAuthor);
