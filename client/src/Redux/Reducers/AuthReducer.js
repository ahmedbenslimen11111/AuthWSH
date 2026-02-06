import { CURRENT, FAIL, LOGIN, LOGOUT, REGISTER } from "../ActionsTypes/AuthActionTypes"

const initialState = {
    user : {},
    errors : []
}

const AuthReducer=(state = initialState, action)=>{
    switch (action.type) {

        case REGISTER : 
        localStorage.setItem('token', action.payload.token)
        return {...state, user : action.payload.newUser, errors : []}

        case FAIL : return {...state, errors : action.payload, user : {} }
       
        case LOGIN : 
        localStorage.setItem('token', action.payload.token )
        return {...state, user : action.payload.found, errors : []}

        case CURRENT : return {...state, user : action.payload}

        case LOGOUT : 
        localStorage.removeItem('token')
        return {...state, user : {}, errors : []}

        default: return state


    }
}

export default AuthReducer