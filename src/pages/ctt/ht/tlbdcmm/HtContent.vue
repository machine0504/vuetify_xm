<template>
    <div>
        <p>甲方(卖方)：</p>
        <span v-for="(zrf,index) in ywInfo.zrf"
              :key="'zrf'+index">
             <p>【本人】:
                <ht-auto-complete v-model="zrf.zrfqch"
                                  read-only />
             </p><p>
                 国籍:
                 <ht-auto-complete v-model="zrf.zrfgj"
                                   :history="['中国']"
                                   read-only />
            </p>
             <p>身份证：
                 <ht-auto-complete v-model="zrf.zrfzjhm"
                                   read-only />
                 </p><p>
                 联系地址：
                 <ht-auto-complete v-model="zrf.zrflxdz"
                                   read-only
                                   xxxl />
             </p>
             <p>邮政编码：
                <ht-auto-complete v-model="zrf.zrfyzbm"
                                  read-only />
                 </p><p>
                 联系电话：
                <ht-auto-complete v-model="zrf.zrflxdh"
                                  read-only />
            </p>
              <span v-for="(dlr,index) in zrf.zrfdlr"
                    :key="'zrfdlr'+index">
                 <p>委托代理人：
                    <ht-auto-complete v-model="dlr.dlrqch"
                                      read-only />
                     </p><p>
                     国籍：
                    <ht-auto-complete v-model="dlr.dlrgj"
                                      :history="['中国']"
                                      read-only />
                </p>
                  <p>联系地址：
                     <ht-auto-complete v-model="dlr.dlrlxdz"
                                       xxxl
                                       read-only />
                 </p>
                  <p>邮政编码：
                     <ht-auto-complete v-model="dlr.dlryzbm"
                                       read-only />
                      </p><p>
                       联系电话：
                     <ht-auto-complete v-model="dlr.dlrlxdh"
                                       read-only />
                 </p>
            </span>

         </span>
        <p class="mt-10">买方(乙方)：</p>
        <span v-for="(srf,index) in ywInfo.srf"
              :key="'srf'+index">
             <p>【本人】:
                <ht-auto-complete v-model="srf.srfqch"
                                  read-only />
                 </p><p>
                 国籍:
                 <ht-auto-complete v-model="srf.srfgj"
                                   :history="['中国']"
                                   read-only />
            </p>
             <p>身份证：
                 <ht-auto-complete v-model="srf.srfzjhm"
                                   read-only />
             </p><p>
                 联系地址：
                 <ht-auto-complete v-model="srf.srflxdz"
                                   read-only
                                   xxxl />
             </p>
             <p>邮政编码：
                <ht-auto-complete v-model="srf.srfyzbm"
                                  read-only />
                 </p><p>
                 联系电话：
                <ht-auto-complete v-model="srf.srflxdh"
                                  read-only />
            </p>
              <span v-for="(dlr,index) in srf.srfdlr"
                    :key="'srfdlr'+index">
                 <p>委托代理人：
                    <ht-auto-complete v-model="dlr.dlrqch"
                                      read-only />
                     </p><p>
                     国籍：
                    <ht-auto-complete v-model="dlr.dlrgj"
                                      read-only
                                      :history="['中国']" />
                </p>
                 <p>联系地址：
                     <ht-auto-complete v-model="dlr.dlrlxdz"
                                       read-only
                                       xxxl />
                 </p>
                   <p>邮政编码：
                     <ht-auto-complete v-model="dlr.dlryzbm"
                                       read-only />
                       </p><p>
                       联系电话：
                     <ht-auto-complete v-model="dlr.dlrlxdh"
                                       read-only />
                 </p>
            </span>

         </span>
        <p class="mt-10"><strong>中介方(丙方):</strong>
            <ht-auto-complete v-model="ywInfo.jjjg.jjjgqch" />
        </p>
        <p>法定代表人：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjgfrdb" />
        </p><p>
            邮政编码：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjgyzbm" />
        </p>
        <p>注册地址：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjglxdz"
                              xxxl />
        </p>
        <p>营业执照注册号：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjgzjhm" />
        </p><p>
            联系电话：
            <ht-auto-complete v-model="ywInfo.jjjg.jjjglxdh" />
        </p>
        <p>经纪机构备案证号：
            <ht-auto-complete v-model="ywInfo.jjjgbazmh" />
        </p>
        <p>经纪人：
            <ht-auto-complete v-model="htnr.jjjgjjr"
                              :history.sync="history.jjjgjjr" />
        </p><p>
            资格证书号：
            <ht-auto-complete v-model="htnr.jjjgjjrzgzsh"
                              :history.sync="history.jjjgjjrzgzsh" />
        </p>
        <p>联系电话：
            <ht-auto-complete v-model="htnr.jjjgjjrlxdh"
                              :history.sync="history.jjjgjjrlxdh" />
        </p>
        <p>以上所列各方地址均为履行本合同期间之法定送达地址，若有变更应及时通知所有各方。</p>

        <p class="mt-6 mb-6">
            根据《中华人民共和国物权法》、《中华人民共和国合同法》《中华人民共和国城市房地产管理法》、《房地产经纪管理办法》等法律、法规和规章的规定，甲、乙、丙三方在平等、自愿、协商一致的基础上，就甲方卖房、乙方买房、丙方中介事宜，订立本合同。
        </p>

        <h3>不动产状况</h3>
        <p>
            <strong>第一条</strong> 不动产权属情况:</p>
        <p>
            不动产产权人:
            <ht-auto-complete v-model="bdcqr"
                              xxxl
                              read-only />
        </p>
        <p>不动产权证号:
            <ht-auto-complete v-model="htnr.bdcqzh"
                              :history.sync="history.bdcqzh" />
        </p>
        <span v-for="(h,index) in ywInfo.h"
              :key="'h'+index">
            <p>房号：<ht-auto-complete v-model="h.hh"
                                    read-only />
                不动产坐落：<ht-auto-complete v-model="h.zl"
                                        xxxl
                                        read-only />
                总层数：
                    <ht-auto-complete v-model="h.zcs"
                                      read-only />
                建筑面积：
                    <ht-auto-complete v-model="h.jzmj"
                                      read-only />
                房屋结构：
                    <ht-auto-complete v-model="h.jzjg"
                                      read-only />
                用途：
                    <ht-auto-complete v-model="h.ghyt"
                                      read-only />
            </p>
        </span>

        <h3>费用及支付</h3>
        <p><strong>第二条</strong> 不动产价款</p>
        <p>总计人民币(小写)
            <ht-auto-complete v-model="htnr.cjjg"
                              :history.sync="history.cjjg"
                              number />
            元，(大写)
            <ht-money-uppercase :value="htnr.cjjg" />
            ，特别条款:
            <ht-text-area-auto-complete v-model="htnr.t2d2"
                                        :history.sync="history.t2d2" />
        </p>
        <p>上述不动产价款是甲，乙双方商定的唯-价款，双方承诺不再就价款以其他合同或补充条款的形式另行商定或变更，且由于本合同成交的房屋价款可能将作为银行发放按揭(抵押)贷款的依据，甲，乙双方已知悉并充分了解相应风险。</p>
        <p>不动产价款支付方式的定如下，按第
            <ht-select :items="['1','2']"
                       v-model="htnr.t2d3"
                       :history.sync="history.t2d3"
                       ssm />
            种方式:
        </p>
        <p>1、甲、乙双方选择一次性付款方式的</p>
        <p>乙方于
            <ht-date-picker v-model="htnr.t2d4"
                            :history.sync="history.t2d4"
                            :disabled="htnr.t2d3 !== '1'"
                            zh />
            前向甲方一次性付清房价款。
        </p>
        <p>2、甲、乙双方选择分期付款方式的</p>
        <p>(1)乙方于
            <ht-date-picker v-model="htnr.t2d5"
                            :history.sync="history.t2d5"
                            :disabled="htnr.t2d3 !== '2'"
                            zh />
            前或本合同生效之日， 向甲方支付定金(小写)
            <ht-auto-complete v-model="htnr.t2d6"
                              :history.sync="history.t2d6"
                              :disabled="htnr.t2d3 !== '2'"
                              number
                              sm />
            元，(大写)
            <ht-money-uppercase :value="htnr.t2d6"
                                :disabled="htnr.t2d3 !== '2'" />
        </p>
        <p>(2)乙方于
            <ht-date-picker v-model="htnr.t2d7"
                            :history.sync="history.t2d7"
                            :disabled="htnr.t2d3 !== '2'"
                            zh />
            (遇节假日或双休日顺延)前，向甲方支付房价款(小写)
            <ht-auto-complete v-model="htnr.t2d8"
                              :history.sync="history.t2d8"
                              :disabled="htnr.t2d3 !== '2'"
                              number
                              sm />
            元，(大写)
            <ht-money-uppercase :value="htnr.t2d8"
                                :disabled="htnr.t2d3 !== '2'" />
        </p>
        <p>(3)余款(小写)
            <ht-auto-complete v-model="htnr.t2d9"
                              :history.sync="history.t2d9"
                              :disabled="htnr.t2d3 !== '2'"
                              number
                              sm />
            元，(大写)
            <ht-money-uppercase :value="htnr.t2d9"
                                :disabled="htnr.t2d3 !== '2'" />
            乙方在
            <ht-date-picker v-model="htnr.t2d10"
                            :history.sync="history.t2d10"
                            :disabled="htnr.t2d3 !== '2'"
                            zh />
            前支付给甲方。如甲方同意乙方向银行或住房公积金中心申请抵押贷款，则乙方同意授权银行或住房公积金中心将其全部贷款金额存入到甲方银行账户(遇国家或银行政策变动，未能发放银行贷款或未足额发放银行贷款时，由乙方负责足额支付款)。
        </p>
        <p>(4)其他情况说明:
            <ht-text-area-auto-complete v-model="htnr.t2d11"
                                        :history.sync="history.t2d11"
                                        :disabled="htnr.t2d3 !== '2'" />
        </p>
        <p><strong>第三条</strong>丙方所收取的买卖中介服务费应当符合法律、法规和政府行政主管部门的规定甲、乙双方各自按与房地产中介服务机构签订的代理合同约定支付佣金。</p>
        <p>其他
            <ht-text-area-auto-complete v-model="htnr.t3d1"
                                        :history.sync="history.t3d1" />
        </p>

        <p><strong>第四条</strong>甲、乙双方就不动产买卖过程涉及的有关税费，按第
            <ht-select v-model="htnr.t4d1"
                       :history.sync="history.t4d1"
                       :items="['1','2','3','4']"
                       ssm />
            种方式:
        </p>
        <p>1、各自承担国家规定应缴纳的税、费。</p>
        <p>2、所有税、费由甲方承担。</p>
        <p>2、所有税、费由乙方承担。</p>
        <p>4、其他：
            <ht-text-area-auto-complete v-model="htnr.t4d2"
                                        :history.sync="history.t4d2"
                                        :disabled="htnr.t4d1 !== '4'" />
        </p>

        <p><strong>第五条</strong> 关于不动产产权转移登记的约定如下:
            <ht-date-picker v-model="htnr.t5d1"
                            :history.sync="history.t5d1"
                            zh />
            前，甲、乙双方共同向不动产登记机构申请办理不动产转移登记。
        </p>

        <h3>不动产交付</h3>
        <p><strong>第六条</strong> 上述不动产及附属的交付约定如下:</p>
        <p>1、甲方应当在
            <ht-date-picker v-model="htnr.t6d1"
                            :history.sync="history.t6d1"
                            zh />
            前，将不动产交付给乙方。
        </p>
        <p>2、其他：
            <ht-text-area-auto-complete v-model="htnr.t6d2"
                                        :history.sync="history.t6d2" />
        </p>

        <p><strong>第七条</strong> 上述不动产交付前所发生物业管理费和相关配套设施使用费的约定如下:</p>
        <p>1、物业管理费和相关配套设施(包括水、电、电话、有线电视、
            <ht-auto-complete v-model="htnr.t7d1"
                              :history.sync="history.t7d1" />
            )使用费，不动产产权转移前发生的应当由甲方承担，不动产产权转移后发生的应当由乙方承担。
        </p>
        <p>2、甲乙双方应当在
            <ht-date-picker v-model="htnr.t7d2"
                            :history.sync="history.t7d2"
                            zh />
            前，共同向有关部门申请办理物业管理和相关配套设施(包括水、电、电话、有线电视、
            <ht-auto-complete v-model="htnr.t7d3"
                              :history.sync="history.t7d3" />
            )的过户手续。
        </p>
        <p>3、其他:
            <ht-text-area-auto-complete v-model="htnr.t7d4"
                                        :history.sync="history.t7d4" />
        </p>

        <h3>权利义务及违约责任</h3>
        <p><strong>第八条</strong> 甲方对上述不动产状况所提供的情况必须真实，证件合法有效。若发生与该不动产有关的产权纠纷或债权纠纷，概由甲方承担，由此给乙方造成的经济损失，由甲方负责赔偿。</p>
        <p><strong>第九条</strong> 乙方对上述不动产状况已经了解，并已实地察看，且已核查相关证件。</p>
        <p>
            <strong>第十条</strong> 丙方对上述不动产状况已经了解，并已实地察看，且已核查相关证件。本合同签订前，丙方应当将知道的不动产权属情况和交易风险如实告知乙方。不动产交付时，丙方应到场协助做好不动产交付事宜。
        </p>
        <p>
            <strong>第十一条</strong> 乙方中途违约，乙方无权要求甲方返还定金。甲方中途违约，甲方应在违约之日起
            <ht-auto-complete v-model="htnr.t11d1"
                              :history.sync="history.t11d1"
                              number
                              sm />
            日内双倍返还定金给乙方.乙方不能按期向甲方付清购房款，或者甲方不能按期向乙方交付房屋，每逾期一日由违约方向对方给付不动产价款千分之
            <ht-auto-complete v-model="htnr.t11d2"
                              :history.sync="history.t11d2"
                              number
                              sm />
            的违约金。
        </p>
        <p><strong>第十二条</strong> 甲方在办理不动产产权转移登记等手续时，应当积极给予协助。由于甲方故意拖延或者不及时提供相关材料的，应向乙方支付违约金(小写)
            <ht-auto-complete v-model="htnr.t12d1"
                              :history.sync="history.t12d1"
                              number
                              sm />
            元，(大写)
            <ht-money-uppercase :value="htnr.t12d1" />
        </p>
        <p>其他：
            <ht-text-area-auto-complete v-model="htnr.t12d2"
                                        :history.sync="history.t12d2" />
        </p>
        <p><strong>第十三条</strong> 关于所购不动产份额的约定。乙方约定共有人之间的不动产份额，具体为:
            <ht-text-area-auto-complete v-model="htnr.t13d1"
                                        :history.sync="history.t13d1" />
        </p>

        <h3>争议处理</h3>
        <p><strong>第十四条</strong> 本合同履行中发生争议，或出现新的情况且本合同未作约定的，各方可协商解决;协商不成的，
            <ht-text-area-auto-complete v-model="htnr.t14d1"
                                        :history.sync="history.t14d1" />
        </p>
        <p><strong>第十五条</strong> 不动产面积以不动产登记机构登记面积为准。如因国家规范变化或政府政策原因引起的面积差异，不动产总价不作调整，另有约定的除外。</p>

        <h3>相关事宜说明</h3>
        <p><strong>第十六条</strong> 本合同未尽事宜，各方可自行签订补充协议。</p>
        <p><strong>第十七条</strong> 其他约事项:
            <ht-text-area-auto-complete v-model="htnr.t17d1"
                                        :history.sync="history.t17d1" />
        </p>
        <p><strong>第十八条</strong> 本合同一式
            <ht-auto-complete v-model="htnr.t18d1"
                              :history.sync="history.t18d1"
                              number
                              ssm />
            份，税务、不动产登记部门、
            <ht-auto-complete v-model="htnr.t18d2"
                              :history.sync="history.t18d2" />
            、甲、乙方各一份，具有同等效力。
        </p>
        <p><strong>第十九条</strong> 本合同自买卖双方签订之日起生效。</p>

    </div>
</template>

<script>
import HtMoneyUppercase from '../components/HtMoneyUppercase'
import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
import HtSelect from '@/pages/ctt/ht/components/HtSelect'
import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'
import HtDatePicker from '@/pages/ctt/ht/components/HtDatePicker'

export default {
    name: "htContent",
    components: {HtDatePicker, HtTextAreaAutoComplete, HtSelect, HtAutoComplete, HtMoneyUppercase},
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
        bdcqr() {
            if (this.ywInfo && this.ywInfo.zrf && this.ywInfo.zrf instanceof Array) {
                return this.ywInfo.zrf.map(item => item.zrfqch).join(',')
            }
            return ''
        },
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
