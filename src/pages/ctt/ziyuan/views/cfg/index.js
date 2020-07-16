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

let getZyData = function (zyData) {
    let res = data
    for(let key in zyData){
        if(res[key] && zyData[key]){
            if(res[key] instanceof Object ){
                if(zyData[key] instanceof Object){
                    res[key] = {...res[key],...zyData[key]}
                }else{
                    res[key] = zyData[key]
                }
            }else if(res[key] instanceof Array){
                if( zyData[key] instanceof Array){
                    res[key] = [...res[key],...zyData[key]]
                }else{
                    res[key] = zyData[key]
                }
            }else{
                res[key] = zyData[key]
            }
        }else if(zyData[key]){
            res[key] = zyData[key]
        }
    }
    return res
}

export default {
    component: {
        ...getZyComponents('djq'),
    },
    djq:getZyData(djq)
}
