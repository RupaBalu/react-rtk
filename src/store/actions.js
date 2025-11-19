

//action creator
// thunk being a middleware, that gets executed on every dispatch and does receive the dispatch object.
export const validateUser = (loginDet) => {
    //API call
    return dispatch => {
        setTimeout(() => {
        dispatch({type: LOGIN, value: loginDet})
        }, 2000)
    }
   
}