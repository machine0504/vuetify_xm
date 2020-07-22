<template>
    <div>
        <span v-for="(srf,index) in ywInfo.srf"
              :key="'srf'+index">
            <p class="mt-10">贷款人：
                <ht-auto-complete v-model="srf.srfqch"
                                  read-only />
            </p>
             <p>证件类别：
                 <ht-auto-complete v-model="srf.srfzjlb"
                                   read-only />
             </p>
                <p>证件号码：
                 <ht-auto-complete v-model="srf.srfzjhm"
                                   read-only />
             </p>
            <p>联系地址：
                <ht-auto-complete v-model="srf.srflxdz"
                                  lg
                                  read-only />
            </p>
            <p>联系电话：
                <ht-auto-complete v-model="srf.srflxdh"
                                  read-only />
            </p>
            <span v-for="(dlr,index) in srf.srfdlr"
                  :key="'srfdlr'+index">
                 <p>法人代表：
                    <ht-auto-complete v-model="dlr.dlrqch"
                                      read-only />
                </p>
                 <p>联系电话：
                     <ht-auto-complete v-model="dlr.dlrlxdh"
                                       read-only />
                 </p>
            </span>

        </span>

        <span v-for="(zwr,index) in ywInfo.zwr"
              :key="'zwr'+index">
            <p class="mt-10">借款人：
                <ht-auto-complete v-model="zwr.zwrqch"
                                  read-only />
            </p>
             <p>证件类别：
                 <ht-auto-complete v-model="zwr.zwrzjlb"
                                   read-only />
             </p>
                <p>证件号码：
                 <ht-auto-complete v-model="zwr.zwrzjhm"
                                   read-only />
             </p>
            <p>联系地址：
                <ht-auto-complete v-model="zwr.zwrlxdz"
                                  lg
                                  read-only />
            </p>
            <p>联系电话：
                <ht-auto-complete v-model="zwr.zwrlxdh"
                                  read-only />
            </p>
            <span v-for="(dlr,index) in zwr.zwrdlr"
                  :key="'zwrdlr'+index">
                 <p>法人代表：
                    <ht-auto-complete v-model="dlr.dlrqch"
                                      read-only />
                </p>
                 <p>联系电话：
                     <ht-auto-complete v-model="dlr.dlrlxdh"
                                       read-only />
                 </p>
            </span>
        </span>
        <span v-for="(zrf,index) in ywInfo.zrf"
              :key="'zrf'+index">
            <p class="mt-10">抵押人：
                <ht-auto-complete v-model="zrf.zrfqch"
                                  read-only />
            </p>
             <p>证件类别：
                 <ht-auto-complete v-model="zrf.zrfzjlb"
                                   read-only />
             </p>
                <p>证件号码：
                 <ht-auto-complete v-model="zrf.zrfzjhm"
                                   read-only />
             </p>
            <p>联系地址：
                <ht-auto-complete v-model="zrf.zrflxdz"
                                  lg
                                  read-only />
            </p>
            <p>联系电话：
                <ht-auto-complete v-model="zrf.zrflxdh"
                                  read-only />
            </p>
            <span v-for="(dlr,index) in zrf.zrfdlr"
                  :key="'zrfdlr'+index">
                 <p>法人代表：
                    <ht-auto-complete v-model="dlr.dlrqch"
                                      read-only />
                </p>
                 <p>联系电话：
                     <ht-auto-complete v-model="dlr.dlrlxdh"
                                       read-only />
                 </p>
            </span>

        </span>

        <p class="mt-6 mb-6"> 经合同各方自愿平等协商，签订本合同，共同遵守以下条款： </p>


        <p> 第一条 借款人因
            <ht-auto-complete v-model="htnr.t1d1"
                              :history.sync="history.t1d1"
                              xxl />
            ，特向贷款人申请借款。
        </p>
        <span v-for="(h,index) in ywInfo.h"
              :key="'h-'+index">
            <p>抵押人自愿以其有权处分的房屋坐落为
                <ht-auto-complete v-model="h.zl"
                                  read-only
                                  xxl />
                ,建筑面积为
                <ht-auto-complete v-model="h.jzmj"
                                  read-only
                                  sm />
                平方米，不动产单元号为
                <ht-auto-complete v-model="h.bdcdyh"
                                  read-only />

            </p>
        </span>
        <p> 做为贷款抵押物抵押给贷款人，抵押物评估现值为共计人民币
            <ht-auto-complete v-model="ywInfo.pgjg"
                              sm
                              number read-only/>
            元(大写
            <ht-money-uppercase :value="ywInfo.pgjg" />
            ) 。
        </p>

        <p>第二条 贷款人同意贷给借款人个人住房贷款，金额为人民币
            <ht-auto-complete v-model="ywInfo.cjjg"
                               number read-only/>
            (大写
            <ht-money-uppercase :value="ywInfo.cjjg" />
            )，本项贷款用于
            <ht-auto-complete v-model="htnr.t2d2"
                              :history.sync="history.t2d2" />
            ，贷款利率为月利率
            <ht-auto-complete v-model="htnr.t2d3"
                              :history.sync="history.t2d3"
                              ssm
                              number />
            ‰(如遇国家利率调整或借款人未按时向贷款人付息时，按中国人民银行有关规定办理)，借款期限由
            <ht-date-picker v-model="ywInfo.qlqsrq"
                            zh read-only/>
            起至
            <ht-date-picker v-model="ywInfo.qljsrq"
                            zh read-only/>
            止。
        </p>

        <p>第三条 本合同项下的贷款本金及利息，借款人以按月付款的方式进行还本付息。每月还款金额的计算公式：</p>
        <p>一、等额偿还法：</p>
        <p>每月还款本息额=(贷款本金总额×月利率×(1+月利率)(上标)还款月数)/(( 1+月利率)(上标)还款月数-1)</p>
        <p>二、递减偿还法：</p>
        <p>每月还款本息额=贷款本金/贷款月数+(贷款本金-已归还贷款本金)×月利率</p>
        <p>本合同项下贷款本息采用
            <ht-select v-model="htnr.t3d1"
                       :history.sync="history.t3d1"
                       :items="['等额偿还法','递减偿还法']" lg/>
            偿还。首期还款日为
            <ht-date-picker v-model="htnr.t3d2"
                            zh />
            ，首期还款金额为
            <ht-auto-complete v-model="htnr.t3d4"
                              sm
                              number />
            元，剩余款项分
            <ht-auto-complete v-model="htnr.t3d5"
                              :history.sync="history.t3d5"
                              ssm
                              number />
            月偿还(具体还款日期及金额详见还款计划表)
        </p>

        <p>第四条 抵押担保的范围包括主债权及利息、违约金、损害赔偿金和实现抵押权的费用。</p>
        <p>第五条 借款人授权贷款人把本合同项下的借款用转账方式划转到售房单位在银行开立的账户。</p>
        <p>第六条 在借款期内，借款人须在贷款人处开设的存款账户上存有不少于两个月还款的款项，借款人不可撤销地授权贷款人在该账户扣收本合同项下的有关欠款。</p>

        <p>第七条 借款人应按本合同订立的还款计划按期足额归还贷款本息。如需延期还款，借款人必须在还款日前 5天提出延期申请，经贷款人同意后，办理延期还款手续，贷款人按本合同第二条订立的贷款利率收取利息。贷款人不同意延期还款或借款人不提出延期申请的，贷款逾期后，贷款人按规定计收逾期利息。借款人申请延期的次数不超过
            <ht-auto-complete v-model="htnr.t7d1"
                              :history.sync="history.t7d1"
                              ssm
                              number />
            次，且每次延期的期限不超过
            <ht-auto-complete v-model="htnr.t7d2"
                              :history.sync="history.t7d2"
                              ssm
                              number />
            个月。
        </p>
        <p>借款人可以提前归还全部贷款，但必须提前
            <ht-auto-complete v-model="htnr.t7d3"
                              :history.sync="history.t7d3"
                              ssm
                              number />
            天书面通知贷款人，已计收的`贷款利息不再调整。
        </p>

        <p>第八条 借款人提出延期申请，经贷款人审查同意，办理延期还款手续后，抵押人自愿继续承担担保责任。</p>
        <p>第九条 抵押物清单所列的抵押财产在抵押期间由抵押人使用、保管并负责保养、保全，保持抵押物的完好无损，其费用开支由抵押人承担。贷款人有权随时对抵押人保管和使用的抵押物进行监督检查。</p>
        <p>第十条 在合同有效期内，抵押物必须办理财产保险，财产保险单交贷款人保存。在抵押期间抵押物保险到期，抵押人应负责续保，抵押人未续保的，贷款人有权代其续保，费用由抵押人承担。</p>
        <p>第十一条 抵押期间，抵押物发生毁损，抵押人应立即通知贷款人，发生保险责任内的损失，抵押人必须以保险理赔款偿还所承担的债权，或存入贷款人指定的账户，在理赔款不足以归还相应贷款本息时，由抵押人负责弥补或由借款人另行提供担保。发生保险责任范围以外的毁损，由抵押人负全部责任。</p>
        <p>第十二条 在抵押期间，发生抵押物价值减少，贷款人有权要求抵押人恢复抵押物的价值或提供与减少的价值相等的担保。</p>
        <p>第十三条 抵押期间，未经贷款人同意，抵押人不得赠与、迁移、出租、转让、再抵押或以其他任何方式处分本合同项下抵押物。</p>
        <p>第十四条 抵押期间，经贷款人同意，抵押人转让抵押物所得的价款应优先用于向贷款人提前清偿所担保的债权。</p>
        <p>第十五条 抵押物的保险、鉴定、登记、保管、评估等费用由借款人承担。</p>
        <p>第十六条 发生下列情况之一的，贷款人有权依法处分抵押物：</p>
        <p>一、借款人不按合同约定的还款计划归还贷款本息;</p>
        <p>二、在借款期内借款人死亡、失踪或丧失民事行为能力后无继承人或遗赠人;</p>
        <p>三、借款人的继承人或遗赠人拒绝履行偿还贷款本息的义务。</p>
        <p>第十七条 贷款人依法处分抵押物，所得价款除支付处分抵押物所需的费用外，优先用于清偿贷款人贷款本息及逾期利息等。以抵押物清偿债务，以实际处理的价款为准，如有余款，贷款人将其退还抵押人，如不足，贷款人对借款人和抵押人有追索权。</p>
        <p>第十八条 抵押人按本合同约定还清贷款人一切款项，并履行合同全部条款后，贷款人应将其占管的抵押物的权利证书及有关资料退还给抵押人，并到抵押物登记机关办理登记注销手续。</p>
        <p>第十九条 本合同有效期内，借款人或抵押人变更住所、法定名称的，应在变更后7天内通知贷款人，否则，贷款人以原法定名称向原住所发送的有关文件视同送达。</p>
        <p>第二十条 其他需要明确的事项。</p>
        <p>第二十一条 本合同发生纠纷，由贷款人所在地人民法院进行诉讼管辖。</p>
        <p>第二十二条 本合同自依法设定抵押之日起生效。</p>

        <p>第二十三条 本合同一式
            <ht-auto-complete v-model="htnr.t23d2"
                              :history.sync="history.t23d2"
                              number
                              ssm />
            份，立约方各执一份，提交抵押财产登记管理机关一份，各份均有同等法律效力。
        </p>
        <p class="mt-12"></p>

    </div>
</template>

<script>
    import HtMoneyUppercase from '../components/HtMoneyUppercase'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtSelect from '@/pages/ctt/ht/components/HtSelect'
    import HtDatePicker from '@/pages/ctt/ht/components/HtDatePicker'

    export default {
        name: "htContent",
        components: {HtSelect, HtAutoComplete, HtMoneyUppercase, HtDatePicker},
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
        mounted() {
            this.htnr = {...this.htnr}
        }

    }
</script>
