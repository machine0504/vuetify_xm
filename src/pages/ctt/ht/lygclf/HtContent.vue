<template>
    <div>
         <span v-for="(zrf,index) in ywInfo.zrf"
               :key="'zrf'+index">
            <p>甲方(出卖人)：
                <ht-auto-complete v-model="zrf.zrfqch"
                                  read-only />
            </p>
             <p>证件号码：
                 <ht-auto-complete v-model="zrf.zrfzjhm"
                                   read-only />
             </p>
            <p>联系电话：
                <ht-auto-complete v-model="zrf.zrflxdh"
                                  read-only />
            </p>
         </span>
        <span v-for="(srf,index) in ywInfo.srf"
              :key="'srf'+index">
            <p class="mt-6">乙方(买受人)：
                <ht-auto-complete v-model="srf.srfqch"
                                  read-only />
            </p>
             <p>证件号码：
                 <ht-auto-complete v-model="srf.srfzjhm"
                                   read-only />
             </p>
            <p>联系电话：
                <ht-auto-complete v-model="srf.srflxdh"
                                  read-only />
            </p>

        </span>

        <p class="mt-6">
            根据《中华人民共和国物权法》《中华人民共和国合同法》《中华人民共国城市房地产管理法》等有关法律规定，甲、乙双方本着平等、自愿、诚实守信的原则，经协商一致，就下列不动产转让，订立本合同，共同遵守。
        </p>
        <p class="mt-3 mb-1">
            <strong>第一条</strong> 不动产基本状况
        </p>
        <p>甲方自愿将所有的房屋及土地使用权转让给乙方。乙方已对甲方所要转让的不动产作了充分了解，愿意购买该不动产。</p>
        <p>不动产权证号：
            <ht-auto-complete v-model="htnr.bdcqzh"
                              :history.sync="history.bdcqzh"
                              xxl />
            房屋所有权证证号为:
            <ht-auto-complete v-model="htnr.syqzzh"
                              :history.sync="history.syqzzh"
                              xxl />
            土地使用证号：
            <ht-auto-complete v-model="htnr.tdsyzh"
                              :history.sync="history.tdsyzh"
                              xxl />
        </p>
        <span v-for="(h,index) in ywInfo.h"
              :key="'h'+index">
            <p>
                不动产坐落:
                <ht-auto-complete v-model="h.zl"
                                  read-only
                                  xxxl />
                不动产单元号：
                <ht-auto-complete v-model="htnr.bdcdyh"
                                  :history.sync="history.bdcdyh"
                                  xxl />
                ,房屋建筑面积:
                <ht-auto-complete v-model="h.jzmj"
                                  read-only
                                  sm />
                平方米，房屋用途：
                <ht-auto-complete v-model="h.ghyt"
                                  read-only
                                  sm />
            </p>
        </span>
        <p>
            土地性质：
            <ht-select :items="['国有','集体所有']"
                       v-model="htnr.tdxz"
                       :history.sync="history.tdxz" />
            ，土地使用权取得方式：
            <ht-select :items="['出让','划拨']"
                       v-model="htnr.tdhqfs"
                       :history.sync="history.tdhqfs" />
            ，
            土地用途：
            <ht-auto-complete v-model="htnr.tdyt"
                              :history.sync="history.tdyt" />
            ，宗地面积：
            <ht-auto-complete v-model="htnr.zdmj"
                              :history.sync="history.zdmj"
                              number
                              sm />
            平方米，土地分摊面积：
            <ht-auto-complete v-model="htnr.tdftmj"
                              :history.sync="history.tdftmj"
                              number
                              sm />
            平方米，
            土地使用权起止日期：
            <ht-date-picker v-model="htnr.syqksrq"
                            :history.sync="history.syqksrq"
                            zh />
            至
            <ht-date-picker v-model="htnr.syqjsrq"
                            :history.sync="history.syqjsrq"
                            zh />
            。
        </p>

        <p class="mt-3 mb-1"><strong>第二条</strong> 关于不动产份额的约定</p>
        <p>乙方约定共有份额为：
            <ht-auto-complete v-model="htnr.t2d1"
                              :history.sync="history.t2d1"
                              xxxl />
            。
        </p>

        <p class="mt-3 mb-1"><strong>第三条</strong> 转让价款</p>
        <p>上述不动产交易转让价款总价为人民币
            <ht-auto-complete v-model="htnr.t3d1"
                              :history.sync="history.t3d1"
                              number
                              sm />
            元，（大写）
            <ht-money-uppercase :value="htnr.t3d1" />
            。
        </p>
        <p>定金为
            <ht-auto-complete v-model="htnr.t3d2"
                              :history.sync="history.t3d2"
                              number
                              sm />
            元，（大写）
            <ht-money-uppercase :value="htnr.t3d2" />
            。使用人才劵，人才劵金额为：
            <ht-auto-complete v-model="htnr.t3d3"
                              :history.sync="history.t3d3"
                              number
                              sm />
            元，（大写）
            <ht-money-uppercase :value="htnr.t3d3" />
            。
        </p>

        <p class="mt-3 mb-1"><strong>第四条</strong> 付款方式</p>
        <p>按下列第
            <ht-select v-model="htnr.t4d0"
                       :items="['1','2','3','4','5']"
                       :history.sync="history.t4d0"
                       ssm />
            项方式付款：
        </p>
        <p>1.一次性付款。乙方于
            <ht-date-picker v-model="htnr.t4d1"
                            :history.sync="history.t4d1"
                            :disabled="htnr.t4d0 !== '1'"
                            zh />
            前根据合同第三条约定的转让价款一次
            性支付给甲方。交易资金存入以下托管账户，开户名称：
            <ht-auto-complete v-model="htnr.t4d2"
                              :history.sync="history.t4d2"
                              :disabled="htnr.t4d0 !== '1'"
                              xl />
            ，
            开户行：
            <ht-auto-complete v-model="htnr.t4d3"
                              :history.sync="history.t4d3"
                              :disabled="htnr.t4d0 !== '1'"
                              xxl />
            ，开户账号：
            <ht-auto-complete v-model="htnr.t4d4"
                              :history.sync="history.t4d4"
                              :disabled="htnr.t4d0 !== '1'"
                              xl />
            。
        </p>
        <p>2.分期付款。</p>
        <p> 乙方于
            <ht-date-picker v-model="htnr.t4d5"
                            :history.sync="history.t4d5"
                            :disabled="htnr.t4d0 !== '2'"
                            zh />
            前，支付人民币
            <ht-auto-complete v-model="htnr.t4d6"
                              :history.sync="history.t4d6"
                              :disabled="htnr.t4d0 !== '2'"
                              number
                              sm />
            元，大写
            <ht-money-uppercase :value="htnr.t4d6" />
            。
        </p>
        <p> 乙方于
            <ht-date-picker v-model="htnr.t4d7"
                            :history.sync="history.t4d7"
                            :disabled="htnr.t4d0 !== '2'"
                            zh />
            前，支付人民币
            <ht-auto-complete v-model="htnr.t4d8"
                              :history.sync="history.t4d8"
                              :disabled="htnr.t4d0 !== '2'"
                              number
                              sm />
            元，大写
            <ht-money-uppercase :value="htnr.t4d8" />
            。
        </p>
        <p> 乙方于
            <ht-date-picker v-model="htnr.t4d9"
                            :history.sync="history.t4d9"
                            :disabled="htnr.t4d0 !== '2'"
                            zh />
            前，支付人民币
            <ht-auto-complete v-model="htnr.t4d10"
                              :history.sync="history.t4d10"
                              :disabled="htnr.t4d0 !== '2'"
                              number
                              sm />
            元，大写
            <ht-money-uppercase :value="htnr.t4d10" />
            。
        </p>
        <p>
            <ht-text-area-auto-complete v-model="htnr.t4d11"
                                        :history.sync="history.t4d11"
                                        :disabled="htnr.t4d0 !== '2'"/>
        </p>
        <p>3.贷款方式付款（商业贷款/公积金贷款/组合贷款：）</p>
        <p>其中：首付款
            <ht-auto-complete v-model="htnr.t4d12"
                              :history.sync="history.t4d12"
                              :disabled="htnr.t4d0 !== '3'"
                              number
                              sm />
            元，不包含定金
            <ht-auto-complete v-model="htnr.t4d13"
                              :history.sync="history.t4d13"
                              :disabled="htnr.t4d0 !== '3'"
                              number
                              sm />
            元，贷款
            <ht-auto-complete v-model="htnr.t4d14"
                              :history.sync="history.t4d14"
                              :disabled="htnr.t4d0 !== '3'"
                              number
                              sm />
            元（其中：商业贷款
            <ht-auto-complete v-model="htnr.t4d15"
                              :history.sync="history.t4d15"
                              :disabled="htnr.t4d0 !== '3'"
                              number
                              sm />
            元，公积金贷款
            <ht-auto-complete v-model="htnr.t4d16"
                              :history.sync="history.t4d16"
                              :disabled="htnr.t4d0 !== '3'"
                              number
                              sm />
            元）；
        </p>
        <p>4.免资金托管一次性付款方式。乙方应在
            <ht-date-picker v-model="htnr.t4d17"
                            :history.sync="history.t4d17"
                            :disabled="htnr.t4d0 !== '4'"
                            zh />
            前支付全部房价款给甲方。
        </p>
        <p>5.其他方式。</p>
        <p>
            <ht-text-area-auto-complete v-model="htnr.t4d18"
                                        :history.sync="history.t4d18"
                                        :disabled="htnr.t4d0 !== '5'"/>
        </p>

        <p class="mt-3 mb-1"><strong>第五条</strong> 不动产交付</p>
        <p>甲方应在
            <ht-date-picker v-model="htnr.t5d1"
                            :history.sync="history.t5d1"
                            zh />
            前将上述不动产交给乙方占有。
        </p>

        <p class="mt-3 mb-1"><strong>第六条</strong> 甲乙双方应于
            <ht-auto-complete v-model="htnr.t6d1"
                              :history.sync="history.t6d1"
                              number
                              sm />
            日内共同到不动产登记机构办理转移登记。逾期超过
            <ht-auto-complete v-model="htnr.t6d2"
                              :history.sync="history.t6d2"
                              number
                              sm />
            日不办理登记手续的，转让双方其中一方可申请注销本合同备案信息。
        </p>

        <p class="mt-3 mb-1"><strong>第七条</strong> 税费负担</p>
        <p>不动产转让过程中应当缴纳的有关税费（含土地出让金，土地收益金或土地增值税等），
            按下列第
            <ht-select v-model="htnr.t7d1"
                       :items="['1','2']"
                       :history.sync="history.t7d1"
                       ssm />
            项方式处理：
        </p>
        <p>1.甲、乙双方各自按照国家和省、市相关规定分别缴纳；</p>
        <p>2.
            <ht-text-area-auto-complete v-model="htnr.t7d2"
                                        :history.sync="history.t7d2"
                                        :disabled="htnr.t7d1 !== '2'" />
        </p>

        <p class="mt-3 mb-1"><strong>第八条</strong> 违约责任</p>
        <p>1.甲方应保证上述不动产的权属清楚，若发生与甲方有关的产权纠纷或债权纠纷，盖由甲方承担，由此给乙方造成的经济损失，由甲方负责赔偿。</p>
        <p>2.若甲方不能按照合同规定期限交付不动产或乙方不能按照合同约定期限支付价款的， 每逾期一日，由违约方向对方支付
            <ht-auto-complete v-model="htnr.t8d1"
                              :history.sync="history.t8d1"
                              number
                              sm />
            元违约金。
        </p>
        <p>3.
            <ht-text-area-auto-complete v-model="htnr.t8d2"
                                        :history.sync="history.t8d2" />
        </p>

        <p class="mt-3 mb-1"><strong>第九条</strong> 因执行本合同发生争议，由甲乙双方协商解决，协商不成，可按下述第
            <ht-select v-model="htnr.t8d3"
                       :items="['1','2']"
                       :history.sync="history.t8d3"
                       ssm />
            项方式解决。
        </p>
        <p>1.连云港仲裁委员会仲裁；</p>
        <p>2.依法向人民法院起诉。</p>

        <p>
            <strong>第十条 甲乙双方确认本合同中的转让价款为真实的，如有冲突，以本合同约定的价款为准。甲乙双方已知悉不如实申报转让价款的风险，如因转让价款不实给双方造成的经济损失或产生的任何后果，概由双方自行负责并承担一切法律责任，与不动产登记部门无关。</strong>
        </p>

        <p class="mt-3 mb-1"><strong>第十一条</strong> 本合同未尽事宜，由甲、乙双方另行商议，并签订补充协议，补充协议与本合同具有同等法律效力。</p>
        <p class="mt-3 mb-1"><strong>第十二条</strong> 本合同一式五份，经双方签章后生效，双方各持一份，其他三份交由有关部门存档。</p>
        <p class="mt-3 mb-1"><strong>第十三条</strong> 双方约定的其他事项：</p>
        <p>
            <ht-text-area-auto-complete v-model="htnr.t13d1"
                                        :history.sync="history.t13d1" />
        </p>

    </div>
</template>

<script>
import HtMoneyUppercase from '../components/HtMoneyUppercase'
import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
import HtSelect from '@/pages/ctt/ht/components/HtSelect'
import HtDatePicker from '@/pages/ctt/ht/components/HtDatePicker'
import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

export default {
    name: "htContent",
    components: {HtTextAreaAutoComplete, HtDatePicker, HtSelect, HtAutoComplete, HtMoneyUppercase},
    props: {
        value: Object,
        ywInfo: Object,
        ycnr: {
            type: Object
        },
    },
    data() {
        return {}
    },
    computed: {
        htnr: {
            get() {
                return this.value
            },
            set(val) {
                this.$emit('input', val)
            }
        },
        history: {
            get() {
                if (this.ycnr) {
                    return this.ycnr
                }
                return {}
            },
            set(val) {
                this.$emit('update:ycnr', val)
            }
        }
    },
    mounted() {
        this.htnr = {...this.htnr}
    }

}
</script>
