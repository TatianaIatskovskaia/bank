import {applyMiddleware, legacy_createStore as createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";
import {loggerEnhancer} from "../enhancers/LoggerEnhancer.js";
import {thunkEnhancer} from "../enhancers/thunkEnhancer.js";

const initialState = {
    balance: 0,
    quote: 'Winter is coming...'
}

export const store = createStore(accountReducer, initialState, applyMiddleware(thunkEnhancer, loggerEnhancer))