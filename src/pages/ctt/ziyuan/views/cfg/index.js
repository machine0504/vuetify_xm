import djq from '../../djq'
import component from './components'
import data from './data'

let getZyComponents = function (zy) {
    let res = {}
    for(let key in component){
        res[zy+key] = component[key]
    }
    return res
}



export default {
    component: {
        ...getZyComponents('djq'),
    },
    djq:{
        ...data,
        ...djq
    }
}
