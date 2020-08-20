import http from '@/common/http';
import Vue from 'vue'
import Router from '@/router/router'
function selectPage(url, items, path) {
    http.post(url, {
        mc: ''
    }).then(res => {
        console.log(123, items)
        items = res.rows
        console.log(456, items.length)
        if (items.length === 0) {
            Vue.prototype.$confirm("搜索不到数据", [
                {
                    text: "好的,去添加",
                    onPress: () => {
                        Router.push(path);
                    },
                },
            ])
        } else {
            return items
        }
    })
}
export {
    selectPage
}