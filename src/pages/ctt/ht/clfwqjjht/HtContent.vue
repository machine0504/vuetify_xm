<template>
    <div>
         <span v-for="(zrf,index) in ywInfo.zrf"
               :key="'zrf'+index">
            <p>甲方(卖方)：
                <ht-auto-complete v-model="zrf.zrfqch"
                                  read-only />
            </p>
             <p>【身份证】：
                 <ht-auto-complete v-model="zrf.zrfzjhm"
                                   read-only />
             </p>
              <span v-for="(dlr,index) in zrf.zrfdlr"
                    :key="'zrfdlr'+index">
                 <p>【代理人】：
                    <ht-auto-complete v-model="dlr.dlrqch"
                                      read-only />
                </p>
                 <p>【身份证】：
                     <ht-auto-complete v-model="dlr.dlrzjhm"
                                       read-only />
                 </p>
            </span>
             <p>【共有人】：
                <ht-auto-complete v-model="zrf.zrfgyrqch"
                                  read-only />
            </p>
             <p>【身份证】：
                 <ht-auto-complete v-model="zrf.zrfgyrzjhm"
                                   read-only />
             </p>
            <p>联系电话：
                <ht-auto-complete v-model="zrf.zrflxdh"
                                  read-only />
            </p>
         </span>
        <span v-for="(srf,index) in ywInfo.srf"
              :key="'srf'+index">
            <p class="mt-10">乙方(买方)：
                <ht-auto-complete v-model="srf.srfqch"
                                  read-only />
            </p>
             <p>【身份证】：
                 <ht-auto-complete v-model="srf.srfzjhm"
                                   read-only />
             </p>
            <span v-for="(dlr,index) in srf.srfdlr"
                  :key="'srfdlr'+index">
                 <p>【代理人】：
                    <ht-auto-complete v-model="dlr.dlrqch"
                                      read-only />
                </p>
                 <p>【身份证】：
                     <ht-auto-complete v-model="dlr.dlrzjhm"
                                       read-only />
                 </p>
            </span>
            <p>【共有人】：
                <ht-auto-complete v-model="srf.srfgyrqch"
                                  read-only />
            </p>
             <p>【身份证】：
                 <ht-auto-complete v-model="srf.srfgyrzjhm"
                                   read-only />
             </p>
            <p>联系电话：
                <ht-auto-complete v-model="srf.srflxdh"
                                  read-only />
            </p>

        </span>
        <p class="mt-10"> 丙方（经纪机构）：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjgqch"
                              read-only />
        </p>
        <p> 【法定代表人】：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjgfrdb"
                              read-only />
        </p>
        <p> 【地址】：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjglxdz"
                              read-only />
        </p>
        <p>【经纪人】：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjgjjr"
                              read-only />
        </p>
        <p>联系电话：
            <ht-auto-complete v-model="ywInfo.jjjglxdh"
                              read-only />
        </p>

        <p class="mt-6 mb-6">
            根据《中华人民共和国合同法》、《中华人民共和国城市房地产管理法》、《房地产经纪管理办法》及其他相关法律、法规的规定，通过丙方中介甲方自愿将下列房产出售给乙方，乙方已对甲方所出售的房产做了充份了解，自愿购买。并经甲、乙、丙三方协商订立本合同如下条款，供共同遵守。
        </p>
        <h3>
            第一条 房屋基本情况
        </h3>
        <p>甲方所售房屋（以下简称该房屋）该房屋所有权证证号为:
            <ht-auto-complete v-model="ywInfo.syqzh"
                              read-only />
            共有权证号为:
            <ht-auto-complete v-model="ywInfo.gyqzh"
                              read-only />
            ,坐落为:
            <ht-auto-complete v-model="ywInfo.zl"
                              read-only />
            ,房屋建筑面积为:
            <ht-auto-complete v-model="ywInfo.jzmj"
                              read-only />
            平方米。
        </p>


        <h3>第二条 成交价格、付款方式及期限</h3>
        <p>(1)经甲乙双方协商一致，同意该房屋成交价格为人民币
            <ht-auto-complete v-model="htnr.t2d1"
                              :history.sync="history.t2d1"
                              number
                              sm />
            ：(大写
            <ht-money-uppercase v-model="htnr.t2d1" />
            )元。
        </p>
        <p>(2)甲方：</p>
        <p>开户行:
            <ht-auto-complete v-model="htnr.t2d2"
                              :history.sync="history.t2d2" />
            开户名:
            <ht-auto-complete v-model="htnr.t2d3"
                              :history.sync="history.t2d3" />
        </p>
        <p>账 号:
            <ht-auto-complete v-model="htnr.t2d4"
                              :history.sync="history.t2d4" />
        </p>
        <p>乙方：
            <ht-auto-complete v-model="htnr.t2d5"
                              :history.sync="history.t2d5" />
        </p>
        <p>开户行:
            <ht-auto-complete v-model="htnr.t2d6"
                              :history.sync="history.t2d6" />
            开户名 :
            <ht-auto-complete v-model="htnr.t2d7"
                              :history.sync="history.t2d7" />
        </p>
        <p>账 号:
            <ht-auto-complete v-model="htnr.t2d8"
                              :history.sync="history.t2d8" />
        </p>
        <p>(3)自本合同签订之日起，甲乙双方按下述第
            <ht-select v-model="htnr.t2d9"
                       :history.sync="history.t2d9"
                       :items="['1','2']"
                       ssm />
            种方式将房款存入存量房交易结算资金监管专用账户（以下简称“监管账户”）开户行：
            <ht-auto-complete v-model="htnr.t2d11"
                              :history.sync="history.t2d11" />
            户名：
            <ht-auto-complete v-model="htnr.t2d12"
                              :history.sync="history.t2d12" />
            ，帐号：
            <ht-auto-complete v-model="htnr.t2d13"
                              :history.sync="history.t2d13" />
            。资金监管不向甲、乙双方收取服务费，完成转移登记后，监管机构将及时通知银行将监管资金及活期利息一并划转。
        </p>
        <p>1、乙方于合同签订后三日内将全部房款人民币：
            <ht-auto-complete v-model="htnr.t2d14"
                              :history.sync="history.t2d14"
                              :disabled="htnr.t2d9 !== '1'" />
            (大写：
            <ht-money-uppercase v-model="htnr.t2d14" />
            ）元，存入监管账户。该房产转移登记完成后，甲方向监管机构申请划转交易监管资金。
        </p>
        <p>2、乙方于合同签订后三日内将购房首付款人民币：
            <ht-auto-complete v-model="htnr.t2d15"
                              :history.sync="history.t2d15"
                              :disabled="htnr.t2d9 !== '2'" />
            （大写
            <ht-money-uppercase v-model="htnr.t2d15" />
            ）元，存入监管帐户，委托贷款银行（公积金）将买方贷款额人民币：
            <ht-auto-complete v-model="htnr.t2d16"
                              :history.sync="history.t2d16"
                              :disabled="htnr.t2d9 !== '2'" />
            （大写：
            <ht-money-uppercase v-model="htnr.t2d16" />
            ）元,划转到监管帐户。该房产转移登记完成，甲方向监理管机构申请划转交易监管资金。注：买卖双方同意不监管贷款资金。
        </p>
        <p>贷款银行核定的贷款额度降低的，乙方应调增首付款数额，并一次性补齐，交易资金总额不变。</p>


        <h3>第三条 房屋交付</h3>
        <p>甲方在取得房款后于
            <ht-auto-complete v-model="htnr.t3d1"
                              :history.sync="history.t3d1" />
            之前结清与该房产相关的费用，交付房屋。
        </p>


        <h3>第四条 责任与义务</h3>
        <p>1、甲、乙方承诺提供的相关资料真实有效。甲方保证上述房屋没有产权纠纷，并配合乙方按规定办理相关手续。若发生与甲方有关的纠纷或债权债务等，概由甲方负责清理，并承担民事责任，由此给乙方造成的损失，由甲方负责赔偿。</p>
        <p>2、乙方应按照合同约定支付房款、办理贷款和各种交易登记手续。</p>
        <p>3、因甲、乙双方房屋买卖合同撤销或经登记部门决定不予登记，出现终止合同的行为，乙方全额付款的或乙方贷款且贷款银行已经将贷款划入资金监管帐户的，经甲方、乙方与贷款银行协议一致后，共同申请监管资金的划转。</p>
        <p>4、交易资金监管期间，因司法机关、行政机关、生效的法律文书，决定依法对该房产进行查封、限制房产权利、冻结、划拨监管资金等，资金监管方不能将监管资金交付甲方或乙方，监管方不承担任何责任，但有义务证明资金帐户的性质。</p>
        <p>5、丙方应就中介事项向双方当事人提供全面且真实的信息，并依法进行中介行为。在签订合同和办理网签业务以及存量房交易资金监管过程中，由于丙方过错导至买卖双方产生损失的丙方须承担相应的经济赔偿和法律责任。</p>
        <h3>第五条 合同的终止与解除</h3>
        <p>1、 本合同履行期间，因不可抗力或国家法律、政策调整原因，致使合同无法履行或虽能履行已无实际意义时，本合同自行终止，甲、乙、丙各方互不承担责任，甲方在本合同终止后在约定的时间内配合乙方、丙方将房款全额退还。丙方则应退回甲、乙双方提交的所有证件及相关资料。</p>
        <p>2、 转让的房产未记入登记簿前，甲方、乙方、丙方三方协商一致，可达成解除协议，并共同向房产交易监管机构申请，申请批准后可解除合同。</p>


        <h3>第六条 争议解决方式</h3>
        <p>本合同在履行过程中发生争议协商不成时，甲、乙、丙三方应力争协商解决争议，若无法协商的，三方同意按依法向人民法院起诉方式解决。</p>


        <h3>第七条 补充协议</h3>
        <p>本合同未尽事宜，甲、乙、丙三方可另行签订补充协议，补充协议与本合同具有同等法律效力。


        <h3>第八条 合同生效</h3>
        <p>本合同自甲、乙、丙三方签字盖章之日起生效。</p>
        <p>本合同一式
            <ht-auto-complete v-model="htnr.t8d1"
                              :history.sync="history.t8d1"
                              number
                              ssm />
            份，其中甲方
            <ht-auto-complete v-model="htnr.t8d2"
                              :history.sync="history.t8d2"
                              number
                              ssm />
            份，乙方
            <ht-auto-complete v-model="htnr.t8d3"
                              :history.sync="history.t8d3"
                              number
                              ssm />
            份，丙方
            <ht-auto-complete v-model="htnr.t8d4"
                              :history.sync="history.t8d4"
                              number
                              ssm />
            份。
        </p>
    </div>
</template>

<script>
import HtMoneyUppercase from '../components/HtMoneyUppercase'
import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
import HtSelect from '@/pages/ctt/ht/components/HtSelect'

export default {
    name: "htContent",
    components: {HtSelect, HtAutoComplete, HtMoneyUppercase},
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
