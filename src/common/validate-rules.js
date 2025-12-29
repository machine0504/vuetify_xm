import moment from 'moment'
//无校验
export const ok = [

]
//不可为空
export const NOEmpty = [
	v => !!( v + '' ) || '不能为空',
	v => !!( v ) || '不能为空',
]
//身份证号
export const IDRules = [
	v => !!v || '身份证不能为空',
	v => /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test( v ) || '身份证格式不正确',
]

//校验身份证号码规范性
export const checkIdNumberValid = ( tex ) => {
	let num = tex;
	num = num.toUpperCase( );
	let len, re;
	len = num.length;
	if ( len == 0 ) return true;

	//身份证号码为15位或者18位，15位时全为数字，18位前17位为数字，最后一位是校验位，可能为数字或字符X。
	if ( !( /(^\d{15}$)|(^\d{17}([0-9]|X)$)/.test( num ) ) ) {
		return false;
	}

	//验证前两位地区是否有效
	let aCity = {
		11: "北京",
		12: "天津",
		13: "河北",
		14: "山西",
		15: "内蒙古",
		21: "辽宁",
		22: "吉林",
		23: "黑龙江",
		31: "上海",
		32: "江苏",
		33: "浙江",
		34: "安徽",
		35: "福建",
		36: "江西",
		37: "山东",
		41: "河南",
		42: "湖北",
		43: "湖南",
		44: "广东",
		45: "广西",
		46: "海南",
		50: "重庆",
		51: "四川",
		52: "贵州",
		53: "云南",
		54: "西藏",
		61: "陕西",
		62: "甘肃",
		63: "青海",
		64: "宁夏",
		65: "新疆",
		71: "台湾",
		81: "香港",
		82: "澳门",
		91: "国外"
	}

	if ( aCity[ parseInt( num.substr( 0, 2 ) ) ] == null ) {
		return false;
	}

	//当身份证为15位时的验证出生日期。
	if ( len == 15 ) {
		re = new RegExp( /^(\d{6})(\d{2})(\d{2})(\d{2})(\d{3})$/ );
		let arrSplit = num.match( re );

		//检查生日日期是否正确
		let dtmBirth = new Date( '19' + arrSplit[ 2 ] + '/' + arrSplit[ 3 ] + '/' + arrSplit[ 4 ] );
		let bGoodDay;
		bGoodDay = ( dtmBirth.getYear( ) == Number( arrSplit[ 2 ] ) ) && ( ( dtmBirth.getMonth( ) + 1 ) == Number( arrSplit[ 3 ] ) ) && (
			dtmBirth.getDate( ) == Number( arrSplit[ 4 ] ) );
		if ( !bGoodDay ) {
			return false;
		}
	}

	//当身份证号为18位时，校验出生日期和校验位。
	if ( len == 18 ) {
		re = new RegExp( /^(\d{6})(\d{4})(\d{2})(\d{2})(\d{3})([0-9]|X)$/ );
		let arrSplit = num.match( re );
		//检查生日日期是否正确
		let dtmBirth = new Date( arrSplit[ 2 ] + "/" + arrSplit[ 3 ] + "/" + arrSplit[ 4 ] );
		let bGoodDay;
		bGoodDay = ( dtmBirth.getFullYear( ) == Number( arrSplit[ 2 ] ) ) && ( ( dtmBirth.getMonth( ) + 1 ) == Number( arrSplit[ 3 ] ) ) &&
			( dtmBirth.getDate( ) == Number( arrSplit[ 4 ] ) );
		if ( !bGoodDay ) {
			return false;
		} else {
			//检验18位身份证的校验码是否正确。
			//校验位按照ISO 7064:1983.MOD 11-2的规定生成，X可以认为是数字10。
			let valnum;
			let arrInt = [ 7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2 ];
			let arrCh = [ '1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2' ];
			let nTemp = 0,
				i;
			for ( i = 0; i < 17; i++ ) {
				nTemp += num.substr( i, 1 ) * arrInt[ i ];
			}
			valnum = arrCh[ nTemp % 11 ];
			if ( valnum != num.substr( 17, 1 ) ) {
				return false;
			}
		}
	}
	return true;
}

