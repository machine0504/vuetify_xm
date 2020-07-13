<template>
    <div>
        <h3>第十三条 面积差异处理</h3>
        <!--   t13p1     -->
        <p>该商品房交付时，出卖人应当向买受人出示房屋测绘报告，并向买受人提供该商品房的面积实测数据（以下简称实测面积）。实测面积与第三条载明的预测面积发生误差的，双方同意按照第
            <ht-select ssm
                       v-model="htnr.t13p1_1"
                       :items="['1','2','3','4',]"
                       :history.sync="history.t13p1_1" />
            种方式处理。
        </p>
        <!--   t13p2     -->
        <p>1．根据第六条按照套内建筑面积计价的约定，双方同意按照下列原则处理：</p>
        <!--   t13p3     -->
        <p>（1）套内建筑面积误差比绝对值在3%以内（含3%）的，据实结算房价款；</p>
        <!--   t13p4     -->
        <p>（2）套内建筑面积误差比绝对值超出3%时，买受人有权解除合同。</p>
        <!--   t13p5     -->
        <p>
            买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t13p5_1"
                              number
                              :disabled="htnr.t13p1_1 !== '1'"
                              :history.sync="history.t13p5_1" />
            %
            （不低于中国人民银行公布的同期贷款基准利率）计算给付利息。
        </p>
        <!--   t13p6     -->
        <p>
            买受人选择不解除合同的，实测套内建筑面积大于预测套内建筑面积时，套内建筑面积误差比在3%以内（含3%）部分的房价款由买受人补足；超出3%部分的房价款由出卖人承担，产权归买受人所有。实测套内建筑面积小于预测套内建筑面积时，套内建筑面积误差比绝对值在3%以内（含3%）部分的房价款由出卖人返还买受人；绝对值超出3%部分的房价款由出卖人双倍返还买受人。</p>
        <!--   t13p7     -->
        <p>套内建筑面积误差比=（实测套内建筑面积-预测套内建筑面积）除以预测套内建筑面积×100%</p>
        <!--   t13p8     -->
        <p>2．根据第六条按照建筑面积计价的约定，双方同意按照下列原则处理：</p>
        <!--   t13p9     -->
        <p>（1）建筑面积、套内建筑面积误差比绝对值均在3%以内（含3%）的，根据实测建筑面积结算房价款；</p>
        <!--   t13p10     -->
        <p>（2）建筑面积、套内建筑面积误差比绝对值其中有一项超出3%时，买受人有权解除合同。</p>
        <!--   t13p11     -->
        <p>
            买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款本金及利息部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t13p11_1"
                              number
                              :disabled="htnr.t13p1_1 !== '2'"
                              :history.sync="history.t13p11_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息。买受人选择不解除合同的，实测建筑面积大于预测建筑面积时，建筑面积误差比在3%以内（含3%）部分的房价款由买受人补足，超出3%部分的房价款由出卖人承担，产权归买受人所有。实测建筑面积小于预测建筑面积时，建筑面积误差比绝对值在3%以内（含3%）部分的房价款由出卖人返还买受人；绝对值超出3%部分的房价款由出卖人双倍返还买受人。
        </p>
        <!--   t13p12     -->
        <p>建筑面积误差比=（实测建筑面积-预测建筑面积）除以预测建筑面积×100%</p>
        <!--   t13p13     -->
        <p>（3）因设计变更造成面积差异，双方不解除合同的，应当签署补充协议。</p>
        <!--   t13p14     -->
        <p>3.根据第六条按照套计价的，出卖人承诺在房屋平面图中标明详细尺寸，并约定误差范围。该商品房交付时，套型与设计图纸不一致或者相关尺寸超出约定的误差范围，双方约定如下：</p>
        <!--   t13p15     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t13p15_1"
                                        :history.sync="history.t13p15_1"
                                        label="请按照双方约定填写"
                                        :disabled="htnr.t13p1_1 !== '3'" />
        </p>
        <!--   t13p16     -->
        <p>4．双方自行约定：</p>
        <!--   t13p17     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t13p17_1"
                                        :history.sync="history.t13p17_1"
                                        label="请按照双方约定填写"
                                        :disabled="htnr.t13p1_1 !== '4'" />
        </p>
        <p></p>

    </div>
</template>

<script>
    import HtSelect from '@/pages/ctt/ht/components/HtSelect'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

    export default {
        name: "chapter5",
        components: {HtTextAreaAutoComplete, HtAutoComplete, HtSelect},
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
        methods: {},
        mounted() {
            this.htnr = {...this.htnr}
        }

    }
</script>
