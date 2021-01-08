import http from '@/common/http';
import Vue from 'vue'
import Router from '@/router/router'
function selectPage(url, items, path) {
    http.post(url, {
        mc: ''
    }).then(res => {
        items = res.rows
        if (items.length === 0) {
            Vue.prototype.$confirm("搜索不到数据.014MDX", [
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