//用户姓名
export const nameRules = [
	v => !!v || '姓名不能为空'
]
//手机号
export const mobileRules = [
	v => !!v || '手机号不能为空',
	v => /^1[3456789]\d{9}$/.test( v ) || '手机号格式不正确'
]

//邮政编码
export const postcodeRules = [
	v => !!v || '邮政编码不能为空',
	v => /^[0-9]{6}$/.test( v ) || '邮政编码格式不正确'
]

//登陆密码
export const loginPassword = [
	v => !!v || '登录密码不能为空',
	v => /^(?=.*[A-Za-z])(?=.*[A-Za-z])(?=.*\d)[^]{8,16}$/.test( v ) || '必须包含字母和数字，长度为8-16个字符',
	//v => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,16}$/.test(v) || '必须包含字母和数字，长度为8-16个字符',
]

//固定电话
export const fixedPhoneRules = [
	v => !!v || '固定电话不能为空',
	v => /^(\(\d{3,4}\)|\d{3,4}-|\s)?\d{7,14}$/.test( v ) || '固定电话格式不正确'
]
//邮箱
export const emailRules = [
	v => !!v || '邮箱不能为空',
	v => /[0-9a-zA-Z_.-]+[@][0-9a-zA-Z_.-]+([.][a-zA-Z]+){1,2}$/.test( v ) || '邮箱格式不正确'
]
//验证码
export const validateCodeRules = [
	v => !!v || '验证码不能为空',
]
//密码
export const pasRules = [
	v => !!v || '密码不能为空',
	v => ( v && v.length <= 12 && v.length >= 6 ) || '密码长度应在6-12位',
]

//只能输入数字
export const NUMRules = [
	v => !!v || '不能为空',
	v => /^\d+$|^\d+[.]?\d+$/.test( v ) || '只能输入数字',
]
//只能输入数字 包括负数
export const NUMRulesAndNegative = [
	v => !!v || '不能为空',
	v => /^-?\d+$|^\d+[.]?\d+$/.test( v ) || '只能输入数字',
]

//面积数字
export const mjRules = [
	v => !!( v + '' ) || '不能为空',
	v => /^[0-9](\d{0,10}|\d{0,7}(\.\d{0,2})?|\d{0,8}(\.\d{0,1})?)$/.test( v ) || '数字长度应在10位内包含两位小数',
]

//面积数字可为空
export const mjRulesCanNull = [
	v => !v || ( /^[0-9](\d{0,10}|\d{0,7}(\.\d{0,2})?|\d{0,8}(\.\d{0,1})?)$/.test( v ) ) || '数字长度应在10位内包含两位小数',
]

//只能输入非零整数,最多三位
export const floorRules = [
	v => !!v || '不能为空',
	// v => /^[+]{0,1}([1-9]\d{0,2})$/.test(v) || '只能输入正整数,最多三位',
	v => /^-?[1-9]\d{0,2}$/.test( v ) || '只能输入非零整数,最多三位',
]

//只能输入正整数,最多三位
export const int3Rules = [
	v => !!v || '不能为空',
	// v => /^[+]{0,1}([1-9]\d{0,2})$/.test(v) || '只能输入正整数,最多三位',
	v => /^[1-9]\d{0,2}$/.test( v ) || '只能输入正整数,最多三位',
]

//只能输入数字且小数位不超过三位
export const floatRules = [
	v => !!( v + '' ) || '不能为空',
	v => /^\d+(\.\d{0,3})?$/.test( v ) || '只能输入数字且小数位不超过三位',
]

//输入数字，小数位不超过三位
export const float3Rules = [
	v => /^\d+(\.\d{0,3})?$/.test( v ) || '输入数字，小数位不超过三位',
]

//只能输入数字且小数位不超过两位
export const float2Rules = [
	v => !!( v + '' ) || '不能为空',
	v => /^\d+(\.\d{0,2})?$/.test( v ) || '只能输入数字且小数位不超过两位',
]

//输入数字，小数位不超过两位
export const float2NullRules = [
	v => /^\d+(\.\d{0,2})?$/.test( v ) || '输入数字，小数位不超过两位',
]

