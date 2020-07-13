<template>
    <div>
         <span v-for="(zrf,index) in ywInfo.zrf"
               :key="'zrf'+index">
             <p>出租方：<ht-auto-complete v-model="zrf.zrfqch"
                                      read-only />（以下简称甲方）：</p>
            <p>证件类型：
                <ht-auto-complete v-model="zrf.zrfzjlb"
                                  read-only />
            </p>
             <p>证件号码：
                 <ht-auto-complete v-model="zrf.zrfzjhm"
                                   read-only />
             </p>
             <p>地&nbsp;&nbsp;址：
                <ht-auto-complete v-model="zrf.zrflxdz"
                                  lg
                                  read-only />

            </p>
             <p>
              电&nbsp;&nbsp;话：
                <ht-auto-complete v-model="zrf.zrflxdh"
                                  read-only />
             </p>

           <span v-for="(zrfdlr,index) in zrf.zrfdlr"
                 :key="'zrfdlr-'+ index">

               <p>授权代理人：
                <ht-auto-complete v-model="zrfdlr.dlrqch"
                                  read-only />
                </p>
                 <p>证件类型：
                    <ht-auto-complete v-model="zrfdlr.dlrzjlb"
                                      read-only />
                </p>
                 <p>证件号码：
                     <ht-auto-complete v-model="zrfdlr.dlrzjhm"
                                       read-only />
                 </p>
                <p>地&nbsp;&nbsp;址：
                    <ht-auto-complete v-model="zrfdlr.dlrlxdz"
                                      lg
                                      read-only />
                </p>
                 <p>
                  电&nbsp;&nbsp;话：
                    <ht-auto-complete v-model="zrfdlr.dlrlxdh"
                                      read-only />
                 </p>

            </span>

         </span>
        <span v-for="(srf,index) in ywInfo.srf"
              :key="'srf'+index" >
           <p class="mt-10">承租方：<ht-auto-complete v-model="srf.srfqch"
                                     read-only />（以下简称甲方）：</p>
            <p>证件类型：
                <ht-auto-complete v-model="srf.srfzjlb"
                                  read-only />
            </p>
             <p>证件号码：
                 <ht-auto-complete v-model="srf.srfzjhm"
                                   read-only />
             </p>
             <p>地&nbsp;&nbsp;址：
                <ht-auto-complete v-model="srf.srflxdz"
                                  lg
                                  read-only />

            </p>
             <p>
              电&nbsp;&nbsp;话：
                <ht-auto-complete v-model="srf.srflxdh"
                                  read-only />
             </p>
            <span v-for="(srfdlr,index) in srf.srfdlr"
                  :key="'srfdlr-'+ index">

               <p>授权代理人：
                <ht-auto-complete v-model="srfdlr.dlrqch"
                                  read-only />
                </p>
                 <p>证件类型：
                    <ht-auto-complete v-model="srfdlr.dlrzjlb"
                                      read-only />
                </p>
                 <p>证件号码：
                     <ht-auto-complete v-model="srfdlr.dlrzjhm"
                                       read-only />
                 </p>
                <p>地&nbsp;&nbsp;址：
                    <ht-auto-complete v-model="srfdlr.dlrlxdz"
                                      lg
                                      read-only />
                </p>
                 <p>
                  电&nbsp;&nbsp;话：
                    <ht-auto-complete v-model="srfdlr.dlrlxdh"
                                      read-only />
                 </p>

            </span>



        </span>

        <p class="mt-6 mb-6">
            根据《中华人民共和国合同法》、《中华人民共和国城市房地产管理法》及其他有关法律、法规规定，在平等、自愿、协商一致的基础上，甲、乙双方就下列房屋的租赁达成如下协议：</p>

        <h3>第一条 房屋基本情况</h3>
        <!--   t2p1      -->
        <span v-for="(h,index) in ywInfo.h"
              :key="'h'+index">
            <p>甲方房屋（以下简称该房屋）坐落于
                <ht-auto-complete xxl
                                  v-model="h.zl"
                                  read-only />
                ；位于第
                <ht-auto-complete v-model="h.qcs"
                                  ssm
                                  read-only />
                层，房屋结构为
                <ht-auto-complete v-model="h.jzjg"
                                  md
                                  read-only />
                ，建筑面积
                <ht-auto-complete v-model="h.jzmj"
                                  sm
                                  read-only />
                平方米（其中实际建筑面积
                <ht-auto-complete v-model="h.tnjzmj"
                                  sm
                                  read-only />
                平方米，公共部位与公用房屋分摊建筑面积
                <ht-auto-complete v-model="h.ftjzmj"
                                  sm
                                  read-only />
                平方米）；
            </p>
        </span>
        <p>该房屋的土地使用权以
            <ht-radio-group v-model="htnr.t1d8"
                            :history.sync="history.t1d8"
                            :items="['出让','划拨']" />
            方式取得；该房屋平面图见本合同附件一，该房屋附着设施见附件二；房屋权属证件名称为
            <ht-auto-complete xxl
                              :history.sync="history.t1d9"
                              v-model="htnr.t1d9" />
            ，证号为
            <ht-auto-complete xxl
                              v-model="htnr.t1d10"
                              :history.sync="history.t1d10"
                              accent />
            。
        </p>


        <h3>第二条 房屋用途</h3>
        <p>该房屋用途为
            <ht-auto-complete xxl
                              :history.sync="history.t2d1"
                              v-model="htnr.t2d1" />
            。 除双方另有约定外，乙方不得任改变房屋用途。
        </p>


        <h3>第三条 租赁期限</h3>
        <!--t3p1-->
        <p>租赁期限自
            <ht-date-picker v-model="htnr.qsrq"
                            accent />
            至
            <ht-date-picker v-model="htnr.jsrq"
                            accent />
            止。
        </p>


        <h3>第四条 租金 </h3>
        <p>该房屋租金为
            <ht-select :items="['人民币']"
                       v-model="htnr.t4d1"
                       :history.sync="history.t4d1" />
            （币种）
            <ht-auto-complete v-model="htnr.t4d2"
                              accent
                              ssm
                              number />
            元（大写
            <ht-money-uppercase :value="htnr.t4d2" />
            ）。 租赁期间，如遇市场变化，双方可协商调整租金；除此之外，出租方不得以任何理由任意调整租金。
        </p>


        <h3>第五条 付款方式</h3>
        <p>乙方应于本合同生效之日向甲方支付定金
            <ht-select :items="['人民币']"
                       :history.sync="history.t5d1"
                       v-model="htnr.t5d1" />
            （币种）
            <ht-auto-complete v-model="htnr.t5d2"
                              :history.sync="history.t5d2"
                              number
                              sm />
            元（大写
            <ht-money-uppercase :value="htnr.t5d2" />
            ）。租金按
            <ht-radio-group :items="['月','季','年']"
                            :history.sync="history.t5d3"
                            v-model="htnr.t5d3" />
            结算，由乙方于每
            <ht-radio-group :items="['月','季','年']"
                            :history.sync="history.t5d4"
                            v-model="htnr.t5d4" />
            的第
            <ht-auto-complete v-model="htnr.t5d5"
                              :history.sync="history.t5d5"
                              number
                              ssm />
            个月的
            <ht-auto-complete v-model="htnr.t5d6"
                              :history.sync="history.t5d6"
                              number
                              ssm />
            日交付给甲方。
        </p>

        <h3>第六条 交付房屋期限</h3>
        <p>甲方于本合同生效之日起
            <ht-auto-complete v-model="htnr.t6d1"
                              :history.sync="history.t6d1"
                              number
                              ssm />
            日内，将该房屋交付给乙方。
        </p>

        <h3>第七条 甲方对产权的承诺</h3>
        <p>甲方保证在出租该房屋没有产权纠纷；除补充协议另有约定外，有关按揭、抵押债务、税项及租金等，甲方均在出租该房屋前办妥。出租后如有上述未清事项，由甲方承担全部责任，由此给乙方造成经济损失的，由甲方负责赔偿。</p>


        <h3>第八条 维修养护责任</h3>
        <p>租赁期间，甲方对房屋及其附着设施每隔
            <ht-auto-complete v-model="htnr.t8d1"
                              :history.sync="history.t8d1"
                              ssm
                              number />
            <ht-radio-group :items="['月','年']"
                            :history.sync="history.t8d2"
                            v-model="htnr.t8d2" />
            检查、修缮一次，乙方应予积极协助，不得阻挠施工。正常的房屋大修理费用由甲方承担；日常的房屋维修由甲方承担。因乙方管理使用不善造成房屋及其相连设备的损失和维修费用，由乙方承担责任并赔偿损失。租赁期间，防火安全、门前三包、综合治理及安全、保卫等工作，乙方应执行当地有关部门规定并承担全部责任和服从甲方监督检查。
        </p>

        <h3>第九条 关于装修和改变房屋结构的约定</h3>
        <p>乙方不得随意损坏房屋设施，如需改变房屋的内部结构和装修或设置对房屋结构影响的设备，需先征得甲方书面同意，投资由乙方自理。退租时，除另有约定外，甲方有权要求乙方按原状恢复或向甲方交纳恢复工程所需费用。</p>

        <h3>第十条 关于房屋租赁期间的有关费用</h3>
        <p>在房屋租赁期间，以下费用由乙方支付，并由乙方承担延期付款的违约责任：</p>
        <p>1．水、电费；</p>
        <p>2．煤气费； </p>
        <p>3．电话费；</p>
        <p>4．物业管理费；</p>
        <p>5．
            <ht-auto-complete v-model="htnr.t10d1"
                              :history.sync="history.t10d1" />
        </p>
        <p>6．
            <ht-auto-complete v-model="htnr.t10d2"
                              :history.sync="history.t10d2" />
        </p>
        <p>在租赁期，如果发生政府有关部门征收本合同未列出项目但与使用该房屋有关的费用，均由乙方支付。</p>


        <h3>第十一条 租赁期满</h3>
        <p>租赁期满后，本合同即终止，届时乙方须将房屋退还甲方。如乙方要求继续租赁，则须提前
            <ht-auto-complete v-model="htnr.t11d1"
                              :history.sync="history.t11d1"
                              ssm
                              number />
            个月书面向甲方提出，甲方在合同期满前
            <ht-auto-complete v-model="htnr.t11d2"
                              :history.sync="history.t11d2"
                              ssm
                              number />
            个月内向乙方正式书面答复，如同意继续租赁，则续签租赁合同。
        </p>

        <h3>第十二条 因乙方责任终止合同的约定</h3>
        <p>乙方有下列情形之一的，甲方可终止合同并收回房屋，造成甲方损失，由乙方负责赔偿：</p>
        <p>1．擅自将承租的房屋转租的；</p>
        <p>2．擅自将承租的房屋转让、转借他人或擅自调换使用的；</p>
        <p>3．擅自拆改承租房屋结构或改变承租房屋用途的；</p>
        <p>4．拖欠租金累计达
            <ht-auto-complete v-model="htnr.t12d1"
                              :history.sync="history.t12d1"
                              ssm
                              number />
            个月；
        </p>
        <p>5．利用承租房屋进行违法活动的；</p>
        <p>6．故意损坏承租房屋的；</p>
        <p>7．
            <ht-auto-complete v-model="htnr.t12d2"
                              :history.sync="history.t12d2" />
            。
        </p>


        <h3>第十三条 提前终止合同</h3>
        <p>租赁期间，任何一方提出终止合同，需提前
            <ht-auto-complete v-model="htnr.t13d1"
                              :history.sync="history.t13d1"
                              number
                              ssm />
            月书面通知对方，经双方协商后签订终止合同书，在终止合同书签订前，本合同仍有效。如因国家建设、不可抗力因素或出现本合同第十条规定的情形，甲方必须终止合同时，一般应提前
            <ht-auto-complete v-model="htnr.t13d2"
                              :history.sync="history.t13d2"
                              number
                              ssm />
            个月书面通知乙方。乙方的经济损失甲方不予补偿。
        </p>

        <h3>第十四条 违约责任</h3>
        <p>租赁期间双方必须信守合同，任何一方违反本合同的规定，按年度须向对方交纳年度租金的
            <ht-auto-complete v-model="htnr.t14d1"
                              :history.sync="history.t14d1"
                              number
                              ssm />
            %作为违约金。乙方逾期未交付租金的，每逾期一日，甲方有权按月租金的
            <ht-auto-complete v-model="htnr.t14d2"
                              :history.sync="history.t14d2"
                              number
                              ssm />
            %向乙方加收滞纳金。
        </p>

        <h3>第十五条 不可抗力</h3>
        <p>因不可抗力原因导致该房屋毁损和造成损失的，双方互不承担责任。</p>

        <h3>第十六条 其它</h3>
        <p>本合同未尽事宜，由甲、乙双方另行议定，并签定补充协议。补充协议与本合同不一致的，以补充协议为准。</p>

        <h3>第十七条 合同效力</h3>
        <p>本合同之附件均为本合同不可分割之一部分。本合同及其附件内空格部分填写的文字与印刷文字具有同等效力。本合同及其附件和补充协议中未规定的事项，均遵照中华人民共和国有关法律、法规执行。</p>

        <h3>第十八条 争议的解决</h3>
        <p>本合同在履行中发生争议，由甲、乙双方协商解决。协商不成时，甲、乙双方同意提交中国国际经济贸易仲裁委员会深圳分会仲裁，仲裁裁决是终局的，对双方均有约束力。</p>

        <h3>第十九条 合同份数</h3>
        <p>本合同连同附件一式
            <ht-auto-complete v-model="htnr.t19d1"
                              :history.sync="history.t19d1"
                              number
                              ssm />
            份，甲、乙双方各执一份，
            <ht-auto-complete v-model="htnr.t19d2"
                              :history.sync="history.t19d2" />
            持
            <ht-auto-complete v-model="htnr.t19d3"
                              :history.sync="history.t19d3"
                              number
                              ssm />
            份，均具有同等效力。
        </p>


    </div>
</template>

<script>
    import HtMoneyUppercase from '../components/HtMoneyUppercase'
    import HtRadioGroup from '../components/HtRadioGroup'
    import HtDatePicker from '../components/HtDatePicker'
    import HtSelect from '../components/HtSelect'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'


    export default {
        name: "htContent",
        components: {HtAutoComplete, HtRadioGroup, HtSelect, HtDatePicker, HtMoneyUppercase},
        props: {
            value: Object,
            ywInfo: Object,
            ycnr: Object,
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
        mounted() {
            this.htnr = {...this.htnr}
        }

    }
</script>
