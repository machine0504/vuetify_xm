<template>
    <div>
         <span v-for="(zrf,index) in ywInfo.zrf" :key="'zrf'+index">
            <p>出卖人：
                <ht-input v-model="zrf.zrfqch" disabled  />
            </p>
            <p>通讯地址：
                <ht-input v-model="zrf.zrflxdz" lg disabled  />
            </p>
            <p>邮政编码：
                <ht-input v-model="zrf.zrfyzbm" disabled  />
            </p>
            <p>营业执照注册号：
                <ht-input v-model="zrf.zrfzjhm" disabled  />
            </p>
            <p>企业资质证书号：
                <ht-input v-model="zrf.zrfzzzh" disabled />
            </p>
            <p>法定代表人：
                <ht-input v-model="zrf.zrffrdb" disabled />
                联系电话：
                <ht-input v-model="zrf.zrffrdblxdh" disabled />
            </p>
            <p>委托代理人：
                <ht-input v-model="zrf.zrfwtr" disabled />
                联系电话：
                <ht-input v-model="zrf.zrfwtrlxdh" disabled />
            </p>
            <p>委托销售经纪机构：
                <ht-input v-model="ywInfo.jjjg.jjjgqch" min-width="400" disabled />
            </p>
            <p>通讯地址：
                <ht-input v-model="ywInfo.jjjg.jjjglxdz" min-width="400" disabled />
            </p>
            <p>邮政编码：
                <ht-input v-model="ywInfo.jjjg.jjjgyzbm" disabled />
            </p>
            <p>营业执照注册号：
                <ht-input v-model="ywInfo.jjjg.jjjgzjhm" disabled />
            </p>
            <p>经纪机构备案证明号：
                <ht-input v-model="ywInfo.jjjg.jjjgbazmh" disabled />
            </p>
            <p>法定代表人：
                <ht-input v-model="ywInfo.jjjg.jjjgfrdb" disabled />
                联系电话：
                <ht-input v-model="ywInfo.jjjg.jjjgfrdblxdh" disabled />
            </p>
         </span>
        <span v-for="(srf,index) in ywInfo.srf" :key="'srf'+index">
            <p>买方（下称“乙方”）：
                <ht-input v-model="srf.srfqch" disabled />
            </p>
            <p>国籍/户籍所在地：
                <ht-input v-model="srf.gjhjszd" disabled />
            </p>
            <!--  证件类型      -->
            <p>证件类型：
                <ht-radio-group-input v-model="srf.srfzjlb" :items="['居民身份证', '护照', '企业统一社会信用代码']" disabled />
            </p>
            <p>证件号码：
                <ht-input v-model="srf.srfzjhm" disabled />
            </p>
            <p>通讯地址：
                <ht-input v-model="srf.srflxdz" disabled />
            </p>
            <p>联系电话：
                <ht-input v-model="srf.srflxdh" disabled />
            </p>
            <p>
                邮政编码：
                <ht-input v-model="srf.srfyzbm" disabled />
            </p>
            <p>共有方式为
            <ht-radio-group v-model="srf.srfgyfs" :items=" ['按份共有', '共同共有']" disabled />
            ，按份共有份额为
            <ht-input v-model="srf.srfqlfe" disabled /></p>
            <span v-for="(srfdlr,dlrIndex) in srf.srfdlr" :key="'dlr'+dlrIndex" >
                <p>
                    <ht-radio-group :items="['委托代理人', '法定代理人']" v-model="srfdlr.dlrlb" disabled />
                    ：
                    <ht-input v-model="srfdlr.dlrqch" disabled />
                </p>
                <!--  证件类型     -->
                <p>证件类型：
                    <ht-radio-group-input v-model="srfdlr.dlrzjlb" :items="['居民身份证', '护照', '企业统一社会信用代码']" disabled />
                </p>
                <p>证件号码：
                    <ht-input v-model="srfdlr.dlrzjhm" disabled />
                </p>
                <p>通讯地址：
                    <ht-input v-model="srfdlr.dlrlxdz" disabled />
                </p>
                <p>联系电话：
                    <ht-input v-model="srfdlr.dlrlxdh" disabled />
                </p>
                <p>
                    邮政编码：
                    <ht-input v-model="srfdlr.dlryzbm" disabled/>
                </p>
            </span>
        </span>
    </div>
</template>

<script>
    import HtInput from '../components/HtInput'
    import HtRadioGroup from '../components/HtRadioGroup'
    import HtRadioGroupInput from '../components/HtRadioGroupInput'

    export default {
        name: "chapter1",
        components: {HtInput, HtRadioGroup, HtRadioGroupInput},
        props: {
            value: Object,
            ywInfo: Object,
            ycnr:{
                type:Object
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
            history:{
                get(){
                    if(this.ycnr){
                        return this.ycnr
                    }
                    return {}
                },
                set(val){
                    this.$emit('update:ycnr',val)
                }
            }
        },
        methods: {}

    }
</script>