//只能输入数字且小数位不超过六位
export const float6Rules = [
	v => /^\d+(\.\d{0,6})?$/.test( v ) || '输入数字，小数位不超过六位',
]

//只能输入正整数
export const intRules = [
	v => !!( v + '' ) || '不能为空',
	v => /^[+]{0,1}(\d+)$/.test( v ) || '只能输入正整数',
	v => v <= 2147483647 || '必须小于 2 147 483 647'
]

//只能输入正整数，最长多少位
export const intMaxLength = ( len ) => {
	return [
		v => !!( v + '' ) || '不能为空',
		v => /^[1-9]\d*$/.test( v ) || '只能输入正整数',
		v => {
			v = v + ''
			return ( v && v.length && v.length <= len ) || `长度最大为${len}位`
		},
	]
}

//只能输入正整数，最长多少位,可为空
export const intMaxLengthNull = ( len ) => {
	return [
		v => !v || ( /^[1-9]\d*$/.test( v ) ) || '只能输入正整数',
		v => {
			v = v + ''
			return !v || ( v && v.length && v.length <= len ) || `长度最大为${len}位`
		},
	]
}

//只能位数字和字母
export const onlyNumberAndLetters = [
	v => /^[0-9a-zA-Z]*$/.test( v ) || '只能输入数字和字母',
]


//只能输入纯数字不带小数点
export const onlyNum = [
	v => !!v || '不能为空',
	v => /^[0-9]\d*$/.test( v ) || '只能输入数字',
]

//银行卡号
export const bankRules = [
	v => !!v || '银行卡不能为空',
	v => ( ( /^[+]{0,1}(\d+)$/.test( v ) ) && v && v.length >= 16 && v.length <= 20 ) || '银行卡号格式不正确',
]

//金额
export const moneyRules = [
	v => !!v || '金额不能为空',
	v => /^\d+(\.\d+)?$/.test( v ) || '金额格式不正确',
]

//最大长度
export const maxLength = ( len ) => {
	return [
		v => !!v || '不能为空',
		v => {
			v = v + ''
			return ( v && v.length && v.length <= len ) || `长度最大为${len}位`
		},
	]
}

//最小长度
export const minLength = ( len ) => {
	return [
		v => !!v || '不能为空',
		v => {
			v = v + ''
			return ( v && v.length && v.length >= len ) || `长度最小为${len}位`
		},
	]
}

//长度
export const length = ( len ) => {
	return [
		v => {
			v = v + ''
			return ( v && v.length && v.length === len ) || `长度应为${len}位`
		}
	]
}

//可为空，如果不为空最小长度
export const nullableAndMinLength = ( len ) => {
	return [
		v => {
			return !v || ( v && v.length && v.length >= len ) || `长度最小为${len}位`
		},
	]
}

//可为空，如果不为空最大长度
export const nullableAndMaxLength = ( len ) => {
	return [
		v => {
			return !v || ( v && v.length && v.length <= len ) || `长度最大为${len}位`
		},
	]
}

//可为空，如果不为空长度位固定值
export const nullableAndLength = ( len ) => {
	return [
		v => {
			v = v + ''
			return !v || ( v && v.length && v.length === len ) || `长度最小为${len}位`
		},
	]
}

//权利份额
export const qlfeRules = [
	v => !!v || '权利份额不能为空',
	v => ( +v > 0 && +v <= 100 ) || '权利份额只能大于0至100',
]

//共有份额
export const gyfeRules = [
	v => !!v || '共有份额不能为空',
	v => ( +v > 0 && +v <= 100 ) || '共有份额只能大于0至100',
]


//校验日期
export const dateIsBefore = ( compareDateStr, compareDateFormat = 'YYYY-MM-DD', vFormat = 'YYYY-MM-DD' ) => {
	return [
		v => {
			return !v || !compareDateStr || moment( v, vFormat ).isBefore( compareDateStr, compareDateFormat ) || `日期应该在${compareDateStr}之前`
		},
	]
}

