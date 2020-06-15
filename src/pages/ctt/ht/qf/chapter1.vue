<template>
    <div>

        <p>出卖人：
            <ht-input v-model="ywInfo.ysr"></ht-input>
        </p>
        <p>通讯地址：
            <ht-input v-model="ywInfo.ysrtxdz"></ht-input>
        </p>
        <p>邮政编码：
            <ht-input v-model="ywInfo.ysryzbm"></ht-input>
        </p>
        <p>营业执照注册号：
            <ht-input v-model="ywInfo.ysrzjhm"></ht-input>
        </p>
        <p>企业资质证书号：
            <ht-input v-model="ywInfo.ysrzzzh"></ht-input>
        </p>
        <p>法定代表人：
            <ht-input v-model="ywInfo.ysrfrdb"></ht-input>
            联系电话：
            <ht-input v-model="ywInfo.ysrfrdblxdh"></ht-input>
        </p>
        <p>委托代理人：
            <ht-input v-model="ywInfo.ysrwtr"></ht-input>
            联系电话：
            <ht-input v-model="ywInfo.ysrwtrlxdh"></ht-input>
        </p>
        <p>委托销售经纪机构：
            <ht-input v-model="ywInfo.jjjg" min-width="400"></ht-input>
        </p>
        <p>通讯地址：
            <ht-input v-model="ywInfo.jjjgtxdz" min-width="400"></ht-input>
        </p>
        <p>邮政编码：
            <ht-input v-model="ywInfo.jjjgyzbh"></ht-input>
        </p>
        <p>营业执照注册号：
            <ht-input v-model="ywInfo.jjjgzjhm"></ht-input>
        </p>
        <p>经纪机构备案证明号：
            <ht-input v-model="ywInfo.jjjgzzzh"></ht-input>
        </p>
        <p>法定代表人：
            <ht-input v-model="ywInfo.jjjgfr"></ht-input>
            联系电话：
            <ht-input v-model="ywInfo.jjjgfrlxdh"></ht-input>
        </p>
        <p>买方（下称“乙方”）：
            <ht-input v-model="ywInfo.yfname"></ht-input>
        </p>
        <p>国籍/户籍所在地：
            <ht-input v-model="ywInfo.hjszss"></ht-input>
        </p>
        <!--  证件类型   todo   -->
        <p>证件类型：
            <ht-checkbox-group-qt v-model="zjlx" :items="zjlxItems"></ht-checkbox-group-qt>
        </p>
        <p>证件号码：
            <ht-input v-model="ywInfo.zjhm"></ht-input>
        </p>
        <p>通讯地址：
            <ht-input v-model="ywInfo.yftxdz"></ht-input>
        </p>
        <p>联系电话：
            <ht-input v-model="ywInfo.yflxdh"></ht-input>
        </p>
        <p>
            邮政编码：
            <ht-input v-model="ywInfo.yfyzbm"></ht-input>
        </p>
        <p>共有方式为
            <ht-checkbox-group v-model="gyfs" :items="gyfsItems"></ht-checkbox-group>
            ，按份共有份额为
            <ht-input v-model="ywInfo.qlfe"></ht-input>
            <ht-checkbox-group :items="dlrItems" v-model="dlr"></ht-checkbox-group>
            ：
            <ht-input v-model="ywInfo.dlrmc"></ht-input>
        </p>
        <!--  证件类型   todo   -->
        <p>证件类型：
            <ht-checkbox-group-qt v-model="zjlx" :items="zjlxItems"></ht-checkbox-group-qt>
        </p>
        <p>证件号码：
            <ht-input v-model="ywInfo.dlrzjhm"></ht-input>
        </p>
        <p>通讯地址：
            <ht-input v-model="ywInfo.yfdlrtxdz"></ht-input>
        </p>
        <p>联系电话：
            <ht-input v-model="ywInfo.yfdlrlxdh"></ht-input>
        </p>
        <p>
            邮政编码：
            <ht-input v-model="ywInfo.yfdlryzbm"></ht-input>
        </p>
    </div>
</template>

<script>
    import HtInput from '../components/HtInput'
    import HtCheckboxGroup from '../components/HtCheckboxGroup'
    import HtCheckboxGroupQt from '../components/HtCheckboxGroupQt'
    import {zjlxItems,gyfsItems,dlrItems} from '../zdb'

    export default {
        name: "chapter1",
        components: {HtInput, HtCheckboxGroup,HtCheckboxGroupQt},
        props: {
            value: Object
        },
        data() {
            return {
                zjlx: '护照',
                zjlxItems,
                gyfs: '按份共有',
                gyfsItems,
                dlr: '法定代理人',
                dlrItems,

            }
        },
        computed: {
            ywInfo: {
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
    }
    h3{
        margin-bottom: 20px;
    }
</style>
