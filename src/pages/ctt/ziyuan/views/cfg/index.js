import {getZyComponents,getZyData} from './util'

import djq from '../../djq'
import djzq from '../../djzq'

export default {
    component: {
        ...getZyComponents('djq'),
        ...getZyComponents('djzq'),
    },
    djq: getZyData(djq),
    djzq: getZyData(djzq),
}
