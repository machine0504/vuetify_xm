import {queryXzqhList} from '@/apis/ctt-djq'

export const queryXZQHItem = ($vue) => {
    return new Promise((resolve, reject) => {
        queryXzqhList().then(resp => {
            console.log('查询行政区区划', resp)
            let result = []
            for (let item of resp.rows) {
                let text = item.qxmc
                if (item.sh2mc) {
                    text = item.sh2mc + '-' + text
                }
                if (item.sh1mc) {
                    text = item.sh1mc + '-' + text
                }
                result.push({
                    value: item.xzqhxh,
                    text: text
                })
            }
            resolve(result)
        }).catch(err => {
            reject(err)
        })
    })
}
