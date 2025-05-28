
export default {
    /**
     * 姓名脱敏（保留第一个字符）
     * 示例：张三 -> 张*  李小明 -> 李**
     */
    name(str,val=false) {
        if (window.baseConfig.versionType.indexOf('铜陵') != -1&&val) {
            let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
            if(grInfo.dqdwlb=='有房家庭'){
                if (!str) return '';
                // 处理带斜杠分隔的姓名
                return str.split('/') // 拆分多个姓名
                    .map(name => {
                        name = name.trim(); // 去除前后空格
                        if (!name) return ''; // 过滤空值
                        const length = name.length;
                        
                        // 应用铜陵脱敏规则
                        if (length === 2) return name[0] + '*';
                        if (length === 3) return name[0] + '*' + name[2];
                        return name[0] + '*'.repeat(length - 1);
                    })
                    .filter(name => name) // 过滤空字符串
                    .join('/'); // 重新拼接
            }else{
                return str
            }
        } else {
            return str
        }
    },
    /**
     * 身份证号脱敏（保留前6后4）
     * 示例：510123199001011234 -> 510123********1234
     */

    idCard(str,val=false) {
        if (window.baseConfig.versionType.indexOf('铜陵') != -1&&val) {
            let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
            if(grInfo.dqdwlb=='有房家庭'){
                if (!str) return ''
                return str.replace(/(\d{6})\d{8}(\d{4})/, '$1********$2')
            }else{
                return str
            }
        } else {
            return str
        }
    },
    /**
     * 手机号脱敏（保留前3后4）
     * 示例：13812345678 -> 138****5678
     */
    phone(str,val=false) {
        if (window.baseConfig.versionType.indexOf('铜陵') != -1&&val) {
            let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
            if(grInfo.dqdwlb=='有房家庭'){
                if (!str) return ''
                return str.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
            }else{
                return str
            }
        } else {
            return str
        }
    },

    /**
     * 企业名称脱敏（保留前2后2）
     * 示例：北京某某科技有限公司 -> 北京****公司
     */
    company(str,val=false) {
        if (window.baseConfig.versionType.indexOf('铜陵') != -1&&val) {
            let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
            if(grInfo.dqdwlb=='有房家庭'){
                if (!str) return ''
                const length = str.length
                if (length <= 4) return str
                return str.substring(0, 2) + '*'.repeat(length - 4) + str.substring(length - 2)
            }else{
                return str
            }
        } else {
            return str
        }
    },
    /**
     * 统一社会信用代码脱敏
     * @param {string} str 18位社会信用代码
     * @returns {string} 脱敏后的信用代码 (格式：前4位 + 10个* + 后4位)
     */
    tyxydm(str,val=false) {
        if (window.baseConfig.versionType.indexOf('铜陵') != -1&&val) {
            let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
            if(grInfo.dqdwlb=='有房家庭'){
                if (!str || typeof str !== 'string') return ''

                // 标准长度处理（18位）
                if (str.length === 18) {
                    return str.replace(/(\d{4})(\d{10})([\dA-HJ-NPQRTUWXY]{4})/, '$1**********$3')
                }
    
                // 非标准长度处理（保留前25%后25%，中间脱敏）
                const keepLength = Math.floor(str.length * 0.25)
                const regex = new RegExp(`(.{${keepLength}}).+(.{${keepLength}})$`)
                return str.replace(regex, (_, prefix, suffix) =>
                    prefix + '*'.repeat(str.length - keepLength * 2) + suffix
                )
            }else{
                return str
            }
        } else {
            return str
        }
    },
    /**
 * 联系地址脱敏
 * @param {string} str 
 * @returns {string}
 */
    lxdz(str,val=false) {
        if (window.baseConfig.versionType.indexOf('铜陵') != -1&&val) {
            let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
            if(grInfo.dqdwlb=='有房家庭'){
                if (!str || typeof str !== 'string') return ''

                // 方案一：保留省市信息+部分脱敏
                const method1 = str.replace(
                    /^([\u4e00-\u9fa5]{2,4}[省市县区])(.+)/,
                    (_, area, detail) => area + detail.replace(/./g, '*')
                )
    
                // 方案二：分段脱敏（保留前6字符）
                const method2 = str.replace(
                    /^(.{6})(.*)/,
                    (_, keep, hide) => keep + hide.replace(/[^\s]/g, '*')
                )
    
                // 自动选择最佳方案（地址长度>10用方案1，否则方案2）
                return str.length > 10 ? method1 : method2
            }else{
                return str
            }
        } else {
            return str
        }
    },
}