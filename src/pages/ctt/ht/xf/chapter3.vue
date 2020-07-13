<template>
    <div>
        <h3>第七条 计价方式与价款</h3>
        <!--   t7p1     -->
        <p>出卖人与买受人按照下列第
            <ht-select v-model="htnr.t7p1_1"
                       ssm
                       :history.sync="history.t7p1_1"
                       :items="['1','2','3','4']" />
            种方式计算该商品房价款：
        </p>
        <!--   t7p2     -->
        <p> 1．按照套内建筑面积计算，该商品房单价为每平方米
            <ht-select :items="bzItems"
                       :history.sync="history.t7p2_1"
                       :disabled="htnr.t7p1_1 !== '1'"
                       v-model="htnr.t7p2_1" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p2_2"
                              number
                              sm
                              accent
                              :disabled="htnr.t7p1_1 !== '1'"
                              :history.sync="history.t7p2_2" />
            元，
            总价款为
            <ht-select :items="bzItems"
                       :history.sync="history.t7p2_3"
                       :disabled="htnr.t7p1_1 !== '1'"
                       v-model="htnr.t7p2_3" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p2_4"
                              number
                              sm
                              accent
                              :disabled="htnr.t7p1_1 !== '1'"
                              :history.sync="history.t7p2_4" />
            元（大写
            <ht-money-uppercase :value="htnr.t7p2_4" />
            ）。
        </p>
        <!--   t7p3     -->
        <p> 2．按照建筑面积计算，该商品房单价为每平方米
            <ht-select :items="bzItems"
                       :history.sync="history.t7p3_1"
                       :disabled="htnr.t7p1_1 !== '2'"
                       v-model="htnr.t7p3_1" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p3_2"
                              number
                              sm
                              accent
                              :disabled="htnr.t7p1_1 !== '2'"
                              :history.sync="history.t7p3_2" />
            元，
            总价款为
            <ht-select :items="bzItems"
                       :history.sync="history.t7p3_3"
                       :disabled="htnr.t7p1_1 !== '2'"
                       v-model="htnr.t7p3_3" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p3_4"
                              number
                              sm
                              accent
                              :disabled="htnr.t7p1_1 !== '2'"
                              :history.sync="history.t7p3_4" />
            元（大写
            <ht-money-uppercase :value="htnr.t7p3_4" />
            ）。
        </p>
        <!--   t7p4     -->
        <p> 3．按照套计算，该商品房总价款为
            <ht-select :items="bzItems"
                       :history.sync="history.t7p4_1"
                       :disabled="htnr.t7p1_1 !== '3'"
                       v-model="htnr.t7p4_1" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p4_2"
                              number
                              sm
                              accent
                              :disabled="htnr.t7p1_1 !== '3'"
                              :history.sync="history.t7p4_2" />
            元（大写
            <ht-money-uppercase :value="htnr.t7p4_2" />
            ）。
        </p>
        <!--   t7p5     -->
        <p> 4．按照
            <ht-auto-complete accent
                              v-model="htnr.t7p5_1"
                              :disabled="htnr.t7p1_1 !== '4'"
                              :history.sync="history.t7p5_1" />
            计算，该商品房总价款为
            <ht-select :items="bzItems"
                       :history.sync="history.t7p5_2"
                       :disabled="htnr.t7p1_1 !== '4'"
                       v-model="htnr.t7p5_2" />
            （币种）
            <ht-auto-complete v-model="htnr.t7p5_3"
                              number
                              sm
                              accent
                              :disabled="htnr.t7p1_1 !== '4'"
                              :history.sync="history.t7p5_3" />
            元（大写
            <ht-money-uppercase :value="htnr.t7p5_3" />
            ）。
        </p>

        <h3>第八条 付款及期限</h3>
        <!--   t8p1     -->
        <p>（一）签订本合同前，买受人已向出卖人支付定金
            <ht-select :items="bzItems"
                       :history.sync="history.t8p1_1"
                       v-model="htnr.t8p1_1" />
            （币种）
            <ht-auto-complete v-model="htnr.t8p1_2"
                              number
                              sm
                              accent
                              :history.sync="history.t8p1_2" />
            元（大写
            <ht-money-uppercase :value="htnr.t8p1_2" />
            ），该定金于
            <ht-radio-group-input :items="['本合同签订时','交付首付款时']"
                                  v-model="htnr.t8p1_3"
                                  :history.sync="history.t8p1_3"
                                  i-append="时" />
            ，
            <ht-radio-group-input :items="['抵作商品房价款']"
                                  :history.sync="history.t8p1_4"
                                  v-model="htnr.t8p1_4" />
            商品房价款。
        </p>
        <!--   t8p2     -->
        <p>（二）买受人采取下列第
            <ht-select v-model="htnr.t8p2_1"
                       ssm
                       :history.sync="history.t8p2_1"
                       :items="['1','2','3','4']" />
            种方式付款：
        </p>
        <!--   t8p3     -->
        <p>1．一次性付款。买受人应当在
            <ht-auto-complete v-model="htnr.t8p3_1"
                              :disabled="htnr.t8p2_1 !== '1'"
                              :history.sync="history.t8p3_1" />
            前支付该商品房全部价款。
        </p>
        <!--   t8p4     -->
        <p>2．分期付款。买受人应当在
            <ht-auto-complete v-model="htnr.t8p4_1"
                              :disabled="htnr.t8p2_1 !== '2'"
                              :history.sync="history.t8p4_1" />
            前分
            <ht-auto-complete v-model="htnr.t8p4_2"
                              ssm
                              :disabled="htnr.t8p2_1 !== '2'"
                              :history.sync="history.t8p4_2" />
            期支付该商品房全部价款，首期房价款
            <ht-select :items="bzItems"
                       :disabled="htnr.t8p2_1 !== '2'"
                       :history.sync="history.t8p4_3"
                       v-model="htnr.t8p4_3" />
            （币种）
            <ht-auto-complete v-model="htnr.t8p4_4"
                              number
                              sm
                              :disabled="htnr.t8p2_1 !== '2'"
                              :history.sync="history.t8p4_4" />
            元（大写：
            <ht-money-uppercase :value="htnr.t8p4_4" />
            ），应当于
            <ht-auto-complete v-model="htnr.t8p4_5"
                              :disabled="htnr.t8p2_1 !== '2'"
                              :history.sync="history.t8p4_5" />
            前支付。
        </p>
        <!--   t8p5     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t8p5_1"
                                        :disabled="htnr.t8p2_1 !== '2'"
                                        :history.sync="history.t8p5_1" />
        </p>
        <!--   t8p6     -->
        <p>3．贷款方式付款：
            <ht-radio-group-input :items="['商业贷款','公积金贷款','商业和公积金组合贷款']"
                                  :disabled="htnr.t8p2_1 !== '3'"
                                  :history.sync="history.t8p6_1"
                                  v-model="htnr.t8p6_1" />
            。买受人应当于
            <ht-auto-complete :disabled="htnr.t8p2_1 !== '3'"
                              v-model="htnr.t8p6_2"
                              :history.sync="history.t8p6_2" />
            前支付首期房价款
            <ht-select :items="bzItems"
                       :disabled="htnr.t8p2_1 !== '3'"
                       :history.sync="history.t8p6_3"
                       v-model="htnr.t8p6_3" />
            （币种）
            <ht-auto-complete v-model="htnr.t8p6_4"
                              number
                              sm
                              :disabled="htnr.t8p2_1 !== '3'"
                              :history.sync="history.t8p6_4" />
            元（大写
            <ht-money-uppercase :value="htnr.t8p6_4" />
            ），占全部房价款的
            <ht-auto-complete v-model="htnr.t8p6_5"
                              number
                              ssm
                              :disabled="htnr.t8p2_1 !== '3'"
                              :history.sync="history.t8p6_5" />
            %。
        </p>
        <!--   t8p7     -->
        <p>余款
            <ht-select :items="bzItems"
                       :disabled="htnr.t8p2_1 !== '3'"
                       :history.sync="history.t8p7_1"
                       v-model="htnr.t8p7_1" />
            （币种）
            <ht-auto-complete v-model="htnr.t8p7_2"
                              number
                              sm
                              :disabled="htnr.t8p2_1 !== '3'"
                              :history.sync="history.t8p7_2" />
            元（大写
            <ht-money-uppercase :value="htnr.t8p7_2" />
            ）向
            <ht-auto-complete :disabled="htnr.t8p2_1 !== '3'"
                              v-model="htnr.t8p7_3"
                              :history.sync="history.t8p7_3" />
            （贷款机构）申请贷款支付。
        </p>
        <!--   t8p8     -->
        <p>4．其他方式：</p>
        <!--   t8p9     -->
        <p>
            <ht-text-area-auto-complete :disabled="htnr.t8p2_1 !== '4'"
                                        v-model="htnr.t8p9_1"
                                        :history.sync="history.t8p9_1" />
        </p>
        <!--   t8p10     -->
        <p>（三）双方约定全部房价款存入以下账户:账户名称为
            <ht-auto-complete v-model="htnr.t8p10_1"
                              :history.sync="history.t8p10_1" />
            <!--   t8p11     -->
        <p>开户银行
            <ht-auto-complete v-model="htnr.t8p11_1"
                              :history.sync="history.t8p11_1" />
            账号为
            <ht-auto-complete v-model="htnr.t8p11_2"
                              :history.sync="history.t8p11_2" />
            。
        </p>
        <!--   t8p12     -->
        <p>该商品房价款的计价方式、总价款、付款方式及期限的具体约定见附件五。</p>


        <h3>第九条 逾期付款责任</h3>
        <!--    t9p1    -->
        <p>除不可抗力外，买受人未按照约定时间付款的，双方同意按照下列第
            <ht-select v-model="htnr.t9p1_1"
                       ssm
                       number
                       :history.sync="history.t9p1_1"
                       :items="['1','2']" />
            种方式处理：
        </p>
        <!--    t9p2    -->
        <p>1．按照逾期时间，分别处理（（1）和（2）不作累加）。</p>
        <!--    t9p3    -->
        <p>（1）逾期在
            <ht-auto-complete v-model="htnr.t9p3_1"
                              ssm
                              number
                              :disabled="htnr.t9p1_1 !== '1'"
                              :history.sync="history.t9p3_1" />
            日之内，买受人按日计算向出卖人支付逾期应付款万分之
            <ht-auto-complete v-model="htnr.t9p3_2"
                              ssm
                              number
                              :disabled="htnr.t9p1_1 !== '1'"
                              :history.sync="history.t9p3_2" />
            的违约金。
        </p>
        <!--    t9p4    -->
        <p>（2）逾期超过
            <ht-auto-complete v-model="htnr.t9p4_1"
                              ssm
                              number
                              :disabled="htnr.t9p1_1 !== '1'"
                              :history.sync="history.t9p4_1" />
            日（该期限应当与本条第（1）项中的期限相同）后，出卖人有权解除合同。出卖人解除合同的，应当书面通知买受人。买受人应当自解除合同通知送达之日起
            <ht-auto-complete v-model="htnr.t9p4_2"
                              ssm
                              number
                              :disabled="htnr.t9p1_1 !== '1'"
                              :history.sync="history.t9p4_2" />
            日内按照累计应付款的
            <ht-auto-complete v-model="htnr.t9p4_3"
                              ssm
                              number
                              :disabled="htnr.t9p1_1 !== '1'"
                              :history.sync="history.t9p4_3" />
            %向出卖人支付违约金，同时，出卖人退还买受人已付全部房款（含已付贷款部分）。
        </p>
        <!--    t9p5    -->
        <p>出卖人不解除合同的，买受人按日计算向出卖人支付逾期应付款万分之
            <ht-auto-complete v-model="htnr.t9p5_1"
                              ssm
                              number
                              :disabled="htnr.t9p1_1 !== '1'"
                              :history.sync="history.t9p5_1" />
            （该比率不低于第（1）项中的比率）的违约金。
        </p>
        <!--    t9p6    -->
        <p>本条所称逾期应付款是指依照第七条及附件四约定的到期应付款与该期实际已付款的差额；采取分期付款的，按照相应的分期应付款与该期的实际已付款的差额确定。</p>
        <!--    t9p7    -->
        <p>2.
            <ht-text-area-auto-complete :disabled="htnr.t9p1_1 !== '2'"
                                        v-model="htnr.t9p7_1"
                                        :history.sync="history.t9p7_1" />
        </p>

    </div>
</template>

<script>
    import HtMoneyUppercase from '../components/HtMoneyUppercase'
    import HtSelect from '../components/HtSelect'
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

    export default {
        name: "chapter3",
        components: {
            HtTextAreaAutoComplete,
            HtAutoComplete, HtMoneyUppercase, HtSelect, HtRadioGroupInput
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
        mounted() {
            this.htnr = {...this.htnr}
        }

    }
</script>
