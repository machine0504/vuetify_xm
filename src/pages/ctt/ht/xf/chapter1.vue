<template>
    <div>
         <span v-for="(zrf,index) in ywInfo.zrf" :key="'zrf'+index">
            <p>出卖人：
                <ht-auto-complete v-model="zrf.zrfqch" read-only  />
            </p>
            <p>通讯地址：
                <ht-auto-complete v-model="zrf.zrflxdz" lg read-only  />
            </p>
            <p>邮政编码：
                <ht-auto-complete v-model="zrf.zrfyzbm" read-only  />
            </p>
            <p>营业执照注册号：
                <ht-auto-complete v-model="zrf.zrfzjhm" read-only  />
            </p>
            <p>企业资质证书号：
                <ht-auto-complete v-model="zrf.zrfzzzh" read-only />
            </p>
            <p>法定代表人：
                <ht-auto-complete v-model="zrf.zrffrdb" read-only />
            </p>
			<p>联系电话：
				<ht-auto-complete v-model="zrf.zrffrdblxdh" read-only />
			</p>
            <p>委托代理人：
                <ht-auto-complete v-model="zrf.zrfwtr" read-only />
            </p>
			<p>联系电话：
                <ht-auto-complete v-model="zrf.zrfwtrlxdh" read-only />
			</p>
            <p>委托销售经纪机构：
                <ht-auto-complete v-model="ywInfo.jjjg.jjjgqch" min-width="400" read-only />
            </p>
            <p>通讯地址：
                <ht-auto-complete v-model="ywInfo.jjjg.jjjglxdz" min-width="400" read-only />
            </p>
            <p>邮政编码：
                <ht-auto-complete v-model="ywInfo.jjjg.jjjgyzbm" read-only />
            </p>
            <p>营业执照注册号：
                <ht-auto-complete v-model="ywInfo.jjjg.jjjgzjhm" read-only />
            </p>
            <p>经纪机构备案证明号：
                <ht-auto-complete v-model="ywInfo.jjjg.jjjgbazmh" read-only />
            </p>
            <p>法定代表人：
                <ht-auto-complete v-model="ywInfo.jjjg.jjjgfrdb" read-only />
            </p>
			<p>联系电话：
                <ht-auto-complete v-model="ywInfo.jjjg.jjjgfrdblxdh" read-only />
			</p>
         </span>
        <span v-for="(srf,index) in ywInfo.srf" :key="'srf'+index">
            <p class="mt-10">买受人：
                <ht-auto-complete v-model="srf.srfqch" read-only />
            </p>
			<p>法定代表人/负责人：
			    <ht-auto-complete v-model="srf.srffzr" read-only />
			</p>
            <p>国籍/户籍所在地：
                <ht-auto-complete v-model="srf.gjhjszd" read-only />
            </p>
            <!--  证件类型      -->
            <p>证件类型：
				<ht-radio-group-input v-model="srf.srfzjlb" :items="['身份证', '护照', '企业统一社会信用代码']" read-only />
				<!-- <ht-auto-complete v-model="srf.srfzjlb" read-only /> -->
            </p>
            <p>证号：
                <ht-auto-complete v-model="srf.srfzjhm" read-only />
            </p>
			<p>出生日期：
			    <ht-auto-complete v-model="srf.srfcsrq" read-only />
			</p>
			<p>性别：
			    <ht-auto-complete v-model="srf.srfxb" read-only />
			</p>
            <p>通讯地址：
                <ht-auto-complete v-model="srf.srflxdz" read-only />
            </p>
            <p>邮政编码：
                <ht-auto-complete v-model="srf.srfyzbm" read-only />
            </p>
			<p>联系电话：
                <ht-auto-complete v-model="srf.srflxdh" read-only />
            </p>
            
            <!-- <p>共有方式为
            <ht-radio-group v-model="srf.srfgyfs" :items=" ['单独所有', '按份共有', '共同共有']" read-only />
            ，按份共有份额为
            <ht-auto-complete v-model="srf.srfqlfe" read-only /></p> -->
            <span v-for="(srfdlr,dlrIndex) in srf.srfdlr" :key="'dlr'+dlrIndex" >
                <p>
                    <ht-radio-group :items="['委托代理人', '法定代理人']" v-model="srfdlr.dlrlb" read-only />
                    ：
                    <ht-auto-complete v-model="srfdlr.dlrqch" read-only />
                </p>
				<p>国籍/户籍所在地：
				    <ht-auto-complete v-model="srfdlr.dlrgjhjszd" read-only />
				</p>
                <!--  证件类型     -->
                <p>证件类型：
                    <ht-radio-group-input v-model="srfdlr.dlrzjlb" :items="['身份证', '护照', '企业统一社会信用代码']" read-only />
					<!-- <ht-auto-complete v-model="srfdlr.dlrzjlb" read-only /> -->
                </p>
                <p>证号：
                    <ht-auto-complete v-model="srfdlr.dlrzjhm" read-only />
                </p>
				<p>出生日期：
				    <ht-auto-complete v-model="srf.dlrcsrq" read-only />
				</p>
				<p>性别：
				    <ht-auto-complete v-model="srf.dlrfxb" read-only />
				</p>
                <p>通讯地址：
                    <ht-auto-complete v-model="srfdlr.dlrlxdz" read-only />
                </p>
                <p>邮政编码：
                    <ht-auto-complete v-model="srfdlr.dlryzbm" read-only/>
                </p>
				<p>联系电话：
				    <ht-auto-complete v-model="srfdlr.dlrlxdh" read-only />
				</p>
            </span>
        </span>
    </div>
</template>

<script>
    import HtRadioGroup from '../components/HtRadioGroup'
    // import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'

    export default {
        name: "chapter1",
        // components: {HtRadioGroup, HtRadioGroupInput,HtAutoComplete},
		components: {HtRadioGroup, HtAutoComplete},
        props: {
            value: Object,
            ywInfo: Object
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
            }
        },
        methods: {}

    }
</script>
