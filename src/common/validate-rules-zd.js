//不可为空
export const NOEmpty = [
    v => !!v || '不能为空',
]
//只能输入数字
export const NUMRules = [
    v => !!v || '不能为空',
    v => /^\d+$|^\d+[.]?\d+$/.test(v) || '只能输入数字',
]
//保留两位小数
export const LWXSRules = [
	v => !!v || '不能为空',
	v => /^\d+$|^\d+[.]?\d+$/.test(v) || '只能输入数字',
	v => /^(([1-9]{1}\\d*)|([0]{1}))(\\.(\\d){0,2})?$/ || '小数不能超过两位'
]

