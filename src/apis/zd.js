// II系统登录注册相关接口
import http from '../common/http'


//宗地新建保存
export const zdSave = (data) => http.post('/businesszy/zd/save',data)

//宗地列表查询
export const getZdByCjr = (data) => http.post('/businesszy/zd/querybycjr',data)

//宗地条件查询
export const getZdByTj = (data) => http.post('/businesszy/zd/query',data)

//宗地注销
export const zdCancel = (data) => http.post('/businesszy/zd/cancel',data)

//宗地拆分
export const zdSplit = (oldZd, newList) => http.post('/businesszy/zd/split',{
	ywxh: "1314",
	"oldzd": [{
		...oldZd
	}],
	"zd": newList
})

//宗地合并
export const zdMerge = (oldList, newZd) => http.post('/businesszy/zd/merge',{
	ywxh: "1315",
	"oldzd": oldList,
	"zd": [{
		...newZd
	}]
})