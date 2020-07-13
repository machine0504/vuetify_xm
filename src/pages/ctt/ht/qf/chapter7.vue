<template>
    <div>
        <h3>第十六条 商品房质量</h3>
        <!--   t16p1     -->
        <p>（一）地基基础和主体结构</p>
        <!--   t16p2     -->
        <p>
            出卖人承诺该商品房地基基础和主体结构合格，并符合国家及行业标准。经检测不合格的，买受人有权解除合同。买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t16p2_1"
                              number
                              :history.sync="history.t16p2_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息。给买受人造成损失的，由出卖人支付
            <ht-radio-group :items="['已付房价款一倍','买受人全部损失']"
                            v-model="htnr.t16p2_2"
                            :history.sync="history.t16p2_2" />
            的赔偿金。因此而发生的检测费用由出卖人承担。买受人不解除合同的，
            <ht-text-area-auto-complete v-model="htnr.t16p2_3"
                                        :history.sync="history.t16p2_3"
                                        label="请填写出卖方具体的赔偿方案" />
            。
        </p>
        <!--   t16p3     -->
        <p>（二）其他质量问题</p>
        <!--   t16p4     -->
        <p>该商品房质量应当符合有关工程质量规范、标准和施工图设计文件的要求。发现除地基基础和主体结构外质量问题的，双方按照以下方式处理：</p>
        <!--   t16p5     -->
        <p>（1）及时更换、修理;如给买受人造成损失的，还应当承担相应赔偿责任。</p>
        <!--   t16p6     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t16p6_1"
                                        :history.sync="history.t16p6_1"
                                        label="请填写具体的赔偿方案" />
        </p>
        <!--   t16p7     -->
        <p>
            （2）经过更换、修理，仍然严重影响正常使用的，买受人有权解除合同。买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t16p7_1"
                              number
                              :history.sync="history.t16p7_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息。给买受人造成损失的，由出卖人承担相应赔偿责任。因此而发生的检测费用由出卖人承担。
        </p>
        <!--   t16p8     -->
        <p>买受人不解除合同，
            <ht-auto-complete v-model="htnr.t16p8_1"
                              :history.sync="history.t16p8_1"
                              label="请填写出卖方具体的赔偿方案" />
            。
        </p>
        <!--   t16p9     -->
        <p>（三）装饰装修及设备标准</p>
        <!--   t16p10     -->
        <p>
            该商品房应当使用合格的建筑材料、构配件和设备，装置、装修、装饰所用材料的产品质量必须符合国家的强制性标准及双方约定的标准。不符合上述标准的，买受人有权要求出卖人按照下列第
            <ht-checkbox label="（1）"
                         :value="true"
                         disabled />
            、
            <ht-checkbox label="（2）"
                         :history.sync="history.t16p10_1"
                         v-model="htnr.t16p10_1" />
            、
            <ht-checkbox label="（3）"
                         :history.sync="history.t16p10_2"
                         v-model="htnr.t16p10_2" />
            、
            <ht-checkbox label="（4）"
                         :history.sync="history.t16p10_3"
                         v-model="htnr.t16p10_3" />
            方式处理（可多选）：
        </p>
        <!--   t16p11     -->
        <p>（1）及时更换、修理；</p>
        <!--   t16p12     -->
        <p>（2）出卖人赔偿双倍的装饰、设备差价；</p>
        <!--   t16p13     -->
        <p>（3）
            <ht-auto-complete xxl
                              v-model="htnr.t16p13_1"
                              :history.sync="history.t16p13_1" />
            ；
        </p>
        <!--   t16p14     -->
        <p>（4）
            <ht-auto-complete xxl
                              v-model="htnr.t16p14_1"
                              :history.sync="history.t16p14_1" />
            。
        </p>
        <!--   t16p15     -->
        <p>具体装饰装修及相关设备标准的约定见附件六。</p>
        <!--   t16p16     -->
        <p>（四）室内空气质量、建筑隔声和民用建筑节能措施</p>
        <!--   t16p17     -->
        <p>1．该商品房室内空气质量符合
            <ht-radio-group :items="['国家','地方标准']"
                            :history.sync="history.t16p17_1"
                            v-model="htnr.t16p17_1" />
            标准，标准名称：
            <ht-auto-complete v-model="htnr.t16p17_2"
                              xxl
                              :history.sync="history.t16p17_2" />
            ，标准文号：
            <ht-auto-complete v-model="htnr.t16p17_3"
                              :history.sync="history.t16p17_3" />
            。
        </p>
        <!--   t16p18     -->
        <p>该商品房为住宅的，建筑隔声情况符合
            <ht-radio-group :items="['国家','地方标准']"
                            :history.sync="history.t16p18_1"
                            v-model="htnr.t16p18_1" />
            标准，标准名称：
            <ht-auto-complete v-model="htnr.t16p18_2"
                              :history.sync="history.t16p18_2" />
            ，标准文号：
            <ht-auto-complete v-model="htnr.t16p18_3"
                              :history.sync="history.t16p18_3" />
            。
        </p>
        <!--   t16p19     -->
        <p>
            该商品房室内空气质量或建筑隔声情况经检测不符合标准，由出卖人负责整改，整改后仍不符合标准的，买受人有权解除合同。买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t16p19_1"
                              number
                              :history.sync="history.t16p19_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息。给买受人造成损失的，由出卖人承担相应赔偿责任。经检测不符合标准的，检测费用由出卖人承担，整改后再次检测发生的费用仍由出卖人承担。因整改导致该商品房逾期交付的，出卖人应当承担逾期交付责任。
        </p>
        <!--   t16p20     -->
        <p>2．该商品房应当符合国家有关民用建筑节能强制性标准的要求。未达到标准的，出卖人应当按照相应标准要求补做节能措施，并承担全部费用；给买受人造成损失的，出卖人应当承担相应赔偿责任。</p>
        <!--   t16p21     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t16p21_1"
                                        :history.sync="history.t16p21_1"
                                        label="请填写补充约定,若无留空即可" />
        </p>

        <h3>第十七条 保修责任</h3>
        <!--   t17p1     -->
        <p>
            （一）商品房实行保修制度。该商品房为住宅的，出卖人自该商品房交付之日起，按照《住宅质量保证书》承诺的内容承担相应的保修责任。该商品房为非住宅的，双方应当签订补充协议详细约定保修范围、保修期限和保修责任等内容。具体内容见附件七。</p>
        <!--   t17p2     -->
        <p>（二）下列情形，出卖人不承担保修责任：</p>
        <!--   t17p3     -->
        <p>1．因不可抗力造成的房屋及其附属设施的损害；</p>
        <!--   t17p4     -->
        <p>2．因买受人不当使用造成的房屋及其附属设施的损害；</p>
        <!--   t17p5     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t17p5_1"
                                        :history.sync="history.t17p5_1"
                                        label="请填写补充约定,若无留空即可" />
        </p>
        <!--   t17p6     -->
        <p>（三）在保修期内，买受人要求维修的书面通知送达出卖人
            <ht-auto-complete sm
                              number
                              v-model="htnr.t17p6_1"
                              :history.sync="history.t17p6_1" />
            日内，出卖人既不履行保修义务也不提出书面异议的，买受人可以自行或委托他人进行维修，维修费用及维修期间造成的其他损失由出卖人承担。
        </p>

        <h3>第十八条 质量担保</h3>
        <!--   t18p1     -->
        <p>出卖人不按照第十六条、第十七条约定承担相关责任的，由
            <ht-auto-complete v-model="htnr.t18p1_1"
                              :history.sync="history.t18p1_1"
                              label="请填写担保人或担保机构" />
            承担连带责任。
        </p>
        <!--   t18p2     -->
        <p>关于质量担保的证明见附件八。</p>


    </div>
</template>

<script>
    import HtRadioGroup from '../components/HtRadioGroup'
    import HtCheckbox from '../components/HtCheckbox'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

    export default {
        name: "chapter7",
        components: {HtTextAreaAutoComplete, HtAutoComplete, HtRadioGroup, HtCheckbox},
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