export const dateIsAfter = ( compareDateStr, compareDateFormat = 'YYYY-MM-DD', vFormat = 'YYYY-MM-DD' ) => {
	return [
		v => {
			return !v || !compareDateStr || moment( v, vFormat ).isAfter( compareDateStr, compareDateFormat ) || `日期应该在${compareDateStr}之后`
		},
	]
}

//只能输入正整数可为空
export const intNullRules = [
	v => !v || /^[+]{0,1}(\d+)$/.test( v ) || '只能输入正整数',
	v => v <= 2147483647 || '必须小于 2 147 483 647',
]

//大于等于a的n倍
export const aGEbn = ( a,n,aLabel ) => {
	return [
		v => {
			console.log(a)
			a = a?a:0;
			// 核心修改：修复浮点数精度，保留1位小数
			const percent = Number((n * 100).toFixed(1)); 
			//return v>=a*n||`首付款比例应不低于${aLabel}的${n*100}%`
			return v >= a * n || `首付款比例应不低于${aLabel}的${percent}%`
		},
	]
}

//最低限价校验
export const zdxjJYbn = ( zj,dj,zdxj,mj) => {
	return [
		v => {
			zj = zj?parseFloat(zj):0;
			zdxj = zdxj?parseFloat(zdxj):0;
			return v/mj>=zdxj||`合同单价应大于等于最低限价${zdxj}`
		},
		v => {
			zj = zj?parseFloat(zj):0;
			dj = dj?parseFloat(dj):0;
			console.log('合同价格==================1',v/mj)
			return v/mj <= dj||`合同单价应小于等于拟售单价${dj}`
		},
	]
}
//拟售单价和90折校验
export const nsdjBHJYbn = ( zj,dj,mj) => {
	return [
		v => {
			zj = zj?zj:0;
			return v/mj<=dj||`合同单价应小于等于拟售单价${dj}`
		},
		v => {
			zj = zj?zj:0;
			dj = dj?dj:0;
			return v/mj>=dj*0.9||`合同单价不能低于备案单价${dj}的90％`
		}
	]	
}

//拟售单价和85折校验
export const nsdjJYbn = ( zj,dj,mj) => {
	return [
		v => {
			zj = zj?parseFloat(zj):0;
			console.log('合同价格==================2',v/mj)
			return v/mj<=dj||`合同单价应小于等于拟售单价${dj}`
		},
		v => {
			zj = zj?zj:0;
			dj = dj?dj:0;
			return v/mj>=dj*0.85||`合同单价不能低于发改委备案单价${dj}的85％`
		}
	]
	
}

//拟售单价校验
export const qtjgJYbn = ( zj,dj,mj) => {
	return [
		v => {
		  const toPreciseFloat = num => parseFloat(Number(num).toFixed(10));     
		  const total = toPreciseFloat(v);
		  const unitPrice = toPreciseFloat(total / mj);
		  const refPrice = toPreciseFloat(dj);
		  // 使用容差比较法处理浮点数误差
		  const tolerance = 0.0001; // 允许的误差范围
		  return unitPrice <= refPrice + tolerance || `合同单价应小于等于拟售单价${refPrice}`;
		},
	]
}

//卖方欠款金额校验
export const mfqkjeJYbn = (mfqkje,cjjg) => {
	mfqkje = mfqkje?parseFloat(mfqkje):0;
	cjjg = cjjg?parseFloat(cjjg):0;
	return [
		v => {
			return mfqkje <= cjjg || `卖方欠款金额${mfqkje}不能超过成交价格${cjjg}`
		},
	]
}

//合同价格校验
export const htjgJYbn = (htjg,cjjg) => {
	cjjg = cjjg?parseFloat(cjjg):0;
	htjg = htjg?parseFloat(htjg):0;
	return [
		v => {
			return htjg <= cjjg || `该金额${htjg}不能超过成交价格${cjjg}`
		},
	]
}

//合同定金价格校验
export const htdjjgJYbn = (cjjg,alljg) => {
	cjjg = cjjg?parseFloat(cjjg):0;
	alljg = alljg?parseFloat(alljg):0;
	return [
		v => {
			return alljg < cjjg || `定金+首付款+贷款金额=成交价格`
		},
		v => {
			return alljg > cjjg || `定金+首付款+贷款金额=成交价格`
		},
	]
}

