<template>
    <div>
        <h3>第六条 计价方式与价款</h3>
        <!--   t6p1     -->
        <p>出卖人与买受人按照下列第
            <ht-select v-model="htnr.t6p1_1"
                       :items="['1','2','3','4']"
                       :history.sync="history.t6p1_1"
                       ssm
                       accent />
            种方式计算该商品房价款：
        </p>
        <!--   t6p2     -->
        <p> 1．按照套内建筑面积计算，该商品房单价为每平方米
            <ht-select :items="bzItems"
                       v-model="htnr.t6p2_1"
                       :history.sync="history.t6p2_1"
                       :disabled="htnr.t6p1_1 !== '1'"
            />
            （币种）
            <ht-auto-complete v-model="htnr.t6p2_2"
                              :history.sync="history.t6p2_2"
                              number
                              sm
                              accent
                              :disabled="htnr.t6p1_1 !== '1'" />
            元，
            总价款为
            <ht-select :items="bzItems"
                       v-model="htnr.t6p2_3"
                       :history.sync="history.t6p2_3"
                       :disabled="htnr.t6p1_1 !== '1'"
            />
            （币种）
            <ht-auto-complete v-model="htnr.t6p2_4"
                              :history.sync="history.t6p2_4"
                              number
                              sm
                              accent
                              :disabled="htnr.t6p1_1 !== '1'" />
            元（大写
            <ht-money-uppercase :value="htnr.t6p2_4" />
            ）。
        </p>
        <!--   t6p3     -->
        <p> 2．按照建筑面积计算，该商品房单价为每平方米
            <ht-select :items="bzItems"
                       v-model="htnr.t6p3_1"
                       :history.sync="history.t6p3_1"
                       :disabled="htnr.t6p1_1 !== '2'"
            />
            （币种）
            <ht-auto-complete v-model="htnr.t6p3_2"
                              :history.sync="history.t6p3_2"
                              number
                              sm
                              :disabled="htnr.t6p1_1 !== '2'"
                              accent />
            元，
            总价款为
            <ht-select :items="bzItems"
                       v-model="htnr.t6p3_3"
                       :history.sync="history.t6p3_3"
                       :disabled="htnr.t6p1_1 !== '2'"
            />
            （币种）
            <ht-auto-complete v-model="htnr.t6p3_4"
                              :history.sync="history.t6p3_4"
                              number
                              sm
                              :disabled="htnr.t6p1_1 !== '2'"
                              accent />
            元（大写
            <ht-money-uppercase :value="htnr.t6p3_4" />
            ）。
        </p>
        <!--   t6p4     -->
        <p> 3．按照套计算，该商品房总价款为
            <ht-select :items="bzItems"
                       v-model="htnr.t6p4_1"
                       :history.sync="history.t6p4_1"
                       :disabled="htnr.t6p1_1 !== '3'"
            />
            （币种）
            <ht-auto-complete v-model="htnr.t6p4_2"
                              :history.sync="history.t6p4_2"
                              number
                              sm
                              :disabled="htnr.t6p1_1 !== '3'"
                              accent />
            元（大写
            <ht-money-uppercase :value="htnr.t6p4_2" />
            ）。
        </p>
        <!--   t6p5     -->
        <p> 4．按照
            <ht-auto-complete v-model="htnr.t6p5_1"
                              :history.sync="history.t6p5_1"
                              :disabled="htnr.t6p1_1 !== '4'" />
            计算，该商品房总价款为
            <ht-select :items="bzItems"
                       v-model="htnr.t6p5_2"
                       :history.sync="history.t6p5_2"
                       :disabled="htnr.t6p1_1 !== '4'"
            />
            （币种）
            <ht-auto-complete v-model="htnr.t6p5_3"
                              :history.sync="history.t6p5_3"
                              number
                              sm
                              :disabled="htnr.t6p1_1 !== '4'"
                              accent />
            元（大写
            <ht-money-uppercase :value="htnr.t6p5_3" />
            ）。
        </p>

        <h3>第七条 付款及期限</h3>
        <!--   t7p1     -->
        <p>（一）签订本合同前，买受人已向出卖人支付定金
            <ht-select :items="bzItems"
                       v-model="htnr.t7p1_1"
                       :history.sync="history.t7p1_1"
            />
            （币种）
            <ht-auto-complete v-model="htnr.t7p1_2"
                              :history.sync="history.t7p1_2"
                              number
                              sm
                              accent
            />
            元（大写
            <ht-money-uppercase :value="htnr.t7p1_2" />
            ），该定金于
            <ht-radio-group-input accent
                                  :items="['本合同签订时','交付首付款时']"
                                  v-model="htnr.t7p1_3"
                                  :history.sync="history.t7p1_3"
                                  i-append="时" />
            ，
            <ht-radio-group-input :items="['抵作商品房价款']"
                                  v-model="htnr.t7p1_4"
                                  :history.sync="history.t7p1_4"
            />
            商品房价款。
        </p>
        <!--   t7p2     -->
        <p>（二）买受人采取下列第
            <ht-select :items="['1','2','3','4']"
                       v-model="htnr.t7p2_1"
                       :history.sync="history.t7p2_1"
                       ssm
                       accent />
            种方式付款：
        </p>
        <!--   t7p3     -->
        <p>1．一次性付款。买受人应当在
            <ht-date-picker accent
                            v-model="htnr.t7p3_1"
                            :history.sync="history.t7p3_1"
                            :disabled="htnr.t7p2_1 !== '1'"
            />
            前支付该商品房全部价款。
        </p>
        <!--   t7p4     -->
        <p>2．分期付款。买受人应当在
            <ht-date-picker v-model="htnr.t7p4_1"
                            :history.sync="history.t7p4_1"
                            :disabled="htnr.t7p2_1 !== '2'"
                            accent />
            前分
            <ht-auto-complete v-model="htnr.t7p4_2"
                              :history.sync="history.t7p4_2"
                              :disabled="htnr.t7p2_1 !== '2'"
                              number
                              ssm />
            期支付该商品房全部价款，首期房价款
            <ht-select :items="bzItems"
                       v-model="htnr.t7p4_3"
                       :history.sync="history.t7p4_3"
                       :disabled="htnr.t7p2_1 !== '2'" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p4_4"
                              :history.sync="history.t7p4_4"
                              :disabled="htnr.t7p2_1 !== '2'"
                              number
                              accent
                              sm />
            元（大写：
            <ht-money-uppercase :value="htnr.t7p4_4" />
            ），应当于
            <ht-date-picker v-model="htnr.t7p4_5"
                            :history.sync="history.t7p4_5"
                            :disabled="htnr.t7p2_1 !== '2'"
                            accent />
            前支付。
        </p>
        <!--   t7p5     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t7p5_1"
                                        :history.sync="history.t7p5_1"
                                        label="此处为补充内容，可留空"
                                        :disabled="htnr.t7p2_1 !== '2'" />
        </p>
        <!--   t7p6     -->
        <p>3．贷款方式付款：
            <ht-radio-group-input :items="['商业贷款','公积金贷款','商业和公积金组合贷款']"
                                  v-model="htnr.t7p6_1"
                                  :history.sync="history.t7p6_1"
                                  :disabled="htnr.t7p2_1 !== '3'"
            />
            。买受人应当于
            <ht-date-picker v-model="htnr.t7p6_2"
                            accent
                            :history.sync="history.t7p6_2"
                            :disabled="htnr.t7p2_1 !== '3'" />
            前支付首期房价款
            <ht-select :items="bzItems"
                       v-model="htnr.t7p6_3"
                       :history.sync="history.t7p6_3"
                       :disabled="htnr.t7p2_1 !== '3'" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p6_4"
                              :history.sync="history.t7p6_4"
                              :disabled="htnr.t7p2_1 !== '3'"
                              number
                              accent
                              sm />
            元（大写
            <ht-money-uppercase :value="htnr.t7p6_4" />
            ），占全部房价款的
            <ht-auto-complete v-model="htnr.t7p6_5"
                              :history.sync="history.t7p6_5"
                              :disabled="htnr.t7p2_1 !== '3'"
                              number
                              ssm
                              accent />
            %。
        </p>
        <!--   t7p7     -->
        <p>余款
            <ht-select :items="bzItems"
                       v-model="htnr.t7p7_1"
                       :history.sync="history.t7p7_1"
                       :disabled="htnr.t7p2_1 !== '3'" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p7_2"
                              :history.sync="history.t7p7_2"
                              :disabled="htnr.t7p2_1 !== '3'"
                              number
                              sm />
            元（大写
            <ht-money-uppercase :value="htnr.t7p7_2" />
            ）向
            <ht-auto-complete v-model="htnr.t7p7_3"
                              :history.sync="history.t7p7_3"
                              :disabled="htnr.t7p2_1 !== '3'" />
            （贷款机构）申请贷款支付。
        </p>
        <!--   t7p8     -->
        <p>4．其他方式：
            <ht-auto-complete v-model="htnr.t7p8_1"
                              :history.sync="history.t7p8_1"
                              :disabled="htnr.t7p2_1 !== '4'"
                              xxl
            />
        </p>
        <!--   t7p9     -->
        <p>（三）出售该商品房的全部房价款应当存入预售资金监管账户，用于本工程建设。</p>
        <!--   t7p10     -->
        <p>该商品房的预售资金监管机构为
            <ht-auto-complete v-model="htnr.t7p10_1"
                              :history.sync="history.t7p10_1"
                              label="未使用资金监管此处留空" />
            ，预售资金监管账户名称为
            <ht-auto-complete v-model="htnr.t7p10_2"
                              :history.sync="history.t7p10_2"
                              label="未使用资金监管此处留空" />
            ，账号为
            <ht-auto-complete v-model="htnr.t7p10_3"
                              :history.sync="history.t7p10_3"
                              label="未使用资金监管此处留空" />
            。
        </p>
        <!--   t7p11     -->
        <p>该商品房价款的计价方式、总价款、付款方式及期限的具体约定见附件四。</p>


        <h3>第八条 逾期付款责任</h3>
        <!--    t8p1    -->
        <p>除不可抗力外，买受人未按照约定时间付款的，双方同意按照下列第
            <ht-select v-model="htnr.t8p1_1"
                       :history.sync="history.t8p1_1"
                       ssm
                       accent
                       :items="['1','2']" />
            种方式处理：
        </p>
        <!--    t8p2    -->
        <p>1．按照逾期时间，分别处理（（1）和（2）不作累加）。</p>
        <!--    t8p3    -->
        <p>（1）逾期在
            <ht-auto-complete v-model="htnr.t8p3_1"
                              :history.sync="history.t8p3_1"
                              :disabled="htnr.t8p1_1 !== '1'"
                              ssm
                              number
            />
            日之内，买受人按日计算向出卖人支付逾期应付款万分之
            <ht-auto-complete v-model="htnr.t8p3_2"
                              :disabled="htnr.t8p1_1 !== '1'"
                              ssm
                              number
                              :history.sync="history.t8p3_2" />
            的违约金。
        </p>
        <!--    t8p4    -->
        <p>（2）逾期超过
            <ht-auto-complete v-model="htnr.t8p4_1"
                              ssm
                              number
                              :history.sync="history.t8p4_1"
                              :disabled="htnr.t8p1_1 !== '1'" />
            日（该期限应当与本条第（1）项中的期限相同）后，出卖人有权解除合同。出卖人解除合同的，应当书面通知买受人。买受人应当自解除合同通知送达之日起
            <ht-auto-complete v-model="htnr.t8p4_2"
                              ssm
                              number
                              :history.sync="history.t8p4_2"
                              :disabled="htnr.t8p1_1 !== '1'" />
            日内按照累计应付款的
            <ht-auto-complete v-model="htnr.t8p4_3"
                              ssm
                              number
                              :history.sync="history.t8p4_3"
                              :disabled="htnr.t8p1_1 !== '1'" />
            %向出卖人支付违约金，同时，出卖人退还买受人已付全部房款（含已付贷款部分）。
        </p>
        <!--    t8p5    -->
        <p>出卖人不解除合同的，买受人按日计算向出卖人支付逾期应付款万分之
            <ht-auto-complete v-model="htnr.t8p5_1"
                              ssm
                              number
                              :history.sync="history.t8p5_1"
                              :disabled="htnr.t8p1_1 !== '1'" />
            （该比率不低于第（1）项中的比率）的违约金。
        </p>
        <!--    t8p6    -->
        <p>本条所称逾期应付款是指依照第七条及附件四约定的到期应付款与该期实际已付款的差额；采取分期付款的，按照相应的分期应付款与该期的实际已付款的差额确定。</p>
        <!--    t8p7    -->
        <p>2.
            <ht-text-area-auto-complete v-model="htnr.t8p7_1"
                                        :history.sync="history.t8p7_1"
                                        label="请详细填写双方关于逾期付款预定，若没有预定此处留空"
                                        :disabled="htnr.t8p1_1 !== '2'" />
        </p>

    </div>
</template>

<script>
    import HtMoneyUppercase from '../components/HtMoneyUppercase'
    import HtSelect from '../components/HtSelect'
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtDatePicker from '@/pages/ctt/ht/components/HtDatePicker'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

    export default {
        name: "chapter3",
        components: {
            HtTextAreaAutoComplete,
            HtDatePicker, HtMoneyUppercase, HtSelect, HtRadioGroupInput, HtAutoComplete
        },
        props: {
            value: Object,
            ywInfo: Object,
            ycnr: {
                type: Object
            },
        },
        data() {
            return {
                bzItems: ['人民币', '美元', '欧元'],
            }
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
        methods: {},
        mounted() {
            this.htnr = {...this.htnr}
        }
    }
</script>
