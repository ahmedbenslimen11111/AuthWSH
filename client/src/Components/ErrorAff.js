import { useSelector } from "react-redux"
import Alert from 'react-bootstrap/Alert';

const ErrorAff=()=>{

    const errorss = useSelector(state => state.ErrorReducer)
    return(
        <div>
            {
                errorss.map((el,i,t)=><Alert variant='danger'>
         {el.msg}
        </Alert>)
            }
        </div>
    )
}

export default ErrorAff