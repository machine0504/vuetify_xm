<template>
    <div>
        <h3>第十九条 预售合同登记备案</h3>
        <!--   t19p1     -->
        <p>（一）出卖人应当自本合同签订之日起
            <ht-radio-group-input :items="['30日内']"
                                  v-model="htnr.t19p1_1"
                                  i-append="日内（不超过30日）"
                                  :history.sync="history.t19p1_1"
                                  i-ssm />
            办理商品房预售合同网上登记备案手续，并将本合同登记备案情况告知买受人。
        </p>
        <!--   t19p2     -->
        <p>（二）有关预售合同登记备案的其他约定如下：</p>
        <!--   t19p3     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t19p3_1" :label=SFYD
                                        :history.sync="history.t19p3_1" />
        </p>

        <h3>第二十条 房屋登记</h3>
        <!--   t20p1     -->
        <p>（一）双方同意共同向房屋登记机构申请办理该商品房的房屋所有权转移登记。</p>
        <!--   t20p2     -->
        <p>（二）因出卖人的原因，买受人未能在该商品房交付之日起
            <ht-auto-complete ssm
                              v-model="htnr.t20p2_1"
                              number
							  label="数字"
                              :history.sync="history.t20p2_1" />
            日内取得该商品房的房屋所有权证书的，双方同意按照下列第
            <ht-select ssm
                       v-model="htnr.t20p2_2"
                       :history.sync="history.t20p2_2"
                       :items="['1','2']" />
            种方式处理：
        </p>
        <!--   t20p3     -->
        <p>
            1．买受人有权解除合同。买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t20p3_1"
                              number
							  label="数字"
                              :disabled="htnr.t20p2_2 !== '1'"
                              :history.sync="history.t20p3_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息。买受人不解除合同的，自买受人应当完成房屋所有权登记的期限届满之次日起至实际完成房屋所有权登记之日止，出卖人按日计算向买受人支付全部房价款万分之
            <ht-auto-complete ssm
                              v-model="htnr.t20p3_2"
                              number
							  label="数字"
                              :disabled="htnr.t20p2_2 !== '1'"
                              :history.sync="history.t20p3_2" />
            的违约金。
        </p>
        <!--   t20p4     -->
        <p>2．
            <ht-text-area-auto-complete v-model="htnr.t20p4_1" :label=SFYD
                                        :disabled="htnr.t20p2_2 !== '2'"
                                        :history.sync="history.t20p4_1" />
        </p>
        <!--   t20p5     -->
        <p>（三）因买受人的原因未能在约定期限内完成该商品房的房屋所有权转移登记的，出卖人不承担责任。</p>

    </div>
</template>

<script>
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtSelect from '@/pages/ctt/ht/components/HtSelect'

    export default {
        name: "chapter8",
        components: {HtSelect, HtAutoComplete, HtTextAreaAutoComplete, HtRadioGroupInput},
        props: {
            value: Object,
            ywInfo: Object,
            ycnr: {
                type: Object
            },
        },
        data() {
            return {
				SFYD: "请按照双方约定填写",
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
