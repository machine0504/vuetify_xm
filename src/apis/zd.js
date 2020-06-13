// II系统登录注册相关接口
//http://52.81.9.94:19081/cd-dev/ii/ii/blob/dev-20200603/doc/II%E7%B3%BB%E7%BB%9F%E7%99%BB%E5%BD%95%E6%B3%A8%E5%86%8C%E7%9B%B8%E5%85%B3%E6%8E%A5%E5%8F%A3%E6%96%87%E6%A1%A3-TAN.md
import http from '../common/http'


//宗地新建保存
export const zdSave = (data) => http.post('/businesszy/zd/save',data)

//宗地合并list数据源
export const zdList = (data) => [
	{
		"ywbh": "202006110001",
		"zdxh": "1004",
		"qhxh": "碑林区",
		"ljx": "火炬路",
		"dz": "咸宁路",
		"zl": "西安市碑林区火炬路6号6栋1单元101室",
		"zdmj": "2000.66",
		"tdyt": "民宅"
	},
	{
		"ywbh": "202006110002",
		"zdxh": "1001",
		"qhxh": "雁塔区",
		"ljx": "高新路",
		"dz": "咸宁路",
		"zl": "西安市雁塔区高新路6号6栋1单元104室",
		"zdmj": "1998.88",
		"tdyt": "住宅"
	},
	{
		"ywbh": "202006110003",
		"zdxh": "1002",
		"qhxh": "新城区",
		"ljx": "爱民路",
		"dz": "咸宁路",
		"zl": "西安市新城区爱民路6号6栋1单元1001室",
		"zdmj": "2020.02",
		"tdyt": "商用"
	},
	{
		"ywbh": "202006110004",
		"zdxh": "1003",
		"qhxh": "雁塔区",
		"ljx": "高新路",
		"dz": "咸宁路",
		"zl": "西安市雁塔区高新路6号6栋1单元1001室",
		"zdmj": "9999.99",
		"tdyt": "住宅"
	}
]