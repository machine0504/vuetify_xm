// II系统登录注册相关接口
import http from '../common/http'


//幢新建保存,变更所用接口
export const zh1Save = (data) => http.post('/businesszy/zh1/save',data)

//幢列表查询
export const getZh1ByCjr = (data) => http.post('/businesszy/zh1/querybycjr',data)

//幢条件查询
export const getZh1ByTj = (data) => http.post('/businesszy/zh1/query',data)

//幢注销
export const zh1Cancel = (data) => http.post('/businesszy/zh1/cancel',data)

//幢拆分
export const zh1Split = (oldZh, newList) => http.post('/businesszy/zh1/split',{
	ywxh: "1324",
	"oldzh1": [{
		...oldZh
	}],
	"zh1": newList
})

//幢合并
export const zh1Merge = (oldList, newZh) => http.post('/businesszy/zh1/merge',{
	ywxh: "1325",
	"oldzh1": oldList,
	"zh1": [{
		...newZh
	}]
})

