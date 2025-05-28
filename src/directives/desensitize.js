// directives/desensitize.js
// export default {
//     bind(el, binding, vnode) {
//         const { type, value } = binding.value
//         if (!type || !desensitize[type]) {
//           console.error(`无效的脱敏类型: ${type}`)
//           return
//         }

//         // 存储关键数据（兼容普通元素）
//         el._desensitize = {
//           type,
//           original: value,
//           isTongling: window.baseConfig?.versionType?.includes('铜陵'),
//           isComponent: !!vnode.componentInstance
//         }

//         // 初始化更新
//         this.update(el, binding, vnode)

//         // 监听全局状态
//         el._unwatch = vnode.context.$store.watch(
//           state => state.desensitize.showAll,
//           () => this.update(el, binding, vnode)
//         )
//       },
//       update(el, binding, vnode) {
//         const ctx = el._desensitize
//         if (!ctx) return

//         // 更新原始值
//         ctx.original = binding.value.value

//         // 计算显示值
//         const showAll = vnode.context.$store.getters['desensitize/isShowAll']
//         const displayValue = (showAll || !ctx.isTongling) 
//           ? ctx.original 
//           : desensitize[ctx.type](ctx.original)

//         // 安全更新（普通元素直接操作）
//         if (!ctx.isComponent) {
//           if (el.textContent !== displayValue) {
//             el.textContent = displayValue
//           }
//         }
//       },

//       unbind(el) {
//         el._unwatch?.()
//         delete el._desensitize
//       }
// }
export default {
    bind(el, binding, vnode) {
        // 查找实际的 input 元素
        const input = el.querySelector('input') || el.querySelector('textarea')
        if (input) {
            // 在 input 元素上存储原始值
            input._originalValue = binding.value.value
            input._desensitizeType = binding.value.type
            // 初始化处理
            updateInputDisplay(input, binding.value.type, vnode)

            // 监听全局状态变化
            input._unwatch = vnode.context.$store.watch(
                state => state.desensitize.showAll,
                showAll => updateInputDisplay(input, binding.value.type, vnode, showAll)
            )
        } else {

            const { type, value } = binding.value
            const showAll = vnode.context.$store.getters['desensitize/isShowAll']

            el.originalValue = value
            el.desensitizeType = type

            updateDisplay(el, showAll)

            // 监听状态变化
            el.unwatch = vnode.context.$store.watch(
                (state) => state.desensitize.showAll,
                (newVal) => updateDisplay(el, newVal)
            )
        }

    },
    update(el, binding, vnode) {
        const input = el.querySelector('input') || el.querySelector('textarea')
        if (input) {
            // 更新数据源
            input._originalValue = binding.value.value
            updateInputDisplay(input, binding.value.type, vnode)
        }
    },
    unbind(el) {
        const input = el.querySelector('input') || el.querySelector('textarea')
        if (input && input._unwatch) {
            input._unwatch()
            delete input._originalValue
            delete input._desensitizeType
        } else {
            el.unwatch && el.unwatch()
        }
    }
}
function updateDisplay(el, showAll) {
    const desensitize = {
        /**
         * 姓名脱敏（保留第一个字符）
         * 示例：张三 -> 张*  李小明 -> 李**
         */
        name(str) {
            if (window.baseConfig.versionType.indexOf('铜陵') != -1&&false) {
                if (!str) return ''
                const length = str.length
                if (length === 2) {
                    return str[0] + '*'
                }
                if (length === 3) {
                    return str[0] + '*' + str[2]
                }
                return str[0] + '*'.repeat(length - 1)
            } else {
                return str
            }
        },
        /**
         * 身份证号脱敏（保留前6后4）
         * 示例：510123199001011234 -> 510123********1234
         */

        idCard(str) {
            if (window.baseConfig.versionType.indexOf('铜陵') != -1&&false) {
                if (!str) return ''
                return str.replace(/(\d{6})\d{8}(\d{4})/, '$1********$2')
            } else {
                return str
            }
        },
        /**
         * 手机号脱敏（保留前3后4）
         * 示例：13812345678 -> 138****5678
         */
        phone(str) {
            if (window.baseConfig.versionType.indexOf('铜陵') != -1&&false) {
                if (!str) return ''
                return str.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
            } else {
                return str
            }
        },

        /**
         * 企业名称脱敏（保留前2后2）
         * 示例：北京某某科技有限公司 -> 北京****公司
         */
        company(str) {
            if (window.baseConfig.versionType.indexOf('铜陵') != -1&&false) {
                if (!str) return ''
                const length = str.length
                if (length <= 4) return str
                return str.substring(0, 2) + '*'.repeat(length - 4) + str.substring(length - 2)
            } else {
                return str
            }
        },
        /**
         * 统一社会信用代码脱敏
         * @param {string} str 18位社会信用代码
         * @returns {string} 脱敏后的信用代码 (格式：前4位 + 10个* + 后4位)
         */
        tyxydm(str) {
            if (window.baseConfig.versionType.indexOf('铜陵') != -1&&false) {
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
            } else {
                return str
            }
        },
        /**
     * 联系地址脱敏
     * @param {string} str 
     * @returns {string}
     */
        lxdz(str) {
            if (window.baseConfig.versionType.indexOf('铜陵') != -1&&false) {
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
            } else {
                return str
            }
        },
    }

    el.textContent = showAll
        ? el.originalValue
        : desensitize[el.desensitizeType](el.originalValue)
}
function updateInputDisplay(input, type, vnode, showAll) {
    const shouldShowAll = showAll ?? vnode.context.$store.getters['desensitize/isShowAll']
    const desensitize = vnode.context.$desensitize

    input.value = shouldShowAll
        ? input._originalValue
        : desensitize[type](input._originalValue)
}