import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./reducers/counterSlice";
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web
 

const persistConfig={
    key:"root",
    storage,
    whitelist:["counter"]
}

const rootReducer=combineReducers({
    counter:counterSlice.reducer
})

const persistedReducer=persistReducer(persistConfig,rootReducer)




export const store=configureStore({
    reducer:persistedReducer,
    middleware:(g)=>(
        g({serializableCheck:{
            ignoreActions:['presist/PERSIST','persist/REHYDRATE']
        }})
    )
})

export const persistor=persistStore(store);