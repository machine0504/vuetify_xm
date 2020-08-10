<template>
    <div>
        <h3>第九条 商品房交付条件</h3>
        <!--   t9p1     -->
        <p>该商品房交付时应当符合下列第
            <ht-checkbox :value="true"
                         disabled />
            1、
            <ht-checkbox :value="true"
                         disabled />
            2、
            <ht-checkbox v-model="htnr.t9p1_1"
                         :history.sync="history.t9p1_1" />
            3、
            <ht-checkbox v-model="htnr.t9p1_2"
                         :history.sync="history.t9p1_2" />
            4项所列条件：
        </p>
        <!--   t9p2     -->
        <p>1．该商品房已取得建设工程竣工验收备案证明文件；</p>
        <!--   t9p3     -->
        <p>2．该商品房已取得房屋测绘报告；</p>
        <!--   t9p4     -->
        <p>3．
            <ht-auto-complete xxl
                              v-model="htnr.t9p4_1"
                              label="第三项交付条件,具体描述说明"
                              :history.sync="history.t9p4_1"
                              :disabled="htnr.t9p1_1 !== true" />
        </p>
        <!--   t9p5     -->
        <p>4．
            <ht-auto-complete xxl
                              v-model="htnr.t9p5_1"
                              label="第四项交付条件,具体描述说明"
                              :history.sync="history.t9p5_1"
                              :disabled="htnr.t9p1_2 !== true" />
        </p>
        <!--   t9p6     -->
        <p>该商品房为住宅的，出卖人还需提供《住宅使用说明书》和《住宅质量保证书》。</p>

        <h3>第十条 商品房相关设施设备交付条件</h3>
        <!--   t10p1     -->
        <p>（一）基础设施设备</p>
        <!--   t10p2     -->
        <p>1．供水、排水：
            <!-- <ht-checkbox v-model="htnr.t10p2_1"
                         :history.sync="history.t10p2_1" /> -->
            交付时供水、排水配套设施齐全，并与城市公共供水、排水管网连接。
            <!-- <ht-checkbox v-model="htnr.t10p2_2"
                         :history.sync="history.t10p2_2" /> -->
            使用自建设施供水的，供水的水质符合国家规定的饮用水卫生标准，
        </p>
        <!--   t10p3     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t10p3_1"
                                        :label=WYZR
                                        :history.sync="history.t10p3_1" />
        </p>
        <!--   t10p4     -->
        <p>
            <!-- <ht-checkbox v-model="htnr.t10p4_1"
                         :history.sync="history.t10p4_1" /> -->
            2．供电：交付时纳入城市供电网络并正式供电，
        </p>
        <!--   t10p5     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t10p5_1"
                                        :label=WYZR
                                        :history.sync="history.t10p5_1" />
        </p>
        <!--   t10p6     -->
        <p>
            <!-- <ht-checkbox v-model="htnr.t10p6_1"
                         :history.sync="history.t10p6_1" /> -->
            3．供暖：交付时供热系统符合供热配建标准，使用城市集中供热的，纳入城市集中供热管网，
        </p>
        <!--   t10p7     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t10p7_1"
                                        :label=WYZR
                                        :history.sync="history.t10p7_1" />
        </p>
        <!--   t10p8     -->
        <p>
            <!-- <ht-checkbox v-model="htnr.t10p8_1"
                         :history.sync="history.t10p8_1" /> -->
            4．燃气：交付时完成室内燃气管道的敷设，并与城市燃气管网连接，保证燃气供应，
        </p>
        <!--   t10p9     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t10p9_1"
                                        :label=WYZR
                                        :history.sync="history.t10p9_1" />
        </p>
        <!--   t10p10     -->
        <p>
            <!-- <ht-checkbox v-model="htnr.t10p10_1"
                         :history.sync="history.t10p10_1" /> -->
            5．电话通信：交付时线路敷设到户；
        </p>
        <!--   t10p11     -->
        <p>
            <!-- <ht-checkbox v-model="htnr.t10p11_1"
                         :history.sync="history.t10p11_1" /> -->
            6．有线电视：交付时线路敷设到户；
        </p>
        <!--   t10p12     -->
        <p>
            <!-- <ht-checkbox v-model="htnr.t10p12_1"
                         :history.sync="history.t10p12_1" /> -->
            7．宽带网络：交付时线路敷设到户。
        </p>
        <!--   t10p13     -->
        <p>以上第1、2、3项由出卖人负责办理开通手续并承担相关费用；第4、5、6、7项需要买受人自行办理开通手续。</p>
        <!--   t10p14     -->
        <p>如果在约定期限内基础设施设备未达到交付使用条件，双方同意按照下列第
            <ht-select ssm
                       v-model="htnr.t10p14_1"
                       :history.sync="history.t10p14_1"
                       :items="['1','2']" />
            种方式处理：
        </p>
        <!--   t10p15     -->
        <p>（1）以上设施中第1、2、3、4项在约定交付日未达到交付条件的，出卖人按照本合同第十二条的约定承担逾期交付责任。</p>
        <!--   t10p16     -->
        <p>
            第5项未按时达到交付使用条件的，出卖人按日向买受人支付
            <ht-auto-complete v-model="htnr.t10p16_1"
                              sm
                              number
                              label="数字"
                              :disabled="htnr.t10p14_1 !== '1'"
                              :history.sync="history.t10p16_1" />
            元的违约金；第6项未按时达到交付使用条件的，出卖人按日向买受人支付
            <ht-auto-complete v-model="htnr.t10p16_2"
                              sm
                              number
                              label="数字"
                              :disabled="htnr.t10p14_1 !== '1'"
                              :history.sync="history.t10p16_2" />
            元的违约金；第7项未按时达到交付使用条件的，出卖人按日向买受人支付
            <ht-auto-complete v-model="htnr.t10p16_3"
                              sm
                              number
                              label="数字"
                              :disabled="htnr.t10p14_1 !== '1'"
                              :history.sync="history.t10p16_3" />
            元的违约金。出卖人采取措施保证相关设施于约定交付日后
            <ht-auto-complete v-model="htnr.t10p16_4"
                              ssm
                              number
                              label="数字"
                              :disabled="htnr.t10p14_1 !== '1'"
                              :history.sync="history.t10p16_4" />
            日之内达到交付使用条件。
        </p>
        <!--   t10p17     -->
        <p>（2）
            <ht-text-area-auto-complete v-model="htnr.t10p17_1"
                                        :disabled="htnr.t10p14_1 !== '2'"
                                        :label=SFYD
                                        :history.sync="history.t10p17_1" />
        </p>
        <!--   t10p18     -->
        <p>（二）公共服务及其他配套设施（以建设工程规划许可为准）</p>
        <!--   t10p19     -->
        <p>1．小区内绿地率：
            <ht-date-picker v-model="htnr.t10p19_1" />
            日达到
            <ht-auto-complete v-model="htnr.t10p19_2"
                              label="百分之多少"
                              :history.sync="history.t10p19_2" />
            ；
        </p>
        <!--   t10p20     -->
        <p>2．小区内非市政道路：
            <ht-date-picker v-model="htnr.t10p20_1" />
            日达到
            <ht-auto-complete v-model="htnr.t10p20_2"
                              label="多少平方米"
                              :history.sync="history.t10p20_2" />
            ；
        </p>
        <!--   t10p21     -->
        <p>3．规划的车位、车库：
            <ht-date-picker v-model="htnr.t10p21_1" />
            日达到
            <ht-auto-complete v-model="htnr.t10p21_2"
                              label="多少个"
                              :history.sync="history.t10p21_2" />
            ；
        </p>
        <!--   t10p22     -->
        <p>4．物业服务用房：
            <ht-date-picker v-model="htnr.t10p22_1" />
            日达到
            <ht-auto-complete v-model="htnr.t10p22_2"
                              label="多少间"
                              :history.sync="history.t10p22_2" />
            ；
        </p>
        <!--   t10p23     -->
        <p>5．医疗卫生机构：
            <ht-date-picker v-model="htnr.t10p23_1" />
            日达到
            <ht-auto-complete v-model="htnr.t10p23_2"
                              label="多少个"
                              :history.sync="history.t10p23_2" />
            ；
        </p>
        <!--   t10p24     -->
        <p>6．幼儿园：
            <ht-date-picker v-model="htnr.t10p24_1" />
            日达到
            <ht-auto-complete v-model="htnr.t10p24_2"
                              label="多少个"
                              :history.sync="history.t10p24_2" />
            ；
        </p>
        <!--   t10p25     -->
        <p>7．学校：
            <ht-date-picker v-model="htnr.t10p25_1" />
            日达到
            <ht-auto-complete v-model="htnr.t10p25_2"
                              label="多少个"
                              :history.sync="history.t10p25_2" />
            ；
        </p>
        <!--   t10p26     -->
        <p>8．
            <ht-text-area-auto-complete
                    v-model="htnr.t10p26_1"
                    xxxl
                    label="其他配套设施约定内容描述说明"
                    :history.sync="history.t10p26_1" />
        </p>
        <!--   t10p27     -->
        <p>9．
            <ht-text-area-auto-complete
                    v-model="htnr.t10p27_1"
                    xxxl
                    label="其他配套设施约定内容描述说明"
                    :history.sync="history.t10p27_1" />
        </p>
        <!--   t10p28     -->
        <p>以上设施未达到上述条件的，双方同意按照以下方式处理：</p>
        <!--   t10p29     -->
        <p>1．小区内绿地率未达到上述约定条件的，
            <ht-auto-complete v-model="htnr.t10p29_1"
                              :label=SFYD
                              xxxl
                              :history.sync="history.t10p29_1" />
            。
        </p>
        <!--   t10p30     -->
        <p>2．小区内非市政道路未达到上述约定条件的，
            <ht-auto-complete v-model="htnr.t10p30_1"
                              :label=SFYD
                              xxxl
                              :history.sync="history.t10p30_1" />
            。
        </p>
        <!--   t10p31     -->
        <p>3．规划的车位、车库未达到上述约定条件的，
            <ht-auto-complete v-model="htnr.t10p31_1"
                              :label=SFYD
                              xxxl
                              :history.sync="history.t10p31_1" />
            。
        </p>
        <!--   t10p32     -->
        <p>4．物业服务用房未达到上述约定条件的，
            <ht-auto-complete v-model="htnr.t10p32_1"
                              :label=SFYD
                              xxxl
                              :history.sync="history.t10p32_1" />
            。
        </p>
        <!--   t10p33     -->
        <p>5．其他设施未达到上述约定条件的，
            <ht-auto-complete v-model="htnr.t10p33_1"
                              :label=SFYD
                              xxxl
                              :history.sync="history.t10p33_1" />
            。
        </p>
        <!--   t10p34     -->
        <p>关于本项目内相关设施设备的具体约定见附件五。</p>

        <h3>第十一条 交付时间和手续</h3>
        <!--   t11p1     -->
        <p>（一）出卖人应当在
            <ht-date-picker accent
                            v-model="htnr.t11p1_1" />
            日前向买受人交付该商品房。
        </p>
        <!--   t11p2     -->
        <p>
            （二）该商品房达到第九条、第十条约定的交付条件后，出卖人应当在交付日期届满前
            <ht-auto-complete accent
                              ssm
                              v-model="htnr.t11p2_1"
                              label="数字"
                              number
                              :history.sync="history.t11p2_1" />
            日（不少于10日）将查验房屋的时间、办理交付手续的时间地点以及应当携带的证件材料的通知书面送达买受人。买受人未收到交付通知书的，以本合同约定的交付日期届满之日为办理交付手续的时间，以该商品房所在地为办理交付手续的地点。
        </p>
        <!--   t11p3     -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t11p3_1"
                                        :history.sync="history.t11p3_1" />
        </p>
        <!--   t11p4     -->
        <p>交付该商品房时，出卖人应当出示满足第九条约定的证明文件。出卖人不出示证明文件或者出示的证明文件不齐全，不能满足第九条约定条件的，买受人有权拒绝接收，由此产生的逾期交付责任由出卖人承担，并按照第十二条处理。</p>
        <!--   t11p5     -->
        <p>（三）查验房屋</p>
        <!--   t11p6     -->
        <p>1．办理交付手续前，买受人有权对该商品房进行查验，出卖人不得以缴纳相关税费或者签署物业管理文件作为买受人查验和办理交付手续的前提条件。</p>
        <!--   t11p7     -->
        <p>2．买受人查验的该商品房存在下列除地基基础和主体结构外的其他质量问题的，由出卖人按照有关工程和产品质量规范、标准自查验次日起
            <ht-auto-complete ssm
                              v-model="htnr.t11p7_1"
                              number
                              label="数字"
                              :history.sync="history.t11p7_1" />
            日内负责修复，并承担修复费用，修复后再行交付。
        </p>
        <!--   t11p8     -->
        <p>（1）屋面、墙面、地面渗漏或开裂等；</p>
        <!--   t11p9     -->
        <p>（2）管道堵塞；</p>
        <!--   t11p10     -->
        <p>（3）门窗翘裂、五金件损坏；</p>
        <!--   t11p11     -->
        <p>（4）灯具、电器等电气设备不能正常使用；</p>
        <!--   t11p12     -->
        <p>（5）
            <ht-text-area-auto-complete v-model="htnr.t11p12_1"
                                        xxxl
                                        label="其他质量问题描述说明"
                                        :history.sync="history.t11p12_1" />
        </p>
        <!--   t11p13     -->
        <p>（6）
            <ht-text-area-auto-complete v-model="htnr.t11p13_1"
                                        xxxl
                                        label="其他质量问题描述说明"
                                        :history.sync="history.t11p13_1" />
        </p>
        <!--   t11p14     -->
        <p>3．查验该商品房后，双方应当签署商品房交接单。由于买受人原因导致该商品房未能按期交付的，双方同意按照以下方式处理：</p>
        <!--   t11p15     -->
        <p>（1）
            <ht-text-area-auto-complete v-model="htnr.t11p15_1"
                                        xxxl
                                        :label=SFYD
                                        :history.sync="history.t11p15_1" />
        </p>
        <!--   t11p16     -->
        <p>（2）
            <ht-text-area-auto-complete v-model="htnr.t11p16_1"
                                        xxxl
                                        :label=SFYD
                                        :history.sync="history.t11p16_1" />
        </p>

        <h3>第十二条 逾期交付责任</h3>
        <!--   t12p1     -->
        <p>除不可抗力外，出卖人未按照第十一条约定的时间将该商品房交付买受人的，双方同意按照下列第
            <ht-select :items="['1','2']"
                       ssm
                       :history.sync="history.t12p1_1"
                       v-model="htnr.t12p1_1" />
            种方式处理：
        </p>
        <!--   t12p2     -->
        <p>1．按照逾期时间，分别处理（（1）和（2）不作累加）。</p>
        <!--   t12p3     -->
        <p>
            （1）逾期在
            <ht-auto-complete ssm
                              v-model="htnr.t12p3_1"
                              number
                              :disabled="htnr.t12p1_1 !== '1'"
                              :history.sync="history.t12p3_1" />
            日之内（该期限应当不多于第八条第1（1）项中的期限），自第十一条约定的交付期限届满之次日起至实际交付之日止，出卖人按日计算向买受人支付全部房价款万分之
            <ht-auto-complete ssm
                              v-model="htnr.t12p3_2"
                              :history.sync="history.t12p3_2"
                              :disabled="htnr.t12p1_1 !== '1'"
                              number />
            的违约金（该违约金比率应当不低于第八条第1（1）项中的比率）。
        </p>
        <!--   t12p4     -->
        <p>
            （2）逾期超过
            <ht-auto-complete ssm
                              v-model="htnr.t12p4_1"
                              number
                              :disabled="htnr.t12p1_1 !== '1'"
                              :history.sync="history.t12p4_1" />
            日（该期限应当与本条第（1）项中的期限相同）后，买受人有权解除合同。买受人解除合同的，应当书面通知出卖人。出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，按照
            <ht-auto-complete ssm
                              v-model="htnr.t12p4_2"
                              number
                              :disabled="htnr.t12p1_1 !== '1'"
                              :history.sync="history.t12p4_2" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息；同时，出卖人按照全部房价款的
            <ht-auto-complete ssm
                              v-model="htnr.t12p4_3"
                              number
                              :disabled="htnr.t12p1_1 !== '1'"
                              :history.sync="history.t12p4_3" />
            %向买受人支付违约金。
        </p>
        <!--   t12p5     -->
        <p>买受人要求继续履行合同的，合同继续履行，出卖人按日计算向买受人支付全部房价款万分之
            <ht-auto-complete ssm
                              v-model="htnr.t12p5_1"
                              number
                              :disabled="htnr.t12p1_1 !== '1'"
                              :history.sync="history.t12p5_1" />
            （该比率应当不低于本条第1（1）项中的比率）的违约金。
        </p>
        <!--   t12p6     -->
        <p>2．
            <ht-text-area-auto-complete xxxl
                                        v-model="htnr.t12p6_1"
                                        :label=SFYD
                                        :disabled="htnr.t12p1_1 !== '2'"
                                        :history.sync="history.t12p6_1" />
            。
        </p>
    </div>
</template>

<script>
    import HtCheckbox from '../components/HtCheckbox'
    import HtDatePicker from '../components/HtDatePicker'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtSelect from '@/pages/ctt/ht/components/HtSelect'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

    export default {
        name: "chapter4",
        components: {HtTextAreaAutoComplete, HtSelect, HtDatePicker, HtCheckbox, HtAutoComplete},
        props: {
            value: Object,
            ywInfo: Object,
            ycnr: {
                type: Object
            },
        },
        data() {
            return {
                WYZR: "填写双方协商不解决问题时，诉讼解决追究违约责任（违约责任是指合同当事人一方不履行合同义务或履行合同义务不符合合同约定所应承担的民事责任）",
                SFYD: "请按照双方约定填写",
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
        methods: {},
        mounted() {
            this.htnr = {...this.htnr}
        }

    }
</script>
