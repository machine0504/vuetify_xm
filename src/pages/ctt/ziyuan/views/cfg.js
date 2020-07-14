import djq from '../djq'

let getZyComponents = function (zy,component) {
    let res = {}
    for(let key in component){
        res[zy+key] = component[key]
    }
    return res
}

export default {
    component: {
        ...getZyComponents('djq',djq.component),
    },
    djq,
}
