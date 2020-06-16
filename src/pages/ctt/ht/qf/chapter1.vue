<template>
    <div>
        <p>出卖人：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>通讯地址：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>邮政编码：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>营业执照注册号：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>企业资质证书号：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>法定代表人：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
            联系电话：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>委托代理人：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
            联系电话：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>委托销售经纪机构：
            <ht-input v-model="ywInfo.zrf[0].zrfqch" min-width="400"></ht-input>
        </p>
        <p>通讯地址：
            <ht-input v-model="ywInfo.zrf[0].zrfqch" min-width="400"></ht-input>
        </p>
        <p>邮政编码：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>营业执照注册号：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>经纪机构备案证明号：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>法定代表人：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
            联系电话：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>买方（下称“乙方”）：
            <ht-input v-model="ywInfo.zrf[0].zrfqch"></ht-input>
        </p>
        <p>国籍/户籍所在地：
            <ht-input v-model="ywInfo.hjszss"></ht-input>
        </p>
        <!--  证件类型   todo   -->
        <p>证件类型：
            <ht-radio-group-input v-model="zjlx" :items="zjlxItems"></ht-radio-group-input>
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
            <ht-radio-group v-model="gyfs" :items="gyfsItems"></ht-radio-group>
            ，按份共有份额为
            <ht-input v-model="ywInfo.qlfe"></ht-input>
            <ht-radio-group :items="dlrItems" v-model="dlr"></ht-radio-group>
            ：
            <ht-input v-model="ywInfo.dlrmc"></ht-input>
        </p>
        <!--  证件类型   todo   -->
        <p>证件类型：
            <ht-radio-group-input v-model="zjlx" :items="zjlxItems"></ht-radio-group-input>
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
    import HtRadioGroup from '../components/HtRadioGroup'
    import HtRadioGroupInput from '../components/HtRadioGroupInput'

    export default {
        name: "chapter1",
        components: {HtInput, HtRadioGroup,HtRadioGroupInput},
        props: {
            value: Object,
            ywInfo: Object
        },
        data() {
            return {
                zjlx: '护照',
                zjlxItems : ['居民身份证','护照','企业统一社会信用代码'],
                gyfs: '按份共有',
                gyfsItems : ['按份共有', '共同所有'],
                dlr: '法定代理人',
                dlrItems : ['委托代理人', '法定代理人'],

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
    h3{
        margin-bottom: 20px;
    }
</style>
