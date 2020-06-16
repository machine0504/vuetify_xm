<template>
    <div>
        <h3 class="">第六条 计价方式与价款</h3>
        <!--   t6p1     -->
        <p>出卖人与买受人按照下列第
            <ht-input v-model="htnr.t6p1_1" size-ssm/>
            种方式计算该商品房价款：
        </p>
        <!--   t6p2     -->
        <p> 1．按照套内建筑面积计算，该商品房单价为每平方米
            <ht-select :items="bzItems" v-model="htnr.t6p2_1"></ht-select>
            （币种）
            <ht-input v-model="htnr.t6p2_2"/>
            元，
            总价款为
            <ht-select :items="bzItems" v-model="htnr.t6p2_3"></ht-select>
            （币种）
            <ht-input v-model="ywInfo.htnr.t6p2_4"/>
            元（大写
            <ht-money-uppercase :value="ywInfo.htnr.t6p2_5"/>
            ）。
        </p>
        <!--   t6p3     -->
        <p> 2．按照建筑面积计算，该商品房单价为每平方米
            <ht-select :items="bzItems" v-model="htnr.t6p3_1"></ht-select>
            （币种）
            <ht-input v-model="htnr.t6p3_2"/>
            元，
            总价款为
            <ht-select :items="bzItems" v-model="htnr.t6p3_3"></ht-select>
            （币种）
            <ht-input v-model="htnr.t6p3_4"/>
            元（大写
            <ht-money-uppercase :value="htnr.t6p3_5"/>
            ）。
        </p>
        <!--   t6p4     -->
        <p> 3．按照套计算，该商品房总价款为
            <ht-select :items="bzItems" v-model="htnr.t6p4_1"></ht-select>
            （币种）元（大写
            <ht-money-uppercase :value="htnr.t6p4_1"/>
            ）。
        </p>
        <!--   t6p5     -->
        <p> 4．按照
            <ht-input v-model="htnr.t6p5_1"/>
            计算，该商品房总价款为
            <ht-select :items="bzItems" v-model="htnr.t6p5_2"></ht-select>
            （币种）元（大写
            <ht-money-uppercase :value="htnr.t6p5_3"/>
            ）。
        </p>

        <h3 class="">第七条 付款及期限</h3>
        <!--   t7p1     -->
        <p>（一）签订本合同前，买受人已向出卖人支付定金
            <ht-select :items="bzItems" v-model="htnr.t7p1_1"/>
            （币种）
            <ht-input v-model="htnr.t7p1_2"/>
            元（大写
            <ht-money-uppercase :value="htnr.t7p1_2"/>
            ），该定金于
            <ht-radio-group-input :items="['本合同签订','交付首付款']" v-model="htnr.t7p1_3"/>
            时，<ht-radio-group-input :items="['抵作']" v-model="htnr.t7p1_4" />商品房价款。
        </p>
        <!--   t7p2     -->
        <p>（二）买受人采取下列第${fkfs1}种方式付款：</p>
        <!--   t7p3     -->
        <p>1．一次性付款。买受人应当在${cw5fksj}前支付该商品房全部价款。</p>
        <!--   t7p4     -->
        <p>2．分期付款。买受人应当在${fqfksj}前分${fqfkqs}期支付该商品房全部价款，首期房价款
            <ht-select :items="bzItems" v-model="htnr.t7p1_1"/>
            （币种）${fqfksfk}元（大写：${fqfksfkdx}），应当于${dyqsj}前支付。
        </p>
        <!--   t7p5     -->
        <p>
            <ht-input v-model="htnr.t7p5_1" size-xl/>
            >
        </p>
        <!--   t7p6     -->
        <p>
            3．贷款方式付款：【${fkfs3_3}】商业贷款【${fkfs3_4}】公积金贷款【${fkfs3_5}】商业和公积金组合贷款【${fkfs3_6}】${cw5qt}。买受人应当于${deqsj}前支付首期房价款${bz8}（币种）${dksfkje}元（大写${dksfkjedx}），占全部房价款的${sfkzb}%。</p>
        <!--   t7p7     -->
        <p>余款${bz9}（币种）${wk}元（大写${wkdx}）向${dkyh}（贷款机构）申请贷款支付。</p>
        <!--   t7p8     -->
        <p>4．其他方式：${qtfkfs}。</p>
        <!--   t7p9     -->
        <p>（三）出售该商品房的全部房价款应当存入预售资金监管账户，用于本工程建设。</p>
        <!--   t7p10     -->
        <p>该商品房的预售资金监管机构为${zjjgjg}，预售资金监管账户名称为${zjjgzhmc}，账号为${zjjgzh}。</p>
        <!--   t7p11     -->
        <p>该商品房价款的计价方式、总价款、付款方式及期限的具体约定见附件四。</p>

    </div>
</template>

<script>
    import HtInput from '../components/HtInput'
    import HtMoneyUppercase from '../components/HtMoneyUppercase'
    import HtSelect from '../components/HtSelect'
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import {syqhqfsItems, zhlxItems, ghytItems, bzItems} from '../zdb'

    export default {
        name: "chapter3",
        components: {HtInput, HtMoneyUppercase, HtSelect,HtRadioGroupInput},
        props: {
            value: Object,
            ywInfo: Object
        },
        data() {
            return {
                syqhqfsItems,
                zhlxItems,
                ghytItems,
                bzItems,
                test: 'a'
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
            }
        },
        methods: {}

    }
</script>

<style scoped>
    p {
        text-indent: 2em;
        line-height: 2.5em;
        margin-bottom: 0;
    }

    h3 {
        margin-bottom: 20px;
        margin-top: 4px;
    }

</style>
