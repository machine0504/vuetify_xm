<template>
    <div>
        <h3>第十四条 规划变更</h3>
        <!--   t14p1     -->
        <p>
            （一）出卖人应当按照城乡规划主管部门核发的建设工程规划许可证规定的条件建设商品房，不得擅自变更。双方签订合同后，涉及该商品房规划用途、面积、容积率、绿地率、基础设施、公共服务及其他配套设施等规划许可内容经城乡规划主管部门批准变更的，出卖人应当在变更确立之日起10日内将书面通知送达买受人。出卖人未在规定期限内通知买受人的，买受人有权解除合同。</p>
        <!--   t14p2     -->
        <p>（二）买受人应当在通知送达之日起15日内做出是否解除合同的书面答复。买受人逾期未予以书面答复的，视同接受变更，合同单价应保持不变据实结算。</p>
        <!--   t14p3     -->
        <p>三）买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t14p3_1"
                              number
							  label="数字"
                              :history.sync="history.t14p3_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息；同时，出卖人按照全部房价款的
            <ht-auto-complete ssm
                              v-model="htnr.t14p3_2"
                              number
							  label="数字"
                              :history.sync="history.t14p3_2" />
            %向买受人支付违约金。买受人不解除合同的，有权要求出卖人赔偿由此造成的损失，双方约定如下：
        </p>
        <!--   t14p4     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t14p4_1" :label=SFYD
                                        :history.sync="history.t14p4_1" />
        </p>

        <h3>第十五条 设计变更</h3>
        <!--   t15p1     -->
        <p>
            （一）双方签订合同后，出卖人按照法定程序变更建筑工程施工图设计文件，涉及下列可能影响买受人所购商品房质量或使用功能情形的，出卖人应当在变更确立之日起10日内将书面通知送达买受人。出卖人未在规定期限内通知买受人的，买受人有权解除合同。</p>
        <!--   t15p2     -->
        <p>1．该商品房结构形式、户型、空间尺寸、朝向；</p>
        <!--   t15p3     -->
        <p>2．供热、采暖方式；</p>
        <!--   t15p4     -->
        <p>3．
            <ht-auto-complete xxl
                              v-model="htnr.t15p4_1" label="其他变更内容说明"
                              :history.sync="history.t15p4_1" />
        </p>
        <!--   t15p5     -->
        <p>4．
            <ht-auto-complete xxl
                              v-model="htnr.t15p5_1" label="其他变更内容说明"
                              :history.sync="history.t15p5_1" />
        </p>
        <!--   t15p6     -->
        <p>5．
            <ht-auto-complete xxl
                              v-model="htnr.t15p6_1" label="其他变更内容说明"
                              :history.sync="history.t15p6_1" />
        </p>
        <!--   t15p7     -->
        <p>（二）买受人应当在通知送达之日起15日内做出是否解除合同的书面答复。买受人逾期未予以书面答复的，视同接受变更。</p>
        <!--   t15p8     -->
        <p>（三）买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t15p8_1"
                              number
							  label="数字"
                              :history.sync="history.t15p8_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息；同时，出卖人按照全部房价款的
            <ht-auto-complete ssm
                              v-model="htnr.t15p8_2"
                              number
							  label="数字"
                              :history.sync="history.t15p8_2" />
            %向买受人支付违约金。买受人不解除合同的，有权要求出卖人赔偿由此造成的损失，双方约定如下：
        </p>
        <!--   t15p9     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t15p9_1" :label=SFYD
                                        :history.sync="history.t15p9_1" />
        </p>

    </div>
</template>

<script>
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

    export default {
        name: "chapter6",
        components: {HtTextAreaAutoComplete, HtAutoComplete},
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
