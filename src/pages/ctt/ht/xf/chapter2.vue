<template>
    <div>
        <h3>第一条 项目建设依据</h3>
        <!--   t1p1      -->
        <p>
            1、出卖人以
            <ht-radio-group-input v-model="htnr.t1p1_1"
                                  :history.sync="history.t1p1_1"
                                  :items="['出让','划拨']" />
            方式取得坐落于
            <ht-auto-complete v-model="htnr.t1p1_2"
                              :history.sync="history.t1p1_2"
                              xl />
            地块的建设用地使用权。该地块
            <ht-radio-group v-model="htnr.t1p1_3"
                            :history.sync="history.t1p1_3"
                            :items="['国有土地使用证号','不动产权证书号']" />
            为
            <ht-auto-complete v-model="htnr.t1p1_4"
                              :history.sync="history.t1p1_4" />
            ，土地使用权面积为
            <ht-auto-complete v-model="htnr.t1p1_5"
                              :history.sync="history.t1p1_5" />
            平方米。买受人购买的商品房(以下简称该商品房)所占用的土地用途为
            <ht-auto-complete v-model="htnr.t1p1_6"
                              :history.sync="history.t1p1_6" />
            ，土地使用权起始日期为
            <ht-date-picker v-model="htnr.t1p1_7"
                            :history.sync="history.t1p1_7" />
            ，土地使用权终止日期为
            <ht-date-picker v-model="htnr.t1p1_8"
                            :history.sync="history.t1p1_8" />
            。
        </p>
        <!--   t1p2      -->
        <p>

            2、出卖人经批准，在上述地块上建设的商品房项目核准名称为
            <ht-auto-complete v-model="htnr.t1p2_1"
                              :history.sync="history.t1p2_1" />
            ，建设工程规划许可证号为
            <ht-auto-complete v-model="htnr.t1p2_2"
                              :history.sync="history.t1p2_2" />
            ，建筑工程施工许可证号为
            <ht-auto-complete v-model="htnr.t1p2_3"
                              :history.sync="history.t1p2_3" />
            。
        </p>


        <h3>第二条 预售依据</h3>
        <!--   t2p1      -->
        <p> 该商品房已取得
            <ht-radio-group v-model="htnr.t2p1_1"
                            :history.sync="history.t2p1_1"
                            :items="['建设工程竣工验收备案证明文件','《房屋所有权证》']" />
            ,
            <ht-radio-group v-model="htnr.t2p1_2"
                            :history.sync="history.t2p1_2"
                            :items="['备案号','《房屋所有权证》证号']" />
            为
            <ht-auto-complete v-model="htnr.t2p1_3"
                              :history.sync="history.t2p1_3" />
            。
        </p>
        <!--   t2p2      -->
        <p>
            <ht-radio-group v-model="htnr.t2p2_1"
                            :history.sync="history.t2p2_1"
                            :items="['备案机构','房屋登记机构']" />
            为
            <ht-auto-complete v-model="htnr.t2p2_2"
                              :history.sync="history.t2p2_2" />
            。
        </p>


        <h3>第三条 商品房基本情况</h3>
        <span v-for="(h,index) in htnr.hInfo"
              :key="'t3'+index">
            <!--   t3p1      -->
            <p>

                1、该商品房的规划用途为
                <ht-radio-group-input v-model="h.ghyt"
                                      :items="['住宅','办公','商业']"
                                      read-only />
                。
            </p>
            <!--   t3p2      -->
            <p>

                2、该商品房所在建筑物的主体结构为
                <ht-auto-complete v-model="h.jzjg"
                                  sm
                                  read-only />
                ，建筑总层数为
                <ht-auto-complete v-model="h.zcs"
                                  ssm
                                  read-only />
                层，其中地上
                <ht-auto-complete v-model="h.dscs"
                                  ssm
                                  read-only />
                层，地下
                <ht-auto-complete v-model="h.dxcs"
                                  ssm
                                  read-only />
                层。
            </p>
            <!--   t3p3      -->
            <p>

                3、该商品房为第一条规定项目中的
                <ht-auto-complete v-model="h.zl"
                                  xxl
                                  read-only />
                。房屋竣工后，如房号发生改变，不影响该商品房的特定位置。该商品房的平面图见附件一。
            </p>
            <!--   t3p4      -->
            <p>

                4、该商品房的房产测绘机构为
                <ht-auto-complete v-model="h.chjg"
                                  :history.sync="history['chjg'+ index]" />
                ，其实测建筑面积共
                <ht-auto-complete v-model="h.jzmj"
                                  ssm
                                  read-only />
                平方米，其中套内建筑面积
                <ht-auto-complete v-model="h.tnjzmj"
                                  ssm
                                  read-only />
                平方米，分摊共有建筑面积
                <ht-auto-complete v-model="h.ftjzmj"
                                  ssm
                                  read-only />
                平方米。该商品房共用部位见附件二。
            </p>
            <!--   t3p5      -->
            <p>

                该商品房层高为
                <ht-auto-complete v-model="h.cg"
                                  :history.sync="history['cg'+ index]"
                                  number
                                  ssm />
                米，有
                <ht-auto-complete v-model="h.ytsl"
                                  ssm
                                  number
                                  :history.sync="history['ytsl'+ index]" />
                个阳台，其中
                <ht-auto-complete v-model="h.fbytsl"
                                  ssm
                                  number
                                  :history.sync="history['fbytsl'+ index]" />
                个阳台为封闭式，
                <ht-auto-complete v-model="h.kfytsl"
                                  ssm
                                  number
                                  :history.sync="history['kfytsl'+ index]" />
                个阳台为非封闭式。阳台是否封闭以规划设计文件为准。
            </p>
        </span>


        <h3>第四条 抵押情况</h3>
        <!--   t4p1      -->
        <p>
            与该商品房有关的抵押情况为
            <ht-radio-group :items="['抵押','未抵押']"
                            :history.sync="history.t4p1_1"
                            v-model="htnr.t4p1_1" />
        </p>
        <!--   t4p2      -->
        <p>抵押人：
            <ht-auto-complete v-model="htnr.t4p2_1"
                              :history.sync="history.t4p2_1" />
            ，
            抵押权人：
            <ht-auto-complete v-model="htnr.t4p2_2"
                              :history.sync="history.t4p2_2" />
        </p>
        <!--   t4p3      -->
        <p>抵押登记机构：
            <ht-auto-complete v-model="htnr.t4p3_1"
                              :history.sync="history.t4p3_1" />
            ， 抵押登记日期：
            <ht-date-picker v-model="htnr.t4p3_2"
                            :history.sync="history.t4p3_2" />
        </p>
        <!--   t4p4      -->
        <p>债务履行期限：
            <ht-auto-complete v-model="htnr.t4p4_1"
                              :history.sync="history.t4p4_1" />
        </p>

        <!--   t4p5      -->
        <p>抵押权人同意该商品房转让的证明及关于抵押的相关约定见附件三</p>


        <h3>第五条 租赁情况</h3>
        <!--   t5p1      -->
        <p>该商品房的租赁情况为
            <ht-radio-group v-model="htnr.t5p1_1"
                            :history.sync="history.t5p1_1"
                            :items="['已出租','未出租']" />
            。
        </p>
        <!--   t5p2      -->
        <p>出卖人与买受人已将该商品房出租，
            <ht-radio-group v-model="htnr.t5p2_1"
                            :history.sync="history.t5p2_1"
                            :items="['买受人为该商品房承租人','承租人放弃优先购买权']" />
            。
        </p>
        <!--   t5p3      -->
        <p>租赁期限：
            <ht-date-picker v-model="htnr.t5p3_1"
                            :history.sync="history.t5p3_1" />
            至
            <ht-date-picker v-model="htnr.t5p3_2"
                            :history.sync="history.t5p3_2" />
            。出卖人与买受人经协商一致，自本合同约定的交付日至租赁期限届满期间的房屋收益归
            <ht-radio-group :items="['出卖人','买受人']"
                            :history.sync="history.t5p3_3"
                            v-model="htnr.t5p3_3" />
            所有。
        </p>
        <!--   t5p4      -->
        <p>
            <ht-text-area-auto-complete v-model="htnr.t5p4_1"
                                        :history.sync="history.t5p4_1" />
        </p>
        <!--   t5p5      -->
        <p>出卖人提供的承租人放弃优先购买权的声明见附件四。 </p>


        <h3>第六条 房屋权利状况承诺</h3>
        <!--   t6p1      -->
        <p> 1．出卖人对该商品房享有合法权利； </p>
        <!--   t6p2      -->
        <p> 2．该商品房没有出售给除本合同买受人以外的其他人； </p>
        <!--   t6p3      -->
        <p> 3．该商品房没有司法查封或其他限制转让的情况； </p>
        <!--   t6p4      -->
        <p> 4．
            <ht-text-area-auto-complete v-model="htnr.t6p4_1"
                              xxl
                              :history.sync="history.t6p4_1" />
        </p>
        <!--   t6p5      -->
        <p> 5．
            <ht-text-area-auto-complete v-model="htnr.t6p5_1"
                              xxl
                              :history.sync="history.t6p5_1" />
        </p>
        <!--   t6p6      -->
        <p> 如该商品房权利状况与上述情况不符，导致不能完成本合同登记备案或房屋所有权转移登记的，买受人有权解除合同。买受人解除合同的，应当书面通知出卖人。
            出卖人应当自解除合同通知送达之日起15日内退还买受人已付全部房款（含已付贷款部分），并自买受人付款之日起，
            按照
            <ht-auto-complete v-model="htnr.t6p6_1"
                              ssm
                              number
                              :history.sync="history.t6p6_1" />
            %（不低于中国人民银行公布的同期贷款基准利率）计算给付利息。给买受人造成损失的，
            由出卖人支付
            <ht-radio-group :items="['已付房价款一倍','买受人全部损失']"
                            :history.sync="history.t6p6_2"
                            v-model="htnr.t6p6_2" />
            的赔偿金。
        </p>

    </div>
</template>

<script>
    import HtRadioGroupInput from '../components/HtRadioGroupInput'
    import HtRadioGroup from '../components/HtRadioGroup'
    import HtDatePicker from '../components/HtDatePicker'
    import HtAutoComplete from '@/pages/ctt/ht/components/HtAutoComplete'
    import HtTextAreaAutoComplete from '@/pages/ctt/ht/components/HtTextAreaAutoComplete'

    export default {
        name: "chapter2",
        components: {
            HtTextAreaAutoComplete,
            HtAutoComplete, HtRadioGroupInput, HtRadioGroup, HtDatePicker
        },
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