//合同公积金价格校验
export const htgjjjgJYbn = (dkje,alljg) => {
	dkje = dkje?parseFloat(dkje):0;
	alljg = alljg?parseFloat(alljg):0;
	return [
		v => {
			return alljg < dkje || `公积金和商业贷款金额之和${alljg}必须等于贷款金额${dkje}`
		},
		v => {
			return alljg > dkje || `公积金和商业贷款金额之和${alljg}必须等于贷款金额${dkje}`
		},
	]
}

//不动产单元号校验
export const bdcdyhRules = [
	v => !!( v + '' ) || '不能为空',v => !!( v ) || '不能为空',
	v=>/^[0-9]{12}[A-Z]{2}[0-9]{5}$/.test(v)||'请输入正确不动产单元号'
]
//不动产单元号校验
export const hbdcdyhRules = [
	v => !!( v + '' ) || '不能为空',v => !!( v ) || '不能为空',
	v=>/^[0-9]{12}[A-Z]{2}[0-9]{5}F[0-9]{8}$/.test(v)||'请输入正确不动产单元号'
]
const strIndexOfFn = (str,arr)=>{
	let returnBoolean = false;
	if(str&&arr&&arr.length>0){
		for (let item of arr) {
			if (str.indexOf(item)!=-1){
				returnBoolean = true;
				break;
			}
		}
	}
	return returnBoolean
}
//不允许有特殊字符
export const zfRules = [
	v=>!(/[`~,.<>;':"/[\]|{}*?=_+-]/.test(v)||strIndexOfFn(v,['《','》','。','【','】','·']))||'不能出现特殊字符'
]
//只能位数字和大写字母
export const onlyNumberAndUppercase = [
	v => /^[0-9A-Z]*$/.test( v ) || '只能输入数字和大写字母',
]

export const formRules = {
	NOEmpty,
	IDRules,
	nameRules,
	mobileRules,
	postcodeRules,
	loginPassword,
	validateCodeRules,
	pasRules,
	NUMRules,
	mjRules,
	mjRulesCanNull,
	floatRules,
	float6Rules,
	intRules,
	intMaxLength,
	intMaxLengthNull,
	bankRules,
	moneyRules,
	nullableAndMinLength,
	nullableAndLength,
	nullableAndMaxLength,
	minLength,
	maxLength,
	length,
	checkIdNumberValid,
	fixedPhoneRules,
	qlfeRules,
	gyfeRules,
	dateIsAfter,
	dateIsBefore,
	float2Rules,
	floorRules,
	onlyNum,
	emailRules,
	onlyNumberAndLetters,
	intNullRules,
	aGEbn,
	nsdjJYbn,
	zdxjJYbn,
	qtjgJYbn,
	bdcdyhRules,
	mfqkjeJYbn,
	htjgJYbn,
	htdjjgJYbn,
	htgjjjgJYbn,
	nsdjBHJYbn,
	hbdcdyhRules,
	zfRules,
	onlyNumberAndUppercase
}
export default {
	NOEmpty,
	IDRules,
	nameRules,
	mobileRules,
	postcodeRules,
	loginPassword,
	validateCodeRules,
	pasRules,
	NUMRules,
	mjRules,
	mjRulesCanNull,
	floatRules,
	float6Rules,
	intRules,
	intMaxLength,
	intMaxLengthNull,
	bankRules,
	moneyRules,
	nullableAndMinLength,
	nullableAndLength,
	nullableAndMaxLength,
	minLength,
	maxLength,
	length,
	checkIdNumberValid,
	fixedPhoneRules,
	qlfeRules,
	gyfeRules,
	dateIsAfter,
	dateIsBefore,
	float2Rules,
	floorRules,
	onlyNum,
	emailRules,
	onlyNumberAndLetters,
	intNullRules,
	aGEbn,
	nsdjJYbn,
	zdxjJYbn,
	qtjgJYbn,
	bdcdyhRules,
	htjgJYbn,
	htdjjgJYbn,
	htgjjjgJYbn,
	nsdjBHJYbn,
	hbdcdyhRules,
	zfRules,
	onlyNumberAndUppercase
}
