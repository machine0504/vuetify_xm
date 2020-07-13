<template>
    <div>
        <span v-for="(srf,index) in ywInfo.srf"
              :key="'srf'+index">
            <p class="mt-10">抵押权人：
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
        <span v-for="(zwr,index) in ywInfo.zwr"
              :key="'zwr'+index">
            <p class="mt-10">债务人：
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

        <p class="mt-6 mb-6"> 债务人与抵押权人于
            <ht-date-picker v-model="htnr.qdsj"></ht-date-picker>
            签订了《借款合同》（下称主合同），为保障抵押权人在主合同项下享有的债权得以实现，抵押人自愿以其有权处分的房地产作为抵押物为债务人履行主合同向抵押权人作抵押但保。各方经协商一致，订立本抵押合同。
        </p>

        <h3>第一条 主合同</h3>
        <p> 借款合同号为
            <ht-auto-complete v-model="htnr.t1d1" />
            ，贷款金额为
            <ht-auto-complete v-model="htnr.t1d2"
                              number
                              sm />
            元（大写：
            <ht-money-uppercase :value="htnr.t1d2" />
            ），贷款期限为
            <ht-auto-complete v-model="htnr.t1d3"
                              number
                              ssm />
            个月，自
            <ht-date-picker v-model="htnr.t1d4" />
            至
            <ht-date-picker v-model="htnr.t1d5" />
        </p>

        <h3>第二条 抵押物</h3>
        <span v-for="(h,index) in ywInfo.h" :key="'h-'+index">
        <p> 抵押人用作抵押的抵押物坐落为
            <ht-auto-complete v-model="h.zl"
                              read-only />
            ，建筑面积为
            <ht-auto-complete v-model="h.jzmj"
                              read-only />
            平方米，规划用途为
            <ht-auto-complete v-model="h.ghyt"
                              read-only />
            ，建筑结构为
            <ht-auto-complete v-model="h.jzjg"
                              read-only />
            ，不动产单元号为
            <ht-auto-complete v-model="h.bdcdyh"
                              read-only />
            。
        </p>
       </span>

        <h3>第三条 担保范围</h3>
        <p> 抵押担保范围具体包括：借款合同及本合同项下借款本金、利息（含复利及罚息）、违约金、损害赔偿金及抵押权人实现债权的费用等。抵押权人实现债权的费用包括但不限于诉讼费、财产保全费、申请执行费、律师费、办案费用、公告费、评估费及拍卖费用等。 </p>

        <h3>第四条 担保期间</h3>
        <p> 抵押权与主合同项下债务人债务同时存在；债务消灭后，抵押权才消灭。 </p>

        <h3>第五条 抵押物的占有</h3>
        <p> 1、 抵押财产由抵押人占有和保管，但抵押物的权利凭证应由抵押权人保管。抵押人同意随时接受抵押权人对抵押物的检查。 </p>
        <p> 2、 抵押人应妥善保管抵押物，采取有效措施保障抵押物的安全完整，如抵押物需要维修，抵押人应及时进行并自行承担维修费用。 </p>

        <h3>第六条 抵押登记</h3>
        <p> 1、 抵押人将抵押物权利凭证移交抵押权人之前应当按照抵押权人要求的险别投足额保险，抵押权人另有要求的除外。 </p>
        <p> 2、 抵押物需要保险的，本合同有效期内，抵押人保证保险的连续性。如抵押人中断保险，抵押权人有权代为续保，并由抵押人承担保险费用。抵押人对抵押权人因保险中断而蒙受的一切损失承担赔偿责任。 </p>
        <p> 3、 抵押权人为抵押物保险的第一受益人。 </p>

        <h3>第七条 抵押登记</h3>
        <p>1、 抵押人将抵押物权利凭证移交抵押权人之前应当按照抵押权人要求的险别投足额保险，抵押权人另有要求的除外。 </p>
        <p>2、 抵押人办理抵押财产登记手续后，应将有关登记文件送交抵押权人。</p>

        <h3>第八条 费用</h3>
        <p>与本合同及本合同项下抵押财产有关的一切费用，均由抵押人承担。</p>

        <h3>第九条 抵押权的实现</h3>
        <p>债务人无论何种原因未按合同约定履行到期应付债务（包括因债务人违约或抵押人违约而由抵押权人宣布提前到期的债务），抵押人均在此不可撤销地授权抵押权人有权直接处分抵押物，并以所得款项偿还债务。</p>
        <p>抵押人承诺：当抵押权人就债务人提供的抵押物放弃担保物权、担保物权顺位或者变更该担保物权时，抵押人承诺仍以其提供的抵押物就抵押权人在主合同项下全部债权承担担保责任。</p>

        <h3>第十条 声明与保证</h3>
        <p>（一） 抵押人声明：</p>
        <p>1、 抵押人向抵押权人提供的所有文件、资料和凭证等均是准确真实的，如有虚假，一切责任由抵押人承担。</p>
        <p>2、 抵押人对抵押物拥有完成的所有权，如抵押物为共有财产，则共有人已书面同意以抵押物为主合同项下债务提供担保。因抵押物权利存在争议所导致的一切法律责任均由抵押人承担。</p>
        <p>3、 本合同生效前抵押物上未设定任何租赁、抵押或其他权利限制，抵押物流通不存在任何法律上或契约上的障碍。</p>
        <p>4、 抵押物不存在为抵押权人所不知的质量瑕疵。如抵押物存在隐藏的质量瑕疵，致使抵押权人债权未完全受清偿的，一切后果与责任由抵押人承担。</p>
        <p>5、 抵押人承诺，当债务人未依约履行本合同项下债务时，无论其他担保是否有效，抵押人均无条件的承担担保责任。</p>
        <p>（二） 抵押人保证：</p>
        <p>1、 抵押人在承担担保责任后，在不影响抵押权人实现债权的前提下，有权向债务人追偿款项。如债务人同时面临抵押权人在主合同项下任何支付要求和抵押人的追偿时，抵押人同意债务人优先偿付其对抵押权人的债务。</p>
        <p>2、 如果债务人与抵押人已经或将要就本合同项下的担保义务签订反担保合同，则该反担保合同不得在法律上或事实上损害抵押权人在主合同及本合同项下的任何权利。</p>
        <p>3、 如因为自然灾害、意外事件、侵权行为及其他原因导致抵押物灭失或财产价值明显减少，抵押人应立即书面通知抵押权人，并采取一切措施防止损失进一步扩大。</p>
        <p>4、 本合同担保的债务清偿完毕前，无论何种原因致使抵押物价值减少致使不足以担保主债务的，抵押人应恢复抵押物价值或提供新的足额、有效担保。</p>
        <p>5、 本合同担保的债务清偿完毕前，抵押人保证妥善保管抵押物，未经抵押权人同意，抵押人不得出租、再抵押、质押、出售抵押物。</p>


        <h3>第十一条 违约事件</h3>
        <p>（一） 下列任一情形视为抵押人违约：</p>
        <p>1、 抵押人未履行本合同第十条中的声明与保证；</p>
        <p>2、 抵押人未履行本合同其他条款规定的义务。</p>
        <p>（二） 抵押人违约，贷款人有权采取下列一项或几项措施：</p>
        <p> 1、 限期要求抵押人纠正违约；</p>
        <p> 2、 要求抵押人提供新的足额有效担保；</p>
        <p> 3、 直接处分抵押物并以所得价款优先受偿；</p>
        <p> 4、 要求抵押人赔偿损失；</p>
        <p> 5、 宣布主合同项下债务人债务提前到期；</p>
        <p> 6、 要求抵押人支付总额不超过主债务余额10%的违约金。</p>

        <h3>第十二条 独立担保</h3>
        <p>本合同所设的抵押担保具有独立性，不论何种情况，本合同不因主合同无效、被撤销或变更而无效。</p>
        <p>抵押人保证债务人履行主合同规定的各项义务，债务人违约与否，均不影响抵押人履行本合同项下担保义务。</p>


        <h3>第十三条 争议解决</h3>
        <p>本合同履行中发生争议，各方可协商解决，也可按以下第
            <ht-select v-model="htnr.t13d1"
                       :history.sync="history.t13d1"
                       :items="['1','2']"
                       ssm />
            种方式解决：
        </p>
        <p>（1）诉讼。由抵押权人所在地人民法院管辖。</p>
        <p>（2）仲裁。提交
            <ht-auto-complete v-model="htnr.t13d2"
                              :history.sync="history.t13d2" />
            按其仲裁规则进行仲裁。
        </p>
        <p>在诉讼或者仲裁期间，本合同不涉及争议的条款仍须履行。</p>


        <h3>第十四条 通知</h3>
        <p>住所、通信地址、联系电话等发生变动时，应及时书面通知抵押权人。否则，当抵押人联系障碍时，抵押权人以本合同抵押人的地址发出特快专递邮件三日后，即视为送达。</p>

        <h3>第十五条 通知</h3>
        <p>1、 本合同自签订之日起生效。</p>
        <p>2、 本合同一式
            <ht-auto-complete v-model="htnr.t13d2"
                              :history.sync="history.t13d2"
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
