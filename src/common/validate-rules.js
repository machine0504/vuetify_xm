//不可为空
export const NOEmpty = [
    v => !!v || '不能为空',
]
//身份证号
export const IDRules = [
    v => !!v || '身份证不能为空',
    v => /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) || '身份证格式不正确',
]

//用户姓名
export const nameRules = [
    v => !!v || '姓名不能为空'
]
//手机号
export const mobileRules = [
    v => !!v || '手机号不能为空',
    v => /^1[3456789]\d{9}$/.test(v) || '手机号格式不正确'
]
//验证码
export const validateCodeRules = [
    v => !!v || '验证码不能为空',
]
//密码
export const pasRules = [
    v => !!v || '密码不能为空',
    v => (v && v.length <= 12 && v.length >= 6) || '密码长度应在6-12位',
]

//只能输入数字
export const NUMRules = [
    v => !!v || '不能为空',
    v => /^\d+$|^\d+[.]?\d+$/.test(v) || '只能输入数字',
]

//面积数字
export const mjRules = [
    v => !!v || '不能为空',
    v => /^[0-9](\d{0,14}|\d{0,12}(\.\d{0,2})?|\d{0,13}(\.\d{0,1})?)$/.test(v) || '数字长度应在15位内包含两位小数',
]

//只能输入非零整数,最多三位
export const floorRules = [
    v => !!v || '不能为空',
    // v => /^[+]{0,1}([1-9]\d{0,2})$/.test(v) || '只能输入正整数,最多三位',
    v => /^-?[1-9]\d{0,2}$/.test(v) || '只能输入非零整数,最多三位',
]

//只能输入正整数,最多三位
export const int3Rules = [
    v => !!v || '不能为空',
    // v => /^[+]{0,1}([1-9]\d{0,2})$/.test(v) || '只能输入正整数,最多三位',
    v => /^[1-9]\d{0,2}$/.test(v) || '只能输入正整数,最多三位',
]

//只能输入数字且小数位不超过三位
export const floatRules = [
    v => !!(v + '') || '不能为空',
    v => /^\d+(\.\d{0,3})?$/.test(v) || '只能输入数字且小数位不超过三位',
]

//输入数字，小数位不超过三位
export const float3Rules = [
    v => /^\d+(\.\d{0,3})?$/.test(v) || '输入数字，小数位不超过三位',
]

//只能输入数字且小数位不超过六位
export const float6Rules = [
    v => /^\d+(\.\d{0,6})?$/.test(v) || '输入数字，小数位不超过六位',
]

//只能输入正整数
export const intRules = [
    v => !!(v + '') || '不能为空',
    v => /^[+]{0,1}(\d+)$/.test(v) || '只能输入正整数',
]

//银行卡号
export const bankRules = [
    v => !!v || '银行卡不能为空',
    v => ((/^[+]{0,1}(\d+)$/.test(v)) && v && v.length >= 16 && v.length <= 20) || '银行卡号格式不正确',
]

//金额
export const moneyRules = [
    v => !!v || '金额不能为空',
    v => /^\d+(\.\d{0,2})?$/.test(v) || '只能输入数字且小数位不超过两位',
]

//最大长度
export const maxLength = (len) => {
    return [
        v => {
            v = v + ''
            return (v && v.length && v.length <= len) || `长度最大为${len}位`
        },
    ]
}

//最小长度
export const minLength = (len) => {
    return [
        v => {
            v = v + ''
            return (v && v.length && v.length >= len) || `长度最小为${len}位`
        },
    ]
}

//长度
export const length = (len) => {
    return [
        v => {
            v = v + ''
            return (v && v.length && v.length === len) || `长度应为${len}位`
        }
    ]
}

export const formRules = {
    NOEmpty,
    IDRules,
    nameRules,
    mobileRules,
    validateCodeRules,
    pasRules,
    NUMRules,
    mjRules,
    floatRules,
    float6Rules,
    intRules,
    bankRules,
    moneyRules,
    minLength,
    maxLength,
    length
}

export default {
    NOEmpty,
    IDRules,
    nameRules,
    mobileRules,
    validateCodeRules,
    pasRules,
    NUMRules,
    mjRules,
    floatRules,
    float6Rules,
    intRules,
    bankRules,
    moneyRules,
    minLength,
    maxLength,
    length
}
