<template>
    <div>
        <h3>第二十一条 前期物业管理</h3>
        <!--   t21p1     -->
        <p>（一）出卖人依法选聘的前期物业服务企业为
            <ht-auto-complete v-model="htnr.t21p1_1"
                              xxxl
                              :history.sync="history.t21p1_1" />
            。
        </p>
        <!--   t21p2     -->
        <p>（二）物业服务时间从
            <ht-date-picker v-model="htnr.t21p2_1"
                            :history.sync="history.t21p2_1"
                            accent />
            日到
            <ht-date-picker v-model="htnr.t21p2_2"
                            :history.sync="history.t21p2_2"
                            accent />
            日。
        </p>
        <!--   t21p3     -->
        <p>（三）物业服务期间，物业收费计费方式为
            <ht-radio-group-input v-model="htnr.t21p3_1"
                                  :history.sync="history.t21p3_1"
                                  :items="['包干制','酬金制']" />
            。物业服务费为
            <ht-auto-complete ssm
                              v-model="htnr.t21p3_2"
                              number
                              :history.sync="history.t21p3_2" />
            元/月·平方米（建筑面积）。
        </p>
        <!--   t21p4     -->
        <p>（四）买受人同意由出卖人选聘的前期物业服务企业代为查验并承接物业共用部位、共用设施设备，出卖人应当将物业共用部位、共用设施设备承接查验的备案情况书面告知买受人。</p>
        <!--   t21p5     -->
        <p>（五）买受人已详细阅读前期物业服务合同和临时管理规约，同意由出卖人依法选聘的物业服务企业实施前期物业管理，遵守临时管理规约。业主委员会成立后，由业主大会决定选聘或续聘物业服务企业。</p>
        <!--   t21p6     -->
        <p>该商品房前期物业服务合同、临时管理规约见附件九。</p>

    </div>
</template>

<script>
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtDatePicker from '../components/HtDatePicker'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'

    export default {
        name: "chapter9",
        components: {HtAutoComplete, HtRadioGroupInput, HtDatePicker},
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
